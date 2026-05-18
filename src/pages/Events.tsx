import React from 'react';
import { motion } from 'framer-motion';

export const Events = () => {
  return (
    <div className="pt-32 bg-luxury-nude min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h1 className="font-serif text-6xl text-luxury-bronze mb-20">Upcoming Events</h1>
        <div className="grid grid-cols-1 gap-8">
          <div className="bg-white p-12 border border-luxury-bronze/5 flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <span className="text-xs uppercase tracking-widest text-luxury-gold">Nov 15, 2024</span>
              <h3 className="font-serif text-3xl text-luxury-bronze mt-2">Paris Fashion Week Masterclass</h3>
            </div>
            <button className="border border-luxury-bronze px-12 py-4 text-xs uppercase tracking-widest hover:bg-luxury-bronze hover:text-luxury-nude transition-all">Register</button>
          </div>
        </div>
      </section>
    </div>
  );
};
