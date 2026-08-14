import React from 'react';

const CAPABILITIES = [
  {
    id: '01',
    he: 'הנדסה מקיפה',
    en: 'ENGINEERING',
    desc: 'ניהול ובקרת תהליכים מהתחלת הפרויקט ועד סופו',
    img: '/__mockup/images/IMG_0054.jpg',
  },
  {
    id: '02',
    he: 'תכנון קונסטרוקטיבי',
    en: 'DESIGN',
    desc: 'תכנון מדויק מניל לביצוע בהתאמה מלאה לפרויקט',
    img: '/__mockup/images/IMG_0073.jpg',
  },
  {
    id: '03',
    he: 'ייצור מתקדם',
    en: 'FABRICATION',
    desc: 'ייצור במתקנים מתקדמים ברמת גימור גבוהה',
    img: '/__mockup/images/IMG_0138.jpg',
  },
  {
    id: '04',
    he: 'לוגיסטיקה חכמה',
    en: 'LOGISTICS',
    desc: 'שילוח והובלה בזמן וביעילות מרבית',
    img: '/__mockup/images/IMG_0003.jpg',
  },
  {
    id: '05',
    he: 'בקרת איכות',
    en: 'QUALITY',
    desc: 'בדיקות קפדניות בכל שלב לעמידה בתקנים מחמירים',
    img: '/__mockup/images/IMG_0149.jpg',
  },
  {
    id: '06',
    he: 'מסירה לשטח',
    en: 'DELIVERY',
    desc: 'אספקה מדויקת ובזמן לשטח הפרויקט',
    img: '/__mockup/images/IMG_0109.jpg',
  },
  {
    id: '07',
    he: 'התקנה בטוחה',
    en: 'INSTALLATION',
    desc: 'התקנה מקצועית לפי הסטנדרטים הגבוהים ביותר',
    img: '/__mockup/images/IMG_0175.jpg',
  },
  {
    id: '08',
    he: 'ניהול פרויקטים',
    en: 'MANAGEMENT',
    desc: 'ליווי אישי וניהול מלא מהתכנון ועד הסיום',
    img: '/__mockup/images/IMG_0123.jpg',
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
              className="relative min-h-[160px] md:min-h-[200px] p-5 md:p-6 bg-[#0A0A0A] overflow-hidden flex flex-col group cursor-default"
            >
              
              {/* Photo Background (Physical Left) */}
              <div className="absolute top-0 bottom-0 left-0 w-1/2 md:w-[45%] pointer-events-none opacity-60 transition-opacity duration-500 group-hover:opacity-80">
                <img 
                  src={cap.img} 
                  alt=""
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(100%) brightness(0.65) contrast(1.1)' }}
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
                <div className="font-mono text-[#F5B400] text-xl font-bold mb-3 tracking-widest">
                  {cap.id}.
                </div>
                
                <div className="mt-auto pt-4">
                  <h3 className="text-[20px] md:text-[23px] font-bold text-[#F5F5F3] mb-2 leading-tight group-hover:text-[#F5B400] transition-colors duration-300">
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
