import React from 'react';
import { motion } from 'framer-motion';

export const About = () => {
  const timeline = [
    { year: '2015', title: 'The Beginning', description: 'Started the journey in professional makeup artistry.' },
    { year: '2018', title: 'Editorial Shift', description: 'Collaborated with high-end fashion magazines.' },
    { year: '2021', title: 'Celebrity Studio', description: 'Opened the flagship luxury beauty studio.' },
    { year: '2025', title: 'Artistry by TJ', description: 'Redefining global standards in bridal glamour.' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="pt-32 bg-luxury-nude min-h-screen"
    >
      {/* Hero Section */}
      <section className="px-6 md:px-12 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1595475243692-392923fa99d2?auto=format&fit=crop&q=80&w=1000" 
                alt="TJ Artist"
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-64 bg-luxury-beige p-2 border border-luxury-bronze/10 hidden md:block">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=500" 
                className="w-full h-full object-cover"
                alt="Detail"
              />
            </div>
          </motion.div>

          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.5em] text-luxury-bronze/60 block">The Storyteller</span>
            <h1 className="font-serif text-6xl md:text-8xl text-luxury-bronze leading-tight">
              Meet <br /><span className="italic">TJ Artistry</span>
            </h1>
            <p className="text-luxury-bronze/70 text-lg font-light leading-relaxed">
              With over a decade of experience in the beauty industry, TJ has become synonymous with sophisticated, editorial-inspired glamour. Her philosophy centers on "The Enhanced Self"—a belief that makeup should never mask, but rather illuminate the inherent elegance of every individual.
            </p>
            <p className="text-luxury-bronze/70 text-lg font-light leading-relaxed">
              From the high-pressure environment of fashion week to the intimate moments of a bridal morning, TJ brings a calm, luxury experience to every client.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-32 bg-luxury-beige px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-serif text-4xl text-luxury-bronze mb-20 text-center">The Journey</h2>
          <div className="space-y-20">
            {timeline.map((item, i) => (
              <motion.div 
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                <span className="font-serif text-6xl text-luxury-gold/30 shrink-0">{item.year}</span>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-luxury-bronze mb-2">{item.title}</h3>
                  <p className="text-luxury-bronze/60 font-light leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
