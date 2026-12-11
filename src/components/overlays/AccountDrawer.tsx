import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Scissors, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { drawerSlideRight } from '../../lib/motion';

export const AccountDrawer: React.FC = () => {
  const {
    isAccountOpen,
    closeAllOverlays,
    tailorNotes,
    saveTailorNotes,
    openWishlist,
    openCart,
    wishlist,
    cartCount,
  } = useStore();

  const [form, setForm] = useState(tailorNotes);

  useEffect(() => {
    setForm(tailorNotes);
  }, [tailorNotes, isAccountOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveTailorNotes(form);
  };

  return (
    <AnimatePresence>
      {isAccountOpen && (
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
            aria-label="Client Profile and Tailoring Card"
            className="fixed inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-[#F7F3EC] text-[#141311] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141311]/12 px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl font-normal tracking-tight">
                  Client &amp; Tailor Card
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                  Local Browser Profile
                </p>
              </div>
              <button
                type="button"
                onClick={closeAllOverlays}
                aria-label="Close profile panel"
                className="p-1.5 text-[#141311]/75 hover:text-[#141311]"
              >
                <X className="h-5 w-5 stroke-[1.35]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="border border-[#141311]/12 bg-[#FAF7F2] p-4 flex items-start gap-3">
                <Info className="h-4 w-4 text-[#3B4737] shrink-0 mt-0.5" />
                <p className="text-xs text-[#6B655C] leading-relaxed">
                  Live user sign-in is not connected in this preview. Use this personal tailoring measurement card to store your darzi specifications locally in your browser.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={openWishlist}
                  className="border border-[#141311]/15 bg-[#FAF7F2] px-4 py-3 text-left transition-colors hover:border-[#141311] cursor-pointer"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">Saved</p>
                  <p className="font-serif text-xl mt-0.5">
                    <span className="font-num">{wishlist.length}</span> Fabrics
                  </p>
                </button>
                <button
                  type="button"
                  onClick={openCart}
                  className="border border-[#141311]/15 bg-[#FAF7F2] px-4 py-3 text-left transition-colors hover:border-[#141311] cursor-pointer"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">Bag</p>
                  <p className="font-serif text-xl mt-0.5">
                    <span className="font-num">{cartCount}</span> Lengths
                  </p>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                <div className="flex items-center gap-2 border-b border-[#141311]/12 pb-2">
                  <Scissors className="h-4 w-4 text-[#3B4737] stroke-[1.4]" />
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium">
                    Personal Measurements (Inches)
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'collarInches', label: 'Collar / Ban' },
                    { key: 'chestInches', label: 'Chest' },
                    { key: 'shoulderInches', label: 'Shoulder' },
                    { key: 'sleeveInches', label: 'Sleeve' },
                    { key: 'kameezLengthInches', label: 'Kameez Length' },
                    { key: 'shalwarLengthInches', label: 'Shalwar Length' },
                  ].map((field) => (
                    <label key={field.key} className="block">
                      <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                        {field.label}
                      </span>
                      <input
                        type="text"
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="font-num w-full border border-[#141311]/20 bg-[#FAF7F2] px-3 py-2 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                      />
                    </label>
                  ))}
                </div>

                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                    Preferred Collar &amp; Cuff Style
                  </span>
                  <input
                    type="text"
                    value={form.cuffStyle}
                    onChange={(e) => setForm((prev) => ({ ...prev, cuffStyle: e.target.value }))}
                    className="w-full border border-[#141311]/20 bg-[#FAF7F2] px-3 py-2 text-sm text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                    Darzi Notes
                  </span>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    className="w-full border border-[#141311]/20 bg-[#FAF7F2] px-3 py-2 text-sm text-[#141311] focus:border-[#141311] focus:outline-none resize-none"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#141311] py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] cursor-pointer"
                >
                  Save Tailor Measurements
                </button>
              </form>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
