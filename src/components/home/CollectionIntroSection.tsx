import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLink } from '../ui/ArrowLink';
import { EditorialImage } from '../ui/EditorialImage';
import { fadeUpEditorial } from '../../lib/motion';

export const CollectionIntroSection: React.FC = () => {
  return (
    <section
      aria-label="The Unstitched Standard"
      className="border-t border-[#141311]/12 bg-[#FAF7F2] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Asymmetric Typography Block */}
          <motion.div
            variants={fadeUpEditorial}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-6 lg:pr-6"
          >
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-4">
              <span className="font-num">03</span> / The Unstitched Standard
            </p>

            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[54px] leading-[1.03] tracking-[-0.015em] text-[#141311]">
              Cloth measured for <span className="italic">presence,</span> before the first stitch.
            </h2>

            <p className="mt-6 text-sm sm:text-[15px] leading-relaxed text-[#141311]/80 max-w-md">
              Every SIMZ release arrives uncut in generous 4.5-meter and 5.0-meter widths—allowing your tailor to shape collar height, cuff structure, and fall specifically to your frame.
            </p>

            <div className="mt-8 pt-6 border-t border-[#141311]/12 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-num text-2xl font-light text-[#141311]">4.5m</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">Standard Cut</p>
              </div>
              <div>
                <p className="font-num text-2xl font-light text-[#141311]">58&quot;</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">Loom Width</p>
              </div>
              <div>
                <p className="font-num text-2xl font-light text-[#141311]">06</p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">Core Weaves</p>
              </div>
            </div>

            <div className="mt-10">
              <ArrowLink to="/new-arrivals" label="View New Arrivals" />
            </div>
          </motion.div>

          {/* Right Offset Editorial Portrait */}
          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialImage
              src="/images/intro-collection.jpg"
              alt="Pakistani man seated on travertine bench beside folded bolts of unstitched cotton and boski fabric"
              aspectClass="aspect-[4/4.4] max-h-[560px]"
              objectPosition="object-[50%_15%]"
            />
            <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
              <span>Editorial Plate <span className="font-num">03</span> — Sandstone Courtyard</span>
              <span>Unstitched Suiting</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
