import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, Star, ShoppingBag, MessageCircle, X, CheckCircle2, Tag, ArrowUpDown } from 'lucide-react';
import { productsData, categoriesList, storeInfo } from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, wholesaleMode, setWholesaleMode } = useCart();

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedShades, setSelectedShades] = useState({});

  useEffect(() => {
    const cat = searchParams.get('category');
    const srch = searchParams.get('search');
    if (cat) setSelectedCategory(cat);
    if (srch) setSearchQuery(srch);
  }, [searchParams]);

  const handleSelectShade = (productId, shade) => {
    setSelectedShades(prev => ({ ...prev, [productId]: shade }));
  };

  // Get list of unique brands
  const brandsList = ['all', ...new Set(productsData.map(p => p.brand))];

  // Filtering products
  let filtered = productsData.filter((product) => {
    const activePrice = wholesaleMode ? product.wholesalePrice : product.price;
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand;
    const matchesPrice = activePrice <= maxPrice;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
  });

  // Sorting products
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => (wholesaleMode ? a.wholesalePrice - b.wholesalePrice : a.price - b.price));
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => (wholesaleMode ? b.wholesalePrice - a.wholesalePrice : b.price - a.price));
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#e0a96d]/20 pb-6 text-left">
        <div>
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
            EXPLORE STORE
          </span>
          <h1 className="text-3xl font-bold text-white mt-1">
            Product <span className="gold-gradient-text">Catalogue & Shop</span>
          </h1>
          <p className="text-xs text-[#c4b5c2] mt-1">
            Browse cosmetics, hydraulic salon furniture, skincare machinery, and bridal jewelry sets.
          </p>
        </div>

        {/* Wholesale Toggle */}
        <div className="bg-[#1f0d1e] p-2 rounded-2xl border border-[#e0a96d]/20 flex items-center gap-3 self-start md:self-auto">
          <span className={`text-xs font-bold ${!wholesaleMode ? 'text-[#ffd700]' : 'text-[#c4b5c2]'}`}>
            Retail Rates
          </span>
          <button
            onClick={() => setWholesaleMode(!wholesaleMode)}
            className={`w-12 h-6 rounded-full p-1 transition-colors relative ${
              wholesaleMode ? 'bg-[#10b981]' : 'bg-[#3b1937]'
            }`}
            aria-label="Toggle Wholesale Mode"
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-transform ${
                wholesaleMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            ></div>
          </button>
          <span className={`text-xs font-bold flex items-center gap-1 ${wholesaleMode ? 'text-[#10b981]' : 'text-[#c4b5c2]'}`}>
            <Tag className="w-3.5 h-3.5" />
            Wholesale Rates
          </span>
        </div>
      </div>

      {/* Main Grid: Sidebar + Products */}
      <div className="grid lg:grid-cols-12 gap-8 text-left">
        
        {/* Filter Sidebar */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="glass-panel p-5 space-y-6 border border-[#e0a96d]/20">
            
            {/* Search Box */}
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Search</label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#e5b967] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Keyword search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-[#ffd700]"
                />
              </div>
            </div>

            {/* Categories Filter */}
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Categories</label>
              <div className="space-y-1.5">
                {categoriesList.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-[#ffd700] text-[#120710] font-bold'
                        : 'text-[#c4b5c2] hover:bg-[#ffffff]/5 hover:text-white'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] opacity-75">({cat.count})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Brands Filter */}
            <div>
              <label className="block text-xs font-bold text-white uppercase tracking-wider mb-2">Brands</label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl py-2 px-3 text-xs text-white outline-none focus:border-[#ffd700]"
              >
                {brandsList.map((brand, idx) => (
                  <option key={idx} value={brand} className="bg-[#180817] text-white">
                    {brand === 'all' ? 'All Brands' : brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Filter Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-white uppercase tracking-wider">Max Price</label>
                <span className="text-xs font-bold gold-gradient-text">₹{maxPrice.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="500"
                max="30000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#ffd700]"
              />
            </div>

            {/* Clear Filters Button */}
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedBrand('all');
                setMaxPrice(30000);
                setSearchQuery('');
                setSortBy('featured');
              }}
              className="w-full btn-outline-gold justify-center text-xs py-2"
            >
              Reset All Filters
            </button>

          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* Top Bar Sort & Count */}
          <div className="glass-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#e0a96d]/20">
            <span className="text-xs text-[#c4b5c2]">
              Showing <strong className="text-white">{filtered.length}</strong> products
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#e5b967]" />
              <span className="text-xs text-[#c4b5c2]">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#170816] border border-[#e0a96d]/20 rounded-xl py-1.5 px-3 text-xs text-white outline-none focus:border-[#ffd700]"
              >
                <option value="featured">Featured Bestsellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
              </select>
            </div>
          </div>

          {/* Product Cards */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => {
                const currentSelectedShade = selectedShades[product.id] || (product.shades[0] || null);
                const displayPrice = wholesaleMode ? product.wholesalePrice : product.price;

                return (
                  <div
                    key={product.id}
                    className="glass-card flex flex-col justify-between overflow-hidden group border border-[#e0a96d]/20 hover:border-[#ffd700] transition-all"
                  >
                    <div className="relative h-64 overflow-hidden bg-[#180817]">
                      <Link to={`/product/${product.id}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                        />
                      </Link>

                      <div className="absolute top-3 left-3">
                        <span className="badge-gold font-bold">{product.badge}</span>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between text-left">
                      <div>
                        <span className="text-[10px] text-[#e89cae] font-bold uppercase tracking-wider">{product.brand}</span>
                        <Link to={`/product/${product.id}`}>
                          <h3 className="text-sm font-bold text-white hover:text-[#ffd700] transition-colors line-clamp-2 mt-1">
                            {product.name}
                          </h3>
                        </Link>

                        {/* Shade Swatches */}
                        {product.shades && product.shades.length > 0 && (
                          <div className="mt-3">
                            <p className="text-[10px] text-[#c4b5c2] mb-1 font-semibold">
                              Shade: <span className="text-[#ffd700]">{currentSelectedShade?.name}</span>
                            </p>
                            <div className="flex items-center gap-1.5">
                              {product.shades.map((shade, sIdx) => (
                                <button
                                  key={sIdx}
                                  onClick={() => handleSelectShade(product.id, shade)}
                                  className={`w-4 h-4 rounded-full border transition-transform ${
                                    currentSelectedShade?.name === shade.name
                                      ? 'border-[#ffd700] scale-125 shadow-md'
                                      : 'border-white/30 hover:scale-110'
                                  }`}
                                  style={{ backgroundColor: shade.hex }}
                                  title={shade.name}
                                ></button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-[#c4b5c2] block">
                            {wholesaleMode ? 'Wholesale Rate' : 'Retail Price'}
                          </span>
                          <span className="text-base font-bold gold-gradient-text">
                            ₹{displayPrice.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <button
                          onClick={() => addToCart(product, currentSelectedShade, 1)}
                          className="btn-gold text-xs py-2 px-3"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add to Bag
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center">
              <Search className="w-12 h-12 text-[#e5b967] mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-bold text-white">No products found matching filters</h3>
              <p className="text-xs text-[#c4b5c2] mt-2">Try clearing your filters or search keyword.</p>
              <button
                onClick={() => { setSelectedCategory('all'); setSelectedBrand('all'); setSearchQuery(''); setMaxPrice(30000); }}
                className="btn-gold text-xs py-2 px-4 mt-4"
              >
                Reset Filters
              </button>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
