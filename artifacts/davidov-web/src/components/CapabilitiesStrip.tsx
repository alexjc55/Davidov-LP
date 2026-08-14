import { motion } from 'framer-motion';

const CAPABILITIES = [
  'הנדסה מקיפה',
  'תכנון קונסטרוקטיבי',
  'ייצור מתקדם',
  'לוגיסטיקה חכמה',
  'בקרת איכות',
  'מסירה לשטח',
  'התקנה בטוחה',
  'ניהול פרויקטים',
];

export function CapabilitiesStrip() {
  return (
    <div className="w-full bg-[#0A0A0A] bg-noise border-y border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-x-reverse divide-white/[0.07]">
          {CAPABILITIES.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              className="group flex items-center gap-4 py-6 md:py-8 px-5 md:px-8 border-b border-white/[0.07] md:[&:nth-child(n+5)]:border-b-0 [&:nth-child(n+7)]:border-b-0"
            >
              <span className="font-mono text-[11px] text-[#F5B400]/70 tabular-nums tracking-widest group-hover:text-[#F5B400] transition-colors">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-[14px] md:text-[15px] font-bold text-white/60 group-hover:text-white transition-colors leading-tight">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
