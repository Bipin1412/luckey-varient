import React from 'react';
import { MapPin, Phone, Clock, MessageCircle, Navigation, Mail, ShieldCheck } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function StoreLocation() {
  return (
    <section id="location" className="py-16 bg-[#160815] relative border-t border-[#e0a96d]/15">
      <div className="container mx-auto px-4">
        
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div>
              <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
                VISIT OUR STORE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                Store Location & <span className="gold-gradient-text">Contact Details</span>
              </h2>
              <p className="text-sm text-[#c4b5c2] mt-2">
                Visit our physical store in Koregaon to explore our full range of salon chairs, facial machinery, and cosmetics in person.
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              
              {/* Address Card */}
              <div className="glass-card p-4 flex items-start gap-4 border-l-4 border-l-[#ffd700]">
                <div className="w-10 h-10 rounded-xl bg-[#ffd700]/10 flex items-center justify-center text-[#ffd700] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Store Address</h4>
                  <p className="text-xs text-[#c4b5c2] mt-1">{storeInfo.address}</p>
                  <p className="text-[11px] text-[#e89cae] mt-1 font-semibold">Landmark: Above Bank of India, Near Police Station</p>
                </div>
              </div>

              {/* Contact Numbers Card */}
              <div className="glass-card p-4 flex items-start gap-4 border-l-4 border-l-[#10b981]">
                <div className="w-10 h-10 rounded-xl bg-[#10b981]/10 flex items-center justify-center text-[#10b981] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Phone & WhatsApp Support</h4>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    {storeInfo.phones.map((phone, idx) => (
                      <a
                        key={idx}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="text-xs text-[#e5b967] hover:underline font-semibold"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hours Card */}
              <div className="glass-card p-4 flex items-start gap-4 border-l-4 border-l-[#e89cae]">
                <div className="w-10 h-10 rounded-xl bg-[#e89cae]/10 flex items-center justify-center text-[#e89cae] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Store Operating Hours</h4>
                  <p className="text-xs text-[#c4b5c2] mt-1">{storeInfo.hours}</p>
                  <span className="badge-emerald mt-2">Open 7 Days a Week</span>
                </div>
              </div>

            </div>

            {/* Map Action CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={storeInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold text-xs py-3 px-6 justify-center"
              >
                <Navigation className="w-4 h-4" />
                Open Directions in Google Maps
              </a>
              <a
                href={`https://wa.me/${storeInfo.whatsappPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-xs py-3 px-6 justify-center"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Quick Chat
              </a>
            </div>

          </div>

          {/* Right Visual Map Card */}
          <div className="lg:col-span-6">
            <div className="glass-panel p-6 border border-[#e0a96d]/30 relative text-left">
              <div className="relative h-80 rounded-2xl overflow-hidden bg-[#1f0d1e] border border-[#ffffff]/10 flex items-center justify-center group">
                {/* Background Map Visual */}
                <img
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80"
                  alt="Satara Map location preview"
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Center Map Pin Card */}
                <div className="absolute bg-[#1c0a1b]/90 backdrop-blur-md p-6 rounded-2xl border border-[#ffd700]/50 shadow-2xl max-w-xs text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#ffd700] to-[#e5b967] flex items-center justify-center mx-auto text-[#120710] shadow-lg">
                    <MapPin className="w-6 h-6 font-bold" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Lucky Varieties Beauty Mall</h3>
                    <p className="text-xs text-[#c4b5c2] mt-1">Koregaon, Satara, Maharashtra</p>
                  </div>
                  <a
                    href={storeInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold text-[11px] py-2 px-4 w-full justify-center"
                  >
                    Navigate on GPS
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
