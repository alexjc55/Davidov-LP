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

export function ProcessLine() {
  return (
    <div dir="rtl" className="w-full min-h-[100dvh] bg-[#0A0A0A] font-sans flex flex-col justify-center overflow-hidden">
      
      {/* Top Dark Context */}
      <div className="flex-1 w-full flex items-end px-6 md:px-12 pb-12">
        <div className="w-full max-w-[1400px] mx-auto flex items-center gap-4 opacity-40">
          <div className="w-2 h-2 bg-[#F5B400]" />
          <span className="font-mono text-[10px] tracking-widest uppercase text-[#F5F5F3]">Previous Section</span>
        </div>
      </div>
      
      {/* Component Start */}
      <section className="w-full bg-[#F5F5F3] relative border-y border-[#0A0A0A]/20 shadow-2xl shadow-black/50">
        
        {/* Caption Header */}
        <div className="w-full border-b border-[#0A0A0A]/5">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-3 flex items-center justify-between font-mono text-[10px] tracking-[0.25em] uppercase text-[#0A0A0A]/50">
            <span>FULL-CYCLE / מחזור מלא</span>
            <span className="hidden md:block text-[#0A0A0A]/30">DAVIDOV — SPEC. NO. 0248</span>
            <span>08 UNITS / PROCESS LINE</span>
          </div>
        </div>

        {/* Scrollable Container for Mobile */}
        <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] cursor-default selection:bg-[#F5B400] selection:text-[#0A0A0A]">
          <div className="min-w-[1000px] max-w-[1400px] mx-auto px-6 md:px-12 relative pt-[64px] pb-[72px]">
            
            {/* The Main Datum Line */}
            <div className="absolute top-[64px] right-6 md:right-12 left-6 md:left-12 h-[1px] bg-[#0A0A0A]/15" />
            
            {/* Yellow highlight seam - animates in */}
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: 140 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
              className="absolute top-[64px] right-6 md:right-12 h-[1px] bg-[#F5B400] z-10" 
            />

            {/* End cap node on the far left */}
            <div className="absolute top-[62px] left-6 md:left-12 w-[5px] h-[5px] border border-[#0A0A0A]/30 bg-[#F5F5F3] z-20" />

            {/* Capabilities Grid */}
            <div className="grid grid-cols-8 relative z-10">
              {CAPABILITIES.map((item, i) => (
                <motion.div 
                  key={item.en}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative text-right flex flex-col"
                >
                  {/* Node marker exactly on the line */}
                  <div className="absolute top-[-2px] right-0 w-[5px] h-[5px] bg-[#0A0A0A] group-hover:bg-[#F5B400] transition-colors duration-300 z-20" />
                  
                  {/* Main tick line hanging down */}
                  <div className="absolute top-0 right-[2px] w-[1px] h-4 bg-[#0A0A0A]/30 group-hover:h-12 group-hover:bg-[#F5B400] transition-all duration-500 ease-out z-10" />

                  {/* Micro-ticks */}
                  <div className="absolute top-0 right-[25%] w-[1px] h-[3px] bg-[#0A0A0A]/10 transition-all duration-500 ease-out group-hover:h-[6px] group-hover:bg-[#0A0A0A]/25" />
                  <div className="absolute top-0 right-[50%] w-[1px] h-[6px] bg-[#0A0A0A]/15 transition-all duration-500 ease-out group-hover:h-[12px] group-hover:bg-[#0A0A0A]/35" />
                  <div className="absolute top-0 right-[75%] w-[1px] h-[3px] bg-[#0A0A0A]/10 transition-all duration-500 ease-out group-hover:h-[6px] group-hover:bg-[#0A0A0A]/25" />

                  {/* Content (translates down perfectly to kiss the extended tick) */}
                  <div className="pt-10 pr-4 pb-4 flex flex-col group-hover:translate-y-2 transition-transform duration-500 ease-out">
                    <span className="font-mono text-[10px] tabular-nums text-[#0A0A0A]/40 group-hover:text-[#F5B400] transition-colors duration-300 mb-3">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-black text-[#0A0A0A] text-[15px] md:text-[17px] leading-tight mb-1.5 tracking-tight">
                      {item.he}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#0A0A0A]/50">
                      {item.en}
                    </span>
                  </div>
                  
                  {/* Subtle hover background block */}
                  <div className="absolute inset-x-0 top-0 bottom-[-16px] bg-[#0A0A0A]/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* Bottom Dark Context */}
      <div className="flex-1 w-full px-6 md:px-12 pt-12">
        <div className="w-full max-w-[1400px] mx-auto flex items-center justify-end gap-4 opacity-40">
           <span className="font-mono text-[10px] tracking-widest uppercase text-[#F5F5F3]">Next Section</span>
           <div className="w-8 h-[1px] bg-[#F5F5F3]" />
        </div>
      </div>
      
    </div>
  );
}
