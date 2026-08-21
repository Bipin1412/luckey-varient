import React from 'react';
import { Palette, Armchair, Cpu, Gem, PackageCheck, Sparkles, ArrowRight } from 'lucide-react';
import { categoriesList } from '../data/productsData';

const iconMap = {
  Sparkles,
  Palette,
  Armchair,
  Cpu,
  Gem,
  PackageCheck
};

export default function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories" className="py-16 bg-[#140813]/60 relative border-y border-[#e0a96d]/10">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
            EXPLORE OUR COLLECTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Everything for Your <span className="gold-gradient-text">Beauty Store & Salon</span>
          </h2>
          <p className="text-sm text-[#c4b5c2] mt-3">
            Browse through our specialized retail and wholesale categories, carefully curated for individual shoppers, beauty parlours, and bridal artists.
          </p>
        </div>

        {/* Categories Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoriesList.filter(c => c.id !== 'all').map((cat) => {
            const IconComponent = iconMap[cat.icon] || Sparkles;
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`glass-card p-6 cursor-pointer relative overflow-hidden group transition-all duration-300 ${
                  isSelected ? 'border-[#ffd700] bg-[#2a1327]' : ''
                }`}
              >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e5b967]/5 rounded-full blur-2xl group-hover:bg-[#e5b967]/15 transition-all"></div>

                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2b1027] to-[#4a153b] border border-[#e0a96d]/30 flex items-center justify-center text-[#e5b967] group-hover:scale-110 group-hover:border-[#ffd700] transition-all shadow-lg">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <span className="badge-gold">
                    {cat.count} Items
                  </span>
                </div>

                <div className="relative z-10 text-left">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#e5b967] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-[#c4b5c2] mt-2 line-clamp-2">
                    {cat.tagline}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#ffffff]/5 flex items-center justify-between text-xs text-[#e5b967] font-semibold group-hover:translate-x-1 transition-transform">
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
