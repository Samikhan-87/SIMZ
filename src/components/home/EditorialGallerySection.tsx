import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GALLERY_PLATES } from '../../data/gallery';
import { EditorialLightbox } from '../gallery/EditorialLightbox';
import { ArrowLink } from '../ui/ArrowLink';
import { EASE_EDITORIAL } from '../../lib/motion';

export const EditorialGallerySection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const driftSlow = useTransform(scrollYProgress, [0, 1], ['2%', '-4%']);

  // Vibrant full-color exhibition plates (no monochrome, no portraits)
  const p0 = GALLERY_PLATES[0]; // Golden Colonnade wide full-color
  const p1 = GALLERY_PLATES[1]; // Five-Bolt Palette full-color stack
  const p2 = GALLERY_PLATES[2]; // Boski Luster on Travertine
  const p3 = GALLERY_PLATES[3]; // Nocturne in Oxblood & Ink
  const p4 = GALLERY_PLATES[4]; // Sunlit Walnut & Slub Karandi
  const p5 = GALLERY_PLATES[5]; // Highland Merino & Shawl

  const openPlateById = (id: string) => {
    const idx = GALLERY_PLATES.findIndex((p) => p.id === id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="SIMZ Visual Exhibition Gallery"
      className="border-t border-[#141311]/12 bg-[#F7F3EC] py-16 sm:py-22 lg:py-26 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Exhibition Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#141311]/12">
          <div className="lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#6B655C] mb-3">
              <span className="font-num">02</span> / Visual Exhibition — The Gallery
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[0.96] tracking-tight text-[#141311]">
              Color, Light &amp; <span className="italic">Draped Form</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex flex-col items-start lg:items-end justify-between gap-4">
            <p className="text-xs leading-relaxed text-[#6B655C] lg:text-right max-w-xs">
              A full-color visual study of sandstone sunlight, rich mineral dyes, and natural textile movement.
            </p>
            <ArrowLink to="/gallery" label="Enter Full Exhibition" />
          </div>
        </div>

        {/* Row 1: Wide Golden Colonnade + Five-Bolt Color Palette */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="lg:col-span-8 group cursor-pointer"
            onClick={() => openPlateById(p0.id)}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#EAE3D7]">
              <img
                src={p0.image}
                alt={p0.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-[#141311]/0 transition-colors duration-500 group-hover:bg-[#141311]/12" />
              <span className="pointer-events-none absolute bottom-4 right-4 bg-[#F7F3EC]/92 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#141311] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Inspect {p0.plateNumber}
              </span>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mr-3">
                  {p0.plateNumber}
                </span>
                <span className="font-serif italic text-xl text-[#141311]">{p0.title}</span>
              </div>
              <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">
                {p0.study}
              </span>
            </figcaption>
          </motion.figure>

          <motion.figure
            style={{ y: driftSlow }}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-4 lg:mt-8 group cursor-pointer"
            onClick={() => openPlateById(p1.id)}
          >
            <div className="relative aspect-[4/4.6] overflow-hidden bg-[#EAE3D7]">
              <img
                src={p1.image}
                alt={p1.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute bottom-4 right-4 bg-[#F7F3EC]/92 px-3 py-1.5 text-[9px] uppercase tracking-[0.22em] text-[#141311] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                Inspect {p1.plateNumber}
              </span>
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-3">
              <span className="font-serif italic text-xl text-[#141311]">{p1.title}</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                {p1.plateNumber}
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* Row 2: Rich Full-Color Textile Triptych */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
            className="md:col-span-4 group cursor-pointer"
            onClick={() => openPlateById(p2.id)}
          >
            <div className="relative aspect-[4/4.6] overflow-hidden bg-[#EAE3D7]">
              <img
                src={p2.image}
                alt={p2.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between">
              <span className="font-serif italic text-lg text-[#141311]">{p2.title}</span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                {p2.plateNumber}
              </span>
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_EDITORIAL }}
            className="md:col-span-4 space-y-6"
          >
            <div className="border-t border-b border-[#141311]/15 py-5 text-center px-2">
              <p className="font-serif italic text-2xl sm:text-[26px] leading-snug text-[#141311]">
                “Warm ivory, oxblood, olive, and desert sand—pigment woven directly into yarn.”
              </p>
            </div>
            <figure className="group cursor-pointer" onClick={() => openPlateById(p3.id)}>
              <div className="relative aspect-[4/4.2] overflow-hidden bg-[#141311]">
                <img
                  src={p3.image}
                  alt={p3.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between">
                <span className="font-serif italic text-lg text-[#141311]">{p3.title}</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                  {p3.plateNumber}
                </span>
              </figcaption>
            </figure>
          </motion.div>

          <div className="md:col-span-4 space-y-8">
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EASE_EDITORIAL }}
              className="group cursor-pointer"
              onClick={() => openPlateById(p4.id)}
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#EAE3D7]">
                <img
                  src={p4.image}
                  alt={p4.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between">
                <span className="font-serif italic text-lg text-[#141311]">{p4.title}</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                  {p4.plateNumber}
                </span>
              </figcaption>
            </motion.figure>

            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
              className="group cursor-pointer"
              onClick={() => openPlateById(p5.id)}
            >
              <div className="relative aspect-[5/4] overflow-hidden bg-[#EAE3D7]">
                <img
                  src={p5.image}
                  alt={p5.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-2.5 flex items-baseline justify-between">
                <span className="font-serif italic text-lg text-[#141311]">{p5.title}</span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                  {p5.plateNumber}
                </span>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>

      <EditorialLightbox
        plates={GALLERY_PLATES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};
