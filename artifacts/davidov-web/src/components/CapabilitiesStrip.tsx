import { motion } from 'framer-motion';
import './CapabilitiesStrip.css';

const CAPABILITIES = [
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

function Card({ cap, index }: { cap: typeof CAPABILITIES[number]; index: number }) {
  return (
    <motion.div
      className="caps-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 4) * 0.1 + Math.floor(index / 4) * 0.2,
      }}
    >
      {/* ── Content (right in RTL) ── */}
      <div className="caps-content">
        <div className="caps-number">
          <span className="caps-number-yellow">{cap.id}</span>.
        </div>

        {/* Push title/desc to bottom */}
        <div style={{ flex: 1, minHeight: 60 }} />

        <div>
          <div className="caps-title">{cap.he}</div>
          <div className="caps-en">{cap.en}</div>
          <div className="caps-desc">{cap.desc}</div>
        </div>
      </div>

      {/* ── Photo (left in RTL) ── */}
      <div className="caps-photo">
        <div className="caps-dots" />
        <div className="caps-diag" />
        <img src={cap.img} alt="" aria-hidden="true" />
        <div className="caps-photo-gradient" />
        <div className="caps-triangle" />
      </div>
    </motion.div>
  );
}

export function CapabilitiesStrip() {
  return (
    <section className="caps-section">
      {/* Metadata */}
      <div className="caps-meta">
        <span>UNITS 08</span>
        <span>DAVIDOV — SPEC. NO. 0248</span>
        <span>FULL-CYCLE / מחזור מלא</span>
      </div>

      {/* 4 × 2 grid */}
      <div className="caps-grid">
        {CAPABILITIES.map((cap, i) => (
          <Card key={cap.id} cap={cap} index={i} />
        ))}
      </div>
    </section>
  );
}
