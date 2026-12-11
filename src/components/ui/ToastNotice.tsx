import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { EASE_EDITORIAL } from '../../lib/motion';

export const ToastNotice: React.FC = () => {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-6 z-50 flex items-center gap-2.5 bg-[#141311] text-[#F7F3EC] px-5 py-3 shadow-xl border border-[#F7F3EC]/15"
        >
          <Check className="h-3.5 w-3.5 text-[#C6B9A3]" />
          <span className="text-xs tracking-[0.08em]">{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
