import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function MinimalHero() {
  return (
    <section className="relative px-4 sm:px-6 md:px-12 pb-16 pt-4">
      <div className="relative w-full h-[75vh] md:h-[85vh] bg-zinc-100 overflow-hidden flex items-center justify-center rounded-none shadow-[0_4px_40px_rgba(0,0,0,0.04)]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=2000" 
            alt="Fashion Editorial" 
            className="w-full h-full object-cover object-top opacity-90 transition-transform duration-[20s] hover:scale-105"
          />
        </div>
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-zinc-900/10"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
          <span className="text-white/80 uppercase tracking-[0.3em] text-xs font-medium mb-6">Spring 2026 Collection</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-sm">
            Elegance in <br/>
            Simplicity
          </h1>
          <p className="text-white/90 text-sm md:text-base font-light tracking-wide max-w-md mx-auto mb-10 leading-relaxed">
            Discover a curated selection of refined essentials, meticulously crafted for the modern wardrobe.
          </p>
          <a href="#new-arrivals" className="group flex items-center gap-3 bg-white text-zinc-900 px-8 py-3.5 hover:bg-zinc-100 transition-colors uppercase tracking-widest text-xs font-semibold">
            Explore Collection
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
