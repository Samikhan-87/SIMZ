import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLink } from '../ui/ArrowLink';

export const CampaignInterludeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Campaign Interlude"
      className="relative h-[58vh] sm:h-[66vh] max-h-[640px] w-full overflow-hidden bg-[#141311]"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <img
          src="/images/interlude-campaign.jpg"
          alt="Two Pakistani men walking calmly through a sunlit sandstone architectural colonnade in earthy olive and warm ivory attire"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141311]/75 via-[#141311]/25 to-[#141311]/20"
        />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#F7F3EC]/80">
          <span>Campaign Interlude</span>
          <span>Colonnade Study</span>
        </div>

        <div className="max-w-3xl">
          <h2 className="font-serif font-light text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F7F3EC]">
            Woven for presence,
            <span className="block italic pl-6 sm:pl-14 mt-1">tailored by you.</span>
          </h2>
          <div className="mt-8">
            <ArrowLink to="/story" label="Read Brand Philosophy" inverted />
          </div>
        </div>
      </div>
    </section>
  );
};
