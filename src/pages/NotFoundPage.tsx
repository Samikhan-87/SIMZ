import React from 'react';
import { ArrowLink } from '../components/ui/ArrowLink';

export const NotFoundPage: React.FC = () => {
  return (
    <main className="min-h-[75vh] bg-[#F7F3EC] flex flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-num text-[10px] uppercase tracking-[0.26em] text-[#6B655C] mb-3">404</p>
      <h1 className="font-serif font-light text-5xl sm:text-6xl text-[#141311]">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#6B655C] leading-relaxed">
        The editorial page or fabric edition you requested could not be located.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-8">
        <ArrowLink to="/" label="Return Home" />
        <ArrowLink to="/shop" label="Browse Catalog" />
      </div>
    </main>
  );
};
