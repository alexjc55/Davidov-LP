import React from 'react';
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

export function Statement() {
  return (
    <div dir="rtl" className="w-full font-sans overflow-hidden bg-[#0A0A0A]">
      {/* Top dark section to simulate context */}
      <div className="w-full h-32 bg-[#0A0A0A] flex items-end px-6 md:px-12 pb-6 border-b border-[#F5F5F3]/10">
         <div className="text-[#F5F5F3]/40 font-mono text-[10px] tracking-[0.2em] uppercase">
           [ PREVIOUS SECTION ]
         </div>
      </div>

      {/* The actual capabilities strip */}
      <div className="w-full bg-[#F5F5F3] relative py-16 md:py-24">
        
        {/* Blueprint registration marks (Corners) */}
        <div className="absolute top-6 right-6 md:top-8 md:right-8 w-4 h-4 border-r-2 border-t-2 border-[#0A0A0A]"></div>
        <div className="absolute top-6 left-6 md:top-8 md:left-8 w-4 h-4 border-l-2 border-t-2 border-[#0A0A0A]"></div>
        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-4 h-4 border-r-2 border-b-2 border-[#0A0A0A]"></div>
        <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-4 h-4 border-l-2 border-b-2 border-[#0A0A0A]"></div>

        <div className="container mx-auto px-6 md:px-16 flex flex-col gap-16 md:gap-24 relative z-10">
          
          {/* Top meta data header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[#0A0A0A] font-mono text-[10px] md:text-[11px] tracking-[0.25em] uppercase border-b border-[#0A0A0A]/20 pb-4">
             <div className="flex items-center gap-4">
               <span className="w-2 h-2 bg-[#F5B400]"></span>
               <span className="font-bold text-[#0A0A0A]">FULL-CYCLE / מחזור מלא</span>
             </div>
             <div className="flex items-center gap-8 text-[#0A0A0A]/60">
               <span className="hidden md:inline-block">DAVIDOV — SPEC. NO. 0248</span>
               <span>08 UNITS</span>
             </div>
          </div>

          {/* The statement run */}
          <div className="w-full max-w-6xl mx-auto text-center">
            <h2 className="text-[#0A0A0A] text-2xl md:text-4xl lg:text-[40px] font-black leading-[2.5] md:leading-[2.5] inline-block">
              {CAPABILITIES.map((item, index) => (
                <React.Fragment key={item.en}>
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="relative group inline-flex items-baseline whitespace-nowrap align-middle"
                  >
                    {/* The index / Marker */}
                    <span className="font-mono text-[10px] md:text-[12px] text-[#F5B400] font-bold tabular-nums ml-2 md:ml-3 tracking-widest relative -top-3 md:-top-4">
                      {`{ ${String(index + 1).padStart(2, '0')} }`}
                    </span>
                    
                    {/* The Hebrew Text */}
                    <span className="relative text-[#0A0A0A] hover:text-[#F5B400] transition-colors duration-300 cursor-default">
                      {item.he}
                      <span className="absolute -bottom-1.5 right-0 w-0 h-[2px] bg-[#F5B400] group-hover:w-full transition-all duration-500 ease-out"></span>
                    </span>
                    
                    {/* The English Text caption */}
                    <span className="font-mono text-[9px] md:text-[11px] text-[#0A0A0A]/40 uppercase tracking-[0.2em] mr-2 md:mr-3 font-normal relative -top-3 md:-top-4">
                      {item.en}
                    </span>
                  </motion.span>
                  
                  {/* Separator, except for last item */}
                  {index < CAPABILITIES.length - 1 && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.05 + 0.1 }}
                      className="inline-block text-[#F5B400] text-2xl md:text-3xl font-light mx-3 md:mx-5 align-baseline relative top-1 select-none"
                    >
                      /
                    </motion.span>
                  )}
                  {' '}
                </React.Fragment>
              ))}
            </h2>
          </div>

          {/* Bottom Call to Action */}
          <div className="flex justify-center md:justify-end pt-4">
            <a href="#" className="group inline-flex items-center gap-6 text-[#0A0A0A] font-mono text-[11px] md:text-[12px] tracking-[0.25em] font-bold uppercase hover:text-[#F5B400] transition-colors">
              <span>EXPLORE OPERATIONS</span>
              <div className="relative w-16 h-px bg-[#0A0A0A]/30 overflow-hidden">
                <div className="absolute inset-y-0 left-0 w-full bg-[#F5B400] translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
              </div>
            </a>
          </div>

        </div>
      </div>

      {/* Bottom dark section to simulate context */}
      <div className="w-full h-32 bg-[#0A0A0A] flex items-start px-6 md:px-12 pt-6 border-t border-[#F5F5F3]/10">
         <div className="text-[#F5F5F3]/40 font-mono text-[10px] tracking-[0.2em] uppercase">
           [ NEXT SECTION ]
         </div>
      </div>
    </div>
  );
}
