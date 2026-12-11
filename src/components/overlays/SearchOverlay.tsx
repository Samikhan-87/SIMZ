import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { formatPKR } from '../../data/config';
import { EASE_EDITORIAL } from '../../lib/motion';

const QUICK_TAGS = ['Boski', 'Egyptian Cotton', 'Karandi', 'Wash & Wear', 'Merino Wool', 'Burgundy'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeAllOverlays } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAllOverlays();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeAllOverlays]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchCategory = p.categoryLabel.toLowerCase().includes(q);
      const matchComposition = p.composition.toLowerCase().includes(q);
      const matchSeason = p.season.toLowerCase().includes(q);
      const matchShade = p.shades.some((s) => s.name.toLowerCase().includes(q));
      return matchName || matchCategory || matchComposition || matchSeason || matchShade;
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeAllOverlays}
            className="fixed inset-0 bg-[#141311]/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: '-100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '-100%', opacity: 0.9 }}
            transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
            role="dialog"
            aria-modal="true"
            aria-label="Search unstitched fabrics"
            className="relative z-10 w-full bg-[#F7F3EC] text-[#141311] border-b border-[#141311]/12 shadow-xl"
          >
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-6 sm:py-8">
              <div className="flex items-center gap-4 border-b border-[#141311]/25 pb-4">
                <Search className="h-5 w-5 text-[#6B655C] stroke-[1.35] shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by weave, fabric, shade, or season (e.g. Boski, Giza, Merino Wool)..."
                  className="w-full bg-transparent font-serif text-xl sm:text-2xl text-[#141311] placeholder:text-[#6B655C]/65 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={closeAllOverlays}
                  aria-label="Close search"
                  className="p-2 text-[#141311]/75 hover:text-[#141311]"
                >
                  <X className="h-5 w-5 stroke-[1.35]" />
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mr-2">
                  Quick Filter:
                </span>
                {QUICK_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className={`px-3 py-1 text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                      query.toLowerCase() === tag.toLowerCase()
                        ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                        : 'border-[#141311]/18 text-[#141311]/80 hover:border-[#141311]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="ml-2 text-[11px] uppercase tracking-[0.16em] text-[#6B655C] underline underline-offset-4 hover:text-[#141311] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-4">
                  {query.trim() ? (
                    <>
                      <span className="font-num">{results.length}</span>{' '}
                      {results.length === 1 ? 'Fabric' : 'Fabrics'} Found
                    </>
                  ) : (
                    'Curated Highlights'
                  )}
                </p>

                {results.length === 0 ? (
                  <div className="py-10 text-center border border-[#141311]/10 bg-[#FAF7F2]">
                    <p className="font-serif text-2xl text-[#141311]">No matching fabric lengths</p>
                    <p className="mt-1 text-sm text-[#6B655C]">
                      Try searching for Boski, Cotton, Karandi, Wash &amp; Wear, or Merino Wool.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-h-[55vh] overflow-y-auto pr-1">
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeAllOverlays}
                        className="group flex gap-4 border border-[#141311]/10 bg-[#FAF7F2] p-3 transition-colors hover:border-[#141311]/35"
                      >
                        <div className="h-24 w-20 shrink-0 overflow-hidden bg-[#EAE3D7]">
                          <img
                            src={product.shades[0].image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="flex flex-col justify-between py-0.5 min-w-0">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">
                              {product.categoryLabel}
                            </p>
                            <h3 className="font-serif text-lg leading-snug text-[#141311] truncate">
                              {product.name}
                            </h3>
                          </div>
                          <p className="font-num text-xs font-medium tracking-[0.06em] text-[#141311]">
                            {formatPKR(product.pricePKR)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
