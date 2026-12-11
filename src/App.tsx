import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { StoreProvider } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileMenu } from './components/layout/MobileMenu';
import { SearchOverlay } from './components/overlays/SearchOverlay';
import { CartDrawer } from './components/overlays/CartDrawer';
import { WishlistDrawer } from './components/overlays/WishlistDrawer';
import { AccountDrawer } from './components/overlays/AccountDrawer';
import { QuickViewModal } from './components/overlays/QuickViewModal';
import { ConciergeDock } from './components/overlays/ConciergeDock';
import { ScrollCharacterOverlay } from './components/three/ScrollCharacterOverlay';
import { ToastNotice } from './components/ui/ToastNotice';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StoryPage } from './pages/StoryPage';
import { PolicyPage } from './pages/PolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { EASE_EDITORIAL } from './lib/motion';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0.92 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.92 }}
        transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CatalogPage mode="all" />} />
          <Route path="/new-arrivals" element={<CatalogPage mode="new" />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/collections/:slug" element={<CatalogPage mode="collection" />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/policies/:topic" element={<PolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-[#F7F3EC] text-[#141311]">
            <AnnouncementBar />
            <Header />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>

          <MobileMenu />
          <SearchOverlay />
          <CartDrawer />
          <WishlistDrawer />
          <AccountDrawer />
          <QuickViewModal />
          <ScrollCharacterOverlay />
          <ConciergeDock />
          <ToastNotice />
        </BrowserRouter>
      </StoreProvider>
    </MotionConfig>
  );
};

export default App;
