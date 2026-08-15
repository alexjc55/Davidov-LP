import { motion } from 'framer-motion';
import { useListCapabilities } from '@workspace/api-client-react';
import { DEFAULT_CAPABILITIES, type CapabilityItem } from '../data/capabilities';
import './CapabilitiesStrip.css';


function Card({ cap, index }: { cap: CapabilityItem; index: number }) {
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
  // Content is managed via Admin (capabilities table); defaults are a safe fallback.
  const { data } = useListCapabilities();
  const items: CapabilityItem[] =
    data && data.length > 0
      ? data.map((c, i) => ({
          id: String(c.order ?? i + 1).padStart(2, '0'),
          he: c.title,
          en: c.labelEn,
          desc: c.shortDescription,
          img: c.image ?? '',
        }))
      : DEFAULT_CAPABILITIES;
  return (
    <section className="caps-section">
      {/* Metadata */}
      <div className="caps-meta">
        <span>UNITS 08</span>
        <span className="caps-meta-spec">DAVIDOV — SPEC. NO. 0248</span>
        <span>FULL-CYCLE / מחזור מלא</span>
      </div>

      {/* 4 × 2 grid */}
      <div className="caps-grid">
        {items.map((cap, i) => (
          <Card key={cap.id} cap={cap} index={i} />
        ))}
      </div>
    </section>
  );
}
