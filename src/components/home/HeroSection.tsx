import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLink } from '../ui/ArrowLink';
import { EASE_EDITORIAL } from '../../lib/motion';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  return (
    <section
      ref={containerRef}
      aria-label="SIMZ Men's Unstitched Campaign Hero"
      className="relative min-h-[88vh] lg:min-h-[calc(100vh-5rem)] w-full overflow-hidden bg-[#F7F3EC]"
    >
      {/* Desktop Art-Directed Composition */}
      <div className="hidden lg:block relative h-full min-h-[calc(100vh-5rem)] mx-auto max-w-[1440px] px-12">
        {/* Full-bleed editorial frame with hero-main.jpg (clean warm limestone left negative space, model poised right) */}
        <motion.div
          style={{ y: imageY }}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className="absolute inset-y-4 inset-x-12 overflow-hidden bg-[#EFE9DF]"
        >
          <img
            src="/images/hero-main.jpg"
            alt="Pakistani male model wearing warm ivory Egyptian cotton shalwar kameez with draped unstitched sand-olive suiting fabric"
            className="h-full w-full object-cover object-[75%_18%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-[#F7F3EC]/55 via-[#F7F3EC]/20 to-transparent"
          />
        </motion.div>

        {/* Subtle Architectural Vertical Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 bottom-10 left-1/2 w-[1px] bg-[#141311]/10"
        />

        {/* Foreground Split Typography & Editorial Layout */}
        <motion.div
          style={{ y: textY }}
          className="relative z-10 flex min-h-[calc(100vh-5rem)] flex-col justify-between py-12 px-8 xl:px-14"
        >
          {/* Top micro index */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
            className="flex items-center justify-between"
          >
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#6B655C]">
              Men’s Unstitched Suiting · Volume I
            </span>
            <span className="bg-[#F7F3EC]/90 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#141311]">
              <span className="font-num">4.5m</span> &amp; <span className="font-num">5.0m</span> Archival Cuts
            </span>
          </motion.div>

          {/* Split Oversized Editorial Headline (Reference 1 inspiration) */}
          <div className="my-auto py-8">
            <h1 className="font-serif font-light text-[#141311] leading-[0.88] tracking-[-0.025em]">
              <motion.span
                initial={{ opacity: 0, y: 32, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }}
                className="block text-[clamp(4.5rem,8.4vw,8.25rem)]"
              >
                TRADITION,
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 32, clipPath: 'inset(0 0 100% 0)' }}
                animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 0.85, delay: 0.34, ease: EASE_EDITORIAL }}
                className="mt-2 block pl-[10%] italic text-[clamp(4.2rem,7.8vw,7.6rem)]"
              >
                REIMAGINED.
              </motion.span>
            </h1>
          </div>

          {/* Lower Editorial Bar: Elongated Arrow CTA Left, Concise Statement Right */}
          <div className="grid grid-cols-12 items-end gap-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE_EDITORIAL }}
              className="col-span-5 flex items-center gap-10"
            >
              <ArrowLink to="/shop" label="Explore Collection" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: EASE_EDITORIAL }}
              className="col-span-4 col-start-9 bg-[#F7F3EC]/92 backdrop-blur-[2px] p-5 border border-[#141311]/10"
            >
              <p className="text-xs leading-relaxed text-[#141311]/85">
                SIMZ — Pakistani men’s unstitched fabrics cut to 4.5 and 5.0 meters. Milled in pure Egyptian cotton, heritage boski, karandi, and winter wool blends for quiet, tailored presence.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Scroll Cue */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#6B655C]">Scroll</span>
          <span className="block h-6 w-[1px] bg-[#141311]/35" />
        </div>
      </div>

      {/* Dedicated Mobile / Tablet Art-Directed Composition */}
      <div className="lg:hidden flex flex-col px-4 sm:px-8 pt-4 pb-12">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-4">
          <span>Men’s Unstitched Suiting</span>
          <span className="font-num">4.5m · 5.0m</span>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="font-serif font-light text-[#141311] text-5xl sm:text-6xl leading-[0.92] tracking-[-0.02em] mb-6"
        >
          TRADITION,
          <span className="block italic pl-8 sm:pl-14 mt-1">REIMAGINED.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
          className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE9DF]"
        >
          <img
            src="/images/hero-mobile.jpg"
            alt="Pakistani male model wearing ivory-stone unstitched cotton kurta with draped sand suiting fabric"
            className="h-full w-full object-cover object-top"
          />
        </motion.div>

        <div className="mt-6 flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-[#141311]/85 max-w-md">
            Pakistani men’s unstitched suiting in Egyptian Cotton, Pure Boski, Wash &amp; Wear, Karandi, and Merino Wool — cut for personal tailoring.
          </p>
          <ArrowLink to="/shop" label="Explore Collection" />
        </div>
      </div>
    </section>
  );
};
