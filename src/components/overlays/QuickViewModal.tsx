import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../data/config';
import { EASE_EDITORIAL } from '../../lib/motion';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    openCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedShadeId, setSelectedShadeId] = useState('');
  const [selectedCutId, setSelectedCutId] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      const firstInStock =
        quickViewProduct.shades.find((s) => s.inStock) ?? quickViewProduct.shades[0];
      setSelectedShadeId(firstInStock.id);
      setSelectedCutId(quickViewProduct.cutOptions[0].id);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const activeShade =
    quickViewProduct.shades.find((s) => s.id === selectedShadeId) ??
    quickViewProduct.shades[0];
  const activeCut =
    quickViewProduct.cutOptions.find((c) => c.id === selectedCutId) ??
    quickViewProduct.cutOptions[0];
  const finalPrice = quickViewProduct.pricePKR + activeCut.priceDelta;
  const saved = isWishlisted(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-[#141311]/55 backdrop-blur-[2px]"
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view: ${quickViewProduct.name}`}
          className="relative z-10 grid w-full max-w-4xl grid-cols-1 md:grid-cols-12 bg-[#F7F3EC] text-[#141311] shadow-2xl overflow-hidden max-h-[90vh]"
        >
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute right-4 top-4 z-20 p-2 bg-[#F7F3EC]/85 text-[#141311] hover:bg-[#141311] hover:text-[#F7F3EC] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4 stroke-[1.5]" />
          </button>

          <div className="md:col-span-6 bg-[#EAE3D7] aspect-[4/5] md:aspect-auto md:h-full max-h-[420px] md:max-h-none overflow-hidden">
            <img
              src={activeShade.image}
              alt={`${quickViewProduct.name} in ${activeShade.name}`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                  {quickViewProduct.categoryLabel} · <span className="font-num">{quickViewProduct.sku}</span>
                </span>
                {quickViewProduct.availability === 'limited' && (
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#5A2229] font-medium">
                    Limited Cut
                  </span>
                )}
              </div>

              <h2 className="mt-2 font-serif text-3xl font-normal leading-tight">
                {quickViewProduct.name}
              </h2>
              <p className="mt-1 text-sm text-[#6B655C]">{quickViewProduct.subtitle}</p>
              <p className="font-num mt-4 text-lg font-medium tracking-[0.04em]">
                {formatPKR(finalPrice)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#141311]/85">
                {quickViewProduct.description}
              </p>

              {/* Shade selector */}
              <div className="mt-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-2.5">
                  Shade: <span className="text-[#141311]">{activeShade.name}</span>
                  {!activeShade.inStock && (
                    <span className="ml-2 text-[#5A2229]">(Sold Out)</span>
                  )}
                </p>
                <div className="flex items-center gap-2.5">
                  {quickViewProduct.shades.map((shade) => (
                    <button
                      key={shade.id}
                      type="button"
                      onClick={() => setSelectedShadeId(shade.id)}
                      aria-label={`Select shade ${shade.name}`}
                      className={`relative h-7 w-7 border transition-transform cursor-pointer ${
                        shade.id === activeShade.id
                          ? 'border-[#141311] scale-110'
                          : 'border-[#141311]/25'
                      } ${!shade.inStock ? 'opacity-45' : ''}`}
                      style={{ backgroundColor: shade.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Cut Length selector */}
              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-2.5">
                  Unstitched Cut Length
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {quickViewProduct.cutOptions.map((cut) => {
                    const active = cut.id === activeCut.id;
                    return (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => setSelectedCutId(cut.id)}
                        className={`border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                            : 'border-[#141311]/20 bg-[#FAF7F2] text-[#141311] hover:border-[#141311]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-medium">
                          <span className="font-num">{cut.label}</span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </div>
                        <p
                          className={`font-num text-[10px] mt-0.5 ${
                            active ? 'text-[#F7F3EC]/75' : 'text-[#6B655C]'
                          }`}
                        >
                          {cut.meters}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#141311]/10">
              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={!activeShade.inStock}
                  onClick={() => {
                    addToCart(quickViewProduct.id, activeShade.id, activeCut.id, 1);
                    setQuickViewProduct(null);
                    openCart();
                  }}
                  className="flex-1 bg-[#141311] py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                >
                  {activeShade.inStock ? 'Add Length to Bag' : 'Shade Unavailable'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  aria-label={saved ? 'Remove from saved' : 'Save fabric'}
                  className={`border px-4 transition-colors cursor-pointer ${
                    saved
                      ? 'border-[#3B4737] bg-[#3B4737] text-[#F7F3EC]'
                      : 'border-[#141311]/25 text-[#141311] hover:border-[#141311]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="block text-center text-[11px] uppercase tracking-[0.2em] text-[#6B655C] underline underline-offset-4 hover:text-[#141311] pt-1"
              >
                View Full Textile Specifications
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
