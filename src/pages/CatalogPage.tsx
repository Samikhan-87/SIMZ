import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { ProductCard } from '../components/product/ProductCard';
import { CollectionSlug } from '../types/commerce';

interface CatalogPageProps {
  mode: 'all' | 'new' | 'collection';
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export const CatalogPage: React.FC<CatalogPageProps> = ({ mode }) => {
  const { slug } = useParams<{ slug: string }>();
  const activeCollection = mode === 'collection' && slug ? getCollectionBySlug(slug) : undefined;

  const [selectedCategory, setSelectedCategory] = useState<CollectionSlug | 'all'>('all');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const seasons = ['all', 'All Season', 'Summer', 'Mid-Season', 'Winter', 'Ceremonial'];

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    if (mode === 'new') {
      list = list.filter((p) => p.isNewArrival);
    }

    if (mode === 'collection' && activeCollection) {
      list = list.filter((p) => p.collection === activeCollection.slug);
    } else if (selectedCategory !== 'all') {
      list = list.filter((p) => p.collection === selectedCategory);
    }

    if (selectedSeason !== 'all') {
      list = list.filter((p) => p.season === selectedSeason);
    }

    if (onlyInStock) {
      list = list.filter((p) => p.availability === 'in_stock' || p.availability === 'limited');
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.pricePKR - b.pricePKR);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.pricePKR - a.pricePKR);
    } else if (sortBy === 'newest') {
      list.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else {
      list.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return list;
  }, [mode, activeCollection, selectedCategory, selectedSeason, onlyInStock, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSeason('all');
    setOnlyInStock(false);
    setSortBy('featured');
  };

  const pageTitle =
    mode === 'new'
      ? 'New Arrivals'
      : activeCollection
      ? activeCollection.title
      : 'All Unstitched Suiting';

  const pageSubtitle =
    mode === 'new'
      ? 'Recent seasonal releases across Egyptian Cotton, Pure Boski, Wash & Wear, and Merino Wool.'
      : activeCollection
      ? activeCollection.description
      : 'Measured 4.5m and 5.0m Pakistani men’s unstitched fabric lengths, crafted for personal tailoring.';

  return (
    <main className="min-h-[80vh] bg-[#F7F3EC] pb-24">
      {/* Editorial Header / Collection Hero */}
      <section className="border-b border-[#141311]/12 bg-[#FAF7F2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-3">
                <Link to="/" className="hover:text-[#141311]">
                  Home
                </Link>
                <span>/</span>
                <span>{mode === 'collection' ? 'Collections' : 'Catalog'}</span>
                {activeCollection && (
                  <>
                    <span>/</span>
                    <span className="font-num text-[#141311]">{activeCollection.indexNumber}</span>
                  </>
                )}
              </div>

              <h1 className="font-serif font-light text-4xl sm:text-6xl leading-[0.98] text-[#141311]">
                {pageTitle}
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#141311]/80 max-w-xl">
                {pageSubtitle}
              </p>
            </div>

            {activeCollection && (
              <div className="lg:col-span-4 lg:col-start-9">
                <div className="aspect-[16/10] overflow-hidden bg-[#EAE3D7]">
                  <img
                    src={activeCollection.heroImage}
                    alt={activeCollection.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section className="border-b border-[#141311]/12 bg-[#F7F3EC]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-5 flex flex-col gap-4">
          {/* Category Pills when not locked to a collection route */}
          {mode !== 'collection' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                    : 'border-[#141311]/20 text-[#141311]/80 hover:border-[#141311]'
                }`}
              >
                All Houses
              </button>
              {COLLECTIONS.map((col) => (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => setSelectedCategory(col.slug)}
                  className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    selectedCategory === col.slug
                      ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                      : 'border-[#141311]/20 text-[#141311]/80 hover:border-[#141311]'
                  }`}
                >
                  {col.title}
                </button>
              ))}
            </div>
          )}

          {/* Collection Switcher when on collection route */}
          {mode === 'collection' && (
            <div className="flex flex-wrap items-center gap-2">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  to={`/collections/${col.slug}`}
                  className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                    col.slug === activeCollection?.slug
                      ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                      : 'border-[#141311]/20 text-[#141311]/80 hover:border-[#141311]'
                  }`}
                >
                  <span className="font-num">{col.indexNumber}</span> · {col.title}
                </Link>
              ))}
            </div>
          )}

          {/* Bottom Filter Bar: Season, Availability, Sort, Count */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#141311]/8">
            <div className="flex flex-wrap items-center gap-4">
              <label className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6B655C]">
                <span>Season:</span>
                <select
                  value={selectedSeason}
                  onChange={(e) => setSelectedSeason(e.target.value)}
                  className="bg-transparent border border-[#141311]/20 px-2.5 py-1 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                >
                  {seasons.map((s) => (
                    <option key={s} value={s}>
                      {s === 'all' ? 'All Seasons' : s}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#141311] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="accent-[#3B4737]"
                />
                <span>Available Now</span>
              </label>
            </div>

            <div className="flex items-center gap-5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#6B655C]">
                <span className="font-num">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'Length' : 'Lengths'}
              </span>

              <label className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#6B655C]">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-transparent border border-[#141311]/20 px-2.5 py-1 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-12">
        {filteredProducts.length === 0 ? (
          <div className="border border-[#141311]/12 bg-[#FAF7F2] py-16 px-6 text-center">
            <h2 className="font-serif text-3xl text-[#141311]">No fabrics match these filters</h2>
            <p className="mt-2 text-sm text-[#6B655C]">
              Reset your active season or fabric house filters to view the full collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-[#141311] bg-[#141311] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] hover:bg-[#3B4737] hover:border-[#3B4737] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} aspectClass="aspect-[3/4]" />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
