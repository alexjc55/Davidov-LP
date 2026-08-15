import { motion } from 'framer-motion';
import { useListCoreDomains } from '@workspace/api-client-react';
import type { CoreDomain } from '@workspace/api-client-react';

// { 03 } — Three core capability domains: Engineering → Fabrication → Execution.
// A strategic block explaining the company's work model as ONE connected system,
// not three separate service cards. Content is DB-driven (core_domains table).

const IMAGE_HINTS: Record<string, string> = {
  ENGINEERING: 'תכנון / שרטוט / 3D',
  FABRICATION: 'מפעל / ריתוך / בקרת איכות',
  EXECUTION: 'אתר / מנוף / צוות התקנה',
};

function DomainBlock({ domain, index, isLast }: { domain: CoreDomain; index: number; isLast: boolean }) {
  const number = String(index + 1).padStart(2, '0');
  const imageFirst = index % 2 === 1;

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
      >
        {/* Text */}
        <div className={imageFirst ? 'lg:order-2' : ''}>
          <div className="flex items-center gap-3 md:gap-4 mb-5">
            <span className="font-mono text-[14px] md:text-[13px] text-[#F5B400] tracking-[0.2em] whitespace-nowrap flex-none">{number}</span>
            <span className="w-6 md:w-10 h-px bg-[#F5B400]/60 flex-none" />
            <span className="font-mono text-[13px] md:text-[11px] tracking-[0.3em] uppercase text-white/40 group-hover:text-[#F5B400] transition-colors duration-500">
              {domain.accentLabel}
            </span>
          </div>

          <h3 className="text-[26px] md:text-[34px] font-black text-white leading-[1.1] mb-3 break-words">
            {domain.title}
          </h3>

          {domain.subtitle && (
            <p className="text-white/50 text-[15px] md:text-[16px] font-bold mb-4">{domain.subtitle}</p>
          )}

          <p className="text-white/65 text-[15px] md:text-[16px] leading-relaxed mb-5 max-w-xl">
            {domain.description}
          </p>

          {domain.emphasis && (
            <div className="border-r-2 border-[#F5B400] pr-4 mb-6">
              <p className="text-white/85 text-[15px] font-bold leading-relaxed">{domain.emphasis}</p>
            </div>
          )}

          {domain.statistics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {domain.statistics.map((s, i) => (
                <div
                  key={`${s.value}-${s.label}-${i}`}
                  className="border border-white/12 px-3.5 py-2 flex items-baseline gap-2 group-hover:border-white/25 transition-colors duration-500 whitespace-nowrap shrink-0"
                >
                  {s.value && (
                    <span className="font-mono text-[15px] font-bold text-[#F5B400] leading-none">
                      {s.value}
                    </span>
                  )}
                  {s.label && (
                    <span className="text-[13px] md:text-[12px] text-white/55 font-medium leading-none">{s.label}</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Image / placeholder */}
        <div className={imageFirst ? 'lg:order-1' : ''}>
          <div className="relative aspect-[16/10] bg-[#111111] border border-white/8 overflow-hidden">
            {domain.image ? (
              <img
                src={domain.image}
                alt={domain.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(-45deg,transparent,transparent_14px,rgba(255,255,255,0.03)_14px,rgba(255,255,255,0.03)_15px)]">
                <span className="font-mono text-[13px] md:text-[11px] tracking-[0.3em] uppercase text-white/30 text-center px-4">
                  {domain.accentLabel} — IMAGE
                </span>
                <span className="text-[14px] md:text-[12px] text-white/25 font-medium text-center px-4">
                  {IMAGE_HINTS[domain.accentLabel] ?? ''}
                </span>
              </div>
            )}
            <div className="absolute top-0 right-0 bg-[#0A0A0A] px-3 py-1.5 font-mono text-[12px] md:text-[10px] tracking-[0.2em] text-[#F5B400] whitespace-nowrap">
              {number}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Connector to the next block */}
      {!isLast && (
        <div className="flex justify-center py-8 lg:py-10" aria-hidden="true">
          <div className="flex flex-col items-center gap-1.5">
            <span className="w-px h-8 lg:h-12 bg-gradient-to-b from-white/10 to-[#F5B400]/60" />
            <span className="text-[#F5B400] text-[13px] leading-none">↓</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function CoreDomains() {
  const { data: domains = [], isLoading } = useListCoreDomains();

  if (!isLoading && domains.length === 0) return null;

  return (
    <section id="core-domains" className="bg-[#0A0A0A] bg-noise border-b border-white/5 relative overflow-hidden" dir="rtl">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-28">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14 lg:mb-20"
        >
          <div className="flex items-center gap-3 md:gap-4 mb-6 font-mono text-[11px] md:text-sm text-[#F5B400] tracking-widest md:tracking-[0.2em] flex-wrap">
            <span className="whitespace-nowrap flex-none">{'{ 03 }'}</span>
            <span className="w-8 md:w-12 h-px bg-[#F5B400] flex-none" />
            <span className="font-mono uppercase text-white/40">
              ENGINEERING + MANUFACTURING + EXECUTION
            </span>
          </div>
          <h2 className="text-[32px] md:text-[46px] font-black text-white leading-[1.05] max-w-3xl break-words">
            שלושה תחומי ליבה. מערכת עבודה אחת.
          </h2>
          <p className="mt-5 text-white/55 text-[16px] md:text-[18px] font-medium max-w-2xl leading-relaxed">
            מתכנון הנדסי מדויק, לייצור מבוקר — ועד ביצוע והתקנה באתר.
          </p>
        </motion.div>

        {/* Connected domain blocks */}
        <div>
          {domains.map((d, i) => (
            <DomainBlock key={d.id} domain={d} index={i} isLast={i === domains.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
