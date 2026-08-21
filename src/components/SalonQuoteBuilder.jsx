import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Trash2, CheckCircle2, MessageCircle, Sparkles, X, ShieldAlert, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { storeInfo } from '../data/productsData';

const quoteItemsList = [
  { id: 'chair-01', name: 'Hydraulic Reclining Salon Chair', retail: 14500, wholesale: 11800, category: 'Furniture' },
  { id: 'shampoo-01', name: 'Ceramic Shampoo Basin Station', retail: 22000, wholesale: 17500, category: 'Furniture' },
  { id: 'bed-01', name: 'Facial & Massage Spa Bed', retail: 11200, wholesale: 8900, category: 'Furniture' },
  { id: 'steamer-01', name: '2-in-1 Warm Ozone Facial Steamer', retail: 4800, wholesale: 3600, category: 'Machinery' },
  { id: 'hf-01', name: 'High Frequency Facial Machine', retail: 3600, wholesale: 2700, category: 'Machinery' },
  { id: 'ring-01', name: '18-inch LED Ring Light + Tripod', retail: 2999, wholesale: 2100, category: 'Studio Equipment' },
  { id: 'trolley-01', name: '5-Drawer Rolling Salon Cart', retail: 3400, wholesale: 2600, category: 'Furniture' },
  { id: 'bridal-01', name: 'Royal Kundan Bridal Jewelry Set', retail: 4500, wholesale: 3200, category: 'Jewelry' },
  { id: 'makeup-01', name: 'Branded Makeup Combo (Lakmé/Maybelline)', retail: 9800, wholesale: 6999, category: 'Cosmetics' }
];

export default function SalonQuoteBuilder({ isOpen, onClose }) {
  const [quantities, setQuantities] = useState({
    'chair-01': 1,
    'steamer-01': 1,
    'ring-01': 1
  });
  const [salonName, setSalonName] = useState('');
  const [beauticianName, setBeauticianName] = useState('');
  const [city, setCity] = useState('Satara');

  const updateQuantity = (id, delta) => {
    setQuantities(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      const copy = { ...prev };
      if (next === 0) {
        delete copy[id];
      } else {
        copy[id] = next;
      }
      return copy;
    });
  };

  // Calculate totals
  const selectedItems = quoteItemsList.filter(item => (quantities[item.id] || 0) > 0);
  const totalRetail = selectedItems.reduce((acc, item) => acc + (item.retail * (quantities[item.id] || 0)), 0);
  const totalWholesale = selectedItems.reduce((acc, item) => acc + (item.wholesale * (quantities[item.id] || 0)), 0);
  const totalSavings = totalRetail - totalWholesale;

  const handleSendWhatsAppQuote = () => {
    if (selectedItems.length === 0) return;

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {
      // fallback
    }

    let message = `Hello Lucky Varieties! %0A*SALON WHOLESALE QUOTE REQUEST*%0A`;
    if (salonName) message += `*Salon/Studio:* ${encodeURIComponent(salonName)}%0A`;
    if (beauticianName) message += `*Contact Person:* ${encodeURIComponent(beauticianName)}%0A`;
    message += `*City/Location:* ${encodeURIComponent(city)}%0A%0A*SELECTED ITEMS:*%0A`;

    selectedItems.forEach(item => {
      const qty = quantities[item.id];
      const itemSubtotal = item.wholesale * qty;
      message += `• ${encodeURIComponent(item.name)} x ${qty} = ₹${itemSubtotal.toLocaleString('en-IN')}%0A`;
    });

    message += `%0A*Estimated Wholesale Total:* ₹${totalWholesale.toLocaleString('en-IN')}%0A*Total Savings:* ₹${totalSavings.toLocaleString('en-IN')} (MRP: ₹${totalRetail.toLocaleString('en-IN')})%0A%0APlease confirm availability and delivery timeframe.`;

    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-3xl" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e0a96d]/20 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ffd700] to-[#aa820a] flex items-center justify-center text-[#120710]">
              <ShoppingBag className="w-5 h-5 font-bold" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Salon Wholesale Quote Estimator</h3>
              <p className="text-xs text-[#c4b5c2]">Select equipment & inventory for custom bulk pricing</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#c4b5c2] hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form Inputs for Salon Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 bg-[#170816] p-4 rounded-2xl border border-[#e0a96d]/15">
          <div>
            <label className="block text-[11px] text-[#c4b5c2] font-semibold mb-1">Salon / Studio Name</label>
            <input
              type="text"
              placeholder="e.g. Pooja Beauty Parlour"
              value={salonName}
              onChange={e => setSalonName(e.target.value)}
              className="w-full bg-[#250f23] border border-[#e0a96d]/20 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#ffd700]"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#c4b5c2] font-semibold mb-1">Your Name</label>
            <input
              type="text"
              placeholder="e.g. Pooja Deshmukh"
              value={beauticianName}
              onChange={e => setBeauticianName(e.target.value)}
              className="w-full bg-[#250f23] border border-[#e0a96d]/20 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#ffd700]"
            />
          </div>
          <div>
            <label className="block text-[11px] text-[#c4b5c2] font-semibold mb-1">City / Location</label>
            <input
              type="text"
              placeholder="e.g. Satara / Koregaon"
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full bg-[#250f23] border border-[#e0a96d]/20 rounded-xl px-3 py-2 text-xs text-white outline-none focus:border-[#ffd700]"
            />
          </div>
        </div>

        {/* Equipment Selector Table */}
        <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
          {quoteItemsList.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <div
                key={item.id}
                className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                  qty > 0 ? 'bg-[#281127] border-[#ffd700]/50' : 'bg-[#180817] border-[#ffffff]/5'
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{item.name}</span>
                    <span className="text-[10px] text-[#e89cae] bg-[#ffffff]/5 px-2 py-0.5 rounded-full">{item.category}</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xs font-bold text-[#10b981]">Wholesale: ₹{item.wholesale.toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-[#8c7889] line-through">MRP: ₹{item.retail.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2 bg-[#120712] p-1.5 rounded-xl border border-[#ffffff]/10">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-6 h-6 rounded-lg bg-[#ffffff]/5 hover:bg-[#ffffff]/15 flex items-center justify-center text-white"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-white">{qty}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-6 h-6 rounded-lg bg-[#e5b967]/20 text-[#e5b967] hover:bg-[#e5b967] hover:text-[#120710] flex items-center justify-center transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Calculation Summary Footer */}
        <div className="mt-6 pt-4 border-t border-[#e0a96d]/20 bg-[#170816] p-4 rounded-2xl space-y-4">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <p className="text-xs text-[#c4b5c2]">Estimated Wholesale Total</p>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold gold-gradient-text">
                  ₹{totalWholesale.toLocaleString('en-IN')}
                </span>
                {totalSavings > 0 && (
                  <span className="text-xs font-bold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full">
                    Save ₹{totalSavings.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handleSendWhatsAppQuote}
              disabled={selectedItems.length === 0}
              className="btn-whatsapp text-sm py-3 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-4 h-4" />
              Send Quote Request via WhatsApp
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
