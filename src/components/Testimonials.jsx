import React from 'react';
import { Star, Quote, Award } from 'lucide-react';
import { testimonials } from '../data/productsData';

export default function Testimonials() {
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#e5b967] uppercase tracking-widest font-subheading">
            BEAUTICIAN REVIEWS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            Trusted by <span className="gold-gradient-text">1,500+ Beauty Parlours</span>
          </h2>
          <p className="text-sm text-[#c4b5c2] mt-2">
            Read what beauticians and salon owners across Satara and Koregaon say about our wholesale rates and store service.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="glass-card p-6 flex flex-col justify-between relative border border-[#e0a96d]/20">
              <Quote className="w-8 h-8 text-[#e5b967]/30 absolute top-4 right-4" />
              
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(test.stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#ffd700] text-[#ffd700]" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-[#e8d5e5] italic leading-relaxed">
                  "{test.comment}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ffffff]/10 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-white">{test.name}</h4>
                  <p className="text-[11px] text-[#e89cae]">{test.role}</p>
                </div>
                <span className="text-[10px] text-[#8c7889]">{test.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
