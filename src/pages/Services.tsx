import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Camera, Heart, GraduationCap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Services = () => {
  const navigate = useNavigate();
  const services = [
    {
      title: 'Bridal Luxury',
      price: 'From $500',
      icon: Heart,
      description: 'A comprehensive bridal experience including consultation, trial, and wedding day artistry.',
      features: ['Skin Preparation', 'Premium Product Kit', 'Lash Application', 'Touch-up Kit']
    },
    {
      title: 'Editorial & Fashion',
      price: 'Contact for Quote',
      icon: Camera,
      description: 'High-definition makeup for photography, film, and runway presentations.',
      features: ['HD Technique', 'Concept Collaboration', 'On-set Support', 'Lighting Optimization']
    },
    {
      title: 'Celebration Glam',
      price: 'From $200',
      icon: Sparkles,
      description: 'Sophisticated looks for red carpets, galas, and special evening events.',
      features: ['Long-wear Finish', 'Custom Color Palette', 'Contour & Highlight', 'Hair Styling Add-on']
    },
    {
      title: 'Masterclasses',
      price: 'From $350',
      icon: GraduationCap,
      description: 'One-on-one or group sessions to master the art of self-application or professional techniques.',
      features: ['Product Knowledge', 'Technique Breakdown', 'Hands-on Practice', 'Certification']
    }
  ];

  return (
    <div className="pt-32 pb-20 px-6 md:px-12 bg-luxury-cream min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 mb-4 block">The Offerings</span>
          <h1 className="font-serif text-6xl md:text-8xl text-luxury-bronze">Services</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 border border-luxury-bronze/5 hover:border-luxury-gold/30 transition-all duration-500 group"
            >
              <service.icon className="text-luxury-gold mb-8 group-hover:scale-110 transition-transform" size={32} />
              <div className="flex justify-between items-end mb-6">
                <h3 className="font-serif text-3xl text-luxury-bronze">{service.title}</h3>
                <span className="text-xs uppercase tracking-widest text-luxury-gold">{service.price}</span>
              </div>
              <p className="text-luxury-bronze/60 font-light leading-relaxed mb-8">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="text-[10px] uppercase tracking-[0.2em] text-luxury-bronze/40 flex items-center">
                    <span className="w-1 h-1 bg-luxury-gold rounded-full mr-3" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate('/booking?service=' + i /**service.title.toLowerCase().replace(/\s/g, '-') */)}
                className="mt-12 w-full py-4 border border-luxury-bronze text-xs uppercase tracking-widest hover:bg-luxury-bronze hover:text-luxury-nude transition-all"
              >
                Inquire Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
