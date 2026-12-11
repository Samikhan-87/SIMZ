import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, MessageSquare, X, Send, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { formatPKR } from '../../data/config';
import { EASE_EDITORIAL } from '../../lib/motion';
import { Product } from '../../types/commerce';

type ActivePanel = 'none' | 'stylist' | 'whatsapp';

const QUICK_PROMPTS = [
  'Summer Friday Wear',
  'Tall Frame (6\'2"+)',
  'Ceremonial Evening',
  'Low-Wrinkle Travel',
  'Warm Merino Wool',
];

function recommendFabrics(input: string): { reply: string; matches: Product[]; cutNote: string } {
  const q = input.toLowerCase();

  if (q.includes('tall') || q.includes('6\'') || q.includes('5.0') || q.includes('extended')) {
    return {
      reply:
        'For frames above 6\'1" or generous pleated cuts, select the 5.0m Extended Cut (58" loom width) on any suiting length below.',
      cutNote: 'Recommended Cut: 5.0m Extended',
      matches: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]],
    };
  }

  if (q.includes('ceremon') || q.includes('evening') || q.includes('wedding') || q.includes('waistcoat')) {
    return {
      reply:
        'For evening gatherings and formal ceremonies, pure spun Boski or tonal oxblood jacquard deliver quiet depth under warm light.',
      cutNote: '2.25m Waistcoat or 4.5m Suit',
      matches: [PRODUCTS[4], PRODUCTS[1], PRODUCTS[8]],
    };
  }

  if (q.includes('travel') || q.includes('wrinkle') || q.includes('wash') || q.includes('office')) {
    return {
      reply:
        'High-twist Wash & Wear micro-twill stays crisp through long commutes and travel with minimal pressing.',
      cutNote: 'Recommended Cut: 4.5m Standard',
      matches: [PRODUCTS[2], PRODUCTS[7]],
    };
  }

  if (q.includes('winter') || q.includes('wool') || q.includes('merino') || q.includes('cold')) {
    return {
      reply:
        'Our brushed Merino Wool and two-ply Karandi suiting offer natural warmth with a structured, non-itchy finish.',
      cutNote: '205–260 GSM Winter Weight',
      matches: [PRODUCTS[5], PRODUCTS[9], PRODUCTS[3]],
    };
  }

  if (q.includes('summer') || q.includes('friday') || q.includes('cotton') || q.includes('hot')) {
    return {
      reply:
        'Double-mercerized Egyptian Giza cotton and crisp bone Latha breathe effortlessly in warm Pakistani daylight.',
      cutNote: 'Pre-soak 3 hrs before cutting',
      matches: [PRODUCTS[0], PRODUCTS[6], PRODUCTS[1]],
    };
  }

  return {
    reply:
      'Here are three cornerstone SIMZ lengths across warm-weather Giza cotton, ceremonial Boski, and all-season Wash & Wear.',
    cutNote: '4.5m & 5.0m × 58" Width',
    matches: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[2]],
  };
}

export const ConciergeDock: React.FC = () => {
  const [activePanel, setActivePanel] = useState<ActivePanel>('none');
  const [query, setQuery] = useState('Summer Friday Wear');
  const [draftInput, setDraftInput] = useState('');
  const [waNote, setWaNote] = useState(
    'Assalam-o-Alaikum SIMZ Atelier, I would like advice on selecting an unstitched men’s suit length.'
  );

  const recommendation = useMemo(() => recommendFabrics(query), [query]);

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftInput.trim();
    if (!trimmed) return;
    setQuery(trimmed);
    setDraftInput('');
  };

  return (
    <>
      {/* 1. Bottom-Center Floating SIMZ Stylist Panel + Bar */}
      <AnimatePresence>
        {activePanel === 'stylist' && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            role="dialog"
            aria-label="SIMZ Fabric Stylist"
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-2rem)] max-w-[400px] border border-[#141311]/20 bg-[#FAF7F2] text-[#141311] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141311]/12 bg-[#141311] px-4 py-3 text-[#F7F3EC]">
              <div className="flex items-center gap-2.5">
                <Compass className="h-4 w-4 text-[#C6B9A3] stroke-[1.5]" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] font-medium">
                    SIMZ Fabric Stylist
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#C6B9A3]">
                    Unstitched Weave &amp; Cut Advisor
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePanel('none')}
                aria-label="Close fabric stylist"
                className="p-1 text-[#F7F3EC]/75 hover:text-[#F7F3EC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => {
                  const active = query === prompt;
                  return (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => setQuery(prompt)}
                      className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                          : 'border-[#141311]/18 bg-[#F7F3EC] text-[#141311]/80 hover:border-[#141311]'
                      }`}
                    >
                      {prompt}
                    </button>
                  );
                })}
              </div>

              <div className="border-l-2 border-[#3B4737] pl-3 py-0.5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#3B4737] font-medium mb-1">
                  {recommendation.cutNote}
                </p>
                <p className="text-xs leading-relaxed text-[#141311]/85">
                  {recommendation.reply}
                </p>
              </div>

              <div className="space-y-2.5">
                {recommendation.matches.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.slug}`}
                    onClick={() => setActivePanel('none')}
                    className="group flex items-center gap-3 border border-[#141311]/12 bg-[#F7F3EC] p-2.5 transition-colors hover:border-[#141311]"
                  >
                    <img
                      src={item.shades[0].image}
                      alt={item.name}
                      className="h-14 w-11 shrink-0 object-cover bg-[#EAE3D7]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] uppercase tracking-[0.16em] text-[#6B655C]">
                        {item.categoryLabel}
                      </p>
                      <h4 className="font-serif text-base leading-tight text-[#141311] truncate">
                        {item.name}
                      </h4>
                      <p className="font-num text-[11px] font-medium text-[#141311] mt-0.5">
                        {formatPKR(item.pricePKR)}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#6B655C] group-hover:text-[#141311] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleAskSubmit}
              className="flex items-center border-t border-[#141311]/12 bg-[#F7F3EC] px-3 py-2"
            >
              <input
                type="text"
                value={draftInput}
                onChange={(e) => setDraftInput(e.target.value)}
                placeholder="Ask about cotton, boski, 5.0m cut..."
                className="w-full bg-transparent text-xs text-[#141311] placeholder:text-[#6B655C]/70 focus:outline-none py-1.5"
              />
              <button
                type="submit"
                aria-label="Submit fabric question"
                className="p-1.5 text-[#141311] hover:text-[#3B4737] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Center AI Stylist Trigger Bar (Distinct SIMZ Compass Emblem & Ink/Ivory Contrast) */}
      <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40">
        <button
          type="button"
          onClick={() =>
            setActivePanel((prev) => (prev === 'stylist' ? 'none' : 'stylist'))
          }
          aria-expanded={activePanel === 'stylist'}
          aria-label="Open SIMZ Fabric Stylist"
          className="flex items-center gap-3 border border-[#F7F3EC]/20 bg-[#141311] pl-2 pr-4 py-1.5 text-[#F7F3EC] shadow-2xl transition-colors hover:bg-[#23211E] cursor-pointer whitespace-nowrap"
        >
          <span className="flex h-7 w-7 items-center justify-center bg-[#F7F3EC] text-[#141311]">
            {activePanel === 'stylist' ? (
              <X className="h-3.5 w-3.5 stroke-[1.75]" />
            ) : (
              <Compass className="h-4 w-4 stroke-[1.6]" />
            )}
          </span>
          <span className="text-[11px] uppercase tracking-[0.2em] font-medium">
            {activePanel === 'stylist' ? 'Close Stylist' : 'Ask SIMZ Stylist'}
          </span>
        </button>
      </div>

      {/* 2. Bottom-Right WhatsApp Atelier Desk Panel + Trigger */}
      <AnimatePresence>
        {activePanel === 'whatsapp' && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            role="dialog"
            aria-label="SIMZ Atelier Desk"
            className="fixed bottom-20 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] max-w-[340px] border border-[#141311]/18 bg-[#FAF7F2] text-[#141311] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141311]/12 bg-[#3B4737] px-4 py-3 text-[#F7F3EC]">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="h-4 w-4 text-[#EAE0CC] stroke-[1.5]" />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] font-medium">
                    Atelier WhatsApp Desk
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#EAE0CC]/85">
                    Fabric &amp; Yardage Inquiries
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePanel('none')}
                aria-label="Close WhatsApp concierge"
                className="p-1 text-[#F7F3EC]/75 hover:text-[#F7F3EC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              <p className="text-xs leading-relaxed text-[#6B655C]">
                Edit your message below to open a direct WhatsApp inquiry with our textile concierge:
              </p>
              <textarea
                rows={3}
                value={waNote}
                onChange={(e) => setWaNote(e.target.value)}
                className="w-full border border-[#141311]/20 bg-[#F7F3EC] p-2.5 text-xs text-[#141311] focus:border-[#141311] focus:outline-none resize-none"
              />
              <a
                href={`https://wa.me/923000000000?text=${encodeURIComponent(waNote)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#3B4737] py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] transition-colors hover:bg-[#141311]"
              >
                <span>Open WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-4 sm:right-6 z-40">
        <button
          type="button"
          onClick={() =>
            setActivePanel((prev) => (prev === 'whatsapp' ? 'none' : 'whatsapp'))
          }
          aria-expanded={activePanel === 'whatsapp'}
          aria-label={activePanel === 'whatsapp' ? 'Close WhatsApp desk' : 'Open SIMZ WhatsApp concierge'}
          title="Atelier WhatsApp Desk"
          className={`flex h-11 w-11 items-center justify-center border shadow-2xl transition-colors cursor-pointer ${
            activePanel === 'whatsapp'
              ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
              : 'border-[#3B4737] bg-[#3B4737] text-[#F7F3EC] hover:bg-[#141311] hover:border-[#141311]'
          }`}
        >
          {activePanel === 'whatsapp' ? (
            <X className="h-4 w-4 stroke-[1.6]" />
          ) : (
            <MessageSquare className="h-4 w-4 stroke-[1.6]" />
          )}
        </button>
      </div>
    </>
  );
};
