import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export const Testimonials = () => {
  const reviews = [
    { name: 'Alexandra S.', role: 'Bride', text: 'TJ made me feel like the most beautiful version of myself. The makeup lasted all night and looked flawless in every photo.' },
    { name: 'Julian M.', role: 'Fashion Editor', text: 'A true visionary. TJ understands the camera and light better than any artist I have worked with.' },
    { name: 'Elena R.', role: 'Celebrity Client', text: 'The luxury experience TJ provides is unmatched. Her studio is a sanctuary.' },
  ];

  return (
    <div className="pt-32 bg-luxury-nude min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h1 className="font-serif text-6xl text-luxury-bronze text-center mb-20">Client Stories</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 border border-luxury-bronze/5 relative"
            >
              <Quote className="text-luxury-gold/20 absolute top-8 right-8" size={40} />
              <p className="text-luxury-bronze/70 font-light leading-relaxed mb-8 italic">"{review.text}"</p>
              <div>
                <h4 className="font-serif text-xl text-luxury-bronze">{review.name}</h4>
                <span className="text-[10px] uppercase tracking-widest text-luxury-gold">{review.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
