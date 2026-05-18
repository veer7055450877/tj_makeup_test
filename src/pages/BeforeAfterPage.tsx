import React from 'react';
import { BeforeAfter } from '../components/home/BeforeAfter';
import { motion } from 'framer-motion';

export const BeforeAfterPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 bg-luxury-nude min-h-screen"
    >
      <header className="text-center py-20">
        <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 mb-4 block">The Reveal</span>
        <h1 className="font-serif text-6xl text-luxury-bronze">Transformations</h1>
      </header>
      <BeforeAfter />
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-luxury-bronze/60 font-light italic text-xl">
            "Makeup is not a mask that covers up your beauty; it's a weapon that helps you express who you are from the inside."
          </p>
        </div>
      </section>
    </motion.div>
  );
};
