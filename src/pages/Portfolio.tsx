import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { dataService } from '../lib/dataService';

export const Portfolio = () => {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    dataService.getPortfolio().then(setItems);
  }, []);

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-luxury-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 mb-4 block">The Archive</span>
          <h1 className="font-serif text-6xl md:text-8xl text-luxury-bronze">Portfolio</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-luxury-bronze/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs uppercase tracking-widest border border-white px-6 py-2">View Details</span>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-luxury-bronze/60">{item.category}</span>
              <h3 className="font-serif text-2xl text-luxury-bronze mt-2">{item.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
