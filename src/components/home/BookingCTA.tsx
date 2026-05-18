import React from 'react';
import { motion } from 'framer-motion';

export const BookingCTA = () => {
  return (
    <section id="booking" className="py-32 bg-luxury-charcoal text-luxury-nude relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        animate={{ x: [0, -1000, 0] }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 font-serif text-[20vw] whitespace-nowrap pointer-events-none select-none flex items-center"
      >
        TJ ARTISTRY TJ ARTISTRY TJ ARTISTRY
      </motion.div>

      <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
        <h2 className="font-serif text-6xl md:text-8xl mb-8">Ready to Glow?</h2>
        <p className="text-luxury-nude/60 text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Experience the ultimate luxury beauty service. Whether it's your wedding day or a high-fashion editorial, we bring out the most radiant version of you.
        </p>
        <button className="group relative px-12 py-5 overflow-hidden interactive">
          <span className="relative z-10 text-xs uppercase tracking-[0.4em]">Reserve Your Date</span>
          <div className="absolute inset-0 bg-luxury-gold translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          <div className="absolute inset-0 border border-luxury-gold" />
        </button>
      </div>
    </section>
  );
};
