import React from 'react';

const CAPABILITIES = [
  {
    id: '01',
    he: 'הנדסה מקיפה',
    en: 'ENGINEERING',
    desc: 'ניהול ובקרת תהליכים מהתחלת הפרויקט ועד סופו',
    img: '/__mockup/images/IMG_0054.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M12 3L4 21H6L8 16H16L18 21H20L12 3Z"/>
        <path d="M10 11H14"/>
        <circle cx="12" cy="7" r="1"/>
      </svg>
    )
  },
  {
    id: '02',
    he: 'תכנון קונסטרוקטיבי',
    en: 'DESIGN',
    desc: 'תכנון מדויק מניל לביצוע בהתאמה מלאה לפרויקט',
    img: '/__mockup/images/IMG_0073.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <rect x="3" y="3" width="18" height="18"/>
        <path d="M3 9H21"/>
        <path d="M9 21V9"/>
        <path d="M14 9V21"/>
        <path d="M3 15H9"/>
      </svg>
    )
  },
  {
    id: '03',
    he: 'ייצור מתקדם',
    en: 'FABRICATION',
    desc: 'ייצור במתקנים מתקדמים ברמת גימור גבוהה',
    img: '/__mockup/images/IMG_0138.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M2 20H22M4 20V8L9 12V8L14 12V8L19 12V20"/>
        <circle cx="14" cy="16" r="1"/>
        <circle cx="9" cy="16" r="1"/>
      </svg>
    )
  },
  {
    id: '04',
    he: 'לוגיסטיקה חכמה',
    en: 'LOGISTICS',
    desc: 'שילוח והובלה בזמן וביעילות מרבית',
    img: '/__mockup/images/IMG_0003.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <rect x="2" y="6" width="14" height="12"/>
        <path d="M16 6H20L22 10V18H16V6Z"/>
        <circle cx="6" cy="18" r="2"/>
        <circle cx="18" cy="18" r="2"/>
        <path d="M8 18H16"/>
      </svg>
    )
  },
  {
    id: '05',
    he: 'בקרת איכות',
    en: 'QUALITY',
    desc: 'בדיקות קפדניות בכל שלב לעמידה בתקנים מחמירים',
    img: '/__mockup/images/IMG_0149.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z"/>
        <path d="M9 12L11 14L15 9"/>
      </svg>
    )
  },
  {
    id: '06',
    he: 'מסירה לשטח',
    en: 'DELIVERY',
    desc: 'אספקה מדויקת ובזמן לשטח הפרויקט',
    img: '/__mockup/images/IMG_0109.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2Z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    )
  },
  {
    id: '07',
    he: 'התקנה בטוחה',
    en: 'INSTALLATION',
    desc: 'התקנה מקצועית לפי הסטנדרטים הגבוהים ביותר',
    img: '/__mockup/images/IMG_0175.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M14.7 6.3A4 4 0 0 0 6.3 14.7L2 19L5 22L9.3 17.7A4 4 0 0 0 17.7 9.3L22 5L19 2L14.7 6.3Z"/>
        <circle cx="12" cy="12" r="1"/>
      </svg>
    )
  },
  {
    id: '08',
    he: 'ניהול פרויקטים',
    en: 'MANAGEMENT',
    desc: 'ליווי אישי וניהול מלא מהתכנון ועד הסיום',
    img: '/__mockup/images/IMG_0123.jpg',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#F5B400" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
        <rect x="6" y="2" width="12" height="20"/>
        <path d="M8 6H16"/>
        <path d="M8 10H16"/>
        <path d="M8 14H12"/>
        <path d="M15 14L15.01 14"/>
        <path d="M8 18H10"/>
      </svg>
    )
  }
];

export function DarkPhotoGrid() {
  return (
    <section className="bg-[#0A0A0A] text-[#F5F5F3] w-full" dir="rtl">
      {/* Top Metadata */}
      <div 
        className="container mx-auto px-6 md:px-12 py-5 flex items-center justify-between font-mono text-[10px] md:text-[11px] tracking-[0.2em] md:tracking-[0.3em] text-[#F5F5F3]/40 uppercase" 
        dir="ltr"
      >
        <span>UNITS 08</span>
        <span className="hidden md:block">DAVIDOV — SPEC. NO. 0248</span>
        <span dir="rtl">מחזור מלא / FULL-CYCLE</span>
      </div>

      <div className="container mx-auto px-6 md:px-12 pb-16">
        {/* Grid Container with 1px gap acting as borders */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[#1A1A1A] border border-[#1A1A1A]">
          
          {CAPABILITIES.map((cap) => (
            <div 
              key={cap.id} 
              className="relative min-h-[200px] md:min-h-[260px] p-5 md:p-7 bg-[#0A0A0A] overflow-hidden flex flex-col group cursor-default"
            >
              
              {/* Photo Background (Physical Left) */}
              <div className="absolute top-0 bottom-0 left-0 w-1/2 md:w-[45%] pointer-events-none opacity-40 transition-opacity duration-500 group-hover:opacity-70">
                <img 
                  src={cap.img} 
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(100%) brightness(0.4) contrast(1.1)' }}
                />
                {/* Gradient to fade into the black background on the physical right (which is the logical start side in RTL) */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0A0A0A]/30 to-[#0A0A0A]" />
              </div>

              {/* Accent element top-left (physical top-left) */}
              <svg className="absolute top-0 left-0 w-10 h-10 opacity-60 pointer-events-none" viewBox="0 0 40 40">
                <line x1="0" y1="12" x2="12" y2="0" stroke="#F5B400" strokeWidth="1.5" />
                <line x1="0" y1="24" x2="24" y2="0" stroke="#F5B400" strokeWidth="1.5" />
                <line x1="0" y1="36" x2="36" y2="0" stroke="#F5B400" strokeWidth="1.5" />
              </svg>

              {/* Content on the right (RTL start) */}
              <div className="relative z-10 flex flex-col h-full w-[80%] md:w-[75%]">
                <div className="font-mono text-[#F5B400] text-xl font-bold mb-4 tracking-widest">
                  {cap.id}.
                </div>
                
                <div className="mb-6 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                  {cap.icon}
                </div>
                
                <div className="mt-auto pt-6">
                  <h3 className="text-[17px] md:text-[20px] font-bold text-[#F5F5F3] mb-2 leading-tight group-hover:text-[#F5B400] transition-colors duration-300">
                    {cap.he}
                  </h3>
                  <p className="text-[12px] md:text-[13px] text-[#F5F5F3]/50 leading-relaxed max-w-[95%] group-hover:text-[#F5F5F3]/80 transition-colors duration-300">
                    {cap.desc}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
