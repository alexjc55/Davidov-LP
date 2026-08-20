import { HeroContent, PositioningContent, LifecycleStep, SiteSettings } from "@workspace/api-client-react";

export const defaultSiteSettings: SiteSettings = {
  companyName: "DAVIDOV & CO LTD",
  companyTagline: "ENGINEERING METAL PROJECTS",
  phone: "050-8924-601",
  email: "info@davidov-k.co.il",
  address: "Israel",
  logoUrl: null,
  whatsapp: null,
  workingHours: null,
  footerDescription: null,
  copyrightText: null,
  socialLinks: [],
  showPrivacyPolicy: false,
  showTerms: false,
  showSocialLinks: false,
  preloaderLabel: null,
  ctaHeadline: null,
  ctaDescription: null,
  ctaButtonText: null,
  ctaSuccessMessage: null,
  ctaBackgroundImage: null,
  seoTitle: 'DAVIDOV & CO LTD — עבודות מתכת קלה: מעקות, מדרגות ומרפסות',
  seoDescription:
    'DAVIDOV & CO LTD — חברת הנדסה וייצור עבודות מתכת קלה: מעקות, גרמי מדרגות, מרפסות ופרגולות. תכנון, ייצור והתקנה תחת קורת גג אחת.',
  seoOgImage: null,
  seoSiteUrl: null,
  seoKeywords: null,
  gaMeasurementId: null,
  fbPixelId: null,
  headScripts: null,
};

export const defaultHeroContent: HeroContent = {
  headline: "הנדסה. ייצור. ניהול.",
  subheadline: "הכול תחת קורת גג אחת.",
  primaryCtaLabel: "בואו נדבר על הפרויקט",
  secondaryCtaLabel: "הכירו את שיטת העבודה שלנו",
  projectBadge: "PROJECT 0248",
  statusIndicators: [
    { stage: "ENGINEERING", status: "APPROVED", isActive: false },
    { stage: "PRODUCTION", status: "IN PROGRESS", isActive: true },
    { stage: "INSTALLATION", status: "SCHEDULED", isActive: false },
  ]
};

export const defaultPositioningContent: PositioningContent = {
  headline: "לא רק ספק מתכת.",
  subheadline: "שותף הנדסי שמנהל את הפרויקט מקצה לקצה.",
  tagline: "מערכת אחת. צוות אחד. אחריות אחת.",
  autoRotate: true
};

export const defaultLifecycleSteps: LifecycleStep[] = [
  { id: 1, key: "crm", labelHe: "קליטת פרויקט", labelEn: "CRM", order: 1, description: "מערכת ניהול לקוחות חכמה לקליטת דרישות הפרויקט והגדרת יעדים.", paragraphs: [], bullets: [], closing: null },
  { id: 2, key: "ai", labelHe: "סיוע דיגיטלי", labelEn: "AI", order: 2, description: "סוכן AI מסייע בעיבוד מידע, הכנת מסמכים, מעקב משימות ואוטומציה של תהליכי עבודה שוטפים.", paragraphs: [], bullets: [], closing: null },
  { id: 3, key: "pm", labelHe: "ניהול פרויקט", labelEn: "ERP", order: 3, description: "הקצאת משאבים ולוחות זמנים דרך מערכת ה-ERP המרכזית.", paragraphs: [], bullets: [], closing: null },
  { id: 4, key: "measure", labelHe: "מדידות", labelEn: "MEASUREMENTS", order: 4, description: "מדידות שטח מדויקות באמצעות לייזר טרקר וטכנולוגיות סריקה.", paragraphs: [], bullets: [], closing: null },
  { id: 5, key: "engineering", labelHe: "הנדסה", labelEn: "ENGINEERING", order: 5, description: "תכנון קונסטרוקטיבי ואישור מהנדס מוסמך בהתאם לתקן.", paragraphs: [], bullets: [], closing: null },
  { id: 6, key: "3d", labelHe: "מידול תלת מימד", labelEn: "3D MODELING", order: 6, description: "הכנת תוכניות ייצור מפורטות ב-SOLIDWORKS ו-AutoCAD.", paragraphs: [], bullets: [], closing: null },
  { id: 7, key: "production", labelHe: "ייצור", labelEn: "PRODUCTION", order: 7, description: "חיתוך, כיפוף, ריתוך והרכבה במפעל תוך שימוש במכונות CNC.", paragraphs: [], bullets: [], closing: null },
  { id: 8, key: "qc", labelHe: "בקרת איכות", labelEn: "QUALITY CONTROL", order: 8, description: "בדיקות אל-הרס, מדידות חוזרות ובקרת איכות מקיפה.", paragraphs: [], bullets: [], closing: null },
  { id: 9, key: "logistics", labelHe: "לוגיסטיקה", labelEn: "LOGISTICS", order: 9, description: "שינוע בטוח של רכיבי הפרויקט לאתר הלקוח.", paragraphs: [], bullets: [], closing: null },
  { id: 10, key: "installation", labelHe: "התקנה", labelEn: "INSTALLATION", order: 10, description: "התקנה בשטח על ידי צוותים מקצועיים תוך הקפדה על בטיחות.", paragraphs: [], bullets: [], closing: null },
  { id: 11, key: "delivery", labelHe: "מסירה", labelEn: "DELIVERY", order: 11, description: "מסירה סופית של הפרויקט ללקוח עם תיק מתקן מלא.", paragraphs: [], bullets: [], closing: null },
];
