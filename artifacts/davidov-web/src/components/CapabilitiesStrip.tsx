import { motion } from 'framer-motion';

// Compact visual intro strip: 8 activity domains as short labels only.
// Full process detail lives in Lifecycle — no descriptions here.

const CAPABILITIES = [
  { id: '01', he: 'הנדסה מקיפה', en: 'ENGINEERING' },
  { id: '02', he: 'תכנון קונסטרוקטיבי', en: 'DESIGN' },
  { id: '03', he: 'ייצור מתקדם', en: 'FABRICATION' },
  { id: '04', he: 'לוגיסטיקה חכמה', en: 'LOGISTICS' },
  { id: '05', he: 'בקרת איכות', en: 'QUALITY' },
  { id: '06', he: 'מסירה לשטח', en: 'DELIVERY' },
  { id: '07', he: 'התקנה בטוחה', en: 'INSTALLATION' },
  { id: '08', he: 'ניהול פרויקטים', en: 'MANAGEMENT' },
];

export function CapabilitiesStrip() {
  return (
    <section className="bg-[#0A0A0A] border-y border-white/10" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-10 lg:py-12">
        <div className="flex justify-between items-center font-mono text-[10px] tracking-[0.25em] text-white/30 uppercase mb-8">
          <span>UNITS 08</span>
          <span className="hidden sm:inline">FULL-CYCLE / מחזור מלא</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-6">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="flex items-baseline gap-3 border-r border-white/10 pr-4"
            >
              <span className="font-mono text-[11px] text-[#F5B400] tabular-nums flex-none">{cap.id}</span>
              <span className="min-w-0">
                <span className="block text-white text-[15px] lg:text-[16px] font-black leading-tight">{cap.he}</span>
                <span className="block font-mono text-[9.5px] tracking-[0.2em] text-white/30 mt-1">{cap.en}</span>
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
