import React from 'react';
import { Award, ShieldCheck, Heart, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12 text-left">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="badge-gold">ABOUT LUCKY VARIETIES</span>
        <h1 className="text-3xl sm:text-5xl font-bold text-white font-heading">
          Koregaon's Premier <span className="gold-gradient-text">Beauty Destination</span>
        </h1>
        <p className="text-sm sm:text-base text-[#c4b5c2]">
          For over 12 years, Lucky Varieties Beauty Mall has been the most trusted wholesale and retail source for authentic cosmetics, salon chairs, facial equipment, and bridal accessories across Satara.
        </p>
      </div>

      {/* Grid Highlights */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border border-[#e0a96d]/20 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#ffd700]/10 flex items-center justify-center text-[#ffd700]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">100% Original Guarantee</h3>
          <p className="text-xs text-[#c4b5c2] leading-relaxed">
            All Lakmé, Maybelline, Nykaa, L'Oréal, and M·A·C cosmetics in our store are sourced directly from authorized distributors.
          </p>
        </div>

        <div className="glass-card p-6 border border-[#e0a96d]/20 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#10b981]/10 flex items-center justify-center text-[#10b981]">
            <Award className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">Direct Wholesale Rates</h3>
          <p className="text-xs text-[#c4b5c2] leading-relaxed">
            We empower parlour owners, beauticians, and makeup artists with unbeatable factory bulk pricing and GST tax invoices.
          </p>
        </div>

        <div className="glass-card p-6 border border-[#e0a96d]/20 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-[#e89cae]/10 flex items-center justify-center text-[#e89cae]">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white">1,500+ Happy Beauticians</h3>
          <p className="text-xs text-[#c4b5c2] leading-relaxed">
            Over a decade of dedicated service, helping new parlours set up equipment and providing fast doorstep delivery across Maharashtra.
          </p>
        </div>
      </div>

      {/* Store Location Summary */}
      <div className="glass-panel p-8 border border-[#e0a96d]/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#ffd700] text-xs font-bold uppercase">
            <MapPin className="w-4 h-4" /> Store Location
          </div>
          <h2 className="text-2xl font-bold text-white">{storeInfo.address}</h2>
          <p className="text-xs text-[#c4b5c2]">Open Monday to Sunday: 9:00 AM – 9:00 PM</p>
        </div>

        <a
          href={storeInfo.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold py-3 px-6 text-xs shrink-0"
        >
          View Store on Google Maps
        </a>
      </div>

    </div>
  );
}
