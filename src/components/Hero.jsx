import React from 'react';
import { Sparkles, ShoppingBag, Award, Truck, CheckCircle2, ArrowRight, Star, ShieldCheck } from 'lucide-react';
import { storeInfo } from '../data/productsData';

export default function Hero({ onExploreCatalog, onOpenQuoteBuilder }) {
  return (
    <section id="hero" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background Glowing Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#4a153b]/30 rounded-full blur-[140px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#d4af37]/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-[#2b1226] border border-[#e0a96d]/40 rounded-full py-1.5 px-4 shadow-lg shadow-[#000]/50">
              <Sparkles className="w-4 h-4 text-[#ffd700] animate-spin" style={{ animationDuration: '6s' }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-[#f3e5ab]">
                Koregaon & Satara's #1 Beauty Hub
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Premium Cosmetics, <br />
              <span className="gold-gradient-text">Salon Equipment</span> & <br />
              <span className="rose-gradient-text">Bridal Glamour</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#c4b5c2] max-w-2xl mx-auto lg:mx-0 font-normal">
              Your ultimate wholesale and retail destination in Satara. Featuring authentic branded makeup (<span className="text-[#f3e5ab] font-medium">Lakmé, Maybelline, Nykaa, MAC</span>), heavy-duty hydraulic salon chairs, facial steamers, hair equipment, and hand-picked bridal Kundan sets.
            </p>

            {/* Key Feature Bullet List */}
            <div className="grid sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto lg:mx-0 pt-2">
              {[
                "100% Genuine Branded Cosmetics",
                "Direct Factory Salon Furniture",
                "Exclusive Beautician Wholesale Rates",
                "Instant Delivery across Maharashtra"
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#10b981] shrink-0" />
                  <span className="text-xs sm:text-sm text-[#e8d5e5] font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onExploreCatalog}
                className="btn-gold text-base py-3.5 px-8 w-full sm:w-auto text-center"
              >
                <ShoppingBag className="w-5 h-5" />
                Explore Catalog
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenQuoteBuilder}
                className="btn-outline-gold text-base py-3.5 px-8 w-full sm:w-auto text-center"
              >
                Get Wholesale Quote
              </button>
            </div>

            {/* Rating & Trust Banner */}
            <div className="pt-6 border-t border-[#e0a96d]/15 flex items-center justify-center lg:justify-start gap-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                ))}
                <span className="text-sm font-bold text-white ml-2">4.9 / 5.0</span>
              </div>
              <div className="h-4 w-px bg-[#ffffff]/20"></div>
              <p className="text-xs text-[#c4b5c2]">
                Trusted by <strong className="text-[#f3e5ab]">1,500+ Parlours & Beauticians</strong>
              </p>
            </div>
          </div>

          {/* Right Column: Visual Showcase Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              
              {/* Main Featured Card - Salon Chair & Cosmetics */}
              <div className="glass-panel p-4 relative overflow-hidden group">
                <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80"
                    alt="Salon Hydraulic Chair & Cosmetics Showcase"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120712] via-transparent to-transparent opacity-80"></div>
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="badge-gold flex items-center gap-1 shadow-lg">
                      <Award className="w-3.5 h-3.5" />
                      Wholesale Guarantee
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-left">
                    <p className="text-xs uppercase text-[#e89cae] font-semibold tracking-wider">
                      Salon Equipment & Equipment
                    </p>
                    <h3 className="text-lg font-bold text-white">
                      Hydraulic Salon Chairs & Facial Steamers
                    </h3>
                  </div>
                </div>

                {/* Sub Features Row */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="bg-[#180817] p-3 rounded-xl border border-[#e0a96d]/15">
                    <p className="text-xs text-[#c4b5c2]">Wholesale Discounts</p>
                    <p className="text-sm font-bold text-[#e5b967]">Up to 40% OFF</p>
                  </div>
                  <div className="bg-[#180817] p-3 rounded-xl border border-[#e0a96d]/15">
                    <p className="text-xs text-[#c4b5c2]">Original Products</p>
                    <p className="text-sm font-bold text-[#10b981]">100% Guaranteed</p>
                  </div>
                </div>
              </div>

              {/* Floating Accent Card 1: Makeup Badge */}
              <div className="absolute -top-6 -left-6 bg-[#250d22] border border-[#e0a96d]/30 rounded-2xl p-3.5 shadow-2xl hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 flex items-center justify-center text-white font-bold">
                  💄
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Top Makeup Brands</p>
                  <p className="text-[10px] text-[#c4b5c2]">Lakmé • Maybelline • Nykaa</p>
                </div>
              </div>

              {/* Floating Accent Card 2: Location Badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#250d22] border border-[#e0a96d]/30 rounded-2xl p-3.5 shadow-2xl hidden sm:flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#10b981]/20 border border-[#10b981]/40 flex items-center justify-center text-[#10b981] font-bold">
                  📍
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white">Koregaon, Satara</p>
                  <p className="text-[10px] text-[#e89cae]">Rahimatpur Road</p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Store Statistics Row */}
        <div className="mt-16 pt-10 border-t border-[#e0a96d]/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { label: "Beauticians & Salons Served", value: storeInfo.stats.happyBeauticians, icon: ShieldCheck },
            { label: "Products & Equipment in Stock", value: storeInfo.stats.productsInStock, icon: ShoppingBag },
            { label: "Wholesale Discount Savings", value: storeInfo.stats.wholesaleDiscount, icon: Sparkles },
            { label: "Years of Trust in Satara", value: storeInfo.stats.yearsOfExcellence, icon: Award }
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="glass-card p-5 text-center group">
                <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-[#e5b967]/10 flex items-center justify-center text-[#e5b967] group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold gold-gradient-text">
                  {stat.value}
                </div>
                <p className="text-xs text-[#c4b5c2] mt-1 font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
