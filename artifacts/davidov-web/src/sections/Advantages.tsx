import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useListAdvantages } from '@workspace/api-client-react';
import { DEFAULT_ADVANTAGES } from '../data/advantages';

type Advantage = {
  id: string;
  title: string;
  intro: string;
  paragraphs: string[];
  bulletsTitle?: string;
  bullets?: string[];
  closing?: string;
};


function AdvantageRow({ adv, isOpen, onToggle }: { adv: Advantage; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`border-b border-white/10 transition-colors duration-500 ${isOpen ? 'bg-white/[0.03]' : ''}`}>
      {/* Row header — always visible */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full text-right py-5 md:py-6 px-2 md:px-4 flex items-start sm:items-center gap-3 md:gap-5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5B400]"
      >
        <span className={`font-mono text-base md:text-lg tabular-nums transition-colors duration-300 whitespace-nowrap flex-none mt-1 sm:mt-0 ${isOpen ? 'text-[#F5B400] font-bold' : 'text-white/30 group-hover:text-white/60'}`}>
          {adv.id}
        </span>

        <span className="flex-1 min-w-0">
          <span className={`block text-[18px] md:text-[20px] font-black leading-tight transition-colors duration-300 ${isOpen ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
            {adv.title}
          </span>
          <span className={`block text-[14px] mt-1 font-medium transition-colors duration-300 ${isOpen ? 'text-white/60' : 'text-white/35'}`}>
            {adv.intro}
          </span>
        </span>

        <span
          className={`flex-none w-9 h-9 md:w-10 md:h-10 border flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-[#F5B400] border-[#F5B400] text-[#0A0A0A] rotate-45' : 'border-white/20 text-white/60 group-hover:border-[#F5B400] group-hover:text-[#F5B400]'
          }`}
          aria-hidden="true"
        >
          <Plus size={18} />
        </span>
      </button>

      {/* Expanded body */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-2 md:px-4 pb-8 md:pb-10 pr-[calc(0.5rem+1rem+1rem)] md:pr-[calc(1rem+1.25rem+1.25rem)]">
              {adv.paragraphs.map((p, i) => (
                <p key={i} className="text-white/70 text-[15px] md:text-[16px] leading-relaxed font-medium mb-3">
                  {p}
                </p>
              ))}

              {adv.bullets && (
                <ul className="mb-4 space-y-2">
                  {adv.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-white/70 text-[14px] md:text-[15px] font-medium leading-relaxed">
                      <span className="mt-[8px] w-[6px] h-[6px] rotate-45 bg-[#F5B400] flex-none" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {adv.closing && (
                <p className="text-white text-[15px] md:text-[16px] font-bold leading-relaxed border-r-2 border-[#F5B400] pr-4 mt-4">
                  {adv.closing}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Advantages() {
  const [openId, setOpenId] = useState<string | null>('01');

  // Content managed via Admin (advantages table); defaults are a safe fallback.
  const { data } = useListAdvantages();
  const ADVANTAGES: Advantage[] =
    data && data.length > 0
      ? data.map((a, i) => ({
          id: a.number ?? String(i + 1).padStart(2, '0'),
          title: a.title,
          intro: a.intro,
          paragraphs: a.paragraphs,
          bullets: a.bullets.length > 0 ? a.bullets : undefined,
          closing: a.closing ?? undefined,
        }))
      : DEFAULT_ADVANTAGES;
  const mid = Math.ceil(ADVANTAGES.length / 2);

  return (
    <section className="bg-[#0A0A0A] bg-noise border-b border-white/5 relative overflow-hidden" id="advantages">
      <div className="container mx-auto px-6 md:px-12 py-20 md:py-36">

        {/* Section Header */}
        <div className="mb-16 md:mb-20 flex flex-col md:flex-row justify-between items-end gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="font-mono text-[11px] md:text-sm tracking-widest md:tracking-[0.3em] text-[#F5B400] mb-6 flex items-center gap-3 md:gap-4 uppercase flex-wrap"
            >
              <span className="whitespace-nowrap flex-none">{'{ 07 }'}</span>
              <span className="w-8 md:w-12 h-px bg-[#F5B400]/50 flex-none" />
              <span className="text-white/70">WHY DAVIDOV</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-[38px] md:text-[60px] lg:text-[72px] font-black text-white leading-[1.05] tracking-tight max-w-3xl text-metallic break-words"
            >
              היתרונות שלנו
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full md:w-auto max-w-sm text-[18px] md:text-[20px] text-white/60 font-medium"
          >
            <strong className="text-white">10 יתרונות</strong> שהופכים כל פרויקט לתהליך מסודר, מבוקר ובטוח — מהייעוץ הראשון ועד למסירה.
          </motion.p>
        </div>

        {/* Accordion — two columns on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-x-14 items-start"
        >
          {[ADVANTAGES.slice(0, mid), ADVANTAGES.slice(mid)].map((column, colIdx) => (
            <div key={colIdx} className="border-t border-white/10">
              {column.map((adv) => (
                <AdvantageRow
                  key={adv.id}
                  adv={adv}
                  isOpen={openId === adv.id}
                  onToggle={() => setOpenId(openId === adv.id ? null : adv.id)}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
