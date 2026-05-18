import React from 'react';
import { motion } from 'framer-motion';

export const FAQ = () => {
  const faqs = [
    { q: 'How far in advance should I book?', a: 'For bridal services, we recommend booking 6-12 months in advance.' },
    { q: 'Do you travel for destination weddings?', a: 'Yes, TJ is available for international travel. Travel fees apply.' },
    { q: 'What products do you use?', a: 'We use exclusively premium luxury brands including Chanel, Dior, and Tom Ford.' },
  ];

  return (
    <div className="pt-32 bg-luxury-cream min-h-screen">
      <section className="px-6 py-20 max-w-3xl mx-auto">
        <h1 className="font-serif text-6xl text-luxury-bronze mb-20 text-center">Inquiries</h1>
        <div className="space-y-12">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-luxury-bronze/10 pb-8">
              <h3 className="font-serif text-2xl text-luxury-bronze mb-4">{faq.q}</h3>
              <p className="text-luxury-bronze/60 font-light leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
