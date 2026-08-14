import { motion } from 'framer-motion';
import { useGetPositioningContent } from '@workspace/api-client-react';
import { defaultPositioningContent } from '../data/defaults';

export function Positioning() {
  const { data = defaultPositioningContent } = useGetPositioningContent();

  return (
    <section className="bg-[#0A0A0A] py-32 md:py-48 flex items-center min-h-[80vh]">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-center">
          
          {/* Text Content - Right side in RTL (First in DOM) */}
          <div className="w-full md:w-[60%] flex flex-col justify-center order-1">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-[40px] md:text-[52px] font-light text-white mb-6 leading-tight"
            >
              {data.headline}
            </motion.h2>

            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-[36px] md:text-[42px] font-black text-white leading-[1.2] mb-12"
            >
              {data.subheadline}
            </motion.h3>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[18px] text-primary tracking-wide font-bold"
            >
              {data.tagline}
            </motion.div>
          </div>

          {/* Architectural Line / Space - Left side in RTL (Second in DOM) */}
          <div className="hidden md:flex md:w-[40%] justify-center h-full min-h-[300px] order-2 relative">
            <motion.div 
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-[1px] h-full bg-primary/40 origin-top absolute top-0 bottom-0"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
