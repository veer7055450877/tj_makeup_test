import React from 'react';
import { motion } from 'framer-motion';

export const Editorial = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 bg-luxury-cream min-h-screen"
    >
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 mb-4 block">High Fashion</span>
              <h1 className="font-serif text-6xl md:text-9xl text-luxury-bronze leading-tight mb-8">Editorial <br /><span className="italic">Vision</span></h1>
              <p className="text-luxury-bronze/70 text-lg font-light leading-relaxed">
                Collaborating with top photographers and stylists to push the boundaries of beauty. Our editorial work is defined by precision, concept-driven artistry, and a deep understanding of light and texture.
              </p>
            </div>
            <div className="aspect-[3/4] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Editorial Concept" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
