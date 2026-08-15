import { motion } from 'framer-motion';
import { useListProductJourneyStages } from '@workspace/api-client-react';

// { 06 } — "מהשרטוט למוצר": drawing → 3D → production → finished product.
// Static process strip with technical line icons; no clicks, no large media.
// Content stays DB-driven (product_journey_stages).

const STAGE_LABELS: Record<string, string> = {
  drawing: 'DRAWING',
  '3d': '3D MODEL',
  production: 'PRODUCTION',
  finished: 'RESULT',
};

// Technical blueprint-style line icons, one per stage.
function StageIcon({ stage }: { stage: string }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    vectorEffect: 'non-scaling-stroke' as const,
  };
  switch (stage) {
    case 'drawing':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <rect x="6" y="8" width="36" height="30" {...common} />
          <path d="M6 16h36M14 8v30" {...common} />
          <path d="M20 24l6 8 5-6 6 8" {...common} />
          <circle cx="34" cy="22" r="3" {...common} />
        </svg>
      );
    case '3d':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <path d="M24 6l16 9v18l-16 9-16-9V15z" {...common} />
          <path d="M24 6v18m0 0l16-9M24 24L8 15M24 42V24" {...common} />
        </svg>
      );
    case 'production':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <circle cx="24" cy="24" r="7" {...common} />
          <circle cx="24" cy="24" r="2.5" {...common} />
          <path
            d="M24 10v5M24 33v5M38 24h-5M15 24h-5M34 14l-3.5 3.5M17.5 30.5L14 34M34 34l-3.5-3.5M17.5 17.5L14 14"
            {...common}
          />
        </svg>
      );
    case 'finished':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <rect x="8" y="20" width="32" height="18" {...common} />
          <path d="M8 20l4-8h24l4 8M24 12v8" {...common} />
          <path d="M17 29l5 5 9-9" {...common} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
          <rect x="10" y="10" width="28" height="28" {...common} />
        </svg>
      );
  }
}

export function DrawingToProduct() {
  const { data: stages = [], isLoading } = useListProductJourneyStages();

  if (!isLoading && stages.length === 0) return null;

  return (
    <section
      id="drawing-to-product"
      className="bg-[#1B1D1F] bg-noise border-b border-white/5 relative overflow-hidden"
      dir="rtl"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 lg:mb-14"
        >
          <div className="flex items-center gap-4 mb-5 font-mono text-sm text-[#F5B400] tracking-[0.2em]">
            <span>{'{ 06 }'}</span>
            <span className="w-12 h-px bg-[#F5B400]" />
            <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-white/40">
              DRAWING → 3D → PRODUCTION → PRODUCT
            </span>
          </div>
          <h2 className="text-[30px] md:text-[42px] font-black text-white leading-[1.05]">
            מהשרטוט למוצר
          </h2>
          <p className="mt-4 text-white/50 text-[15px] md:text-[16px] font-medium max-w-md leading-relaxed">
            כל מוצר מתחיל בתכנון מדויק — הדיוק מתחיל הרבה לפני הייצור.
          </p>
        </motion.div>

        {/* Desktop / tablet: process strip */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 border border-white/10">
          {stages.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative p-7 border-white/10 border-b md:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 md:odd:border-l lg:border-l lg:last:border-l-0 hover:bg-white/[0.03] transition-colors duration-300"
            >
              {/* Yellow top tick */}
              <span aria-hidden="true" className="absolute top-0 right-7 w-10 h-[3px] bg-[#F5B400]" />

              {/* Giant watermark number */}
              <span
                aria-hidden="true"
                className="absolute -bottom-4 left-3 font-mono font-bold text-[92px] leading-none text-white/[0.05] select-none tabular-nums"
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              <div className="relative">
                <div className="flex items-start justify-between mb-6">
                  <span className="text-[#F5B400] group-hover:scale-110 transition-transform duration-300 origin-center">
                    <StageIcon stage={s.stage} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/35 pt-1">
                    {String(i + 1).padStart(2, '0')} / {STAGE_LABELS[s.stage] ?? s.stage}
                  </span>
                </div>

                <h3 className="text-white text-[18px] font-black mb-2 leading-tight">{s.title}</h3>
                <p className="text-white/50 text-[13.5px] leading-relaxed line-clamp-4">{s.description}</p>
              </div>

              {/* Arrow to the next stage (RTL: points left) */}
              {i < stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-[13px] z-10 w-[26px] h-[26px] items-center justify-center bg-[#F5B400] text-[#0A0A0A] text-[13px] font-bold"
                >
                  ←
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical timeline, compact */}
        <div className="md:hidden relative">
          <span aria-hidden="true" className="absolute top-2 bottom-2 right-[19px] w-px bg-white/15" />
          <div className="space-y-7">
            {stages.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="relative flex gap-4"
              >
                {/* Node */}
                <span className="relative z-10 flex-none w-10 h-10 bg-[#1B1D1F] border border-[#F5B400] text-[#F5B400] flex items-center justify-center font-mono text-[13px] font-bold tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="pt-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-white text-[16px] font-black leading-tight">{s.title}</h3>
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-white/30 flex-none">
                      {STAGE_LABELS[s.stage] ?? s.stage}
                    </span>
                  </div>
                  <p className="text-white/50 text-[13px] leading-relaxed line-clamp-3">{s.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
