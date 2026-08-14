import { HeroContent, PositioningContent, LifecycleStep, SiteSettings } from "@workspace/api-client-react";

export const defaultSiteSettings: SiteSettings = {
  companyName: "DAVIDOV & CO LTD",
  companyTagline: "ENGINEERING METAL PROJECTS",
  phone: "+972-00-000-0000",
  email: "office@davidov.co.il",
  address: "Israel",
  logoUrl: null,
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
  tagline: "מערכת אחת. צוות אחד. אחריות אחת."
};

export const defaultLifecycleSteps: LifecycleStep[] = [
  { id: 1, key: "crm", labelHe: "קליטת פרויקט", labelEn: "CRM", order: 1, description: "מערכת ניהול לקוחות חכמה לקליטת דרישות הפרויקט והגדרת יעדים." },
  { id: 2, key: "ai", labelHe: "סיוע דיגיטלי", labelEn: "AI", order: 2, description: "סוכן AI מסייע בעיבוד מידע, הכנת מסמכים, מעקב משימות ואוטומציה של תהליכי עבודה שוטפים." },
  { id: 3, key: "pm", labelHe: "ניהול פרויקט", labelEn: "ERP", order: 3, description: "הקצאת משאבים ולוחות זמנים דרך מערכת ה-ERP המרכזית." },
  { id: 4, key: "measure", labelHe: "מדידות", labelEn: "MEASUREMENTS", order: 4, description: "מדידות שטח מדויקות באמצעות לייזר טרקר וטכנולוגיות סריקה." },
  { id: 5, key: "engineering", labelHe: "הנדסה", labelEn: "ENGINEERING", order: 5, description: "תכנון קונסטרוקטיבי ואישור מהנדס מוסמך בהתאם לתקן." },
  { id: 6, key: "3d", labelHe: "מידול תלת מימד", labelEn: "3D MODELING", order: 6, description: "הכנת תוכניות ייצור מפורטות ב-SOLIDWORKS ו-AutoCAD." },
  { id: 7, key: "production", labelHe: "ייצור", labelEn: "PRODUCTION", order: 7, description: "חיתוך, כיפוף, ריתוך והרכבה במפעל תוך שימוש במכונות CNC." },
  { id: 8, key: "qc", labelHe: "בקרת איכות", labelEn: "QUALITY CONTROL", order: 8, description: "בדיקות אל-הרס, מדידות חוזרות ובקרת איכות מקיפה." },
  { id: 9, key: "logistics", labelHe: "לוגיסטיקה", labelEn: "LOGISTICS", order: 9, description: "שינוע בטוח של רכיבי הפרויקט לאתר הלקוח." },
  { id: 10, key: "installation", labelHe: "התקנה", labelEn: "INSTALLATION", order: 10, description: "התקנה בשטח על ידי צוותים מקצועיים תוך הקפדה על בטיחות." },
  { id: 11, key: "delivery", labelHe: "מסירה", labelEn: "DELIVERY", order: 11, description: "מסירה סופית של הפרויקט ללקוח עם תיק מתקן מלא." },
];
