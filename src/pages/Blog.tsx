import React from 'react';
import { motion } from 'framer-motion';

export const Blog = () => {
  const posts = [
    { title: 'The 2025 Bridal Glow Guide', category: 'Bridal', date: 'Oct 12, 2024' },
    { title: 'Essential Luxury Skincare', category: 'Tips', date: 'Sep 28, 2024' },
    { title: 'Behind the Scenes: Vogue Shoot', category: 'Editorial', date: 'Aug 15, 2024' },
  ];

  return (
    <div className="pt-32 bg-luxury-cream min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h1 className="font-serif text-6xl text-luxury-bronze mb-20">Beauty Journal</h1>
        <div className="space-y-12">
          {posts.map((post, i) => (
            <motion.article 
              key={post.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row justify-between items-end border-b border-luxury-bronze/10 pb-12 group cursor-pointer"
            >
              <div>
                <span className="text-[10px] uppercase tracking-widest text-luxury-gold mb-4 block">{post.category} — {post.date}</span>
                <h2 className="font-serif text-4xl text-luxury-bronze group-hover:italic transition-all">{post.title}</h2>
              </div>
              <button className="text-xs uppercase tracking-widest text-luxury-bronze border-b border-luxury-bronze pb-1 mt-6 md:mt-0">Read Article</button>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};
