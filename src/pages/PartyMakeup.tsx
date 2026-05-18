import React from 'react';
import { motion } from 'framer-motion';

export const PartyMakeup = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 bg-luxury-nude min-h-screen"
    >
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 mb-4 block">Glamour & Glow</span>
          <h1 className="font-serif text-6xl md:text-8xl text-luxury-bronze mb-12">Party Makeup</h1>
          <p className="max-w-2xl mx-auto text-luxury-bronze/70 text-lg font-light leading-relaxed mb-20">
            From red carpet galas to intimate celebrations, we create high-impact looks that command attention while maintaining sophisticated elegance.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img src="https://images.unsplash.com/photo-1457913547357-e970266e7bf8?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Party Look 1" />
            </div>
            <div className="aspect-[4/5] overflow-hidden rounded-sm">
              <img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Party Look 2" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
