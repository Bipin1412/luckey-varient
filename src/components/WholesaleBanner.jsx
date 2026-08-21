import React from 'react';
import { ShieldCheck, Truck, Percent, MessageCircle, ArrowRight, Sparkles } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function WholesaleBanner({ onOpenQuoteBuilder }) {
  return (
    <section className="py-12 my-6">
      <div className="container mx-auto px-4">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2c0e25] via-[#4a153b] to-[#1f0a1b] border border-[#e0a96d]/30 p-8 md:p-12 shadow-2xl shadow-[#000]/60">
          
          {/* Decorative Sparkle Effects */}
          <div className="absolute top-4 right-8 text-[#ffd700]/20 pointer-events-none">
            <Sparkles className="w-48 h-48 animate-pulse" />
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 bg-[#ffd700]/10 border border-[#ffd700]/30 rounded-full py-1 px-3">
                <Percent className="w-3.5 h-3.5 text-[#ffd700]" />
                <span className="text-xs font-bold text-[#ffd700] uppercase tracking-wider">
                  Special Wholesale Rates for Salons & Parlours
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                Are You a Beauty Parlour Owner or Makeup Artist?
              </h2>

              <p className="text-sm sm:text-base text-[#e8d5e5] max-w-2xl font-normal">
                Get direct access to wholesale pricing on original branded cosmetics, hydraulic salon chairs, facial steamers, and bridal jewelry sets with GST invoices & doorstep delivery in Satara & nearby regions.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-2.5 bg-[#170816]/70 p-3 rounded-xl border border-[#ffffff]/10">
                  <ShieldCheck className="w-5 h-5 text-[#e5b967]" />
                  <span className="text-xs font-semibold text-white">100% Original Products</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#170816]/70 p-3 rounded-xl border border-[#ffffff]/10">
                  <Percent className="w-5 h-5 text-[#10b981]" />
                  <span className="text-xs font-semibold text-white">Flat Bulk Discounts</span>
                </div>
                <div className="flex items-center gap-2.5 bg-[#170816]/70 p-3 rounded-xl border border-[#ffffff]/10">
                  <Truck className="w-5 h-5 text-[#e89cae]" />
                  <span className="text-xs font-semibold text-white">Fast Doorstep Delivery</span>
                </div>
              </div>
            </div>

            {/* Right Buttons */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={onOpenQuoteBuilder}
                className="btn-gold justify-center text-sm py-3.5 px-6 shadow-xl"
              >
                <Sparkles className="w-4 h-4" />
                Build Custom Salon Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/${storeInfo.whatsappPhone}?text=Hello%20Lucky%20Varieties,%20I%20am%20a%20beautician%20and%20want%20wholesale%20rates%20for%20my%20parlour.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp justify-center text-sm py-3.5 px-6"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Wholesale Inquiry
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
