'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Star, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Packages() {
  const [packages, setPackages] = useState<any[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001'}/api/packages`);
        const data = await res.json();
        if (data.success && data.data) {
          setPackages(data.data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchPackages();
  }, []);

  // Automatic Slider Logic
  useEffect(() => {
    if (packages.length === 0) return;
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          // scroll by card width + gap (approx 344px)
          scrollRef.current.scrollBy({ left: 344, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [packages.length]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -344 : 344;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (packages.length === 0) return null;

  return (
    <section className="py-20 bg-slate-50 border-t border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary mb-2 block">Curated Deals</span>
            <h2 className="font-display text-3xl md:text-4xl font-black text-slate-900">Featured Packages</h2>
          </div>
          <div className="hidden sm:flex space-x-3">
            <button onClick={() => scroll('left')} className="p-3 rounded-full bg-white shadow-sm border border-slate-100 text-slate-700 hover:text-brand-primary hover:border-brand-primary transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => scroll('right')} className="p-3 rounded-full bg-white shadow-sm border border-slate-100 text-slate-700 hover:text-brand-primary hover:border-brand-primary transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Slider container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 snap-x snap-mandatory hide-scrollbar pb-8 pt-4 -mt-4 px-4 -mx-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {packages.map((pkg) => (
            <div 
              key={pkg._id} 
              className="w-[280px] sm:w-[320px] bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group transition hover:shadow-premium shrink-0 snap-center"
            >
              <div className="relative h-56 w-full bg-slate-100 overflow-hidden">
                <Image 
                  src={pkg.image} 
                  alt={pkg.title} 
                  fill 
                  className="object-cover transition duration-700 group-hover:scale-110" 
                  sizes="(max-w-sm) 100vw, 320px"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur text-brand-primary px-3 py-1.5 rounded-full text-xs font-black shadow-sm">
                  ${pkg.price}
                </div>
              </div>
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="flex items-center text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5 mr-1" /> {pkg.duration}
                    </span>
                    <span className="flex items-center text-xs font-bold text-slate-900 bg-amber-100/50 px-2 py-0.5 rounded-full">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 mr-1" /> {pkg.rating}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-4 group-hover:text-brand-primary transition">{pkg.title}</h3>
                </div>
                <button className="w-full py-3 rounded-2xl border border-slate-200 text-xs font-extrabold text-slate-700 hover:bg-brand-primary hover:text-white hover:border-brand-primary transition flex items-center justify-center space-x-2 group-hover:shadow-sm">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
