import React from 'react';
import { motion } from 'framer-motion';

export const Bridal = () => {
  return (
    <div className="pt-32 bg-luxury-nude min-h-screen">
      {/* Cinematic Hero */}
      <section className="h-[80vh] relative overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Bridal Hero"
        />
        <div className="relative z-10 text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-[0.5em] text-luxury-bronze mb-6 block"
          >
            The Eternal Glow
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-serif text-6xl md:text-9xl text-luxury-bronze italic"
          >
            Bridal Artistry
          </motion.h1>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl text-luxury-bronze mb-8">Your Most Radiant Self</h2>
          <p className="text-luxury-bronze/70 text-lg font-light leading-relaxed">
            We understand that your wedding day is one of the most significant moments of your life. Our bridal service is more than just makeup; it's a curated experience designed to make you feel calm, confident, and breathtakingly beautiful. We specialize in timeless looks that translate perfectly from the aisle to high-definition photography.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            'https://images.unsplash.com/photo-1594463750939-ebb28c3f7f75?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
            'https://images.unsplash.com/photo-1544161515-4ad6ce6e8318?auto=format&fit=crop&q=80&w=800',
          ].map((img, i) => (
            <motion.div
              key={img}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="aspect-[3/4] overflow-hidden rounded-sm"
            >
              <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Bridal Look" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
