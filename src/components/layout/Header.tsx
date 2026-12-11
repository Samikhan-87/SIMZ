import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, User, Heart, ShoppingBag, Menu } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);

  const {
    cartCount,
    wishlist,
    openCart,
    openWishlist,
    openSearch,
    openAccount,
    openMobileMenu,
  } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const solidHeader = !isHome || scrolled;

  const navItems = [
    { label: 'Shop', to: '/shop' },
    { label: 'New Arrivals', to: '/new-arrivals' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Our Story', to: '/story' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-500 ${
        solidHeader
          ? 'bg-[#F7F3EC]/95 backdrop-blur-md border-b border-[#141311]/10'
          : 'bg-[#F7F3EC]/80 lg:bg-transparent backdrop-blur-[2px] lg:backdrop-blur-none border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left Navigation (Desktop) / Menu Trigger (Mobile) */}
        <div className="flex items-center gap-6 lg:flex-1">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 text-[#141311] lg:hidden p-1 -ml-1"
          >
            <Menu className="h-5 w-5 stroke-[1.35]" />
            <span className="text-[11px] uppercase tracking-[0.2em] hidden sm:inline">Menu</span>
          </button>

          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => {
              const active =
                pathname === item.to ||
                (item.to === '/gallery' && pathname.startsWith('/gallery'));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active
                      ? 'text-[#141311] font-medium'
                      : 'text-[#141311]/75 hover:text-[#141311]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#141311]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center Wordmark */}
        <div className="flex justify-center">
          <Link
            to="/"
            aria-label="SIMZ Home"
            className="group inline-flex flex-col items-center"
          >
            <span className="font-serif text-2xl sm:text-[28px] font-normal tracking-[0.26em] text-[#141311] pl-[0.26em] leading-none">
              SIMZ
            </span>
            <span className="mt-1 text-[8px] sm:text-[9px] uppercase tracking-[0.34em] text-[#6B655C] pl-[0.34em] leading-none">
              Wear Elegance
            </span>
            <span className="mt-1.5 h-[1px] w-5 bg-[#141311]/45 transition-all duration-500 group-hover:w-12 group-hover:bg-[#141311]" />
          </Link>
        </div>

        {/* Right Utilities */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 lg:flex-1">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search fabrics"
            className="inline-flex items-center gap-1.5 p-1.5 text-[#141311]/85 transition-colors hover:text-[#141311]"
          >
            <Search className="h-[18px] w-[18px] stroke-[1.35]" />
            <span className="hidden xl:inline text-[11px] uppercase tracking-[0.18em]">
              Search
            </span>
          </button>

          <button
            type="button"
            onClick={openAccount}
            aria-label="Client profile and tailoring measurements"
            className="hidden sm:inline-flex items-center gap-1.5 p-1.5 text-[#141311]/85 transition-colors hover:text-[#141311]"
          >
            <User className="h-[18px] w-[18px] stroke-[1.35]" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Saved items (${wishlist.length})`}
            className="relative inline-flex items-center p-1.5 text-[#141311]/85 transition-colors hover:text-[#141311]"
          >
            <Heart className="h-[18px] w-[18px] stroke-[1.35]" />
            {wishlist.length > 0 && (
              <span className="font-num absolute -right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-[#3B4737] px-1 text-[9px] font-medium text-[#F7F3EC]">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag (${cartCount})`}
            className="relative inline-flex items-center gap-1.5 p-1.5 text-[#141311]/85 transition-colors hover:text-[#141311]"
          >
            <ShoppingBag className="h-[18px] w-[18px] stroke-[1.35]" />
            <span className="font-num text-[11px] tracking-[0.12em] font-medium">
              ({cartCount})
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
