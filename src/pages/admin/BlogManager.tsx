import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Eye, Edit3 } from 'lucide-react';

export const AdminBlog = () => {
  const posts = [
    { id: 1, title: 'The 2025 Bridal Glow Guide', status: 'Published', date: 'Oct 12, 2024' },
    { id: 2, title: 'Essential Luxury Skincare', status: 'Draft', date: 'Sep 28, 2024' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-luxury-bronze">Journal CMS</h2>
        <button className="flex items-center space-x-2 bg-luxury-bronze text-white px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all">
          <FileText size={14} />
          <span>New Article</span>
        </button>
      </div>

      <div className="grid gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white p-8 border border-luxury-bronze/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <span className={`text-[8px] uppercase tracking-widest px-2 py-1 rounded-full ${
                post.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-600'
              }`}>
                {post.status}
              </span>
              <h3 className="font-serif text-2xl text-luxury-bronze mt-3">{post.title}</h3>
              <p className="text-[10px] uppercase tracking-widest text-luxury-bronze/40 mt-1">Last edited: {post.date}</p>
            </div>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-luxury-bronze/60 hover:text-luxury-gold transition-colors">
                <Eye size={14} /> <span>Preview</span>
              </button>
              <button className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-luxury-bronze/60 hover:text-luxury-gold transition-colors">
                <Edit3 size={14} /> <span>Edit</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
