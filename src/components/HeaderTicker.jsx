import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { announcementsTicker } from '../data/productsData';

export default function HeaderTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcementsTicker.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + announcementsTicker.length) % announcementsTicker.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % announcementsTicker.length);
  };

  return (
    <div className="bg-black text-[#f3e5ab] text-xs py-2 px-4 border-b border-[#e0a96d]/20 relative z-50 overflow-hidden">
      <div className="container mx-auto flex items-center justify-between">
        
        <button
          onClick={handlePrev}
          className="text-[#c4b5c2] hover:text-[#ffd700] p-1 transition-colors"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="flex-1 text-center px-4 font-bold tracking-wider uppercase text-[11px] truncate flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#ffd700] shrink-0 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{announcementsTicker[currentIndex]}</span>
        </div>

        <button
          onClick={handleNext}
          className="text-[#c4b5c2] hover:text-[#ffd700] p-1 transition-colors"
          aria-label="Next announcement"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

      </div>
    </div>
  );
}
