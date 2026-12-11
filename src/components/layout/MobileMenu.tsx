import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, User, Heart } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { COLLECTIONS } from '../../data/collections';
import { drawerSlideLeft, EASE_EDITORIAL } from '../../lib/motion';

export const MobileMenu: React.FC = () => {
  const {
    isMobileMenuOpen,
    closeAllOverlays,
    openAccount,
    openWishlist,
    wishlist,
  } = useStore();

  const mainLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop All Fabrics', to: '/shop' },
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Reviews', to: '/reviews' },
    { label: 'Our Story & Yardage', to: '/story' },
  ];

  return (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeAllOverlays}
            className="fixed inset-0 bg-[#141311]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            variants={drawerSlideLeft}
            initial="hidden"
            animate="visible"
            exit="exit"
            aria-label="Mobile Navigation"
            className="fixed inset-y-0 left-0 flex w-full max-w-[360px] flex-col bg-[#F7F3EC] text-[#141311] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141311]/10 px-6 py-5">
              <span className="font-serif text-xl tracking-[0.26em] uppercase">SIMZ</span>
              <button
                type="button"
                onClick={closeAllOverlays}
                aria-label="Close navigation menu"
                className="p-1.5 text-[#141311]/80 hover:text-[#141311]"
              >
                <X className="h-5 w-5 stroke-[1.35]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-4">
                Navigation
              </p>
              <nav className="flex flex-col gap-3">
                {mainLinks.map((link, idx) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.4, ease: EASE_EDITORIAL }}
                  >
                    <Link
                      to={link.to}
                      onClick={closeAllOverlays}
                      className="block font-serif text-3xl font-light tracking-tight text-[#141311] py-1 hover:italic"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-10 border-t border-[#141311]/10 pt-7">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-4">
                  Unstitched Collections
                </p>
                <div className="flex flex-col gap-2.5">
                  {COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      to={`/collections/${col.slug}`}
                      onClick={closeAllOverlays}
                      className="flex items-baseline justify-between py-1 text-sm text-[#141311]/85 hover:text-[#141311]"
                    >
                      <span>{col.title}</span>
                      <span className="font-num text-[10px] tracking-[0.18em] text-[#6B655C]">
                        {col.indexNumber}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#141311]/10 px-6 py-5 bg-[#EFE9DF]/60 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={openAccount}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#141311]"
              >
                <User className="h-4 w-4 stroke-[1.35]" />
                <span>Tailor Card</span>
              </button>
              <button
                type="button"
                onClick={openWishlist}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#141311]"
              >
                <Heart className="h-4 w-4 stroke-[1.35]" />
                <span>Saved (<span className="font-num">{wishlist.length}</span>)</span>
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
