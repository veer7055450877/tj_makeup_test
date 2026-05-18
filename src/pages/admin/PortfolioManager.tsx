import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { dataService } from '../../lib/dataService';
import { Plus, Search, Filter, Edit2, Trash2, ExternalLink } from 'lucide-react';

export const AdminPortfolio = () => {
  const [items, setItems] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    dataService.getPortfolio().then(setItems);
  }, []);

  const categories = ['All', 'Bridal', 'Fashion', 'Editorial', 'Party'];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
      <header className="flex flex-col md:row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="font-serif text-4xl text-luxury-bronze">Portfolio Manager</h1>
          <p className="text-luxury-bronze/50 text-xs uppercase tracking-widest mt-2">Curate your visual legacy.</p>
        </div>
        <button className="flex items-center space-x-2 px-6 py-3 bg-luxury-bronze text-luxury-nude text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all shadow-lg">
          <Plus size={16} />
          <span>Add New Look</span>
        </button>
      </header>

      {/* Filters & Search */}
      <div className="flex flex-col md:row justify-between items-center gap-6 bg-white p-4 border border-luxury-bronze/5 shadow-sm">
        <div className="flex space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-[10px] uppercase tracking-widest transition-all whitespace-nowrap ${
                filter === cat ? 'bg-luxury-bronze text-white' : 'hover:bg-luxury-nude text-luxury-bronze/60'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-bronze/30" size={16} />
          <input 
            type="text" 
            placeholder="Search looks..." 
            className="w-full pl-10 pr-4 py-2 bg-luxury-nude/30 text-xs outline-none focus:bg-white transition-all border-b border-transparent focus:border-luxury-gold"
          />
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {items.filter(item => filter === 'All' || item.category === filter).map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group bg-white border border-luxury-bronze/5 overflow-hidden shadow-sm hover:shadow-xl transition-all"
          >
            <div className="aspect-[4/5] relative overflow-hidden">
              <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={item.title} />
              <div className="absolute inset-0 bg-luxury-bronze/60 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center space-x-4">
                <button className="p-3 bg-white text-luxury-bronze hover:bg-luxury-gold hover:text-white transition-all rounded-full">
                  <Edit2 size={18} />
                </button>
                <button className="p-3 bg-white text-red-600 hover:bg-red-600 hover:text-white transition-all rounded-full">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] uppercase tracking-widest text-luxury-gold">{item.category}</span>
                <ExternalLink size={14} className="opacity-20 hover:opacity-100 cursor-pointer" />
              </div>
              <h3 className="font-serif text-xl text-luxury-bronze mb-2">{item.title}</h3>
              <p className="text-[10px] text-luxury-bronze/40 uppercase tracking-widest">Added Oct 12, 2024</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
