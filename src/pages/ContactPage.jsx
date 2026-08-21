import React, { useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation, Send, CheckCircle2 } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    parlour: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);

    const msg = `Hello Lucky Varieties! %0A*STORE INQUIRY FORM*%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Parlour/Studio:* ${encodeURIComponent(formData.parlour || 'N/A')}%0A*Message:* ${encodeURIComponent(formData.message)}`;
    window.open(`https://wa.me/${storeInfo.whatsappPhone}?text=${msg}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12 text-left">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="badge-gold">CONTACT & STORE LOCATOR</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Get in Touch with <span className="gold-gradient-text">Lucky Varieties</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#c4b5c2]">
          Visit our Koregaon store or send us a message on WhatsApp for parlour inquiries and cosmetics orders.
        </p>
      </div>

      {/* Grid: Details + Contact Form */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Contact Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card p-5 border-l-4 border-l-[#ffd700] space-y-1">
            <div className="flex items-center gap-2 text-[#ffd700] text-xs font-bold uppercase">
              <MapPin className="w-4 h-4" /> Address
            </div>
            <h3 className="text-sm font-bold text-white">Lucky Varieties Beauty Mall</h3>
            <p className="text-xs text-[#c4b5c2]">{storeInfo.address}</p>
          </div>

          <div className="glass-card p-5 border-l-4 border-l-[#10b981] space-y-1">
            <div className="flex items-center gap-2 text-[#10b981] text-xs font-bold uppercase">
              <Phone className="w-4 h-4" /> Phone & WhatsApp
            </div>
            <div className="flex flex-col gap-1 pt-1">
              {storeInfo.phones.map((phone, idx) => (
                <a key={idx} href={`tel:${phone.replace(/\s+/g, '')}`} className="text-xs font-bold text-white hover:text-[#ffd700]">
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <div className="glass-card p-5 border-l-4 border-l-[#e89cae] space-y-1">
            <div className="flex items-center gap-2 text-[#e89cae] text-xs font-bold uppercase">
              <Clock className="w-4 h-4" /> Operating Hours
            </div>
            <p className="text-xs font-bold text-white">{storeInfo.hours}</p>
            <span className="badge-emerald mt-2 inline-block">Open Daily</span>
          </div>

          <a
            href={storeInfo.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full justify-center py-3.5 text-xs"
          >
            <Navigation className="w-4 h-4" />
            Open Directions in Google Maps
          </a>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 border border-[#e0a96d]/30 space-y-6">
            <h2 className="text-2xl font-bold text-white font-heading">Send Store Inquiry</h2>

            {formSubmitted ? (
              <div className="p-6 bg-[#10b981]/15 border border-[#10b981]/40 rounded-2xl text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#10b981] mx-auto" />
                <h3 className="text-base font-bold text-white">Thank You for Reaching Out!</h3>
                <p className="text-xs text-[#c4b5c2]">Your inquiry was redirected to our WhatsApp store line. We will get back to you immediately.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pooja Deshmukh"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-white mb-1">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9860964571"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white mb-1">Beauty Parlour / Studio Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Glamour Zone Spa"
                    value={formData.parlour}
                    onChange={e => setFormData({ ...formData, parlour: e.target.value })}
                    className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl px-3 py-2.5 text-xs text-white outline-none focus:border-[#ffd700]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-white mb-1">Your Message / Inquiry *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Inquire about Lakmé cosmetics, hydraulic salon chairs, facial steamers..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#170816] border border-[#e0a96d]/20 rounded-xl p-3 text-xs text-white outline-none focus:border-[#ffd700]"
                  ></textarea>
                </div>

                <button type="submit" className="btn-gold w-full justify-center py-3.5 text-xs">
                  <Send className="w-4 h-4" />
                  Send Inquiry to Store
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
