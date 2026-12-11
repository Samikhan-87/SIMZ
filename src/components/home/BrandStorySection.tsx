import React from 'react';
import { motion } from 'framer-motion';
import { EditorialImage } from '../ui/EditorialImage';
import { ArrowLink } from '../ui/ArrowLink';
import { fadeUpEditorial } from '../../lib/motion';

export const BrandStorySection: React.FC = () => {
  return (
    <section
      aria-label="Brand Story"
      className="border-t border-[#141311]/12 bg-[#F7F3EC] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <EditorialImage
              src="/images/story-atelier.jpg"
              alt="Stacked Pakistani men's unstitched fabrics on honed travertine alongside brass tailoring shears"
              aspectClass="aspect-[4/4.4] max-h-[560px]"
            />
          </div>

          <motion.div
            variants={fadeUpEditorial}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-4">
              <span className="font-num">05</span> / House Philosophy
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[54px] leading-[1.03] text-[#141311]">
              Quiet authority over <span className="italic">seasonal noise.</span>
            </h2>
            <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-[#141311]/85">
              SIMZ begins with a conviction shared across generations of Pakistani menswear: the finest garment is never bought off a crowded rack—it begins as an honest length of cloth entrusted to a skilled tailor.
            </p>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#141311]/80">
              We strip away excess ornament, loud branding, and synthetic gloss in favor of refined ivory, stone, muted olive, charcoal, and ceremonial burgundy textiles designed to age with poise.
            </p>

            <div className="mt-9">
              <ArrowLink to="/story" label="Explore Yardage & Story" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
