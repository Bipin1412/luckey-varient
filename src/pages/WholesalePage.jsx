import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, CheckCircle2, MessageCircle, Sparkles, ShieldCheck, Truck, Percent, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { storeInfo } from '../data/productsData';

const wholesaleItemsList = [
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

export default function WholesalePage() {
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
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  };

  const selectedItems = wholesaleItemsList.filter(item => (quantities[item.id] || 0) > 0);
  const totalRetail = selectedItems.reduce((acc, item) => acc + (item.retail * (quantities[item.id] || 0)), 0);
  const totalWholesale = selectedItems.reduce((acc, item) => acc + (item.wholesale * (quantities[item.id] || 0)), 0);
  const totalSavings = totalRetail - totalWholesale;

  const handleSendWhatsAppQuote = () => {
    if (selectedItems.length === 0) return;

    try {
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}

    let message = `Hello Lucky Varieties! %0A*PARLOUR WHOLESALE QUOTE REQUEST*%0A`;
    if (salonName) message += `*Salon/Studio:* ${encodeURIComponent(salonName)}%0A`;
    if (beauticianName) message += `*Contact Person:* ${encodeURIComponent(beauticianName)}%0A`;
    message += `*City/Location:* ${encodeURIComponent(city)}%0A%0A*SELECTED ITEMS:*%0A`;

    selectedItems.forEach(item => {
      const qty = quantities[item.id];
      const itemSubtotal = item.wholesale * qty;
      message += `• ${encodeURIComponent(item.name)} x ${qty} = ₹${itemSubtotal.toLocaleString('en-IN')}%0A`;
    });

    message += `%0A*Wholesale Total:* ₹${totalWholesale.toLocaleString('en-IN')}%0A*Total Savings:* ₹${totalSavings.toLocaleString('en-IN')} (MRP: ₹${totalRetail.toLocaleString('en-IN')})%0A%0APlease confirm availability and delivery timeframe.`;

    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${message}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12 text-left">
      
      {/* Hero Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#2c0e25] via-[#4a153b] to-[#1f0a1b] border border-[#e0a96d]/30 p-8 md:p-12 shadow-2xl text-left space-y-4">
        <span className="badge-gold">FOR BEAUTICIANS & SALON OWNERS</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Beautician & Salon <span className="gold-gradient-text">Wholesale Hub</span>
        </h1>
        <p className="text-sm sm:text-base text-[#c4b5c2] max-w-2xl">
          Equip your beauty parlour with heavy-duty hydraulic chairs, facial equipment, and authentic branded cosmetics at direct factory bulk discounts.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="bg-[#170816] p-3 rounded-2xl border border-white/10 flex items-center gap-3">
            <Percent className="w-5 h-5 text-[#10b981]" />
            <div>
              <p className="text-xs font-bold text-white">Up to 40% OFF</p>
              <p className="text-[10px] text-[#c4b5c2]">Bulk Wholesale Rates</p>
            </div>
          </div>
          <div className="bg-[#170816] p-3 rounded-2xl border border-white/10 flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#ffd700]" />
            <div>
              <p className="text-xs font-bold text-white">GST Invoices</p>
              <p className="text-[10px] text-[#c4b5c2]">Official Business Billing</p>
            </div>
          </div>
          <div className="bg-[#170816] p-3 rounded-2xl border border-white/10 flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#e89cae]" />
            <div>
              <p className="text-xs font-bold text-white">Doorstep Delivery</p>
              <p className="text-[10px] text-[#c4b5c2]">Across Satara & Maharashtra</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Estimator Tool */}
      <div className="glass-panel p-6 sm:p-8 border border-[#e0a96d]/30 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-white font-heading">Interactive Salon Quote Estimator</h2>
          <p className="text-xs text-[#c4b5c2] mt-1">Select quantities for your parlour hardware & cosmetic inventory to calculate wholesale savings.</p>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#170816] p-4 rounded-2xl border border-white/10">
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

        {/* Items List */}
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {wholesaleItemsList.map((item) => {
            const qty = quantities[item.id] || 0;
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border flex items-center justify-between gap-3 transition-all ${
                  qty > 0 ? 'bg-[#281127] border-[#ffd700]/50' : 'bg-[#180817] border-white/5'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{item.name}</span>
                    <span className="text-[10px] text-[#e89cae] bg-white/5 px-2 py-0.5 rounded-full">{item.category}</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xs font-bold text-[#10b981]">Wholesale: ₹{item.wholesale.toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-[#8c7889] line-through">MRP: ₹{item.retail.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-[#120712] p-1.5 rounded-xl border border-white/10">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-white"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="w-6 text-center text-xs font-bold text-white">{qty}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-6 h-6 rounded-lg bg-[#e5b967]/20 text-[#e5b967] hover:bg-[#e5b967] hover:text-[#120710] flex items-center justify-center font-bold"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Calculation Summary Footer */}
        <div className="pt-4 border-t border-[#e0a96d]/20 bg-[#170816] p-5 rounded-2xl flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="text-xs text-[#c4b5c2]">Estimated Wholesale Total</p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold gold-gradient-text">
                ₹{totalWholesale.toLocaleString('en-IN')}
              </span>
              {totalSavings > 0 && (
                <span className="text-xs font-bold text-[#10b981] bg-[#10b981]/15 px-2 py-0.5 rounded-full">
                  Total Savings: ₹{totalSavings.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={handleSendWhatsAppQuote}
            disabled={selectedItems.length === 0}
            className="btn-whatsapp text-sm py-3.5 px-7 disabled:opacity-50"
          >
            <MessageCircle className="w-4 h-4" />
            Send Wholesale Quote via WhatsApp
          </button>
        </div>

      </div>

    </div>
  );
}
