import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, MessageCircle } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32 bg-luxury-nude min-h-screen">
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="font-serif text-6xl md:text-8xl text-luxury-bronze mb-12">Connect</h1>
            <p className="text-luxury-bronze/70 text-lg font-light mb-12">
              For bookings, collaborations, or general inquiries, please reach out via the form or our direct channels.
            </p>
            <div className="space-y-8">
              <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-luxury-bronze/20 flex items-center justify-center group-hover:bg-luxury-bronze group-hover:text-luxury-nude transition-all">
                  <Instagram size={20} />
                </div>
                <span className="text-xs uppercase tracking-widest">@artistrybytj</span>
              </div>
              <div className="flex items-center space-x-6 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-luxury-bronze/20 flex items-center justify-center group-hover:bg-luxury-bronze group-hover:text-luxury-nude transition-all">
                  <Mail size={20} />
                </div>
                <span className="text-xs uppercase tracking-widest">studio@artistrybytj.com</span>
              </div>
            </div>
          </div>
          <form className="space-y-8 bg-white p-12 border border-luxury-bronze/5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <input type="text" placeholder="Name" className="w-full border-b border-luxury-bronze/20 py-4 outline-none focus:border-luxury-gold transition-colors" />
              <input type="email" placeholder="Email" className="w-full border-b border-luxury-bronze/20 py-4 outline-none focus:border-luxury-gold transition-colors" />
            </div>
            <textarea placeholder="Message" rows={4} className="w-full border-b border-luxury-bronze/20 py-4 outline-none focus:border-luxury-gold transition-colors resize-none" />
            <button className="w-full bg-luxury-bronze text-luxury-nude py-5 text-xs uppercase tracking-widest hover:bg-luxury-gold transition-all">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
};
