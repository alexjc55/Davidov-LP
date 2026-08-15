import { useEffect } from 'react';
import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

// Manages <head>: meta tags, canonical, JSON-LD structured data (GEO),
// and analytics scripts (GA4 / Facebook Pixel / custom) — all driven by
// admin-managed site settings. Renders nothing.
//
// All elements created here carry data-seo-managed so they can be updated
// or removed when settings change or the page unmounts. headScripts is a
// trusted-admin-only capability (single admin, HMAC-cookie auth).

const MANAGED = 'data-seo-managed';

function upsertMeta(attr: 'name' | 'property', key: string, content: string | null | undefined) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!content) {
    // Only remove tags we created; leave static index.html defaults alone.
    if (el?.hasAttribute(MANAGED)) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    el.setAttribute(MANAGED, '1');
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string | null | undefined) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"][${MANAGED}]`);
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    el.setAttribute(MANAGED, '1');
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = id;
    el.setAttribute(MANAGED, '1');
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

/**
 * Keeps a group of injected script nodes in sync with the current setting
 * value. If the value changed, old nodes are removed and new ones injected
 * (already-executed scripts can't be "unloaded" — a hard reload finishes the
 * removal — but new page views use the new config).
 */
function syncScriptGroup(group: string, value: string | null, inject: (append: (el: HTMLElement) => void) => void) {
  const current = document.head.querySelector(`[data-seo-script="${group}"]`);
  const prevValue = current?.getAttribute('data-seo-value') ?? null;
  if (prevValue === (value ?? null)) return;
  document.head.querySelectorAll(`[data-seo-script="${group}"]`).forEach((n) => n.remove());
  if (!value) return;
  inject((el) => {
    el.setAttribute('data-seo-script', group);
    el.setAttribute('data-seo-value', value);
    document.head.appendChild(el);
  });
}

function absoluteUrl(url: string | null | undefined, siteUrl: string | null): string | null {
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  return siteUrl ? `${siteUrl}${url.startsWith('/') ? '' : '/'}${url}` : url;
}

export function Seo() {
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();

  // --- Meta tags -----------------------------------------------------------
  useEffect(() => {
    const title = settings.seoTitle || defaultSiteSettings.seoTitle!;
    const description = settings.seoDescription || defaultSiteSettings.seoDescription!;
    const siteUrl = settings.seoSiteUrl?.replace(/\/$/, '') || null;
    const ogImage = absoluteUrl(settings.seoOgImage, siteUrl);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', settings.seoKeywords);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:site_name', settings.companyName);
    upsertMeta('property', 'og:locale', 'he_IL');
    upsertMeta('property', 'og:url', siteUrl);
    upsertLink('canonical', siteUrl);
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:image', ogImage);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
  }, [settings]);

  // --- Structured data (JSON-LD) for search engines & AI answer engines ----
  useEffect(() => {
    const siteUrl = settings.seoSiteUrl?.replace(/\/$/, '') || null;
    const logo = absoluteUrl(settings.logoUrl, siteUrl);
    upsertJsonLd('jsonld-org', {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: settings.companyName,
      description: settings.seoDescription || defaultSiteSettings.seoDescription,
      slogan: settings.companyTagline,
      telephone: settings.phone,
      email: settings.email,
      ...(settings.address ? { address: settings.address } : {}),
      ...(siteUrl ? { url: siteUrl } : {}),
      ...(logo ? { logo } : {}),
      ...(settings.workingHours ? { openingHours: settings.workingHours } : {}),
      areaServed: 'IL',
      knowsAbout: [
        'מעקות מתכת',
        'גרמי מדרגות',
        'מרפסות פלדה',
        'קונסטרוקציות מתכת קלה',
        'Metal railings',
        'Steel staircases',
        'Light metal fabrication',
      ],
      ...(settings.socialLinks?.length
        ? { sameAs: settings.socialLinks.map((l) => l.url) }
        : {}),
    });
  }, [settings]);

  // Remove all managed head elements when leaving the page so other routes
  // don't inherit homepage metadata.
  useEffect(() => {
    return () => {
      document.head.querySelectorAll(`[${MANAGED}]`).forEach((n) => n.remove());
    };
  }, []);

  // --- Analytics -----------------------------------------------------------
  useEffect(() => {
    const ga = settings.gaMeasurementId?.trim() || null;
    syncScriptGroup('ga', ga && /^[A-Za-z0-9-]+$/.test(ga) ? ga : null, (append) => {
      const loader = document.createElement('script');
      loader.async = true;
      loader.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga!)}`;
      append(loader);
      const inline = document.createElement('script');
      inline.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`;
      append(inline);
    });

    const pixel = settings.fbPixelId?.trim() || null;
    syncScriptGroup('fb-pixel', pixel && /^\d+$/.test(pixel) ? pixel : null, (append) => {
      const inline = document.createElement('script');
      inline.textContent = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView');`;
      append(inline);
    });

    const custom = settings.headScripts?.trim() || null;
    syncScriptGroup('custom', custom, (append) => {
      const container = document.createElement('div');
      container.innerHTML = custom!;
      container.querySelectorAll('script').forEach((old) => {
        const s = document.createElement('script');
        for (const a of Array.from(old.attributes)) s.setAttribute(a.name, a.value);
        s.textContent = old.textContent;
        append(s);
      });
      Array.from(container.children).forEach((child) => {
        if (child.tagName !== 'SCRIPT') append(child as HTMLElement);
      });
    });
  }, [settings]);

  return null;
}
