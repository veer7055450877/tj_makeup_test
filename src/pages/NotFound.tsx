import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-luxury-beige px-6 text-center">
      <div className="relative">
        <motion.h1 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.05 }}
          className="font-serif text-[30vw] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          404
        </motion.h1>
        <div className="relative z-10">
          <h2 className="font-serif text-4xl md:text-6xl text-luxury-bronze mb-6 italic">Beauty in Progress</h2>
          <p className="text-luxury-bronze/60 text-sm uppercase tracking-widest mb-12">The page you are looking for has been moved or redefined.</p>
          <Link to="/" className="inline-block border border-luxury-bronze px-12 py-4 text-xs uppercase tracking-widest hover:bg-luxury-bronze hover:text-luxury-nude transition-all">
            Return to Studio
          </Link>
        </div>
      </div>
    </div>
  );
};
