// Field-driven configuration for the admin editors.

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'boolean'
  | 'stringlist' // string[] edited as one item per line
  | 'image' // string URL + upload button (images)
  | 'file' // string URL + upload button (pdf/images)
  | 'json'; // raw JSON textarea for structured fields

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  nullable?: boolean; // empty string → null
  hint?: string;
};

export type CollectionConfig = {
  key: string; // API collection name
  title: string;
  listTitle: (row: Record<string, unknown>) => string;
  fields: Field[];
  hasPublished?: string; // name of the publish flag column
  canDelete?: boolean;
};

const publishedField = (name = 'published'): Field => ({ name, label: 'מפורסם', type: 'boolean' });

export const collections: CollectionConfig[] = [
  {
    key: 'capabilities',
    title: 'תחומי פעילות (Capabilities)',
    listTitle: (r) => String(r.title ?? ''),
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'labelEn', label: 'תווית באנגלית', type: 'text', required: true },
      { name: 'shortDescription', label: 'תיאור קצר', type: 'textarea', required: true },
      { name: 'image', label: 'תמונה', type: 'image', nullable: true },
      publishedField(),
    ],
  },
  {
    key: 'advantages',
    title: 'יתרונות (Advantages)',
    listTitle: (r) => String(r.title ?? ''),
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'number', label: 'מספר (למשל 01)', type: 'text', nullable: true },
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'intro', label: 'תקציר', type: 'textarea', required: true },
      { name: 'paragraphs', label: 'פסקאות (שורה לכל פסקה)', type: 'stringlist' },
      { name: 'bullets', label: 'נקודות (שורה לכל נקודה)', type: 'stringlist' },
      { name: 'closing', label: 'משפט סיום', type: 'textarea', nullable: true },
      publishedField(),
    ],
  },
  {
    key: 'lifecycle-steps',
    title: 'מחזור חיי פרויקט (Lifecycle)',
    listTitle: (r) => `${r.labelHe ?? ''} — ${r.labelEn ?? ''}`,
    hasPublished: 'isVisible',
    canDelete: true,
    fields: [
      { name: 'labelHe', label: 'כותרת בעברית', type: 'text', required: true },
      { name: 'labelEn', label: 'כותרת באנגלית', type: 'text', required: true },
      { name: 'paragraphs', label: 'פסקאות (שורה לכל פסקה)', type: 'stringlist' },
      { name: 'bullets', label: 'נקודות (שורה לכל נקודה)', type: 'stringlist' },
      { name: 'closing', label: 'משפט סיום', type: 'textarea', nullable: true },
      { name: 'isVisible', label: 'מפורסם', type: 'boolean' },
    ],
  },
  {
    key: 'core-domains',
    title: 'תחומי ליבה (Core Domains)',
    listTitle: (r) => String(r.title ?? ''),
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'subtitle', label: 'כותרת משנה', type: 'text', nullable: true },
      { name: 'description', label: 'תיאור', type: 'textarea', required: true },
      { name: 'emphasis', label: 'הדגשה', type: 'textarea', nullable: true },
      { name: 'accentLabel', label: 'תווית (EN)', type: 'text', required: true },
      { name: 'image', label: 'תמונה', type: 'image', nullable: true },
      { name: 'statistics', label: 'סטטיסטיקות (JSON)', type: 'json', hint: '[{"value":"5","label":"..."}]' },
      publishedField(),
    ],
  },
  {
    key: 'capability-stats',
    title: 'נתונים מספריים (Statistics)',
    listTitle: (r) => `${r.number ?? ''} — ${r.title ?? ''}`,
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'number', label: 'מספר', type: 'text', required: true },
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'description', label: 'תיאור', type: 'textarea', required: true },
      { name: 'shortLabel', label: 'תווית קצרה', type: 'text', nullable: true },
      publishedField(),
    ],
  },
  {
    key: 'product-journey',
    title: 'מהשרטוט למוצר (Journey)',
    listTitle: (r) => `${r.stage ?? ''} — ${r.title ?? ''}`,
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'stage', label: 'שלב (drawing / 3d / production / finished)', type: 'text', required: true },
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'description', label: 'תיאור', type: 'textarea', required: true },
      { name: 'image', label: 'תמונה', type: 'image', nullable: true },
      { name: 'technicalFile', label: 'קובץ טכני', type: 'file', nullable: true },
      publishedField(),
    ],
  },
  {
    key: 'lead-project-types',
    title: 'סוגי פרויקט בטופס (CTA)',
    listTitle: (r) => String(r.label ?? ''),
    hasPublished: 'published',
    canDelete: true,
    fields: [{ name: 'label', label: 'תווית', type: 'text', required: true }, publishedField()],
  },
  {
    key: 'projects',
    title: 'פרויקטים',
    listTitle: (r) => `${r.title ?? ''} (${r.slug ?? ''})`,
    hasPublished: 'published',
    canDelete: true,
    fields: [
      { name: 'title', label: 'שם הפרויקט', type: 'text', required: true },
      { name: 'slug', label: 'Slug (אנגלית, מקפים)', type: 'text', required: true },
      { name: 'category', label: 'סוג העבודה', type: 'text', required: true },
      { name: 'projectType', label: 'סוג מבנה', type: 'text', nullable: true },
      { name: 'location', label: 'מיקום', type: 'text', nullable: true },
      { name: 'year', label: 'שנה', type: 'number', nullable: true },
      { name: 'shortDescription', label: 'תיאור קצר', type: 'textarea', nullable: true },
      { name: 'description', label: 'תיאור מלא', type: 'textarea', nullable: true },
      { name: 'coverImage', label: 'תמונה ראשית', type: 'image', nullable: true },
      { name: 'gallery', label: 'גלריה (URL בכל שורה)', type: 'stringlist' },
      {
        name: 'technicalDrawings',
        label: 'שרטוטים טכניים (JSON)',
        type: 'json',
        hint: '[{"title":"...","url":"/api/media/...","type":"pdf","preview":"..."}]',
      },
      { name: 'scope', label: 'היקף', type: 'text', nullable: true },
      { name: 'featured', label: 'מודגש (Featured)', type: 'boolean' },
      publishedField(),
    ],
  },
];

export type SingletonConfig = { key: string; title: string; fields: Field[] };

export const singletons: SingletonConfig[] = [
  {
    key: 'hero',
    title: 'Hero',
    fields: [
      { name: 'eyebrow', label: 'Eyebrow (שורה עליונה)', type: 'text', nullable: true },
      { name: 'headline', label: 'כותרת ראשית', type: 'textarea', required: true },
      { name: 'subheadline', label: 'כותרת משנה', type: 'textarea', required: true },
      { name: 'primaryCtaLabel', label: 'כפתור ראשי — טקסט', type: 'text', required: true },
      { name: 'primaryCtaLink', label: 'כפתור ראשי — קישור', type: 'text', nullable: true },
      { name: 'secondaryCtaLabel', label: 'כפתור משני — טקסט', type: 'text', required: true },
      { name: 'secondaryCtaLink', label: 'כפתור משני — קישור', type: 'text', nullable: true },
      { name: 'backgroundImage', label: 'תמונת רקע', type: 'image', nullable: true },
      { name: 'projectBadge', label: 'תג פרויקט (EN)', type: 'text', nullable: true },
      { name: 'statusIndicators', label: 'אינדיקטורים (JSON)', type: 'json' },
      { name: 'published', label: 'מפורסם', type: 'boolean' },
    ],
  },
  {
    key: 'positioning',
    title: 'Positioning',
    fields: [
      { name: 'headline', label: 'כותרת', type: 'textarea', required: true },
      { name: 'subheadline', label: 'כותרת משנה', type: 'textarea', required: true },
      { name: 'tagline', label: 'Tagline', type: 'text', required: true },
      { name: 'description', label: 'תיאור', type: 'textarea', nullable: true },
      { name: 'image', label: 'תמונה', type: 'image', nullable: true },
      { name: 'ctaLabel', label: 'CTA — טקסט', type: 'text', nullable: true },
      { name: 'ctaLink', label: 'CTA — קישור', type: 'text', nullable: true },
    ],
  },
];

// Settings is split into thematic groups, all stored in site_settings.
export const settingsGroups: { key: string; title: string; fields: Field[] }[] = [
  {
    key: 'contact',
    title: 'פרטי קשר',
    fields: [
      { name: 'companyName', label: 'שם החברה', type: 'text', required: true },
      { name: 'companyTagline', label: 'Tagline', type: 'text', required: true },
      { name: 'phone', label: 'טלפון', type: 'text', required: true },
      { name: 'whatsapp', label: 'WhatsApp', type: 'text', nullable: true },
      { name: 'email', label: 'אימייל', type: 'text', required: true },
      { name: 'address', label: 'כתובת', type: 'text', nullable: true },
      { name: 'workingHours', label: 'שעות פעילות', type: 'text', nullable: true },
    ],
  },
  {
    key: 'cta',
    title: 'CTA / טופס פנייה',
    fields: [
      { name: 'ctaHeadline', label: 'כותרת', type: 'textarea', nullable: true },
      { name: 'ctaDescription', label: 'תיאור', type: 'textarea', nullable: true },
      { name: 'ctaButtonText', label: 'טקסט כפתור', type: 'text', nullable: true },
      { name: 'ctaSuccessMessage', label: 'הודעת הצלחה', type: 'textarea', nullable: true },
      { name: 'ctaBackgroundImage', label: 'תמונת רקע', type: 'image', nullable: true },
    ],
  },
  {
    key: 'footer',
    title: 'Footer',
    fields: [
      { name: 'footerDescription', label: 'תיאור קצר', type: 'textarea', nullable: true },
      { name: 'copyrightText', label: 'טקסט זכויות יוצרים', type: 'text', nullable: true },
      { name: 'socialLinks', label: 'רשתות חברתיות (JSON)', type: 'json', hint: '[{"label":"Instagram","url":"https://..."}]' },
      { name: 'showSocialLinks', label: 'להציג רשתות חברתיות', type: 'boolean' },
      { name: 'showPrivacyPolicy', label: 'להציג מדיניות פרטיות', type: 'boolean' },
      { name: 'showTerms', label: 'להציג תנאי שימוש', type: 'boolean' },
    ],
  },
  {
    key: 'site',
    title: 'הגדרות אתר',
    fields: [
      { name: 'logoUrl', label: 'לוגו', type: 'image', nullable: true },
      { name: 'preloaderLabel', label: 'טקסט Preloader', type: 'text', nullable: true },
    ],
  },
];
