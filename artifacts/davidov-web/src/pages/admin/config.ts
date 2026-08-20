// Field-driven configuration for the admin editors.

export type FieldType =
  | 'text'
  | 'textarea'
  | 'number'
  | 'boolean'
  | 'stringlist' // string[] edited as one item per line
  | 'image' // string URL + upload button (images)
  | 'imagelist' // string[] of image URLs, upload + remove + reorder per item
  | 'drawinglist' // technical drawings: {title,url,type,preview}[] with uploads
  | 'file' // string URL + upload button (pdf/images)
  | 'pairlist' // array of two-key objects edited as rows of two inputs
  | 'json'; // raw JSON textarea for structured fields

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  nullable?: boolean; // empty string → null
  hint?: string;
  // For type 'pairlist': the two object keys and their user-facing labels.
  pairs?: { keys: [string, string]; labels: [string, string]; placeholders?: [string, string] };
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
      {
        name: 'statistics',
        label: 'נתונים מספריים',
        type: 'pairlist',
        pairs: { keys: ['value', 'label'], labels: ['ערך', 'תיאור'], placeholders: ['למשל: 120+', 'למשל: פרויקטים שהושלמו'] },
      },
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
      { name: 'stage', label: 'שלב', type: 'text', required: true, hint: 'ערך טכני שקובע את האייקון — אחד מ: drawing, 3d, production, finished. לא לשנות בפריטים קיימים' },
      { name: 'title', label: 'כותרת', type: 'text', required: true },
      { name: 'description', label: 'תיאור', type: 'textarea', required: true },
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
      { name: 'slug', label: 'מזהה באנגלית (Slug)', type: 'text', required: true, hint: 'אותיות אנגליות קטנות ומקפים בלבד, למשל: penthouse-tlv. חייב להיות ייחודי' },
      { name: 'category', label: 'סוג העבודה', type: 'text', required: true },
      { name: 'projectType', label: 'סוג מבנה', type: 'text', nullable: true },
      { name: 'location', label: 'מיקום', type: 'text', nullable: true },
      { name: 'year', label: 'שנה', type: 'number', nullable: true },
      { name: 'shortDescription', label: 'תיאור קצר', type: 'textarea', nullable: true },
      { name: 'description', label: 'תיאור מלא', type: 'textarea', nullable: true },
      { name: 'coverImage', label: 'תמונה ראשית', type: 'image', nullable: true, hint: 'לא חובה — אם ריק, הכרטיס ישתמש בתמונה הראשונה מהגלריה או בתצוגה המקדימה של השרטוט הראשון' },
      { name: 'gallery', label: 'גלריית תמונות', type: 'imagelist' },
      {
        name: 'technicalDrawings',
        label: 'שרטוטים טכניים',
        type: 'drawinglist',
        hint: 'העלו PDF או תמונה — תצוגה מקדימה ל-PDF נוצרת אוטומטית',
      },
      { name: 'scope', label: 'היקף', type: 'text', nullable: true },
      { name: 'featured', label: 'מודגש (Featured)', type: 'boolean' },
      { name: 'drawingsFirst', label: 'שרטוטים כמדיה ראשית (בכרטיס ובעמוד הפרויקט)', type: 'boolean' },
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
      { name: 'headline', label: 'כותרת ראשית', type: 'textarea', required: true },
      { name: 'subheadline', label: 'כותרת משנה', type: 'textarea', required: true },
      { name: 'primaryCtaLabel', label: 'כפתור ראשי — טקסט', type: 'text', required: true },
      { name: 'primaryCtaLink', label: 'כפתור ראשי — קישור', type: 'text', nullable: true },
      { name: 'slideImages', label: 'תמונות רקע (מצגת)', type: 'imagelist', hint: 'התמונות מתחלפות אוטומטית כל 6 שניות. אם הרשימה ריקה — יוצגו תמונות ברירת המחדל' },
    ],
  },
  {
    key: 'positioning',
    title: 'Positioning',
    fields: [
      { name: 'headline', label: 'כותרת', type: 'textarea', required: true },
      { name: 'subheadline', label: 'כותרת משנה', type: 'textarea', required: true },
      { name: 'tagline', label: 'Tagline', type: 'text', required: true },
      { name: 'autoRotate', label: 'החלפה אוטומטית של התמונות', type: 'boolean', hint: 'התמונות מתחלפות כל 2.8 שניות. ניתן עדיין לדפדף ידנית.' },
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
    ],
  },
  {
    key: 'footer',
    title: 'Footer',
    fields: [
      { name: 'footerDescription', label: 'תיאור קצר', type: 'textarea', nullable: true },
      { name: 'copyrightText', label: 'טקסט זכויות יוצרים', type: 'text', nullable: true },
      {
        name: 'socialLinks',
        label: 'רשתות חברתיות',
        type: 'pairlist',
        pairs: { keys: ['label', 'url'], labels: ['שם', 'קישור'], placeholders: ['Instagram', 'https://instagram.com/...'] },
      },
      { name: 'showSocialLinks', label: 'להציג רשתות חברתיות', type: 'boolean' },
    ],
  },
  {
    key: 'seo',
    title: 'SEO / קידום',
    fields: [
      { name: 'seoTitle', label: 'כותרת האתר (Title)', type: 'text', nullable: true, hint: 'מוצג בגוגל ובכרטיסיית הדפדפן. מומלץ עד 60 תווים' },
      { name: 'seoDescription', label: 'תיאור האתר (Description)', type: 'textarea', nullable: true, hint: 'מוצג בתוצאות חיפוש. מומלץ עד 155 תווים' },
      { name: 'seoKeywords', label: 'מילות מפתח', type: 'text', nullable: true, hint: 'מופרדות בפסיקים' },
      { name: 'seoOgImage', label: 'תמונת שיתוף (OG Image)', type: 'image', nullable: true, hint: 'מוצגת בשיתוף בוואטסאפ / פייסבוק. מומלץ 1200×630' },
      { name: 'seoSiteUrl', label: 'כתובת האתר המלאה', type: 'text', nullable: true, hint: 'למשל https://davidov-k.co.il — משמש ל-canonical ולנתונים מובנים' },
    ],
  },
  {
    key: 'analytics',
    title: 'אנליטיקס ומעקב',
    fields: [
      { name: 'gaMeasurementId', label: 'Google Analytics ID', type: 'text', nullable: true, hint: 'למשל G-XXXXXXXXXX' },
      { name: 'fbPixelId', label: 'Facebook Pixel ID', type: 'text', nullable: true },
      { name: 'headScripts', label: 'קוד מעקב נוסף (HTML)', type: 'textarea', nullable: true, hint: 'קוד סקריפט מלא של כל שירות אחר — יוזרק ל-<head>' },
    ],
  },
  {
    key: 'leads-webhook',
    title: 'וובהוק לפניות',
    fields: [
      { name: 'leadWebhookEnabled', label: 'שליחת פניות לוובהוק פעילה', type: 'boolean' },
      {
        name: 'leadWebhookUrl',
        label: 'כתובת הוובהוק (URL)',
        type: 'text',
        nullable: true,
        hint: 'כל פנייה חדשה תישלח לכתובת זו כבקשת POST עם פרטי הפנייה (JSON). למשל: חיבור ל-Zapier / Make / מערכת CRM',
      },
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
