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

// AI-generated brand line icons (public/icons/journey-*.svg), one per stage.
const ICON_URLS: Record<string, string> = {
  drawing: '/icons/journey-drawing.svg',
  '3d': '/icons/journey-3d.svg',
  production: '/icons/journey-production.svg',
  finished: '/icons/journey-finished.svg',
};

function StageIcon({ stage, title }: { stage: string; title: string }) {
  const url = ICON_URLS[stage];
  if (!url) return null;
  return <img src={url} alt={title} className="h-16 w-auto max-w-[120px] object-contain object-right" loading="lazy" />;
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
                    <StageIcon stage={s.stage} title={s.title} />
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
