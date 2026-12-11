import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { Product } from '../../types/commerce';
import { formatPKR } from '../../data/config';
import { useStore } from '../../context/StoreContext';
import { EditorialImage } from '../ui/EditorialImage';

interface ProductCardProps {
  product: Product;
  aspectClass?: string;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  aspectClass = 'aspect-[4/5]',
  className = '',
}) => {
  const [activeShadeIndex, setActiveShadeIndex] = useState(0);
  const { toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();

  const activeShade = product.shades[activeShadeIndex] ?? product.shades[0];
  const saved = isWishlisted(product.id);

  return (
    <article className={`group flex flex-col ${className}`}>
      <div className="relative">
        <Link
          to={`/product/${product.slug}`}
          className="block focus-visible:outline-offset-4"
        >
          <EditorialImage
            src={activeShade.image}
            secondarySrc={activeShade.secondaryImage}
            alt={`${product.name} — ${activeShade.name} unstitched length`}
            aspectClass={aspectClass}
          />
        </Link>

        {/* Top-left subtle status tag */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1.5">
          {product.availability === 'limited' && (
            <span className="bg-[#141311]/88 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#F7F3EC]">
              Limited Cut
            </span>
          )}
          {product.isNewArrival && product.availability !== 'limited' && (
            <span className="bg-[#F7F3EC]/92 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-[#141311]">
              New Edition
            </span>
          )}
        </div>

        {/* Top-right wishlist & quick view actions */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            className={`flex h-8 w-8 items-center justify-center border transition-all duration-300 cursor-pointer ${
              saved
                ? 'border-[#3B4737] bg-[#3B4737] text-[#F7F3EC]'
                : 'border-[#141311]/15 bg-[#F7F3EC]/90 text-[#141311] hover:border-[#141311]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 stroke-[1.5] ${saved ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center border border-[#141311]/15 bg-[#F7F3EC]/90 text-[#141311] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-all duration-300 hover:bg-[#141311] hover:text-[#F7F3EC] cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5 stroke-[1.5]" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
            {product.categoryLabel}
          </span>
          <span className="font-num text-[10px] uppercase tracking-[0.16em] text-[#6B655C]">
            {product.weightGSM} GSM
          </span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-xl sm:text-[22px] font-normal leading-snug text-[#141311] hover:italic transition-all"
          >
            {product.name}
          </Link>
          <span className="font-num shrink-0 text-xs sm:text-sm font-medium tracking-[0.04em] text-[#141311]">
            {formatPKR(product.pricePKR)}
          </span>
        </div>

        <p className="text-xs text-[#6B655C] truncate">{product.subtitle}</p>

        {/* Shade Swatches */}
        <div className="mt-1.5 flex items-center gap-2">
          {product.shades.map((shade, idx) => {
            const isSelected = idx === activeShadeIndex;
            return (
              <button
                key={shade.id}
                type="button"
                onClick={() => setActiveShadeIndex(idx)}
                aria-label={`Preview ${shade.name} shade for ${product.name}`}
                title={`${shade.name}${!shade.inStock ? ' (Sold Out)' : ''}`}
                className={`h-4 w-4 border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#141311] scale-110 ring-1 ring-[#141311]/25 ring-offset-2 ring-offset-[#F7F3EC]'
                    : 'border-[#141311]/25 hover:border-[#141311]/60'
                } ${!shade.inStock ? 'opacity-40' : ''}`}
                style={{ backgroundColor: shade.hex }}
              />
            );
          })}
          <span className="ml-1 text-[10px] uppercase tracking-[0.14em] text-[#6B655C]">
            {activeShade.name}
          </span>
        </div>
      </div>
    </article>
  );
};
