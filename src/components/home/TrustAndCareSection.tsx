import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { STOREFRONT_CONFIG } from '../../data/config';

type PolicyKey = 'shipping' | 'exchanges' | 'care' | 'faq';

const TOPICS: { key: PolicyKey; label: string }[] = [
  { key: 'faq', label: 'Yardage & Sizing FAQ' },
  { key: 'care', label: 'Fabric Care' },
  { key: 'shipping', label: 'Shipping & Dispatch' },
  { key: 'exchanges', label: 'Returns & Exchanges' },
];

export const TrustAndCareSection: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<PolicyKey>('faq');
  const [openIndex, setOpenIndex] = useState<number>(0);

  const policy = STOREFRONT_CONFIG.policies[activeTopic];

  return (
    <section
      aria-label="Client Services and Fabric Guidance"
      className="border-t border-[#141311]/12 bg-[#FAF7F2] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              <span className="font-num">07</span> / Client Services
            </p>
            <h2 className="font-serif font-light text-4xl sm:text-5xl leading-[1.04] text-[#141311]">
              Clarity before <span className="italic">you cut.</span>
            </h2>
            <p className="mt-4 text-xs leading-relaxed text-[#6B655C]">
              Configurable storefront guidelines covering unstitched yardage, pre-soaking, courier thresholds, and unaltered exchange inspection.
            </p>

            <div className="mt-8 flex flex-col border-t border-[#141311]/12">
              {TOPICS.map((t) => {
                const active = t.key === activeTopic;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => {
                      setActiveTopic(t.key);
                      setOpenIndex(0);
                    }}
                    className={`flex items-center justify-between border-b border-[#141311]/12 py-3.5 text-left text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#141311] font-medium'
                        : 'text-[#6B655C] hover:text-[#141311]'
                    }`}
                  >
                    <span>{t.label}</span>
                    {active && <span className="h-1.5 w-1.5 bg-[#3B4737]" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="flex items-baseline justify-between border-b border-[#141311]/15 pb-4">
              <div>
                <h3 className="font-serif text-3xl text-[#141311]">{policy.title}</h3>
                <p className="text-xs text-[#6B655C] mt-1">{policy.summary}</p>
              </div>
              <Link
                to={`/policies/${activeTopic}`}
                className="text-[10px] uppercase tracking-[0.2em] text-[#141311] underline underline-offset-4 hover:text-[#3B4737]"
              >
                Full Policy Page
              </Link>
            </div>

            <div className="divide-y divide-[#141311]/12">
              {policy.items.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.heading} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl text-[#141311]">
                        {item.heading}
                      </span>
                      {isOpen ? (
                        <Minus className="h-4 w-4 shrink-0 text-[#141311]" />
                      ) : (
                        <Plus className="h-4 w-4 shrink-0 text-[#6B655C]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#141311]/80 pr-8">
                        {item.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
