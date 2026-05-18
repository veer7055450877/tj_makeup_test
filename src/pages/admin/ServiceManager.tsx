import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, DollarSign } from 'lucide-react';

export const AdminServices = () => {
  const services = [
    { id: 1, name: 'Bridal Luxury', price: '$500', category: 'Bridal' },
    { id: 2, name: 'HD Editorial', price: '$350', category: 'Fashion' },
    { id: 3, name: 'Party Glam', price: '$200', category: 'Party' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-serif text-luxury-bronze">Service Management</h2>
        <button className="flex items-center space-x-2 bg-luxury-bronze text-white px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all">
          <Plus size={14} />
          <span>Add Service</span>
        </button>
      </div>

      <div className="grid gap-4">
        {services.map((service) => (
          <div key={service.id} className="bg-white p-6 border border-luxury-bronze/10 flex justify-between items-center hover:shadow-md transition-all">
            <div className="flex items-center space-x-6">
              <div className="w-12 h-12 bg-luxury-nude flex items-center justify-center text-luxury-gold">
                <DollarSign size={20} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-luxury-bronze">{service.name}</h3>
                <span className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">{service.category} — {service.price}</span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 hover:text-luxury-gold transition-colors"><Edit2 size={18} /></button>
              <button className="p-2 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};
