import { motion } from 'framer-motion';
import { useListProductJourneyStages } from '@workspace/api-client-react';

// { 06 } — "מהשרטוט למוצר": drawing → 3D → production → finished product.
// Compact static process strip: shows the order of stages at a glance.
// No clicks, no large media — content stays DB-driven (product_journey_stages).

const STAGE_LABELS: Record<string, string> = {
  drawing: 'DRAWING',
  '3d': '3D MODEL',
  production: 'PRODUCTION',
  finished: 'RESULT',
};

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
          className="mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
        >
          <div>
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
          </div>
          <p className="text-white/50 text-[15px] md:text-[16px] font-medium max-w-sm leading-relaxed md:text-left">
            כל מוצר מתחיל בתכנון מדויק — הדיוק מתחיל הרבה לפני הייצור.
          </p>
        </motion.div>

        {/* Process strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/10">
          {stages.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 lg:p-7 border-white/10 border-b md:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 md:odd:border-l lg:border-l lg:last:border-l-0"
            >
              {/* Number + EN label */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[22px] font-bold text-[#F5B400] tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/30">
                  {STAGE_LABELS[s.stage] ?? s.stage}
                </span>
              </div>

              <h3 className="text-white text-[17px] font-black mb-2 leading-tight">{s.title}</h3>
              <p className="text-white/50 text-[13.5px] leading-relaxed">{s.description}</p>

              {/* Arrow to the next stage (RTL: points left) */}
              {i < stages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute top-1/2 -translate-y-1/2 -left-[13px] z-10 w-[26px] h-[26px] items-center justify-center bg-[#1B1D1F] border border-white/15 text-[#F5B400] text-[13px]"
                >
                  ←
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
