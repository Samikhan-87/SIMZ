import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { STOREFRONT_CONFIG } from '../data/config';
import { ArrowLink } from '../components/ui/ArrowLink';

type PolicyTopic = keyof typeof STOREFRONT_CONFIG.policies;

const TOPIC_LIST: { key: PolicyTopic; label: string }[] = [
  { key: 'shipping', label: 'Shipping & Dispatch' },
  { key: 'exchanges', label: 'Returns & Exchanges' },
  { key: 'care', label: 'Fabric Care' },
  { key: 'faq', label: 'Yardage & FAQ' },
  { key: 'privacy', label: 'Privacy Notice' },
  { key: 'terms', label: 'Terms of Storefront' },
];

export const PolicyPage: React.FC = () => {
  const { topic } = useParams<{ topic: string }>();
  const validTopic: PolicyTopic =
    topic && topic in STOREFRONT_CONFIG.policies ? (topic as PolicyTopic) : 'shipping';

  const policy = STOREFRONT_CONFIG.policies[validTopic];

  return (
    <main className="min-h-[75vh] bg-[#F7F3EC] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
              Client Services
            </p>
            <h1 className="font-serif text-4xl font-light text-[#141311]">
              Storefront Policies
            </h1>
            <nav aria-label="Policy topics" className="mt-8 flex flex-col border-t border-[#141311]/12">
              {TOPIC_LIST.map((item) => (
                <Link
                  key={item.key}
                  to={`/policies/${item.key}`}
                  className={`border-b border-[#141311]/12 py-3.5 text-xs uppercase tracking-[0.18em] transition-colors ${
                    item.key === validTopic
                      ? 'text-[#141311] font-medium'
                      : 'text-[#6B655C] hover:text-[#141311]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6 bg-[#FAF7F2] border border-[#141311]/12 p-6 sm:p-10">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#3B4737]">
              Configurable Storefront Policy
            </p>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#141311]">
              {policy.title}
            </h2>
            <p className="mt-2 text-sm text-[#6B655C]">{policy.summary}</p>

            <div className="mt-8 divide-y divide-[#141311]/12 border-t border-[#141311]/12">
              {policy.items.map((item) => (
                <div key={item.heading} className="py-6">
                  <h3 className="font-serif text-2xl text-[#141311]">{item.heading}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141311]/80">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#141311]/12">
              <ArrowLink to="/shop" label="Return to Catalog" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
