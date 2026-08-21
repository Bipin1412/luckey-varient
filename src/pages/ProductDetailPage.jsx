import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShieldCheck, Truck, CheckCircle2, ShoppingBag, MessageCircle, ArrowLeft, Plus, Minus, ChevronRight } from 'lucide-react';
import { productsData, storeInfo } from '../data/productsData';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, wholesaleMode } = useCart();

  const product = productsData.find(p => p.id === id) || productsData[0];
  
  const [selectedImage, setSelectedImage] = useState(product.images[0] || product.image);
  const [selectedShade, setSelectedShade] = useState(product.shades[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('highlights');

  const displayPrice = wholesaleMode ? product.wholesalePrice : product.price;
  const relatedProducts = productsData.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleWhatsAppOrder = () => {
    const shadeStr = selectedShade ? ` [Shade: ${selectedShade.name}]` : '';
    const message = `Hello Lucky Varieties! I want to inquire/order: %0A*Product:* ${encodeURIComponent(product.name)}${encodeURIComponent(shadeStr)}%0A*Qty:* ${quantity}%0A*Price:* ₹${(displayPrice * quantity).toLocaleString('en-IN')}%0APlease let me know availability.`;
    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12 text-left">
      
      {/* Breadcrumb Navigation */}
      <div className="flex items-center gap-2 text-xs text-[#c4b5c2]">
        <Link to="/" className="hover:text-white">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#8c7889]" />
        <Link to="/shop" className="hover:text-white">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#8c7889]" />
        <span className="text-[#ffd700] truncate max-w-xs">{product.name}</span>
      </div>

      {/* Main PDP Grid: Gallery + Product Info */}
      <div className="grid lg:grid-cols-12 gap-10">
        
        {/* Left Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl overflow-hidden glass-panel border border-[#e0a96d]/30 h-96 sm:h-[480px] bg-[#180817] relative">
            <img
              src={selectedImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="badge-gold font-bold">{product.badge}</span>
            </div>
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    selectedImage === img ? 'border-[#ffd700] scale-105' : 'border-white/20 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Product Options */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="badge-gold text-xs">{product.brand}</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mt-2 font-heading">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1 bg-[#281127] px-3 py-1 rounded-full border border-[#e0a96d]/20">
                <Star className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                <span className="text-xs font-bold text-white">{product.rating}</span>
              </div>
              <span className="text-xs text-[#c4b5c2]">({product.reviews} customer reviews)</span>
              <span className="text-xs text-[#10b981] font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
              </span>
            </div>
          </div>

          {/* Price Box */}
          <div className="bg-[#1f0d1e] p-4 rounded-2xl border border-[#e0a96d]/20 space-y-1">
            <p className="text-xs text-[#c4b5c2]">
              {wholesaleMode ? 'Wholesale Parlour Rate' : 'Standard Retail MRP'}
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold gold-gradient-text">
                ₹{displayPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-[#8c7889] line-through">
                MRP: ₹{(product.price * 1.2).toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-bold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full">
                Save 25%
              </span>
            </div>
            <p className="text-[11px] text-[#e89cae]">GST Tax Invoice included on all parlour purchases.</p>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-[#c4b5c2] leading-relaxed">
            {product.description}
          </p>

          {/* RENÉE Shade Swatches */}
          {product.shades && product.shades.length > 0 && (
            <div className="space-y-2 border-t border-white/10 pt-4">
              <p className="text-xs font-bold text-white">
                Select Shade: <span className="text-[#ffd700]">{selectedShade?.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.shades.map((shade, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedShade(shade)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all ${
                      selectedShade?.name === shade.name
                        ? 'bg-[#2b1027] border-[#ffd700] text-[#ffd700] scale-105 shadow-md'
                        : 'bg-[#180817] border-white/20 text-[#c4b5c2] hover:border-white'
                    }`}
                  >
                    <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ backgroundColor: shade.hex }}></span>
                    <span>{shade.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Counter & Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-white">Quantity:</span>
              <div className="flex items-center gap-3 bg-[#170816] p-2 rounded-xl border border-white/10">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-white"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-bold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-7 h-7 rounded-lg bg-[#e5b967]/20 text-[#e5b967] hover:bg-[#e5b967] hover:text-[#120710] flex items-center justify-center font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => addToCart(product, selectedShade, quantity)}
                className="btn-gold flex-1 justify-center py-3.5 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="btn-whatsapp flex-1 justify-center py-3.5 text-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Order via WhatsApp
              </button>
            </div>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/10 text-xs">
            <div className="flex items-center gap-2 text-[#c4b5c2]">
              <ShieldCheck className="w-4 h-4 text-[#ffd700]" />
              <span>100% Genuine Original Brand</span>
            </div>
            <div className="flex items-center gap-2 text-[#c4b5c2]">
              <Truck className="w-4 h-4 text-[#10b981]" />
              <span>Fast Satara Doorstep Delivery</span>
            </div>
          </div>

        </div>

      </div>

      {/* Accordion Tabs */}
      <div className="glass-panel p-6 border border-[#e0a96d]/20 space-y-6">
        <div className="flex border-b border-white/10 gap-6">
          {[
            { id: 'highlights', label: 'Highlights & Features' },
            { id: 'howtouse', label: 'How to Use' },
            { id: 'ingredients', label: 'Specs & Materials' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 text-xs font-bold uppercase tracking-wider transition-colors relative ${
                activeTab === tab.id ? 'text-[#ffd700]' : 'text-[#c4b5c2] hover:text-white'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffd700]"></span>
              )}
            </button>
          ))}
        </div>

        <div className="text-xs sm:text-sm text-[#c4b5c2] leading-relaxed">
          {activeTab === 'highlights' && (
            <div className="grid sm:grid-cols-2 gap-3">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'howtouse' && (
            <p>{product.howToUse}</p>
          )}

          {activeTab === 'ingredients' && (
            <p>{product.ingredients}</p>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6 pt-6">
          <h3 className="text-2xl font-bold text-white">You May Also Like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                to={`/product/${rel.id}`}
                className="glass-card p-4 block group border border-[#e0a96d]/20 hover:border-[#ffd700]"
              >
                <div className="h-48 rounded-xl overflow-hidden mb-3">
                  <img src={rel.image} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <span className="text-[10px] text-[#e89cae] font-bold uppercase">{rel.brand}</span>
                <h4 className="text-xs font-bold text-white truncate">{rel.name}</h4>
                <p className="text-xs font-bold gold-gradient-text mt-2">₹{rel.price.toLocaleString('en-IN')}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
