import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { COLLECTIONS } from '../../data/collections';
import { EditorialImage } from '../ui/EditorialImage';
import { ArrowLink } from '../ui/ArrowLink';
import { fadeUpEditorial } from '../../lib/motion';

export const ShopByCollectionSection: React.FC = () => {
  return (
    <section
      aria-label="Shop by Collection"
      className="border-t border-[#141311]/12 bg-[#F7F3EC] py-14 sm:py-20 lg:py-22"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#141311]/12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              <span className="font-num">02</span> / Curated Fabric Houses
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-[#141311]">
              Shop by <span className="italic">Weave</span>
            </h2>
          </div>
          <ArrowLink to="/shop" label="All Fabrics" />
        </div>

        {/* Staggered Asymmetric Mini-Campaigns */}
        <div className="mt-10 space-y-12 lg:space-y-16">
          {COLLECTIONS.map((col, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.article
                key={col.slug}
                variants={fadeUpEditorial}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
              >
                {/* Image Column — Alternates position for visual rhythm */}
                <div
                  className={
                    isEven
                      ? 'lg:col-span-6'
                      : 'lg:col-span-6 lg:col-start-7 lg:order-2'
                  }
                >
                  <Link
                    to={`/collections/${col.slug}`}
                    className="group block focus-visible:outline-offset-4"
                  >
                    <EditorialImage
                      src={col.heroImage}
                      alt={`${col.title} men's unstitched collection campaign`}
                      aspectClass="aspect-[4/3] lg:max-h-[430px]"
                      objectPosition={col.slug === 'wash-and-wear' ? 'object-[50%_20%]' : 'object-center'}
                    />
                  </Link>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={
                    isEven
                      ? 'lg:col-span-5 lg:col-start-8'
                      : 'lg:col-span-5 lg:col-start-1 lg:order-1'
                  }
                >
                  <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-4">
                    <span className="font-num">{col.indexNumber}</span>
                    <span className="h-[1px] w-8 bg-[#141311]/25" />
                    <span>{col.seasonTag}</span>
                  </div>

                  <h3 className="font-serif font-light text-3xl sm:text-5xl leading-[1.02] text-[#141311]">
                    <Link
                      to={`/collections/${col.slug}`}
                      className="hover:italic transition-all"
                    >
                      {col.title}
                    </Link>
                  </h3>

                  <p className="mt-3 font-serif italic text-lg text-[#3B4737]">
                    {col.editorialTagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#141311]/80">
                    {col.description}
                  </p>

                  <div className="mt-8">
                    <ArrowLink to={`/collections/${col.slug}`} label={`Explore ${col.title}`} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
