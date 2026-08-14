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

export function SteelSeam() {
  return (
    <div dir="rtl" className="w-full bg-[#050505] font-sans selection:bg-[#F5B400] selection:text-[#0A0A0A]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        .font-sans { font-family: 'Heebo', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>
      
      {/* Upper Context Simulation */}
      <div className="h-24 md:h-32 bg-[#050505] flex items-end p-6 md:px-12">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5F5F3]/20 uppercase">{"// Section_01"}</span>
      </div>

      {/* THE STRIP */}
      <div className="w-full relative bg-[#0A0A0A] border-y border-[#1A1A1A]">
        
        {/* Caption Row */}
        <div className="w-full border-b border-[#1A1A1A] px-6 md:px-12 py-3 flex items-center justify-between bg-[#080808]">
           <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5F5F3]/40 uppercase">Full-Cycle / מחזור מלא</span>
           <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5B400]/60 uppercase hidden md:block">DAVIDOV — SPEC. 0248</span>
           <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5F5F3]/40 uppercase">08 Units</span>
        </div>

        {/* Grid Container */}
        <div className="relative">
          {/* Luminous Seam */}
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 w-full h-[1px] -translate-y-1/2 bg-[#F5B400] shadow-[0_0_12px_rgba(245,180,0,0.6)] z-20 pointer-events-none origin-center" 
          />
          {/* Hot core for seam */}
          <motion.div 
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.1 }}
            className="absolute top-1/2 left-0 w-full h-[1px] -translate-y-1/2 bg-[#F5F5F3] z-20 pointer-events-none origin-center" 
          />
          
          {/* Desktop Registration Marks / Ticks along the seam */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[10px] bg-[#F5B400] z-20 hidden md:block" />
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[6px] bg-[#F5B400]/60 z-20 hidden md:block" />
          <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[6px] bg-[#F5B400]/60 z-20 hidden md:block" />

          {/* Mobile Registration Marks */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[8px] h-[1px] bg-[#F5B400] z-20 md:hidden" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-[8px] bg-[#F5B400] z-20 md:hidden" />

          <div className="grid grid-cols-2 md:grid-cols-4 relative z-10 w-full">
            {CAPABILITIES.map((item, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                key={item.en} 
                className={`
                  group relative flex flex-col justify-between p-6 md:p-8 min-h-[140px] md:min-h-[160px]
                  bg-[#0A0A0A] hover:bg-[#0D0D0D] transition-colors duration-500
                  border-[#1A1A1A]
                  
                  [&:nth-child(even)]:border-r
                  [&:nth-child(n+3)]:border-t
                  
                  md:[&:nth-child(n+3)]:border-t-0
                  md:[&:not(:nth-child(4n+1))]:border-r
                  md:[&:nth-child(n+5)]:border-t
                `}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5B400]/0 to-[#F5B400]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="relative z-10 flex justify-between items-start mb-6">
                  <span className="font-mono text-[10px] md:text-[11px] text-[#F5B400] font-medium tracking-wider opacity-80 group-hover:opacity-100 transition-opacity">
                    {`{ 0${i + 1} }`}
                  </span>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-[0.2em] text-[#F5F5F3]/30 group-hover:text-[#F5B400]/70 transition-colors duration-500 uppercase">
                    {item.en}
                  </span>
                </div>

                <div className="relative z-10 mt-auto">
                  <span className="font-sans text-[#F5F5F3]/90 group-hover:text-[#F5F5F3] text-base md:text-lg font-bold tracking-tight transition-colors duration-500">
                    {item.he}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Context Simulation */}
      <div className="h-24 md:h-32 bg-[#050505] flex items-start p-6 md:px-12">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#F5F5F3]/20 uppercase">{"// Section_02"}</span>
      </div>
    </div>
  );
}
