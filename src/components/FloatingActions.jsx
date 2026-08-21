import React from 'react';
import { MessageCircle, Phone, ShoppingBag } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function FloatingActions({ onOpenQuoteBuilder }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      
      {/* Quick Quote Floating Button */}
      <button
        onClick={onOpenQuoteBuilder}
        className="hidden sm:flex items-center gap-2 bg-[#2a1129] border border-[#ffd700]/50 text-[#ffd700] hover:bg-[#ffd700] hover:text-[#120710] py-2.5 px-4 rounded-full shadow-2xl transition-all text-xs font-bold"
      >
        <ShoppingBag className="w-4 h-4" />
        Quote Builder
      </button>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${storeInfo.whatsappPhone}?text=Hello%20Lucky%20Varieties,%20I%20visited%20your%20website%20and%20want%20to%20inquire%20about%20beauty%20products`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#25d366] to-[#128c7e] text-white flex items-center justify-center shadow-2xl shadow-[#25d366]/40 hover:scale-110 transition-transform relative group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ffd700] border-2 border-[#120710] rounded-full animate-ping"></span>
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ffd700] border-2 border-[#120710] rounded-full"></span>

        {/* Hover Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#1b0a1a] text-white text-xs font-semibold py-1.5 px-3 rounded-xl border border-[#e0a96d]/30 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          Chat with Lucky Varieties
        </div>
      </a>

    </div>
  );
}
