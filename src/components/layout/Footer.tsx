import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COLLECTIONS } from '../../data/collections';
import { STOREFRONT_CONFIG } from '../../data/config';
import { ArrowRight, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('success');
    setFeedback(`Thank you — ${trimmed} has been noted for seasonal dispatches.`);
    setEmail('');
  };

  return (
    <footer className="bg-[#EFE9DF] text-[#141311] border-t border-[#141311]/12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-10 pb-7">
        {/* Compact Top Row: Wordmark + Wear Elegance left, Newsletter right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#141311]/12">
          <Link to="/" className="inline-block">
            <span className="block font-serif text-4xl sm:text-5xl font-light tracking-[0.22em] leading-none text-[#141311]">
              SIMZ
            </span>
            <span className="mt-1.5 block text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#3B4737]">
              Wear Elegance
            </span>
          </Link>

          <form onSubmit={handleSubscribe} noValidate className="w-full max-w-md">
            <label
              htmlFor="footer-newsletter"
              className="block text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-1.5"
            >
              Private Release Notes
            </label>
            <div className="flex items-center border-b border-[#141311]/35 focus-within:border-[#141311] transition-colors">
              <input
                id="footer-newsletter"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address"
                className="w-full bg-transparent py-2 text-sm text-[#141311] placeholder:text-[#6B655C]/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="inline-flex items-center gap-1.5 pl-3 py-2 text-[11px] uppercase tracking-[0.2em] font-medium text-[#141311] hover:text-[#3B4737] transition-colors cursor-pointer"
              >
                <span>Join</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
            {status === 'error' && (
              <p className="mt-1.5 text-xs text-[#5A2229]" role="alert">
                {feedback}
              </p>
            )}
            {status === 'success' && (
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#3B4737]" role="status">
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>

        {/* Compact 4-Column Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pb-8 border-b border-[#141311]/12 text-xs sm:text-sm">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-3">
              Explore
            </h3>
            <ul className="space-y-1.5">
              <li>
                <Link to="/shop" className="hover:text-[#3B4737] transition-colors">
                  All Unstitched
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="hover:text-[#3B4737] transition-colors">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#3B4737] transition-colors">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-[#3B4737] transition-colors">
                  Client Reviews
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-3">
              Fabric Houses
            </h3>
            <ul className="space-y-1.5">
              {COLLECTIONS.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/collections/${c.slug}`}
                    className="hover:text-[#3B4737] transition-colors"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-3">
              Client Services
            </h3>
            <ul className="space-y-1.5">
              <li>
                <Link to="/policies/shipping" className="hover:text-[#3B4737] transition-colors">
                  Shipping &amp; Dispatch
                </Link>
              </li>
              <li>
                <Link to="/policies/exchanges" className="hover:text-[#3B4737] transition-colors">
                  Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link to="/policies/care" className="hover:text-[#3B4737] transition-colors">
                  Fabric Care Guide
                </Link>
              </li>
              <li>
                <Link to="/policies/faq" className="hover:text-[#3B4737] transition-colors">
                  Yardage &amp; FAQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-3">
              House of SIMZ
            </h3>
            <ul className="space-y-1.5">
              <li>
                <Link to="/story" className="hover:text-[#3B4737] transition-colors">
                  Brand Philosophy
                </Link>
              </li>
              <li>
                <Link to="/policies/privacy" className="hover:text-[#3B4737] transition-colors">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-[#3B4737] transition-colors">
                  Storefront Terms
                </Link>
              </li>
              <li className="pt-1 text-xs text-[#6B655C] truncate">
                {STOREFRONT_CONFIG.contactEmail}
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Bottom Strip */}
        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] text-[#6B655C]">
          <span>
            © <span className="font-num">{new Date().getFullYear()}</span> SIMZ Menswear · Wear Elegance
          </span>
          <span>Pakistani Men’s Unstitched Suiting · Currency: PKR</span>
        </div>
      </div>
    </footer>
  );
};
