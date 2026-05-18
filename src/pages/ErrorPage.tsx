import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';

interface ErrorPageProps {
  status?: number;
  message?: string;
}

export const ErrorPage: React.FC<ErrorPageProps> = ({ 
  status = 404, 
  message = "The page you are looking for has been moved or redefined." 
}) => {
  const titles: Record<number, string> = {
    404: "Beauty in Progress",
    500: "A Moment of Reflection",
    403: "Private Sanctuary",
  };

  return (
    <div className="h-screen flex items-center justify-center bg-luxury-beige px-6 text-center relative overflow-hidden">
      {/* Background Decorative Text */}
      <motion.h1 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.03 }}
        className="font-serif text-[40vw] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none"
      >
        {status}
      </motion.h1>

      <div className="relative z-10 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-[10px] uppercase tracking-[0.5em] text-luxury-bronze/40 mb-6 block">Error {status}</span>
          <h2 className="font-serif text-5xl md:text-8xl text-luxury-bronze mb-8 italic">{titles[status] || "Unexpected Glow"}</h2>
          <p className="text-luxury-bronze/60 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-lg mx-auto">
            {message}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link 
              to="/" 
              className="group flex items-center border border-luxury-bronze px-10 py-4 text-[10px] uppercase tracking-widest hover:bg-luxury-bronze hover:text-luxury-nude transition-all"
            >
              <ArrowLeft className="mr-2 group-hover:-translate-x-2 transition-transform" size={14} />
              Return to Studio
            </Link>
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center text-[10px] uppercase tracking-widest text-luxury-bronze/60 hover:text-luxury-gold transition-colors"
            >
              <RefreshCw className="mr-2" size={14} />
              Refresh Page
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ 
            duration: 10 + Math.random() * 10, 
            repeat: Infinity,
            delay: i * 2
          }}
          className="absolute w-1 h-1 bg-luxury-gold rounded-full blur-[1px]"
          style={{ 
            left: `${Math.random() * 100}%`, 
            top: `${Math.random() * 100}%` 
          }}
        />
      ))}
    </div>
  );
};
