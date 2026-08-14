/**
 * DarkPhotoGrid — mirrored from HTML reference:
 * Photo LEFT (42%) | Content RIGHT (58%)
 * Card direction: rtl so first DOM column (content) lands on the right.
 */

const CAPABILITIES = [
  {
    id: '01',
    he: 'הנדסה מקיפה',
    en: 'ENGINEERING',
    desc: 'תכנון הנדסי מתקדם וניהול תהליכים מתחילת הפרויקט ועד סופו',
    img: '/__mockup/images/cap-engineering.jpg',
  },
  {
    id: '02',
    he: 'תכנון קונסטרוקטיבי',
    en: 'DESIGN',
    desc: 'תכנון מדויק מהשלד ועד הפרט הקטן ביותר',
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

/* ─── single card ─── */
function ServiceCard({ cap }: { cap: typeof CAPABILITIES[number] }) {
  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#111415',
        border: '1px solid rgba(255,255,255,0.10)',
        display: 'grid',
        /* RTL card: column-1 (content) → right, column-2 (photo) → left */
        gridTemplateColumns: '58% 42%',
        direction: 'rtl',
        height: 240,
      }}
      className="group"
    >
      {/* ── CONTENT (right side in RTL) ── */}
      <div
        style={{
          position: 'relative',
          padding: '26px 28px',
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 3,
        }}
      >
        {/* Large outline number — absolute, outer-right corner of content zone */}
        <div
          style={{
            position: 'absolute',
            top: 18,
            right: 22,
            fontSize: 52,
            lineHeight: 1,
            fontWeight: 700,
            letterSpacing: -3,
            fontFamily: 'monospace',
            color: 'transparent',
            WebkitTextStroke: '1px rgba(255,255,255,0.5)',
          }}
        >
          <span style={{ color: '#F5B400', WebkitTextStroke: 0 }}>{cap.id}</span>
          <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.5)' }}>.</span>
        </div>

        {/* Spacer so title/desc settle to the bottom */}
        <div style={{ flex: 1, minHeight: 68 }} />

        {/* Title + description */}
        <div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              lineHeight: 1.15,
              color: '#F5F5F3',
              marginBottom: 8,
              transition: 'color .3s',
            }}
            className="group-hover:text-[#F5B400]"
          >
            {cap.he}
          </div>
          <div
            style={{
              fontSize: 11,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(245,245,243,0.38)',
              fontFamily: 'monospace',
              marginBottom: 8,
              direction: 'ltr',
              textAlign: 'right',
            }}
          >
            {cap.en}
          </div>
          <div
            style={{
              fontSize: 13,
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.52)',
              maxWidth: 220,
              transition: 'color .3s',
            }}
            className="group-hover:!text-[rgba(255,255,255,0.78)]"
          >
            {cap.desc}
          </div>
        </div>

        {/* Arrow button — bottom-left of content zone (inner edge, near photo) */}
        <div
          style={{
            position: 'absolute',
            bottom: 22,
            left: 24,
            width: 34,
            height: 34,
            border: '1px solid #F5B400',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#F5B400',
            fontSize: 16,
            transition: 'all .3s ease',
          }}
          className="group-hover:bg-[#F5B400] group-hover:text-[#111]"
        >
          →
        </div>
      </div>

      {/* ── PHOTO (left side in RTL) ── */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          direction: 'ltr',
        }}
      >
        {/* Dot grid — top-left of photo */}
        <div
          style={{
            position: 'absolute',
            left: 18,
            top: 18,
            width: 50,
            height: 50,
            backgroundImage: 'radial-gradient(#F5B400 1.5px, transparent 1.5px)',
            backgroundSize: '9px 9px',
            opacity: 0.65,
            zIndex: 4,
          }}
        />

        {/* Diagonal yellow line */}
        <div
          style={{
            position: 'absolute',
            right: -12,
            top: 28,
            width: 90,
            height: 2,
            background: '#F5B400',
            transform: 'rotate(-55deg)',
            zIndex: 4,
          }}
        />

        {/* Photo */}
        <img
          src={cap.img}
          alt=""
          aria-hidden="true"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'grayscale(100%) contrast(1.15) brightness(0.65)',
            transition: 'transform .6s ease',
            display: 'block',
          }}
          className="group-hover:scale-105"
        />

        {/* Gradient: dark on RIGHT (junction with content), fades left */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            background:
              'linear-gradient(270deg, #111415 0%, rgba(17,20,21,0.55) 15%, rgba(17,20,21,0.05) 50%, rgba(0,0,0,0.15) 100%)',
          }}
        />

        {/* Yellow triangle — bottom-left corner (mirrored from reference) */}
        <div
          style={{
            position: 'absolute',
            left: -22,
            bottom: -32,
            width: 80,
            height: 80,
            background: '#F5B400',
            clipPath: 'polygon(0 0, 0 100%, 100% 100%)',
            zIndex: 3,
          }}
        />
      </div>
    </div>
  );
}

/* ─── 4 × 2 grid wrapper ─── */
export function DarkPhotoGrid() {
  return (
    <section style={{ background: '#0b0d0e', color: '#fff', width: '100%' }}>
      {/* Metadata row */}
      <div
        style={{
          padding: '18px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'monospace',
          fontSize: 10,
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'rgba(245,245,243,0.36)',
          borderBottom: '1px solid #1e1e1e',
        }}
      >
        <span>UNITS 08</span>
        <span>DAVIDOV — SPEC. NO. 0248</span>
        <span>FULL-CYCLE / מחזור מלא</span>
      </div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}
      >
        {CAPABILITIES.map((cap) => (
          <ServiceCard key={cap.id} cap={cap} />
        ))}
      </div>
    </section>
  );
}
