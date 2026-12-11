import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { GALLERY_PLATES, GalleryMood } from '../data/gallery';
import { EditorialLightbox } from '../components/gallery/EditorialLightbox';
import { EASE_EDITORIAL } from '../lib/motion';

const MOODS: ('All' | GalleryMood)[] = ['All', 'Color & Texture', 'Drapery', 'Architecture'];

export const GalleryPage: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<'All' | GalleryMood>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(() => {
    if (selectedMood === 'All') return GALLERY_PLATES;
    return GALLERY_PLATES.filter((p) => p.mood === selectedMood);
  }, [selectedMood]);

  return (
    <main className="min-h-screen bg-[#F7F3EC] pb-24">
      {/* Pure Editorial Exhibition Header */}
      <section className="border-b border-[#141311]/12 bg-[#FAF7F2] py-14 sm:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#6B655C] mb-3">
                SIMZ Archive · Wear Elegance
              </p>
              <h1 className="font-serif font-light text-5xl sm:text-7xl leading-[0.95] text-[#141311]">
                The Visual <span className="italic">Gallery</span>
              </h1>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#141311]/80 max-w-xl">
                An editorial lookbook dedicated to architectural stillness, natural shadow, and the unhurried fall of unstitched menswear textiles. Click any plate to inspect full-frame.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2">
              {MOODS.map((mood) => {
                const active = mood === selectedMood;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => {
                      setSelectedMood(mood);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                        : 'border-[#141311]/20 text-[#141311]/80 hover:border-[#141311]'
                    }`}
                  >
                    {mood === 'All' ? 'All Plates' : mood}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Exhibition Grid (Zero Commerce Chrome) */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14 items-start">
          {visiblePlates.map((plate, idx) => {
            const isHeroSpan = idx % 5 === 0 && selectedMood === 'All';
            const colClass = isHeroSpan ? 'md:col-span-8' : 'md:col-span-4';
            const aspectClass = isHeroSpan
              ? 'aspect-[16/10]'
              : idx % 2 === 0
              ? 'aspect-[4/5]'
              : 'aspect-[4/4.3]';
            const offsetClass = !isHeroSpan && idx % 3 === 2 ? 'md:mt-10' : '';

            return (
              <motion.figure
                key={plate.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                onClick={() => setLightboxIndex(idx)}
                className={`${colClass} ${offsetClass} group cursor-pointer`}
              >
                <div className={`relative ${aspectClass} overflow-hidden bg-[#EAE3D7]`}>
                  <img
                    src={plate.image}
                    alt={plate.title}
                    loading="lazy"
                    className={`h-full w-full object-cover ${plate.objectPosition ?? 'object-center'} transition-transform duration-1000 ease-out group-hover:scale-[1.03]`}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#141311]/0 transition-colors duration-500 group-hover:bg-[#141311]/15" />
                  <span className="pointer-events-none absolute bottom-4 right-4 bg-[#F7F3EC]/92 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#141311] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Open Plate
                  </span>
                </div>

                <figcaption className="mt-3.5 space-y-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif italic text-2xl text-[#141311]">
                      {plate.title}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] shrink-0">
                      {plate.plateNumber}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#6B655C] max-w-md">
                    {plate.caption}
                  </p>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </section>

      <EditorialLightbox
        plates={visiblePlates}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </main>
  );
};
