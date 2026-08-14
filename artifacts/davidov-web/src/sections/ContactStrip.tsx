import { motion } from 'framer-motion';
import { useGetSiteSettings } from '@workspace/api-client-react';
import { defaultSiteSettings } from '../data/defaults';

export function ContactStrip() {
  const { data: settings = defaultSiteSettings } = useGetSiteSettings();

  return (
    <section id="contact" className="bg-[#0A0A0A] bg-noise border-t-4 border-[#F5B400] scroll-mt-24">
      <div className="container mx-auto px-6 md:px-12 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12"
        >
          <div>
            <div className="font-mono text-sm tracking-[0.3em] text-white/40 mb-6 flex items-center gap-4 uppercase">
              <span>{'{ 09 }'}</span>
              <span className="w-12 h-px bg-white/20" />
              <span>CONTACT</span>
            </div>
            <h2 className="text-[42px] md:text-[64px] font-black text-white leading-[1.05] tracking-tight text-metallic max-w-2xl">
              יש לכם פרויקט? בואו נדבר.
            </h2>
          </div>

          <div className="flex flex-col gap-4 items-start lg:items-end">
            <a
              href={`tel:${settings.phone}`}
              className="text-2xl md:text-3xl font-black text-white hover:text-[#F5B400] transition-colors tabular-nums"
              dir="ltr"
            >
              {settings.phone}
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="text-lg md:text-xl font-bold text-white/60 hover:text-[#F5B400] transition-colors"
              dir="ltr"
            >
              {settings.email}
            </a>
            <div className="font-mono text-xs text-white/30 tracking-widest uppercase mt-4">
              {settings.companyName} — {settings.companyTagline}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
