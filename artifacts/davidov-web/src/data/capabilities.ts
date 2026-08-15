// Fallback defaults — source content migrated to DB (capabilities table).
export type CapabilityItem = { id: string; he: string; en: string; desc: string; img: string };
export const DEFAULT_CAPABILITIES: CapabilityItem[] = [
  {
    id: '01',
    he: 'הנדסה מקיפה',
    en: 'ENGINEERING',
    desc: 'תכנון הנדסי מתקדם וניהול תהליכים מתחילת הפרויקט ועד סופו',
    img: '/images/cap-engineering.jpg',
  },
  {
    id: '02',
    he: 'תכנון קונסטרוקטיבי',
    en: 'DESIGN',
    desc: 'תכנון מדויק מהשלד ועד הפרט הקטן ביותר',
    img: '/images/cap-design.jpg',
  },
  {
    id: '03',
    he: 'ייצור מתקדם',
    en: 'FABRICATION',
    desc: 'ייצור במתקנים מתקדמים ברמת גימור גבוהה',
    img: '/images/cap-fabrication.jpg',
  },
  {
    id: '04',
    he: 'לוגיסטיקה חכמה',
    en: 'LOGISTICS',
    desc: 'שילוח והובלה בזמן וביעילות מרבית',
    img: '/images/cap-logistics.jpg',
  },
  {
    id: '05',
    he: 'בקרת איכות',
    en: 'QUALITY',
    desc: 'בדיקות קפדניות בכל שלב לעמידה בתקנים מחמירים',
    img: '/images/cap-quality.jpg',
  },
  {
    id: '06',
    he: 'מסירה לשטח',
    en: 'DELIVERY',
    desc: 'אספקה מדויקת ובזמן לשטח הפרויקט',
    img: '/images/cap-delivery.jpg',
  },
  {
    id: '07',
    he: 'התקנה בטוחה',
    en: 'INSTALLATION',
    desc: 'התקנה מקצועית לפי הסטנדרטים הגבוהים ביותר',
    img: '/images/cap-installation.jpg',
  },
  {
    id: '08',
    he: 'ניהול פרויקטים',
    en: 'MANAGEMENT',
    desc: 'ליווי אישי וניהול מלא מהתכנון ועד הסיום',
    img: '/images/cap-management.jpg',
  },
];
