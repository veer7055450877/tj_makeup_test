import React from 'react';
import { motion } from 'framer-motion';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Parallax Image */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=2071"
          alt="Luxury Makeup"
          className="w-full h-full object-cover opacity-40 grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-nude/20 via-transparent to-luxury-nude" />
      </motion.div>

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 3.2 }}
        >
          <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze mb-6 block">
            Celebrity & Bridal Artistry
          </span>
          <h1 className="font-serif text-6xl md:text-9xl text-luxury-bronze leading-tight mb-8">
            Redefining <br />
            <span className="italic">Glamour</span>
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <button className="px-10 py-4 bg-luxury-bronze text-luxury-nude text-xs uppercase tracking-widest hover:bg-luxury-gold transition-all duration-500 interactive">
              Book Your Session
            </button>
            <button className="px-10 py-4 border border-luxury-bronze text-luxury-bronze text-xs uppercase tracking-widest hover:bg-luxury-bronze hover:text-luxury-nude transition-all duration-500 interactive">
              View Portfolio
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 md:left-20 hidden lg:block"
      >
        <div className="w-40 h-60 border border-luxury-bronze/20 p-2">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=500"
            className="w-full h-full object-cover grayscale"
            alt="Detail"
          />
        </div>
      </motion.div>
    </section>
  );
};
