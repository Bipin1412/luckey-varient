import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, ArrowRight, ShieldCheck, Star, Award, CheckCircle2, ChevronLeft, ChevronRight, MessageCircle, HelpCircle } from 'lucide-react';
import { heroBanners, categoriesList, productsData, testimonials, faqsList, storeInfo } from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const { addToCart, wholesaleMode } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedShades, setSelectedShades] = useState({});
  const [openFaq, setOpenFaq] = useState(null);

  // Hero carousel auto slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectShade = (productId, shade) => {
    setSelectedShades(prev => ({ ...prev, [productId]: shade }));
  };

  const bestSellers = productsData.filter(p => p.badge === 'Bestseller' || p.badge === 'Trending' || p.badge === 'Top Wholesale Seller');

  return (
    <div className="space-y-16 pb-16">
      
      {/* RENÉE Hero Carousel Slider */}
      <section className="relative overflow-hidden pt-4 px-4 container mx-auto">
        <div className="relative rounded-3xl overflow-hidden glass-panel border border-[#e0a96d]/30 min-h-[460px] md:min-h-[520px] flex items-center">
          
          {heroBanners.map((banner, index) => (
            <div
              key={banner.id}
              className={`absolute inset-0 transition-opacity duration-1000 flex items-center ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={banner.image}
                alt={banner.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0f070e] via-[#1a0b18]/85 to-transparent"></div>

              <div className="relative z-20 p-8 sm:p-14 max-w-2xl text-left space-y-5">
                <div className="inline-flex items-center gap-2 bg-[#ffd700]/15 border border-[#ffd700]/40 px-3.5 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffd700]" />
                  <span className="text-[11px] font-bold text-[#ffd700] tracking-wider uppercase">
                    {banner.badge}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-bold text-white leading-tight font-heading">
                  {banner.title}
                </h1>

                <p className="text-sm sm:text-base text-[#c4b5c2]">
                  {banner.subtitle}
                </p>

                <div className="pt-2 flex flex-wrap gap-4 items-center">
                  <Link to={banner.ctaLink} className="btn-gold text-sm py-3 px-7">
                    {banner.ctaText}
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <span className="badge-gold py-2 px-4 text-xs font-bold shadow-lg">
                    {banner.discount}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Arrows */}
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + heroBanners.length) % heroBanners.length)}
            className="absolute left-4 z-30 p-2.5 rounded-full bg-[#0f070e]/70 text-white hover:bg-[#ffd700] hover:text-[#120710] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % heroBanners.length)}
            className="absolute right-4 z-30 p-2.5 rounded-full bg-[#0f070e]/70 text-white hover:bg-[#ffd700] hover:text-[#120710] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Pagination Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {heroBanners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide ? 'w-8 bg-[#ffd700]' : 'w-2 bg-white/40'
                }`}
              ></button>
            ))}
          </div>

        </div>
      </section>

      {/* Featured Verticals */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
            CATEGORIES
          </span>
          <h2 className="text-3xl font-bold text-white mt-1">
            Shop by <span className="gold-gradient-text">Verticals</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categoriesList.filter(c => c.id !== 'all').map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="glass-card p-5 text-center group hover:scale-105 transition-all block"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2b1027] to-[#4a153b] border border-[#e0a96d]/30 flex items-center justify-center text-[#ffd700] mx-auto mb-3 group-hover:border-[#ffd700] shadow-md">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#ffd700] transition-colors">
                {cat.name}
              </h3>
              <p className="text-[11px] text-[#c4b5c2] mt-1 line-clamp-1">{cat.count} items</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers Grid with RENÉE-style Shade Swatches */}
      <section className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
              HOT TRENDING
            </span>
            <h2 className="text-3xl font-bold text-white mt-1">
              Top <span className="gold-gradient-text">Best Sellers</span>
            </h2>
          </div>
          <Link to="/shop" className="text-xs font-bold text-[#e5b967] hover:underline flex items-center gap-1">
            View All Products <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((product) => {
            const currentSelectedShade = selectedShades[product.id] || (product.shades[0] || null);
            const displayPrice = wholesaleMode ? product.wholesalePrice : product.price;

            return (
              <div
                key={product.id}
                className="glass-card flex flex-col justify-between overflow-hidden group border border-[#e0a96d]/20 hover:border-[#ffd700] transition-all"
              >
                {/* Image */}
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

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left">
                  <div>
                    <span className="text-[10px] text-[#e89cae] font-bold uppercase tracking-wider">{product.brand}</span>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-sm font-bold text-white hover:text-[#ffd700] transition-colors line-clamp-2 mt-1">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Shade Selector Swatches */}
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
                              className={`w-5 h-5 rounded-full border-2 transition-transform ${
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

                  {/* Price & Add to Bag */}
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-[#c4b5c2] block">
                        {wholesaleMode ? 'Wholesale Price' : 'Retail Price'}
                      </span>
                      <span className="text-lg font-bold gold-gradient-text">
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
      </section>

      {/* Parlour Wholesale Callout Banner */}
      <section className="container mx-auto px-4">
        <div className="rounded-3xl bg-gradient-to-r from-[#2c0e25] via-[#4a153b] to-[#1f0a1b] border border-[#e0a96d]/30 p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-3">
            <span className="badge-gold">SALON & BEAUTICIAN HUB</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              Get Wholesale Equipment & GST Invoices
            </h2>
            <p className="text-sm text-[#c4b5c2] max-w-xl">
              Equip your parlour with hydraulic chairs, facial steamers, ring lights, and cosmetics at direct factory bulk rates.
            </p>
          </div>

          <Link to="/wholesale" className="btn-gold py-3.5 px-8 text-sm shrink-0">
            Open Wholesale Hub
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Beautician Testimonials */}
      <section className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">REVIEWS</span>
          <h2 className="text-3xl font-bold text-white mt-1">
            Trusted by <span className="gold-gradient-text">1,500+ Beauticians</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="glass-card p-6 border border-[#e0a96d]/20 text-left flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                  ))}
                </div>
                <p className="text-xs text-[#e8d5e5] italic">"{test.comment}"</p>
              </div>
              <div className="mt-6 pt-3 border-t border-white/10 flex justify-between items-center text-xs">
                <div>
                  <p className="font-bold text-white">{test.name}</p>
                  <p className="text-[10px] text-[#e89cae]">{test.role}</p>
                </div>
                <span className="text-[10px] text-[#8c7889]">{test.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">HELP & FAQS</span>
          <h2 className="text-3xl font-bold text-white mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-3">
          {faqsList.map((faq, idx) => (
            <div key={idx} className="glass-card border border-[#e0a96d]/20 overflow-hidden text-left">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 flex items-center justify-between font-bold text-sm text-white hover:text-[#ffd700] transition-colors"
              >
                <span>{faq.question}</span>
                <HelpCircle className="w-4 h-4 text-[#e5b967] shrink-0" />
              </button>
              {openFaq === idx && (
                <div className="p-4 pt-0 text-xs text-[#c4b5c2] border-t border-white/5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
