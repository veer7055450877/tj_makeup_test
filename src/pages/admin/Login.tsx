import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '../../components/ui/MagneticButton';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd validate with Supabase here
    localStorage.setItem('tj_admin_auth', 'true');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-luxury-charcoal flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Silk Effect */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#C5A059_0%,transparent_70%)] pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full relative z-10"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-20 h-20 bg-luxury-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-luxury-gold/20"
          >
            <Sparkles className="text-white" size={32} />
          </motion.div>
          <h1 className="font-serif text-4xl text-luxury-nude mb-2">Studio Entrance</h1>
          <p className="text-luxury-nude/40 text-xs uppercase tracking-[0.3em]">Artistry by TJ Management</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6 bg-white/5 backdrop-blur-xl p-10 border border-white/10 rounded-sm">
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-luxury-nude/60 ml-1">Identity</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold/40" size={16} />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="studio@artistrybytj.com"
                className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-luxury-nude text-sm focus:border-luxury-gold outline-none transition-all rounded-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-luxury-nude/60 ml-1">Secret Key</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gold/40" size={16} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/10 py-4 pl-12 pr-4 text-luxury-nude text-sm focus:border-luxury-gold outline-none transition-all rounded-sm"
              />
            </div>
          </div>

          <MagneticButton 
            type="submit"
            className="w-full py-5 bg-luxury-gold text-white text-xs uppercase tracking-[0.4em] hover:bg-white hover:text-luxury-charcoal transition-all duration-500 group"
          >
            Enter Studio
            <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={14} />
          </MagneticButton>
        </form>

        <p className="text-center mt-8 text-[10px] uppercase tracking-widest text-luxury-nude/20">
          Authorized Personnel Only • © 2025
        </p>
      </motion.div>
    </div>
  );
};
