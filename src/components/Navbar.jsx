import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Phone, MessageCircle, ShoppingBag, MapPin, Search, Menu, X, Sparkles, Tag, ChevronDown } from 'lucide-react';
import { storeInfo } from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItemCount, openCart, wholesaleMode, setWholesaleMode } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOverlayOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-40 transition-all duration-300">
      
      {/* Main Glass Header */}
      <nav className="bg-[#100511]/90 backdrop-blur-md border-b border-[#e0a96d]/20 py-3.5 px-4">
        <div className="container mx-auto flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#e5b967] hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ffd700] via-[#e5b967] to-[#aa820a] flex items-center justify-center shadow-lg shadow-[#d4af37]/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-[#1a0b18]" />
            </div>
            <div>
              <span className="font-subheading text-base sm:text-lg font-bold gold-gradient-text tracking-wider">
                LUCKY VARIETIES
              </span>
              <p className="text-[9px] tracking-widest text-[#e89cae] uppercase font-semibold">
                BEAUTY MALL • KOREGAON
              </p>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {[
              { path: '/', label: 'Home' },
              { path: '/shop', label: 'Shop Catalog' },
              { path: '/wholesale', label: 'Wholesale Hub' },
              { path: '/about', label: 'About Store' },
              { path: '/contact', label: 'Store Location' }
            ].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-xs uppercase font-bold tracking-wider transition-all py-1 relative ${
                    isActive ? 'text-[#ffd700]' : 'text-[#c4b5c2] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffd700] rounded-full"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3">
            
            {/* Wholesale Price Toggle Switch */}
            <div className="hidden sm:flex items-center gap-2 bg-[#1f0d1e] px-3 py-1.5 rounded-full border border-[#e0a96d]/20 text-xs">
              <span className={`text-[11px] font-bold ${wholesaleMode ? 'text-[#10b981]' : 'text-[#c4b5c2]'}`}>
                {wholesaleMode ? 'Wholesale On' : 'Retail Rate'}
              </span>
              <button
                onClick={() => setWholesaleMode(!wholesaleMode)}
                className={`w-9 h-5 rounded-full p-0.5 transition-colors relative ${
                  wholesaleMode ? 'bg-[#10b981]' : 'bg-[#3b1937]'
                }`}
                aria-label="Toggle Wholesale Mode"
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    wholesaleMode ? 'translate-x-4' : 'translate-x-0'
                  }`}
                ></div>
              </button>
            </div>

            {/* Search Trigger Icon */}
            <button
              onClick={() => setSearchOverlayOpen(true)}
              className="p-2 text-[#c4b5c2] hover:text-[#ffd700] transition-colors"
              aria-label="Search site"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Shopping Cart Bag Icon */}
            <button
              onClick={openCart}
              className="p-2 text-white hover:text-[#ffd700] relative transition-colors"
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-gradient-to-r from-[#ffd700] to-[#aa820a] text-[#120710] text-[10px] font-extrabold flex items-center justify-center shadow-md animate-bounce" style={{ animationDuration: '3s' }}>
                  {totalItemCount}
                </span>
              )}
            </button>

            {/* Call Action Button */}
            <a
              href={`tel:${storeInfo.primaryPhone}`}
              className="btn-gold hidden md:inline-flex text-xs py-2 px-4"
            >
              <Phone className="w-3.5 h-3.5 fill-current" />
              Call Store
            </a>
          </div>

        </div>

        {/* Mobile Nav Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#180917] border-b border-[#e0a96d]/20 px-6 py-5 mt-2 flex flex-col gap-4 animate-fadeIn">
            {[
              { path: '/', label: 'Home' },
              { path: '/shop', label: 'Shop Catalog' },
              { path: '/wholesale', label: 'Wholesale Parlour Hub' },
              { path: '/about', label: 'About Store' },
              { path: '/contact', label: 'Store Location & Hours' }
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-left text-sm font-bold text-[#c4b5c2] hover:text-[#ffd700] py-2 border-b border-[#ffffff]/5"
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-2 flex flex-col gap-3">
              <a
                href={`https://wa.me/${storeInfo.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center text-xs py-3"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Quick Chat
              </a>
            </div>
          </div>
        )}

      </nav>

      {/* Search Overlay */}
      {searchOverlayOpen && (
        <div className="fixed inset-0 z-50 bg-[#080308]/90 backdrop-blur-md p-6 flex flex-col items-center justify-start pt-24 animate-fadeIn">
          <button
            onClick={() => setSearchOverlayOpen(false)}
            className="absolute top-6 right-6 p-3 text-[#c4b5c2] hover:text-white"
          >
            <X className="w-8 h-8" />
          </button>

          <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl relative">
            <input
              type="text"
              placeholder="Search foundation, hydraulic chair, steamer, ring light, Kundan set..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full bg-[#1c0c1b] border-2 border-[#ffd700] rounded-full py-4 pl-14 pr-12 text-base text-white outline-none shadow-2xl"
            />
            <Search className="w-6 h-6 text-[#ffd700] absolute left-5 top-1/2 -translate-y-1/2" />
            <button
              type="submit"
              className="btn-gold absolute right-2 top-1/2 -translate-y-1/2 py-2 px-5 text-xs"
            >
              Search
            </button>
          </form>
        </div>
      )}

    </header>
  );
}
