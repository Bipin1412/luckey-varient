import React, { useState } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Gift, MessageCircle, Sparkles, Tag, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { storeInfo } from '../data/productsData';
import confetti from 'canvas-confetti';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItemCount,
    freeGiftProgress,
    amountNeededForFreeGift,
    wholesaleMode,
    setWholesaleMode
  } = useCart();

  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isCartOpen) return null;

  const finalTotal = discountApplied ? Math.round(subtotal * 0.9) : subtotal;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'PARLOUR20' || promoCode.trim().toUpperCase() === 'LUCKY10') {
      setDiscountApplied(true);
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.5 } });
      } catch (e) {}
    } else {
      alert("Invalid Promo Code. Try 'PARLOUR20' for parlour savings!");
    }
  };

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) return;

    try {
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    } catch (e) {}

    let message = `Hello Lucky Varieties! %0A*NEW STORE ORDER CHECKOUT*%0A%0A*ITEMS:*%0A`;
    cartItems.forEach((item, idx) => {
      const shadeStr = item.selectedShade ? ` [Shade: ${item.selectedShade.name}]` : '';
      message += `${idx + 1}. *${encodeURIComponent(item.name)}*${encodeURIComponent(shadeStr)} x ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}%0A`;
    });

    message += `%0A*Total Items:* ${totalItemCount}%0A*Mode:* ${wholesaleMode ? 'Wholesale Rate' : 'Retail Rate'}%0A*Total Amount:* ₹${finalTotal.toLocaleString('en-IN')}%0A`;
    if (freeGiftProgress >= 100) {
      message += `🎁 *Eligible for FREE Luxury Beauty Pouch!*%0A`;
    }
    message += `%0APlease confirm my order and share payment details for delivery to my location.`;

    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-[#080308]/80 backdrop-blur-sm transition-opacity animate-fadeIn"
        onClick={closeCart}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#180817] border-l border-[#e0a96d]/30 text-white shadow-2xl flex flex-col justify-between animate-slideLeft relative">
          
          {/* Cart Header */}
          <div className="p-5 border-b border-[#e0a96d]/20 bg-[#120511]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ffd700] to-[#aa820a] flex items-center justify-center text-[#120710]">
                  <ShoppingBag className="w-5 h-5 font-bold" />
                </div>
                <div>
                  <h3 className="text-base font-bold gold-gradient-text">Your Shopping Bag</h3>
                  <p className="text-[11px] text-[#c4b5c2]">{totalItemCount} {totalItemCount === 1 ? 'item' : 'items'} selected</p>
                </div>
              </div>

              <button
                onClick={closeCart}
                className="p-2 text-[#c4b5c2] hover:text-white transition-colors"
                aria-label="Close cart drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Gift Threshold Progress Bar */}
            <div className="mt-4 bg-[#260f25] p-3 rounded-2xl border border-[#e0a96d]/15 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-bold text-[#f3e5ab]">
                  <Gift className="w-4 h-4 text-[#ffd700]" />
                  {amountNeededForFreeGift > 0
                    ? `Add ₹${amountNeededForFreeGift.toLocaleString('en-IN')} more for FREE Beauty Pouch!`
                    : '🎉 Congratulations! FREE Beauty Pouch Unlocked!'}
                </span>
                <span className="text-[10px] font-bold text-[#e5b967]">{Math.round(freeGiftProgress)}%</span>
              </div>

              <div className="w-full h-2 bg-[#120511] rounded-full overflow-hidden p-0.5 border border-[#ffffff]/10">
                <div
                  className="h-full bg-gradient-to-r from-[#ffd700] via-[#e5b967] to-[#10b981] rounded-full transition-all duration-500"
                  style={{ width: `${freeGiftProgress}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.shadeKey}`}
                  className="bg-[#241023] p-3.5 rounded-2xl border border-[#e0a96d]/15 flex items-center gap-3.5 relative group"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-[#e0a96d]/20 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="text-xs font-bold text-white truncate">{item.name}</h4>
                      <button
                        onClick={() => removeFromCart(item.id, item.shadeKey)}
                        className="text-[#8c7889] hover:text-rose-400 p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {item.selectedShade && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <span
                          className="w-3 h-3 rounded-full border border-white/40"
                          style={{ backgroundColor: item.selectedShade.hex }}
                        ></span>
                        <span className="text-[10px] text-[#e89cae] font-semibold">{item.selectedShade.name}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-bold gold-gradient-text">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 bg-[#140613] p-1 rounded-xl border border-white/10">
                        <button
                          onClick={() => updateQuantity(item.id, item.shadeKey, -1)}
                          className="w-5 h-5 rounded-md bg-white/5 hover:bg-white/15 flex items-center justify-center text-xs text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-xs font-bold text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.shadeKey, 1)}
                          className="w-5 h-5 rounded-md bg-[#e5b967]/20 text-[#e5b967] hover:bg-[#e5b967] hover:text-[#120710] flex items-center justify-center text-xs font-bold transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 space-y-3">
                <ShoppingBag className="w-12 h-12 text-[#e5b967]/40 mx-auto" />
                <h4 className="text-base font-bold text-white">Your bag is empty</h4>
                <p className="text-xs text-[#c4b5c2] max-w-xs mx-auto">
                  Explore our cosmetics, salon equipment, and bridal jewelry collections to add items.
                </p>
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-[#e0a96d]/20 bg-[#120511] space-y-4">
              
              {/* Promo Code Input */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-[#e5b967] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Enter Coupon (PARLOUR20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full bg-[#200e1f] border border-[#e0a96d]/20 rounded-xl py-2 pl-9 pr-3 text-xs text-white uppercase outline-none focus:border-[#ffd700]"
                  />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-[#2d142b] border border-[#e0a96d]/30 text-[#e5b967] hover:bg-[#e5b967] hover:text-[#120710] px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Apply
                </button>
              </div>

              {discountApplied && (
                <div className="flex items-center gap-2 text-xs text-[#10b981] font-semibold bg-[#10b981]/15 p-2 rounded-xl border border-[#10b981]/30">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Promo PARLOUR20 applied! 10% Extra Discount.</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-2 text-xs text-[#c4b5c2] pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-[#10b981]">
                    <span>Discount</span>
                    <span>-₹{Math.round(subtotal * 0.1).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-[#ffffff]/10">
                  <span>Total Amount</span>
                  <span className="gold-gradient-text text-base">₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleWhatsAppCheckout}
                className="btn-whatsapp w-full justify-center py-3.5 text-sm shadow-xl"
              >
                <MessageCircle className="w-4 h-4" />
                Checkout via WhatsApp
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
