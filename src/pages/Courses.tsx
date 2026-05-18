import React from 'react';
import { motion } from 'framer-motion';

export const Courses = () => {
  return (
    <div className="pt-32 bg-luxury-nude min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto text-center">
        <h1 className="font-serif text-6xl text-luxury-bronze mb-8">Masterclasses</h1>
        <p className="max-w-2xl mx-auto text-luxury-bronze/70 text-lg font-light mb-20">
          Elevate your skills with TJ's signature techniques. From personal grooming to professional certification.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-luxury-bronze text-luxury-nude p-12 text-left">
            <h3 className="font-serif text-3xl mb-4">The Self-Glam</h3>
            <p className="opacity-70 mb-8 font-light">Master your own face in this 4-hour intensive session.</p>
            <button className="border border-luxury-nude px-8 py-3 text-xs uppercase tracking-widest hover:bg-luxury-nude hover:text-luxury-bronze transition-all">Learn More</button>
          </div>
          <div className="border border-luxury-bronze p-12 text-left">
            <h3 className="font-serif text-3xl mb-4">Pro Artistry</h3>
            <p className="text-luxury-bronze/70 mb-8 font-light">A 3-day deep dive into editorial and bridal techniques.</p>
            <button className="bg-luxury-bronze text-luxury-nude px-8 py-3 text-xs uppercase tracking-widest hover:bg-luxury-gold transition-all">Apply Now</button>
          </div>
        </div>
      </section>
    </div>
  );
};
