import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, Trash2, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getProductById } from '../../data/products';
import { formatPKR } from '../../data/config';
import { drawerSlideRight } from '../../lib/motion';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    closeAllOverlays,
    toggleWishlist,
    addToCart,
    openCart,
  } = useStore();

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeAllOverlays}
            className="fixed inset-0 bg-[#141311]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            variants={drawerSlideRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Saved Fabrics"
            className="fixed inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-[#F7F3EC] text-[#141311] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141311]/12 px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl font-normal tracking-tight">
                  Saved Fabrics (<span className="font-num">{wishlist.length}</span>)
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                  Personal Textile Shortlist
                </p>
              </div>
              <button
                type="button"
                onClick={closeAllOverlays}
                aria-label="Close saved fabrics"
                className="p-1.5 text-[#141311]/75 hover:text-[#141311]"
              >
                <X className="h-5 w-5 stroke-[1.35]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {wishlist.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <Heart className="h-9 w-9 text-[#6B655C] stroke-[1.1] mb-4" />
                  <h3 className="font-serif text-2xl text-[#141311]">No saved fabrics yet</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6B655C] leading-relaxed">
                    Save unstitched suit lengths you would like to compare for seasonal tailoring.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeAllOverlays}
                    className="mt-7 inline-flex items-center gap-2 border border-[#141311] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#F7F3EC]"
                  >
                    <span>Explore Fabrics</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#141311]/10">
                  {wishlist.map((id) => {
                    const product = getProductById(id);
                    if (!product) return null;
                    const defaultShade =
                      product.shades.find((s) => s.inStock) ?? product.shades[0];
                    const defaultCut = product.cutOptions[0];

                    return (
                      <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={closeAllOverlays}
                          className="h-28 w-22 shrink-0 overflow-hidden bg-[#EAE3D7]"
                        >
                          <img
                            src={defaultShade.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={closeAllOverlays}
                                className="font-serif text-lg text-[#141311] hover:underline underline-offset-4 truncate"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(product.id)}
                                aria-label={`Remove ${product.name} from saved`}
                                className="p-1 text-[#6B655C] hover:text-[#5A2229] cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4 stroke-[1.35]" />
                              </button>
                            </div>
                            <p className="text-xs text-[#6B655C]">
                              {product.categoryLabel} · <span className="font-num">{formatPKR(product.pricePKR)}</span>
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              addToCart(product.id, defaultShade.id, defaultCut.id, 1);
                              openCart();
                            }}
                            className="mt-3 w-full border border-[#141311]/25 py-2 text-[10px] uppercase tracking-[0.2em] text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#F7F3EC] cursor-pointer"
                          >
                            Move to Bag (<span className="font-num">{defaultCut.id}</span>)
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
