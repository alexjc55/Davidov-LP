import { motion } from 'framer-motion';
import { useListCapabilityStats } from '@workspace/api-client-react';
import type { CapabilityStat } from '@workspace/api-client-react';

// { 08 } — "המספרים שמאחורי היכולת": four verified capability figures.
// Editorial, technical-specification feel — not generic stat cards.
// Content is DB-driven (capability_stats table), Admin-ready.

function StatBlock({ stat, index }: { stat: CapabilityStat; index: number }) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative border-r border-white/10 pr-6 lg:pr-8 hover:border-[#F5B400]/60 transition-colors duration-500"
    >
      <div className="font-mono text-[11px] tracking-[0.25em] text-white/30 mb-6 group-hover:text-[#F5B400] transition-colors duration-500">
        {number}
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="font-mono text-[56px] lg:text-[68px] font-bold text-white leading-none tracking-tight">
          {stat.number}
        </span>
        <span className="w-2 h-2 bg-[#F5B400] flex-none" aria-hidden="true" />
      </div>

      <h3 className="text-[17px] lg:text-[18px] font-black text-white leading-snug mb-2">
        {stat.title}
      </h3>

      {stat.shortLabel && (
        <p className="font-mono text-[11px] tracking-wide text-[#F5B400]/90 mb-4">
          {stat.shortLabel}
        </p>
      )}

      <p className="text-white/55 text-[13.5px] leading-relaxed">
        {stat.description}
      </p>
    </motion.div>
  );
}

export function CapabilityStats() {
  const { data: stats = [], isLoading } = useListCapabilityStats();

  if (!isLoading && stats.length === 0) return null;

  return (
    <section
      id="capability-stats"
      className="bg-[#0A0A0A] bg-noise border-b border-white/5 relative overflow-hidden"
      dir="rtl"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 lg:mb-18"
        >
          <div className="flex items-center gap-4 mb-6 font-mono text-sm text-[#F5B400] tracking-[0.2em]">
            <span>{'{ 08 }'}</span>
            <span className="w-12 h-px bg-[#F5B400]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/40">
              CAPACITY — VERIFIED FIGURES
            </span>
          </div>
          <h2 className="text-[32px] md:text-[46px] font-black text-white leading-[1.05] max-w-3xl">
            היקף היכולת. במספרים.
          </h2>
          <p className="mt-5 text-white/55 text-[16px] md:text-[18px] font-medium max-w-2xl leading-relaxed">
            מערכת של אנשים, ייצור וביצוע המאפשרת לנהל פרויקטים מורכבים במקביל.
          </p>
        </motion.div>

        {/* Stats — asymmetric editorial grid, technical spec feel */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 lg:gap-x-10 border-t border-white/10 pt-12">
          {stats.map((s, i) => (
            <StatBlock key={s.id} stat={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
