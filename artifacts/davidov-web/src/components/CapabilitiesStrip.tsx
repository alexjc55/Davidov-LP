import { motion } from 'framer-motion';

const CAPABILITIES = [
  { he: 'הנדסה מקיפה', en: 'ENGINEERING' },
  { he: 'תכנון קונסטרוקטיבי', en: 'DESIGN' },
  { he: 'ייצור מתקדם', en: 'FABRICATION' },
  { he: 'לוגיסטיקה חכמה', en: 'LOGISTICS' },
  { he: 'בקרת איכות', en: 'QUALITY' },
  { he: 'מסירה לשטח', en: 'DELIVERY' },
  { he: 'התקנה בטוחה', en: 'INSTALLATION' },
  { he: 'ניהול פרויקטים', en: 'MANAGEMENT' },
];

/* Engineering-drawing crosshair mark */
function Cross({ className }: { className: string }) {
  return (
    <span className={`pointer-events-none absolute z-20 w-4 h-4 hidden md:block ${className}`} aria-hidden="true">
      <span className="absolute top-1/2 left-0 right-0 h-px bg-[#0A0A0A]" />
      <span className="absolute left-1/2 top-0 bottom-0 w-px bg-[#0A0A0A]" />
    </span>
  );
}

export function CapabilitiesStrip() {
  return (
    <div className="w-full bg-[#F5B400] border-y-4 border-[#0A0A0A] relative">
      {/* Technical caption row */}
      <div className="container mx-auto px-6 md:px-12 pt-5 flex items-center justify-between font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase text-[#0A0A0A]/60">
        <span>FULL-CYCLE / מחזור מלא</span>
        <span className="hidden md:block">DAVIDOV — SPEC. NO. 0248</span>
        <span>08 UNITS</span>
      </div>

      <div className="container mx-auto px-6 md:px-12 py-5 md:py-6">
        <div className="relative grid grid-cols-2 md:grid-cols-4 border border-[#0A0A0A]">
          {/* Crosshairs at the outer corners — blueprint registration marks */}
          <Cross className="-top-2 -right-2" />
          <Cross className="-top-2 -left-2" />
          <Cross className="-bottom-2 -right-2" />
          <Cross className="-bottom-2 -left-2" />
          {/* Center crosshair on the middle intersection */}
          <Cross className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          {CAPABILITIES.map((item, i) => (
            <motion.div
              key={item.en}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.07 + Math.floor(i / 4) * 0.14 }}
              className="group relative flex flex-col justify-between gap-5 p-5 md:p-6 min-h-[110px] md:min-h-[130px] border-[#0A0A0A] border-b [&:nth-child(n+12)]:border-b-0 md:[&:nth-child(n+10)]:border-b-0 odd:border-l md:odd:border-l-0 md:[&:not(:nth-child(4n+5))]:border-l cursor-default overflow-hidden"
            >
              {/* Invert fill on hover — like a stamp pressed into the sheet */}
              <span className="absolute inset-0 bg-[#0A0A0A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />

              <div className="relative z-10 flex items-start justify-between">
                <span className="font-mono text-[11px] tabular-nums tracking-widest text-[#0A0A0A]/60 group-hover:text-[#F5B400]/70 transition-colors duration-300">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[9px] tracking-[0.25em] uppercase text-[#0A0A0A]/40 group-hover:text-[#F5B400]/50 transition-colors duration-300">
                  {item.en}
                </span>
              </div>

              <span className="relative z-10 text-[16px] md:text-[18px] font-black text-[#0A0A0A] group-hover:text-[#F5B400] transition-colors duration-300 leading-tight">
                {item.he}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
