import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { GalleryPlate } from '../../data/gallery';
import { EASE_EDITORIAL } from '../../lib/motion';

interface EditorialLightboxProps {
  plates: GalleryPlate[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const EditorialLightbox: React.FC<EditorialLightboxProps> = ({
  plates,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < plates.length;
  const plate = isOpen && activeIndex !== null ? plates[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % plates.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + plates.length) % plates.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, plates.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && plate && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery plate ${plate.plateNumber}: ${plate.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0E0D0B]/96 text-[#F7F3EC] p-4 sm:p-8 lg:p-10"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-[#F7F3EC]/12 pb-4">
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-[#C6B9A3]">
              <span>{plate.plateNumber}</span>
              <span className="h-[1px] w-6 bg-[#F7F3EC]/25" />
              <span>{plate.mood}</span>
              <span className="hidden sm:inline text-[#F7F3EC]/45">·</span>
              <span className="hidden sm:inline">{plate.study}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close exhibition plate"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#F7F3EC]/80 hover:text-[#F7F3EC] cursor-pointer p-1"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-5 w-5 stroke-[1.35]" />
            </button>
          </div>

          {/* Center Plate & Caption */}
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 max-w-[1360px] mx-auto w-full">
            <motion.div
              key={plate.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="lg:col-span-8 flex items-center justify-center max-h-[68vh]"
            >
              <img
                src={plate.image}
                alt={plate.title}
                className="max-h-[68vh] w-auto max-w-full object-contain shadow-2xl"
              />
            </motion.div>

            <motion.div
              key={`${plate.id}-text`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
              className="lg:col-span-4 space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B9A3]">
                SIMZ Archive Exhibition
              </p>
              <h2 className="font-serif font-light text-3xl sm:text-5xl leading-[1.04]">
                {plate.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#F7F3EC]/78">{plate.caption}</p>
            </motion.div>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-center justify-between border-t border-[#F7F3EC]/12 pt-4">
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + plates.length) % plates.length)}
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]/80 hover:text-[#F7F3EC] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 stroke-[1.35]" />
              <span>Previous Plate</span>
            </button>

            <span className="font-num text-[11px] tracking-[0.2em] text-[#C6B9A3]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(plates.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % plates.length)}
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]/80 hover:text-[#F7F3EC] cursor-pointer"
            >
              <span>Next Plate</span>
              <ArrowRight className="h-4 w-4 stroke-[1.35]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
