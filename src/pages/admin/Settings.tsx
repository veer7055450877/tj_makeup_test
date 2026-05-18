import React from 'react';
import { motion } from 'framer-motion';
import { Save, Shield, Bell, Globe } from 'lucide-react';

export const AdminSettings = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
      <h2 className="text-3xl font-serif text-luxury-bronze">Studio Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 border border-luxury-bronze/10 space-y-6">
            <h3 className="text-xs uppercase tracking-[0.3em] text-luxury-gold flex items-center">
              <Globe size={14} className="mr-2" /> Global Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">Studio Name</label>
                <input type="text" defaultValue="Artistry by TJ" className="w-full border-b border-luxury-bronze/20 py-2 outline-none focus:border-luxury-gold bg-transparent" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">Contact Email</label>
                <input type="email" defaultValue="studio@artistrybytj.com" className="w-full border-b border-luxury-bronze/20 py-2 outline-none focus:border-luxury-gold bg-transparent" />
              </div>
            </div>
          </section>

          <section className="bg-white p-8 border border-luxury-bronze/10 space-y-6">
            <h3 className="text-xs uppercase tracking-[0.3em] text-luxury-gold flex items-center">
              <Shield size={14} className="mr-2" /> Security & Access
            </h3>
            <button className="text-xs uppercase tracking-widest text-luxury-bronze border border-luxury-bronze px-6 py-3 hover:bg-luxury-bronze hover:text-white transition-all">
              Change Admin Password
            </button>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-luxury-bronze text-white p-8">
            <h4 className="font-serif text-xl mb-4">Production Status</h4>
            <div className="flex items-center justify-between mb-8">
              <span className="text-[10px] uppercase tracking-widest opacity-60">Live Mode</span>
              <div className="w-12 h-6 bg-white/20 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-luxury-gold rounded-full" />
              </div>
            </div>
            <button className="w-full bg-white text-luxury-bronze py-3 text-[10px] uppercase tracking-widest flex items-center justify-center space-x-2">
              <Save size={14} /> <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
