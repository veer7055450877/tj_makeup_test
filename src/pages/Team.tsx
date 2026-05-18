import React from 'react';
import { motion } from 'framer-motion';

export const Team = () => {
  const members = [
    { name: 'TJ', role: 'Lead Artist', img: 'https://images.unsplash.com/photo-1595475243692-392923fa99d2?auto=format&fit=crop&q=80&w=600' },
    { name: 'Sarah L.', role: 'Senior Hair Stylist', img: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=600' },
    { name: 'Marcus V.', role: 'Editorial Assistant', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600' },
  ];

  return (
    <div className="pt-32 bg-luxury-cream min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h1 className="font-serif text-6xl text-luxury-bronze text-center mb-20">The Collective</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {members.map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="aspect-[3/4] overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-1000">
                <img src={member.img} className="w-full h-full object-cover" alt={member.name} />
              </div>
              <h3 className="font-serif text-2xl text-luxury-bronze">{member.name}</h3>
              <span className="text-[10px] uppercase tracking-widest text-luxury-gold">{member.role}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
