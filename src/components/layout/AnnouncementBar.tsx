import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { STOREFRONT_CONFIG } from '../../data/config';

export const AnnouncementBar: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (!STOREFRONT_CONFIG.announcement.enabled || dismissed) {
    return null;
  }

  return (
    <div className="relative z-50 bg-[#141311] text-[#F7F3EC] px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-4 pr-7 text-center">
        <span className="font-num truncate">{STOREFRONT_CONFIG.announcement.text}</span>
        <Link
          to={STOREFRONT_CONFIG.announcement.ctaTo}
          className="hidden sm:inline-block shrink-0 border-b border-[#F7F3EC]/50 pb-px text-[#EAE0CC] transition-colors hover:border-[#F7F3EC] hover:text-[#F7F3EC]"
        >
          {STOREFRONT_CONFIG.announcement.ctaLabel}
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#F7F3EC]/70 transition-colors hover:text-[#F7F3EC]"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
