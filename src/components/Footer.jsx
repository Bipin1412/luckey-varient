import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Instagram, Facebook, ArrowUp } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function Footer({ onScrollToTop }) {
  return (
    <footer className="bg-[#0b030b] border-t border-[#e0a96d]/20 text-[#c4b5c2] pt-16 pb-8">
      <div className="container mx-auto px-4">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 text-left">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ffd700] to-[#aa820a] flex items-center justify-center text-[#120710] font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-subheading text-base font-bold gold-gradient-text tracking-wider">
                  LUCKY VARIETIES
                </span>
                <p className="text-[10px] text-[#e89cae] uppercase tracking-widest font-semibold">BEAUTY MALL</p>
              </div>
            </div>
            <p className="text-xs text-[#8c7889] leading-relaxed">
              Koregaon's premier wholesale and retail destination for branded cosmetics, hydraulic salon chairs, facial equipment, and bridal jewelry sets.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={storeInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1e0e1d] border border-[#e0a96d]/20 flex items-center justify-center text-[#e5b967] hover:bg-[#ffd700] hover:text-[#120710] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={storeInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#1e0e1d] border border-[#e0a96d]/20 flex items-center justify-center text-[#e5b967] hover:bg-[#ffd700] hover:text-[#120710] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-subheading">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#hero" className="hover:text-[#e5b967] transition-colors">Home Showcase</a></li>
              <li><a href="#categories" className="hover:text-[#e5b967] transition-colors">Categories & Collections</a></li>
              <li><a href="#catalog" className="hover:text-[#e5b967] transition-colors">Product Catalog & Prices</a></li>
              <li><a href="#salon-quote" className="hover:text-[#e5b967] transition-colors">Wholesale Salon Quote</a></li>
              <li><a href="#location" className="hover:text-[#e5b967] transition-colors">Store Location & Hours</a></li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-subheading">
              Top Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><span className="text-[#c4b5c2]">Branded Cosmetics (Lakmé, Maybelline)</span></li>
              <li><span className="text-[#c4b5c2]">Hydraulic Salon & Parlour Chairs</span></li>
              <li><span className="text-[#c4b5c2]">Facial Steamers & High Frequency</span></li>
              <li><span className="text-[#c4b5c2]">Handcrafted Kundan Bridal Sets</span></li>
              <li><span className="text-[#c4b5c2]">Beautician Wholesale Combos</span></li>
            </ul>
          </div>

          {/* Col 4: Store Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-subheading">
              Contact Store
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e5b967] shrink-0 mt-0.5" />
                <span>Rahimatpur Road (Above Bank of India), Koregaon, Satara - 415501</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#10b981] shrink-0" />
                <span>+91 7507055139 / 9067634555</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Instagram className="w-4 h-4 text-[#e89cae] shrink-0" />
                <span>@lucky_varieties_beauty_mall</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#ffffff]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Lucky Varieties Beauty Mall, Koregaon. All rights reserved.</p>
          
          <button
            onClick={onScrollToTop}
            className="flex items-center gap-1.5 text-[#e5b967] hover:underline"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
