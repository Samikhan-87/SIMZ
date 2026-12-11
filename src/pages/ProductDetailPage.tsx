import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Check, Plus, Minus, Scissors, Info } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { formatPKR } from '../data/config';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const { addToCart, openCart, toggleWishlist, isWishlisted, openAccount } = useStore();

  const [selectedShadeId, setSelectedShadeId] = useState('');
  const [selectedCutId, setSelectedCutId] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string>('specs');

  useEffect(() => {
    if (product) {
      const firstInStock = product.shades.find((s) => s.inStock) ?? product.shades[0];
      setSelectedShadeId(firstInStock.id);
      setSelectedCutId(product.cutOptions[0].id);
      setActiveImageIndex(0);
    }
  }, [product]);

  if (!product) {
    return (
      <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="font-serif text-4xl text-[#141311]">Fabric length not found</h1>
        <p className="mt-3 text-sm text-[#6B655C]">
          This unstitched edition may have moved or is no longer listed.
        </p>
        <Link
          to="/shop"
          className="mt-7 border border-[#141311] bg-[#141311] px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC]"
        >
          Return to Catalog
        </Link>
      </main>
    );
  }

  const activeShade =
    product.shades.find((s) => s.id === selectedShadeId) ?? product.shades[0];
  const activeCut =
    product.cutOptions.find((c) => c.id === selectedCutId) ?? product.cutOptions[0];
  const finalPrice = product.pricePKR + activeCut.priceDelta;
  const saved = isWishlisted(product.id);

  const macroDetail =
    product.collection === 'pure-boski' ? '/images/macro-drape.jpg' : '/images/macro-weave.jpg';

  const gallery = [
    { src: activeShade.image, label: `${product.name} unstitched length in ${activeShade.name}` },
    { src: activeShade.secondaryImage, label: `${product.name} editorial drape view` },
    { src: macroDetail, label: `${product.name} macro weave study` },
  ];

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const accordions = [
    {
      id: 'specs',
      title: 'Textile Composition & Weight',
      content: `${product.composition}. Weave: ${product.weaveType}. Weight: ${product.weightGSM} GSM. Loom Width: ${product.widthInches}". Season: ${product.season}.`,
    },
    {
      id: 'yardage',
      title: 'Unstitched Yardage & Included Length',
      content: `${product.includedPieces} ${product.editorialNote}`,
    },
    {
      id: 'care',
      title: 'Care & Pre-Soak Instructions',
      content: product.careInstructions,
    },
  ];

  return (
    <main className="bg-[#F7F3EC] pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-8 pb-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
          <Link to="/" className="hover:text-[#141311]">Home</Link>
          <span>/</span>
          <Link to={`/collections/${product.collection}`} className="hover:text-[#141311]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#141311] truncate">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Multi-Angle Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#EAE3D7]">
              <img
                src={gallery[activeImageIndex]?.src ?? gallery[0].src}
                alt={gallery[activeImageIndex]?.label ?? product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View angle ${idx + 1}`}
                  className={`aspect-[4/5] overflow-hidden border transition-all cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-[#141311]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={item.src} alt={item.label} className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Specification & Purchase Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#6B655C]">
                <span>{product.categoryLabel} · <span className="font-num">{product.sku}</span></span>
                {product.availability === 'limited' ? (
                  <span className="text-[#5A2229] font-medium">Limited Batch</span>
                ) : (
                  <span className="text-[#3B4737] font-medium">Available</span>
                )}
              </div>

              <h1 className="mt-2 font-serif font-light text-4xl sm:text-5xl leading-[1.03] text-[#141311]">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm text-[#6B655C]">{product.subtitle}</p>
              <p className="font-num mt-5 text-2xl font-medium tracking-[0.03em] text-[#141311]">
                {formatPKR(finalPrice)}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#141311]/85 border-t border-[#141311]/12 pt-5">
              {product.description}
            </p>

            {/* Unstitched Transparency Callout */}
            <div className="border border-[#141311]/14 bg-[#FAF7F2] p-4 flex items-start gap-3">
              <Info className="h-4 w-4 text-[#3B4737] shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-[#141311]/85">
                <strong>Unstitched Fabric Only:</strong> {product.includedPieces} Tailoring is not included.
              </p>
            </div>

            {/* Shade Selector */}
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C] mb-2.5">
                Shade: <span className="text-[#141311] font-medium">{activeShade.name}</span>
                {!activeShade.inStock && (
                  <span className="ml-2 text-[#5A2229]">(Currently Sold Out)</span>
                )}
              </p>
              <div className="flex items-center gap-3">
                {product.shades.map((shade) => (
                  <button
                    key={shade.id}
                    type="button"
                    onClick={() => {
                      setSelectedShadeId(shade.id);
                      setActiveImageIndex(0);
                    }}
                    aria-label={`Select shade ${shade.name}`}
                    className={`h-8 w-8 border transition-all cursor-pointer ${
                      shade.id === activeShade.id
                        ? 'border-[#141311] scale-110 ring-1 ring-[#141311]/25 ring-offset-2 ring-offset-[#F7F3EC]'
                        : 'border-[#141311]/25'
                    } ${!shade.inStock ? 'opacity-40' : ''}`}
                    style={{ backgroundColor: shade.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Cut Length Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                  Select Unstitched Cut
                </span>
                <button
                  type="button"
                  onClick={openAccount}
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#3B4737] hover:underline cursor-pointer"
                >
                  <Scissors className="h-3 w-3" />
                  <span>My Tailor Card</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.cutOptions.map((cut) => {
                  const selected = cut.id === activeCut.id;
                  return (
                    <button
                      key={cut.id}
                      type="button"
                      onClick={() => setSelectedCutId(cut.id)}
                      className={`border px-4 py-3 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#141311] bg-[#141311] text-[#F7F3EC]'
                          : 'border-[#141311]/20 bg-[#FAF7F2] text-[#141311] hover:border-[#141311]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="font-num">{cut.label}</span>
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </div>
                      <p
                        className={`font-num text-[11px] mt-0.5 ${
                          selected ? 'text-[#F7F3EC]/75' : 'text-[#6B655C]'
                        }`}
                      >
                        {cut.meters}
                        {cut.priceDelta > 0 ? ` (+${formatPKR(cut.priceDelta)})` : ''}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                disabled={!activeShade.inStock}
                onClick={() => {
                  addToCart(product.id, activeShade.id, activeCut.id, 1);
                  openCart();
                }}
                className="flex-1 bg-[#141311] py-4 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {activeShade.inStock ? 'Add Unstitched Length to Bag' : 'Shade Sold Out'}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from saved fabrics' : 'Save fabric'}
                className={`border px-5 transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#3B4737] bg-[#3B4737] text-[#F7F3EC]'
                    : 'border-[#141311]/25 text-[#141311] hover:border-[#141311]'
                }`}
              >
                <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Specifications Accordions */}
            <div className="divide-y divide-[#141311]/12 border-t border-b border-[#141311]/12 pt-2">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                      className="flex w-full items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-xs uppercase tracking-[0.18em] font-medium text-[#141311]">
                        {acc.title}
                      </span>
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5 text-[#141311]" />
                      ) : (
                        <Plus className="h-3.5 w-3.5 text-[#6B655C]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6B655C]">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Fabrics */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 mt-24 pt-16 border-t border-[#141311]/12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B655C] mb-2">
              Continue Exploring
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#141311]">
              Companion Suiting Lengths
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-[11px] uppercase tracking-[0.2em] underline underline-offset-4 text-[#141311]"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} aspectClass="aspect-[4/5]" />
          ))}
        </div>
      </section>
    </main>
  );
};
