import React from 'react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../product/ProductCard';
import { ArrowLink } from '../ui/ArrowLink';

export const FeaturedProductsSection: React.FC = () => {
  const featured = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  // Asymmetric editorial pairing: row 1 (5 + 4 + 3 offset), row 2 (4 + 5 + 3)
  const [p1, p2, p3, p4, p5, p6] = featured;

  return (
    <section
      aria-label="Featured Unstitched Lengths"
      className="border-t border-[#141311]/12 bg-[#FAF7F2] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12 border-b border-[#141311]/12">
          <div>
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              <span className="font-num">01</span> / Measured Suiting Lengths
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-6xl leading-[0.98] tracking-tight text-[#141311]">
              Featured <span className="italic">Editions</span>
            </h2>
          </div>
          <ArrowLink to="/shop" label="Shop Full Catalog" />
        </div>

        {/* Row 1: Deliberately varied proportions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {p1 && (
            <div className="md:col-span-5">
              <ProductCard product={p1} aspectClass="aspect-[3/4]" />
            </div>
          )}
          {p2 && (
            <div className="md:col-span-4 md:mt-14">
              <ProductCard product={p2} aspectClass="aspect-[4/5]" />
            </div>
          )}
          {p3 && (
            <div className="md:col-span-3 md:mt-6">
              <ProductCard product={p3} aspectClass="aspect-[4/5]" />
            </div>
          )}
        </div>

        {/* Row 2: Inverted editorial cadence */}
        <div className="mt-16 lg:mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {p4 && (
            <div className="md:col-span-4 md:mt-10">
              <ProductCard product={p4} aspectClass="aspect-[4/5]" />
            </div>
          )}
          {p5 && (
            <div className="md:col-span-5">
              <ProductCard product={p5} aspectClass="aspect-[3/4]" />
            </div>
          )}
          {p6 && (
            <div className="md:col-span-3 md:mt-16">
              <ProductCard product={p6} aspectClass="aspect-[4/5]" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
