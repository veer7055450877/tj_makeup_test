import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

export const BeautyStudio = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 bg-luxury-cream min-h-screen">
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <h1 className="font-serif text-6xl text-luxury-bronze">The Studio</h1>
              <p className="text-luxury-bronze/70 text-lg font-light leading-relaxed">
                Located in the heart of Manhattan, our flagship studio is a sanctuary of beauty and luxury. Designed with soft silk textures and warm lighting, it provides the perfect environment for your transformation.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 text-luxury-bronze">
                  <MapPin size={20} className="text-luxury-gold" />
                  <span className="text-xs uppercase tracking-widest">5th Avenue, New York, NY 10001</span>
                </div>
                <div className="flex items-center space-x-4 text-luxury-bronze">
                  <Phone size={20} className="text-luxury-gold" />
                  <span className="text-xs uppercase tracking-widest">+1 (212) 555-0198</span>
                </div>
                <div className="flex items-center space-x-4 text-luxury-bronze">
                  <Clock size={20} className="text-luxury-gold" />
                  <span className="text-xs uppercase tracking-widest">Mon - Sat: 9:00 AM - 7:00 PM</span>
                </div>
              </div>
            </div>
            <div className="aspect-square overflow-hidden rounded-sm shadow-2xl">
              <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" alt="Studio Interior" />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
