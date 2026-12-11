import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Check } from 'lucide-react';
import { ClientReview, INITIAL_REVIEWS } from '../data/reviews';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';

const REVIEWS_STORAGE_KEY = 'simz_reviews_v1';

const CATEGORIES = [
  'All',
  'Egyptian Cotton',
  'Pure Boski',
  'Wash & Wear',
  'Karandi Weave',
  'Merino Wool',
  'Festive & Waistcoat',
];

export const ReviewsPage: React.FC = () => {
  const { showToast } = useStore();
  const [reviews, setReviews] = useState<ClientReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ClientReview[];
        return [...parsed, ...INITIAL_REVIEWS];
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_REVIEWS;
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [productId, setProductId] = useState(PRODUCTS[0].id);
  const [rating, setRating] = useState(5);
  const [headline, setHeadline] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const customOnly = reviews.filter(
      (r) => !INITIAL_REVIEWS.some((init) => init.id === r.id)
    );
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      // ignore
    }
  }, [reviews]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return reviews;
    return reviews.filter((r) => r.categoryLabel === selectedCategory);
  }, [reviews, selectedCategory]);

  const avgRating = useMemo(() => {
    const total = reviews.reduce((s, r) => s + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !city.trim() || !headline.trim() || !comment.trim()) {
      setFormError('Please complete your name, city, headline, and tailored fabric review.');
      return;
    }

    const chosenProduct = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];
    const newReview: ClientReview = {
      id: `rev-user-${Date.now()}`,
      author: author.trim(),
      city: city.trim(),
      fabricName: chosenProduct.name,
      fabricSlug: chosenProduct.slug,
      categoryLabel: chosenProduct.categoryLabel,
      cutPurchased: chosenProduct.cutOptions[0].label,
      rating,
      dateLabel: 'December 2026',
      headline: headline.trim(),
      comment: comment.trim(),
    };

    setReviews((prev) => [newReview, ...prev]);
    setAuthor('');
    setCity('');
    setHeadline('');
    setComment('');
    setRating(5);
    setFormError('');
    setSubmitted(true);
    showToast('Your fabric review has been added');
  };

  return (
    <main className="min-h-screen bg-[#F7F3EC] pb-20">
      <section className="border-b border-[#141311]/12 bg-[#FAF7F2] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B655C] mb-3">
                SIMZ Client Impressions · Wear Elegance
              </p>
              <h1 className="font-serif font-light text-4xl sm:text-6xl leading-[0.98] text-[#141311]">
                Tailored <span className="italic">Reviews</span>
              </h1>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#141311]/80 max-w-xl">
                Feedback from patrons across Pakistan on fabric handfeel, 4.5m and 5.0m cut drape, and how each weave behaves after tailoring.
              </p>
            </div>

            <div className="lg:col-span-4 lg:col-start-9 border border-[#141311]/12 bg-[#F7F3EC] p-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                  Average Rating
                </p>
                <p className="font-num text-4xl font-light text-[#141311] mt-1">
                  {avgRating} <span className="text-base text-[#6B655C]">/ 5.0</span>
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center justify-end gap-0.5 text-[#3B4737]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="font-num text-xs text-[#6B655C] mt-1.5">
                  {reviews.length} published notes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-10">
        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pb-8 border-b border-[#141311]/12">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                    : 'border-[#141311]/20 text-[#141311]/80 hover:border-[#141311]'
                }`}
              >
                {cat === 'All' ? 'All Fabrics' : cat}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Reviews Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((rev) => (
              <article
                key={rev.id}
                className="border border-[#141311]/12 bg-[#FAF7F2] p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-0.5 text-[#3B4737]">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <span className="font-num text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">
                      {rev.dateLabel}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl leading-snug text-[#141311]">
                    “{rev.headline}”
                  </h2>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#141311]/80">
                    {rev.comment}
                  </p>
                </div>

                <div className="border-t border-[#141311]/10 pt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#141311]">{rev.author}</p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">
                      {rev.city} · <span className="font-num">{rev.cutPurchased}</span>
                    </p>
                  </div>
                  <Link
                    to={`/product/${rev.fabricSlug}`}
                    className="text-[10px] uppercase tracking-[0.18em] text-[#3B4737] underline underline-offset-4 hover:text-[#141311] shrink-0"
                  >
                    {rev.fabricName}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Share Review Form */}
          <aside className="lg:col-span-4 border border-[#141311]/14 bg-[#FAF7F2] p-6 sm:p-7 lg:sticky lg:top-24">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-2">
              Leave a Note
            </p>
            <h2 className="font-serif text-3xl font-light text-[#141311]">
              Share Your Impression
            </h2>
            <p className="mt-1.5 text-xs text-[#6B655C] leading-relaxed">
              Review how your unstitched fabric performed after washing and tailoring.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                    Name
                  </span>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Tariq Mahmood"
                    className="w-full border border-[#141311]/20 bg-[#F7F3EC] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                    City
                  </span>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lahore"
                    className="w-full border border-[#141311]/20 bg-[#F7F3EC] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                  Fabric Edition
                </span>
                <select
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  className="w-full border border-[#141311]/20 bg-[#F7F3EC] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.categoryLabel})
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1.5">
                  Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      aria-label={`Rate ${num} stars`}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          num <= rating ? 'fill-[#3B4737] text-[#3B4737]' : 'text-[#6B655C]/40'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                  Headline
                </span>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Short impression headline"
                  className="w-full border border-[#141311]/20 bg-[#F7F3EC] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#6B655C] mb-1">
                  Review
                </span>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share notes on drape, finish, and tailoring..."
                  className="w-full border border-[#141311]/20 bg-[#F7F3EC] px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none resize-none"
                />
              </label>

              {formError && (
                <p className="text-xs text-[#5A2229]" role="alert">
                  {formError}
                </p>
              )}
              {submitted && !formError && (
                <p className="inline-flex items-center gap-1.5 text-xs text-[#3B4737]">
                  <Check className="h-3.5 w-3.5" />
                  <span>Thank you — review added locally.</span>
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#141311] py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] cursor-pointer"
              >
                Publish Review
              </button>
            </form>
          </aside>
        </div>
      </section>
    </main>
  );
};
