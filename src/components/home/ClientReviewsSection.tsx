import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { INITIAL_REVIEWS } from '../../data/reviews';
import { ArrowLink } from '../ui/ArrowLink';
import { fadeUpEditorial } from '../../lib/motion';

export const ClientReviewsSection: React.FC = () => {
  const highlights = INITIAL_REVIEWS.slice(0, 3);

  return (
    <section
      aria-label="Client Reviews"
      className="border-t border-[#141311]/12 bg-[#F7F3EC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[#141311]/12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              <span className="font-num">06</span> / Client Impressions
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.02] text-[#141311]">
              Words after <span className="italic">tailoring.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <div className="flex items-center gap-2 text-xs text-[#141311]">
              <div className="flex items-center gap-0.5 text-[#3B4737]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-num font-medium">4.9 / 5.0</span>
              <span className="text-[#6B655C]">
                (<span className="font-num">{INITIAL_REVIEWS.length}</span> verified notes)
              </span>
            </div>
            <ArrowLink to="/reviews" label="Read All Reviews" />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((rev, idx) => (
            <motion.article
              key={rev.id}
              variants={fadeUpEditorial}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08 }}
              className="border border-[#141311]/12 bg-[#FAF7F2] p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-0.5 text-[#3B4737]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                  <span className="font-num text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">
                    {rev.dateLabel}
                  </span>
                </div>

                <h3 className="font-serif text-2xl leading-snug text-[#141311]">
                  “{rev.headline}”
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#141311]/80">
                  {rev.comment}
                </p>
              </div>

              <div className="border-t border-[#141311]/10 pt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#141311]">{rev.author}</p>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">
                    {rev.city} · <span className="font-num">{rev.cutPurchased}</span>
                  </p>
                </div>
                <Link
                  to={`/product/${rev.fabricSlug}`}
                  className="text-[10px] uppercase tracking-[0.18em] text-[#3B4737] underline underline-offset-4 hover:text-[#141311] shrink-0"
                >
                  {rev.fabricName}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
