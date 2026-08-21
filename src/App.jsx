import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import WholesaleBanner from './components/WholesaleBanner';
import Catalog from './components/Catalog';
import SalonQuoteBuilder from './components/SalonQuoteBuilder';
import InstagramSpotlight from './components/InstagramSpotlight';
import Testimonials from './components/Testimonials';
import StoreLocation from './components/StoreLocation';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [quoteBuilderOpen, setQuoteBuilderOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const handleSelectCategory = (catId) => {
    setSelectedCategory(catId);
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0f070e] text-[#fcf9f5] flex flex-col font-sans selection:bg-[#ffd700] selection:text-[#120710]">
      {/* Header & Navigation */}
      <Navbar
        onOpenQuoteBuilder={() => setQuoteBuilderOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Hero
          onExploreCatalog={() => handleSelectCategory('all')}
          onOpenQuoteBuilder={() => setQuoteBuilderOpen(true)}
        />

        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        <WholesaleBanner
          onOpenQuoteBuilder={() => setQuoteBuilderOpen(true)}
        />

        <Catalog
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onOpenQuoteBuilder={() => setQuoteBuilderOpen(true)}
        />

        <InstagramSpotlight />

        <Testimonials />

        <StoreLocation />
      </main>

      {/* Footer */}
      <Footer onScrollToTop={handleScrollToTop} />

      {/* Floating Action Buttons */}
      <FloatingActions onOpenQuoteBuilder={() => setQuoteBuilderOpen(true)} />

      {/* Salon Equipment Quote Builder Modal */}
      <SalonQuoteBuilder
        isOpen={quoteBuilderOpen}
        onClose={() => setQuoteBuilderOpen(false)}
      />
    </div>
  );
}
