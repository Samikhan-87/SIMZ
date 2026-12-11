import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EditorialImage } from '../ui/EditorialImage';
import { EASE_EDITORIAL } from '../../lib/motion';

interface WeaveStudy {
  id: string;
  title: string;
  gsm: string;
  width: string;
  structure: string;
  season: string;
  notes: string;
  tailoringAdvice: string;
}

const WEAVE_STUDIES: WeaveStudy[] = [
  {
    id: 'giza',
    title: 'Giza Cotton',
    gsm: '138 – 152 GSM',
    width: '58 Inches',
    structure: 'Compact Plain & Latha Poplin',
    season: 'Warm Weather & All-Season',
    notes:
      'Extra-long staple fibers reduce surface fuzz and allow a crisp, cool handfeel that softens gracefully over repeated wears.',
    tailoringAdvice:
      'Pre-soak 3 hours in cool water before cutting. Pairs naturally with structured Ban collars and neat concealed plackets.',
  },
  {
    id: 'boski',
    title: 'Pure Boski',
    gsm: '145 – 150 GSM',
    width: '58 Inches',
    structure: 'High-Twist Spun Twill',
    season: 'Ceremonial & Year-Round',
    notes:
      'Celebrated for fluid weight and warm champagne luster. Moves effortlessly across the torso without stiffness or synthetic glare.',
    tailoringAdvice:
      'Request fine single-needle seams and unpadded shoulders to preserve natural drape.',
  },
  {
    id: 'karandi',
    title: 'Karandi Slub',
    gsm: '195 – 205 GSM',
    width: '58 Inches',
    structure: 'Irregular Two-Ply Slub Weave',
    season: 'Autumn & Mid-Season',
    notes:
      'Subtle slub yarns trap air for breathable insulation while giving earthy sand and stone tones quiet tactile depth.',
    tailoringAdvice:
      'Cut slightly relaxed across the chest for natural movement; pairs effortlessly with raw-edge waistcoats.',
  },
  {
    id: 'merino',
    title: 'Merino Wool',
    gsm: '245 – 260 GSM',
    width: '58 Inches',
    structure: 'Fine Brushed Merino Twill',
    season: 'Winter',
    notes:
      'Substantial brushed merino yarns engineered for northern cold mornings, delivering structured silhouette without coarse irritation.',
    tailoringAdvice:
      'Allow 5.0m Extended Cut for taller frames or layered winter tailoring.',
  },
];

export const TextileStorytellingSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('giza');
  const active = WEAVE_STUDIES.find((w) => w.id === activeId) ?? WEAVE_STUDIES[0];

  return (
    <section
      aria-label="Textile Architecture and Material Study"
      className="bg-[#141311] text-[#F7F3EC] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Macro Imagery Stack */}
          <div className="lg:col-span-6 space-y-4">
            <EditorialImage
              src="/images/macro-weave.jpg"
              alt="Macro view of fine Pakistani Egyptian cotton and slub karandi warp and weft weave"
              aspectClass="aspect-[16/10] max-h-[380px]"
            />
            <div className="grid grid-cols-12 gap-6 items-end">
              <div className="col-span-7">
                <EditorialImage
                  src="/images/macro-drape.jpg"
                  alt="Macro sculpted drape of champagne-ivory Boski silk-blend fabric"
                  aspectClass="aspect-[4/4.5] max-h-[380px]"
                />
              </div>
              <div className="col-span-5 pb-2">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6B9A3] mb-2">
                  Selvedge Study
                </p>
                <p className="text-xs leading-relaxed text-[#F7F3EC]/75">
                  Every SIMZ cut is inspected along the selvedge for uniform tension, clean yarn twist, and honest GSM density.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Material Study */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-6">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B9A3] mb-4">
              <span className="font-num">04</span> / Material Architecture
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-[54px] leading-[1.03] text-[#F7F3EC]">
              How yarn, twist &amp; weight <span className="italic">shape the silhouette.</span>
            </h2>

            {/* Interactive Weave Tabs */}
            <div
              role="tablist"
              aria-label="Fabric weave study selector"
              className="mt-10 flex flex-wrap gap-2 border-b border-[#F7F3EC]/15 pb-4"
            >
              {WEAVE_STUDIES.map((study) => {
                const isSelected = study.id === active.id;
                return (
                  <button
                    key={study.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(study.id)}
                    className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#F7F3EC] bg-[#F7F3EC] text-[#141311] font-medium'
                        : 'border-[#F7F3EC]/20 text-[#F7F3EC]/75 hover:border-[#F7F3EC]/60 hover:text-[#F7F3EC]'
                    }`}
                  >
                    {study.title}
                  </button>
                );
              })}
            </div>

            {/* Active Weave Readout */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="mt-8 space-y-6"
            >
              <div className="grid grid-cols-2 gap-6 border-b border-[#F7F3EC]/12 pb-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B9A3]">
                    Weight Density
                  </p>
                  <p className="mt-1 font-num text-xl sm:text-2xl font-light">{active.gsm}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B9A3]">
                    Loom Width
                  </p>
                  <p className="mt-1 font-num text-xl sm:text-2xl font-light">{active.width}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B9A3]">
                    Weave Structure
                  </p>
                  <p className="mt-1 text-sm text-[#F7F3EC]/90">{active.structure}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B9A3]">
                    Seasonality
                  </p>
                  <p className="mt-1 text-sm text-[#F7F3EC]/90">{active.season}</p>
                </div>
              </div>

              <div>
                <p className="text-sm leading-relaxed text-[#F7F3EC]/85">{active.notes}</p>
              </div>

              <div className="border-l-2 border-[#C6B9A3]/60 pl-4 py-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B9A3] mb-1">
                  Tailoring Note
                </p>
                <p className="text-xs leading-relaxed text-[#F7F3EC]/75">
                  {active.tailoringAdvice}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
