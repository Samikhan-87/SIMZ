import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Info } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { getProductById } from '../../data/products';
import { formatPKR, STOREFRONT_CONFIG } from '../../data/config';
import { drawerSlideRight } from '../../lib/motion';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeAllOverlays,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  const [showDemoPreview, setShowDemoPreview] = useState(false);

  const freeShippingRemaining = Math.max(
    0,
    STOREFRONT_CONFIG.freeShippingThresholdPKR - cartSubtotal
  );
  const shippingCost =
    cart.length === 0 || freeShippingRemaining === 0
      ? 0
      : STOREFRONT_CONFIG.standardShippingPKR;
  const estimatedTotal = cartSubtotal + shippingCost;

  const handleClose = () => {
    setShowDemoPreview(false);
    closeAllOverlays();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#141311]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            variants={drawerSlideRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-[#F7F3EC] text-[#141311] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#141311]/12 px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl font-normal tracking-tight">
                  Shopping Bag (<span className="font-num">{cartCount}</span>)
                </h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B655C]">
                  Unstitched Suiting Lengths
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close shopping bag"
                className="p-1.5 text-[#141311]/75 hover:text-[#141311]"
              >
                <X className="h-5 w-5 stroke-[1.35]" />
              </button>
            </div>

            {/* Shipping progress notice */}
            {cart.length > 0 && (
              <div className="border-b border-[#141311]/10 bg-[#FAF7F2] px-6 py-3 text-[11px] tracking-[0.06em] text-[#6B655C]">
                {freeShippingRemaining === 0 ? (
                  <span className="text-[#3B4737] font-medium">
                    Complimentary domestic courier threshold reached (configurable demo policy).
                  </span>
                ) : (
                  <span>
                    Add <strong className="font-num text-[#141311]">{formatPKR(freeShippingRemaining)}</strong>{' '}
                    more for complimentary standard shipping (configurable).
                  </span>
                )}
              </div>
            )}

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="h-9 w-9 text-[#6B655C] stroke-[1.1] mb-4" />
                  <h3 className="font-serif text-2xl text-[#141311]">Your bag is empty</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6B655C] leading-relaxed">
                    Explore our 4.5m and 5.0m unstitched lengths in Egyptian Cotton, Pure Boski, and Karandi.
                  </p>
                  <Link
                    to="/shop"
                    onClick={handleClose}
                    className="mt-7 inline-flex items-center gap-2 border border-[#141311] bg-[#141311] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] hover:border-[#3B4737]"
                  >
                    <span>Browse Catalog</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : showDemoPreview ? (
                <div className="space-y-6">
                  <div className="border border-[#3B4737]/30 bg-[#FAF7F2] p-5">
                    <div className="flex items-start gap-3">
                      <Info className="h-4 w-4 text-[#3B4737] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#3B4737]">
                          Storefront Preview Mode
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#141311]/85">
                          Live checkout, payment gateways, and order dispatch are not connected in this demonstration. No payment credentials are collected.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="border border-[#141311]/12 bg-[#FAF7F2] p-5 space-y-3">
                    <h3 className="font-serif text-xl">Preview Order Summary</h3>
                    <div className="divide-y divide-[#141311]/10 text-xs">
                      {cart.map((item) => {
                        const prod = getProductById(item.productId);
                        if (!prod) return null;
                        const shade = prod.shades.find((s) => s.id === item.shadeId) ?? prod.shades[0];
                        const cut = prod.cutOptions.find((c) => c.id === item.cutId) ?? prod.cutOptions[0];
                        const linePrice = (prod.pricePKR + cut.priceDelta) * item.quantity;
                        return (
                          <div
                            key={`${item.productId}-${item.shadeId}-${item.cutId}`}
                            className="py-2.5 flex justify-between gap-3"
                          >
                            <div>
                              <p className="font-medium text-[#141311]">
                                {prod.name} × <span className="font-num">{item.quantity}</span>
                              </p>
                              <p className="text-[#6B655C]">
                                {shade.name} · <span className="font-num">{cut.label}</span>
                              </p>
                            </div>
                            <span className="font-num shrink-0 font-medium">{formatPKR(linePrice)}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="border-t border-[#141311]/15 pt-3 space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#6B655C]">
                        <span>Subtotal</span>
                        <span className="font-num">{formatPKR(cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#6B655C]">
                        <span>Estimated Courier</span>
                        <span className="font-num">{shippingCost === 0 ? 'Complimentary' : formatPKR(shippingCost)}</span>
                      </div>
                      <div className="flex justify-between text-sm font-medium text-[#141311] pt-1">
                        <span>Estimated Total</span>
                        <span className="font-num">{formatPKR(estimatedTotal)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setShowDemoPreview(false)}
                      className="flex-1 border border-[#141311]/25 py-3 text-[11px] uppercase tracking-[0.18em] text-[#141311] hover:border-[#141311] cursor-pointer"
                    >
                      Back to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        clearCart();
                        setShowDemoPreview(false);
                      }}
                      className="flex-1 border border-[#5A2229]/30 py-3 text-[11px] uppercase tracking-[0.18em] text-[#5A2229] hover:bg-[#5A2229] hover:text-[#F7F3EC] transition-colors cursor-pointer"
                    >
                      Reset Demo Bag
                    </button>
                  </div>
                </div>
              ) : (
                <ul className="divide-y divide-[#141311]/10">
                  {cart.map((item) => {
                    const product = getProductById(item.productId);
                    if (!product) return null;
                    const shade =
                      product.shades.find((s) => s.id === item.shadeId) ?? product.shades[0];
                    const cut =
                      product.cutOptions.find((c) => c.id === item.cutId) ?? product.cutOptions[0];
                    const unitPrice = product.pricePKR + cut.priceDelta;

                    return (
                      <li
                        key={`${item.productId}-${item.shadeId}-${item.cutId}`}
                        className="flex gap-4 py-5 first:pt-0"
                      >
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={handleClose}
                          className="h-28 w-22 shrink-0 overflow-hidden bg-[#EAE3D7]"
                        >
                          <img
                            src={shade.image}
                            alt={`${product.name} - ${shade.name}`}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between min-w-0">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={handleClose}
                                className="font-serif text-lg leading-snug text-[#141311] hover:underline underline-offset-4 truncate"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() =>
                                  removeFromCart(item.productId, item.shadeId, item.cutId)
                                }
                                aria-label={`Remove ${product.name}`}
                                className="p-1 text-[#6B655C] hover:text-[#5A2229] transition-colors cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4 stroke-[1.35]" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-[#6B655C]">
                              Shade: {shade.name} · {cut.label}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#141311]/20">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.productId,
                                    item.shadeId,
                                    item.cutId,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#141311] hover:bg-[#EFE9DF] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="font-num px-3 text-xs font-medium">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(
                                    item.productId,
                                    item.shadeId,
                                    item.cutId,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="p-1.5 text-[#141311] hover:bg-[#EFE9DF] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="font-num text-xs font-medium tracking-[0.04em]">
                              {formatPKR(unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && !showDemoPreview && (
              <div className="border-t border-[#141311]/12 bg-[#FAF7F2] px-6 py-5 space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#6B655C]">
                    <span>Fabric Subtotal</span>
                    <span className="font-num text-[#141311] font-medium">{formatPKR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#6B655C]">
                    <span>Courier Estimate</span>
                    <span className="font-num">{shippingCost === 0 ? 'Complimentary' : formatPKR(shippingCost)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDemoPreview(true)}
                  className="w-full bg-[#141311] py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F7F3EC] transition-colors hover:bg-[#3B4737] cursor-pointer"
                >
                  Preview Order Summary · <span className="font-num">{formatPKR(estimatedTotal)}</span>
                </button>
                <p className="text-[10px] text-center text-[#6B655C] tracking-[0.04em]">
                  Demo preview only — no live payment or checkout connected.
                </p>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
