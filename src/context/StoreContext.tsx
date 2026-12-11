import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product, TailorNotes } from '../types/commerce';
import { getProductById } from '../data/products';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  tailorNotes: TailorNotes;
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  isMobileMenuOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  addToCart: (productId: string, shadeId: string, cutId: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, shadeId: string, cutId: string, quantity: number) => void;
  removeFromCart: (productId: string, shadeId: string, cutId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  saveTailorNotes: (notes: TailorNotes) => void;
  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
  openAccount: () => void;
  openMobileMenu: () => void;
  setQuickViewProduct: (product: Product | null) => void;
  closeAllOverlays: () => void;
  showToast: (msg: string) => void;
}

const DEFAULT_TAILOR_NOTES: TailorNotes = {
  collarInches: '15.5',
  chestInches: '42',
  shoulderInches: '18.5',
  sleeveInches: '24.5',
  kameezLengthInches: '41',
  shalwarLengthInches: '40',
  cuffStyle: 'Classic 2.25" Single Cuff / Ban Collar',
  notes: 'Keep subtle drape across shoulders; concealed front placket.',
};

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'simz_cart_v1';
const WISHLIST_KEY = 'simz_wishlist_v1';
const TAILOR_KEY = 'simz_tailor_notes_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [tailorNotes, setTailorNotes] = useState<TailorNotes>(() => {
    try {
      const saved = localStorage.getItem(TAILOR_KEY);
      return saved ? (JSON.parse(saved) as TailorNotes) : DEFAULT_TAILOR_NOTES;
    } catch {
      return DEFAULT_TAILOR_NOTES;
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quickViewProduct, setQuickViewProductState] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(TAILOR_KEY, JSON.stringify(tailorNotes));
    } catch {
      // ignore
    }
  }, [tailorNotes]);

  const anyOverlayOpen =
    isCartOpen ||
    isWishlistOpen ||
    isSearchOpen ||
    isAccountOpen ||
    isMobileMenuOpen ||
    quickViewProduct !== null;

  useEffect(() => {
    document.body.style.overflow = anyOverlayOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [anyOverlayOpen]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const closeAllOverlays = () => {
    setIsCartOpen(false);
    setIsWishlistOpen(false);
    setIsSearchOpen(false);
    setIsAccountOpen(false);
    setIsMobileMenuOpen(false);
    setQuickViewProductState(null);
  };

  const openCart = () => {
    closeAllOverlays();
    setIsCartOpen(true);
  };

  const openWishlist = () => {
    closeAllOverlays();
    setIsWishlistOpen(true);
  };

  const openSearch = () => {
    closeAllOverlays();
    setIsSearchOpen(true);
  };

  const openAccount = () => {
    closeAllOverlays();
    setIsAccountOpen(true);
  };

  const openMobileMenu = () => {
    closeAllOverlays();
    setIsMobileMenuOpen(true);
  };

  const setQuickViewProduct = (product: Product | null) => {
    if (product) closeAllOverlays();
    setQuickViewProductState(product);
  };

  const addToCart = (productId: string, shadeId: string, cutId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.shadeId === shadeId && item.cutId === cutId
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.shadeId === shadeId && item.cutId === cutId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, shadeId, cutId, quantity }];
    });
    const prod = getProductById(productId);
    showToast(prod ? `${prod.name} added to bag` : 'Added to shopping bag');
  };

  const updateCartQuantity = (productId: string, shadeId: string, cutId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, shadeId, cutId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.shadeId === shadeId && item.cutId === cutId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, shadeId: string, cutId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.shadeId === shadeId && item.cutId === cutId)
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const prod = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(prod ? `Removed ${prod.name} from saved` : 'Removed from saved');
        return prev.filter((id) => id !== productId);
      }
      showToast(prod ? `Saved ${prod.name}` : 'Saved to wishlist');
      return [...prev, productId];
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const saveTailorNotes = (notes: TailorNotes) => {
    setTailorNotes(notes);
    showToast('Tailoring measurements saved locally');
  };

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      const cut = product.cutOptions.find((c) => c.id === item.cutId) ?? product.cutOptions[0];
      const unitPrice = product.pricePKR + (cut ? cut.priceDelta : 0);
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [cart]);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        tailorNotes,
        cartCount,
        cartSubtotal,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        isAccountOpen,
        isMobileMenuOpen,
        quickViewProduct,
        toastMessage,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        saveTailorNotes,
        openCart,
        openWishlist,
        openSearch,
        openAccount,
        openMobileMenu,
        setQuickViewProduct,
        closeAllOverlays,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
