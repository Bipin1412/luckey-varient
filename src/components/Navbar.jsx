import React, { useState } from 'react';
import { Phone, MessageCircle, ShoppingBag, MapPin, Clock, Menu, X, Sparkles, ShieldCheck } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function Navbar({ onOpenQuoteBuilder, activeSection, setActiveSection }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#2b0c24] via-[#4a153b] to-[#2b0c24] border-b border-[#e0a96d]/20 text-[#f3e5ab] text-xs py-2 px-4">
        <div className="container mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="badge-emerald py-0.5 px-2">
              <span className="pulse-dot"></span>
              Open Now • Closes 9 PM
            </span>
            <span className="hidden sm:inline text-white/80">
              📍 {storeInfo.address}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5 text-[#e5b967] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Wholesale & Retail Parlour Supplies
            </span>
            <a
              href={`https://wa.me/${storeInfo.whatsappPhone}?text=Hello%20Lucky%20Varieties,%20I%20want%20to%20inquire%20about%20beauty%20products`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#25d366]" />
              <span className="font-bold">{storeInfo.phones[0]}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navbar */}
      <nav className="bg-[#120712]/85 backdrop-blur-md border-b border-[#e0a96d]/15 py-3.5">
        <div className="container mx-auto flex items-center justify-between">
          {/* Logo & Brand Name */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => scrollTo('hero')}
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#ffd700] via-[#e5b967] to-[#aa820a] flex items-center justify-center shadow-lg shadow-[#d4af37]/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-[#1a0b18]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-subheading text-lg font-bold gold-gradient-text tracking-wider">
                  LUCKY VARIETIES
                </span>
              </div>
              <p className="text-[10px] tracking-widest text-[#e89cae] uppercase font-semibold">
                BEAUTY MALL • KOREGAON
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'categories', label: 'Categories' },
              { id: 'catalog', label: 'Product Catalog' },
              { id: 'salon-quote', label: 'Wholesale Quote' },
              { id: 'instagram', label: 'Instagram' },
              { id: 'location', label: 'Store Location' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`text-sm font-medium transition-all py-1 relative ${
                  activeSection === link.id
                    ? 'text-[#e5b967] font-semibold'
                    : 'text-[#c4b5c2] hover:text-white'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#e5b967] rounded-full"></span>
                )}
              </button>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenQuoteBuilder}
              className="btn-outline-gold text-xs py-2 px-4"
            >
              <ShoppingBag className="w-4 h-4" />
              Quote Builder
            </button>
            <a
              href={`tel:${storeInfo.primaryPhone}`}
              className="btn-gold text-xs py-2 px-4"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              Call Store
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#e5b967] hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#180917] border-b border-[#e0a96d]/20 px-6 py-5 mt-2 flex flex-col gap-4 animate-fadeIn">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'categories', label: 'Categories' },
              { id: 'catalog', label: 'Product Catalog' },
              { id: 'salon-quote', label: 'Wholesale Quote' },
              { id: 'instagram', label: 'Instagram' },
              { id: 'location', label: 'Store Location' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-left text-base font-medium text-[#c4b5c2] hover:text-[#e5b967] py-1 border-b border-[#ffffff]/5"
              >
                {link.label}
              </button>
            ))}

            <div className="flex flex-col gap-3 pt-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuoteBuilder();
                }}
                className="btn-gold w-full text-center justify-center text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Salon Quote Builder
              </button>
              <a
                href={`https://wa.me/${storeInfo.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
