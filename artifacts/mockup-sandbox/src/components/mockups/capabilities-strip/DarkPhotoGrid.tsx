import React from 'react';

const CAPABILITIES = [
  {
    id: '01',
    he: 'הנדסה מקיפה',
    en: 'ENGINEERING',
    desc: 'ניהול ובקרת תהליכים מהתחלת הפרויקט ועד סופו',
    img: '/__mockup/images/cap-engineering.jpg',
  },
  {
    id: '02',
    he: 'תכנון קונסטרוקטיבי',
    en: 'DESIGN',
    desc: 'תכנון מדויק מהשלד ועד הפרט הקטן',
    img: '/__mockup/images/cap-design.jpg',
  },
  {
    id: '03',
    he: 'ייצור מתקדם',
    en: 'FABRICATION',
    desc: 'ייצור במתקנים מתקדמים ברמת גימור גבוהה',
    img: '/__mockup/images/cap-fabrication.jpg',
  },
  {
    id: '04',
    he: 'לוגיסטיקה חכמה',
    en: 'LOGISTICS',
    desc: 'שילוח והובלה בזמן וביעילות מרבית',
    img: '/__mockup/images/cap-logistics.jpg',
  },
  {
    id: '05',
    he: 'בקרת איכות',
    en: 'QUALITY',
    desc: 'בדיקות קפדניות בכל שלב לעמידה בתקנים מחמירים',
    img: '/__mockup/images/cap-quality.jpg',
  },
  {
    id: '06',
    he: 'מסירה לשטח',
    en: 'DELIVERY',
    desc: 'אספקה מדויקת ובזמן לשטח הפרויקט',
    img: '/__mockup/images/cap-delivery.jpg',
  },
  {
    id: '07',
    he: 'התקנה בטוחה',
    en: 'INSTALLATION',
    desc: 'התקנה מקצועית לפי הסטנדרטים הגבוהים ביותר',
    img: '/__mockup/images/cap-installation.jpg',
  },
  {
    id: '08',
    he: 'ניהול פרויקטים',
    en: 'MANAGEMENT',
    desc: 'ליווי אישי וניהול מלא מהתכנון ועד הסיום',
    img: '/__mockup/images/cap-management.jpg',
  },
];

export function DarkPhotoGrid() {
  return (
    <section className="bg-[#0A0A0A] w-full">
      {/* Metadata row */}
      <div className="px-6 md:px-12 py-5 flex items-center justify-between font-mono text-[10px] tracking-[0.28em] text-[#F5F5F3]/38 uppercase border-b border-[#1e1e1e]">
        <span>UNITS 08</span>
        <span className="hidden md:block">DAVIDOV — SPEC. NO. 0248</span>
        <span>FULL-CYCLE / מחזור מלא</span>
      </div>

      {/* 4 × 2 grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-[#1e1e1e]">
        {CAPABILITIES.map((cap) => (
          <Card key={cap.id} cap={cap} />
        ))}
      </div>
    </section>
  );
}

function Card({ cap }: { cap: typeof CAPABILITIES[number] }) {
  return (
    <div className="relative overflow-hidden border-r border-b border-[#1e1e1e] last:border-r-0 group"
         style={{ minHeight: 230 }}>

      {/* ── PHOTO: full-card background ── */}
      <img
        src={cap.img}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'grayscale(85%) brightness(0.55) contrast(1.1)' }}
      />

      {/*
        ── GRADIENT: covers left ~60% with near-black so text is legible.
           Right ~40% lets the photo show through clearly.
           Direction: to right = dark-left → transparent-right
      ──*/}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to left, #0A0A0A 0%, #0A0A0A 42%, rgba(10,10,10,0.82) 56%, rgba(10,10,10,0.30) 72%, transparent 100%)',
        }}
      />

      {/*
        ── YELLOW DIAGONAL ACCENT LINES
           Positioned at the junction of text area and photo (right edge of text zone)
      ──*/}
      <svg
        className="absolute pointer-events-none"
        style={{ top: 0, left: '38%', width: 48, height: 48, opacity: 0.72 }}
        viewBox="0 0 48 48"
      >
        <line x1="0" y1="14" x2="14" y2="0" stroke="#F5B400" strokeWidth="1.8" />
        <line x1="0" y1="28" x2="28" y2="0" stroke="#F5B400" strokeWidth="1.8" />
        <line x1="0" y1="42" x2="42" y2="0" stroke="#F5B400" strokeWidth="1.8" />
      </svg>

      {/*
        ── TEXT CONTENT
           LTR card layout; Hebrew text uses dir=rtl internally.
           Width ~60% covers the dark gradient zone.
      ──*/}
      <div
        className="relative z-10 flex flex-col h-full p-5 md:p-[22px]"
        style={{ minHeight: 230 }}
        dir="rtl"
      >
        {/* Number */}
        <span
          className="font-mono font-bold text-[#F5B400] leading-none tracking-wider"
          style={{ fontSize: 22 }}
        >
          {cap.id}.
        </span>

        {/* Push title+desc to bottom */}
        <div className="flex-1" />

        {/* Title */}
        <h3
          className="font-black text-[#F5F5F3] leading-snug mb-[6px] group-hover:text-[#F5B400] transition-colors duration-300"
          style={{ fontSize: 20 }}
        >
          {cap.he}
        </h3>

        {/* EN label */}
        <span
          className="font-mono text-[#F5F5F3]/38 tracking-[0.2em] uppercase mb-[6px]"
          style={{ fontSize: 10 }}
          dir="ltr"
        >
          {cap.en}
        </span>

        {/* Description */}
        <p
          className="text-[#F5F5F3]/55 leading-relaxed group-hover:text-[#F5F5F3]/80 transition-colors duration-300"
          style={{ fontSize: 12, maxWidth: '90%' }}
        >
          {cap.desc}
        </p>
      </div>
    </div>
  );
}
