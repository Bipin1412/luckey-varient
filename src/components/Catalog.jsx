import React, { useState } from 'react';
import { Search, Filter, Star, Eye, MessageCircle, CheckCircle2, ShieldCheck, Tag, X, Sparkles, ArrowRight } from 'lucide-react';
import { productsData, categoriesList, storeInfo } from '../data/productsData';

export default function Catalog({ selectedCategory, onSelectCategory, onOpenQuoteBuilder }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showWholesalePrices, setShowWholesalePrices] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState(null);

  // Filter products based on search query and category
  const filteredProducts = productsData.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleWhatsAppOrder = (product) => {
    const priceText = showWholesalePrices ? product.wholesalePrice : product.price;
    const message = `Hello Lucky Varieties! I am interested in ordering: %0A*Product:* ${encodeURIComponent(product.name)}%0A*Price:* ${priceText}%0A*Brand:* ${product.brand}%0APlease let me know availability and delivery options.`;
    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <section id="catalog" className="py-16 relative">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
              STORE CATALOGUE
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Featured <span className="gold-gradient-text">Beauty Products & Equipment</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#c4b5c2] mt-2">
              Explore authentic cosmetics, professional salon chairs, skincare machinery, and bridal sets.
            </p>
          </div>

          {/* Wholesale Price Toggle Switch */}
          <div className="bg-[#1b0a1a] p-2 rounded-2xl border border-[#e0a96d]/20 flex items-center gap-3 shrink-0 self-start md:self-auto">
            <span className={`text-xs font-bold transition-colors ${!showWholesalePrices ? 'text-[#ffd700]' : 'text-[#c4b5c2]'}`}>
              Retail Prices
            </span>
            <button
              onClick={() => setShowWholesalePrices(!showWholesalePrices)}
              className={`w-12 h-6 rounded-full p-1 transition-colors relative ${
                showWholesalePrices ? 'bg-[#10b981]' : 'bg-[#3b1937]'
              }`}
              aria-label="Toggle Wholesale Prices"
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  showWholesalePrices ? 'translate-x-6' : 'translate-x-0'
                }`}
              ></div>
            </button>
            <span className={`text-xs font-bold flex items-center gap-1 transition-colors ${showWholesalePrices ? 'text-[#10b981]' : 'text-[#c4b5c2]'}`}>
              <Tag className="w-3.5 h-3.5" />
              Wholesale Rates
            </span>
          </div>
        </div>

        {/* Search Bar & Category Filter Pills */}
        <div className="space-y-6 mb-10">
          
          {/* Search Box */}
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#e5b967] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search foundation, hydraulic chair, steamer, ring light, Kundan set..."
              className="w-full bg-[#1c0c1b]/90 border border-[#e0a96d]/30 focus:border-[#ffd700] rounded-full py-3.5 pl-12 pr-10 text-sm text-white placeholder-[#8c7889] outline-none shadow-lg transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#c4b5c2] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-[#ffd700] to-[#e5b967] text-[#120710] shadow-md shadow-[#d4af37]/30 scale-105'
                    : 'bg-[#1e0e1d] text-[#c4b5c2] hover:text-white border border-[#e0a96d]/20 hover:border-[#e0a96d]/50'
                }`}
              >
                {cat.name}
                <span className="opacity-75 bg-[#000]/20 px-1.5 py-0.5 rounded-full text-[10px]">
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="glass-card flex flex-col justify-between overflow-hidden group border border-[#e0a96d]/20 hover:border-[#ffd700] transition-all"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-[#180817]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120712] via-transparent to-transparent opacity-60"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3">
                    <span className="badge-gold font-bold shadow-md">
                      {product.badge}
                    </span>
                  </div>

                  {/* Brand Tag */}
                  <div className="absolute top-3 right-3 bg-[#0f070e]/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-full text-[10px] text-[#f3e5ab] font-bold">
                    {product.brand}
                  </div>

                  {/* Quick Action Overlay */}
                  <div className="absolute bottom-3 right-3 flex gap-2">
                    <button
                      onClick={() => setSelectedProductModal(product)}
                      className="p-2.5 rounded-full bg-[#1e0e1d]/90 text-white hover:bg-[#ffd700] hover:text-[#120710] transition-colors shadow-lg"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    {/* Rating */}
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-[#ffd700] text-[#ffd700]" />
                        <span className="text-xs font-bold text-white">{product.rating}</span>
                        <span className="text-[10px] text-[#8c7889]">({product.reviews})</span>
                      </div>
                      <span className="text-[10px] text-[#10b981] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> In Stock
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-base font-bold text-white group-hover:text-[#e5b967] transition-colors line-clamp-2">
                      {product.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs text-[#c4b5c2] mt-2 line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  {/* Pricing & Order CTA */}
                  <div className="mt-5 pt-4 border-t border-[#ffffff]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] text-[#c4b5c2] uppercase tracking-wider">
                        {showWholesalePrices ? 'Wholesale Price' : 'Retail Price'}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold gold-gradient-text">
                          {showWholesalePrices ? product.wholesalePrice : product.price}
                        </span>
                        {showWholesalePrices && (
                          <span className="text-xs text-[#8c7889] line-through">
                            {product.price}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleWhatsAppOrder(product)}
                      className="btn-whatsapp text-xs py-2.5 px-4"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Order
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="glass-panel p-12 text-center max-w-md mx-auto">
            <Search className="w-12 h-12 text-[#e5b967] mx-auto mb-4 opacity-50" />
            <h3 className="text-lg font-bold text-white">No matching products found</h3>
            <p className="text-xs text-[#c4b5c2] mt-2">
              Try searching with another keyword like "chair", "Lakmé", "steamer", or clear your filter.
            </p>
            <button
              onClick={() => { setSearchQuery(''); onSelectCategory('all'); }}
              className="btn-gold text-xs py-2 px-4 mt-4"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="modal-overlay" onClick={() => setSelectedProductModal(null)}>
          <div className="modal-content text-left" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedProductModal(null)}
              className="absolute top-4 right-4 p-2 text-[#c4b5c2] hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div className="rounded-2xl overflow-hidden h-72 border border-[#e0a96d]/20">
                <img
                  src={selectedProductModal.image}
                  alt={selectedProductModal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="badge-gold">{selectedProductModal.brand}</span>
                  <span className="badge-emerald">{selectedProductModal.badge}</span>
                </div>

                <h3 className="text-xl font-bold text-white">
                  {selectedProductModal.name}
                </h3>

                <div className="flex items-center gap-3">
                  <div>
                    <p className="text-xs text-[#c4b5c2]">Retail Price</p>
                    <p className="text-lg font-bold text-white">{selectedProductModal.price}</p>
                  </div>
                  <div className="h-8 w-px bg-[#ffffff]/10"></div>
                  <div>
                    <p className="text-xs text-[#10b981] font-semibold">Wholesale Rate</p>
                    <p className="text-xl font-bold gold-gradient-text">{selectedProductModal.wholesalePrice}</p>
                  </div>
                </div>

                <p className="text-xs text-[#c4b5c2]">
                  {selectedProductModal.description}
                </p>

                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Highlights:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProductModal.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-[#e8d5e5]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#10b981]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-[#ffffff]/10">
                  <button
                    onClick={() => {
                      handleWhatsAppOrder(selectedProductModal);
                      setSelectedProductModal(null);
                    }}
                    className="btn-whatsapp text-xs flex-1 justify-center py-3"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Inquire / Order on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
