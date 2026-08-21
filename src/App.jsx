import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import HeaderTicker from './components/HeaderTicker';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import WholesalePage from './pages/WholesalePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

// Helper component to scroll window to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-[#0f070e] text-[#fcf9f5] flex flex-col font-sans selection:bg-[#ffd700] selection:text-[#120710]">
          
          <ScrollToTop />

          {/* Top Sliding Announcement Bar */}
          <HeaderTicker />

          {/* RENÉE-Style Header & Navigation */}
          <Navbar />

          {/* Main Content Multi-Page Router */}
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/wholesale" element={<WholesalePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          {/* Footer Directory */}
          <Footer onScrollToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />

          {/* Slide-over Side Cart Drawer */}
          <CartDrawer />

          {/* Floating Action Buttons */}
          <FloatingActions onOpenQuoteBuilder={() => {}} />

        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
