import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-luxury-beige pt-32 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <h2 className="font-serif text-4xl uppercase text-luxury-bronze mb-8">Artistry by TJ</h2>
            <p className="text-luxury-bronze/70 max-w-sm leading-relaxed">
              A premium beauty studio dedicated to enhancing natural beauty through editorial-inspired artistry and luxury experiences.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-luxury-bronze/40 mb-6">Navigation</h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-luxury-bronze">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Portfolio</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Academy</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-luxury-bronze/40 mb-6">Connect</h4>
            <ul className="space-y-4 text-xs uppercase tracking-widest text-luxury-bronze">
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-luxury-gold transition-colors">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-luxury-bronze/10 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">
            © 2025 Artistry by TJ. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-[10px] uppercase tracking-widest text-luxury-bronze/40">
            <a href="#" className="hover:text-luxury-bronze transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-luxury-bronze transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
