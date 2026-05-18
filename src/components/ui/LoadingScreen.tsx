import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[10000] bg-luxury-beige flex items-center justify-center overflow-hidden"
        >
          {/* Silk Fabric Animation Background */}
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 2, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-20"
            style={{
              background: 'radial-gradient(circle at 50% 50%, #F4EFE6 0%, transparent 70%)',
              filter: 'blur(100px)'
            }}
          />
          
          <div className="relative text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-serif text-4xl md:text-6xl tracking-widest text-luxury-bronze uppercase"
            >
              Artistry by TJ
            </motion.h1>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, delay: 1, ease: "easeInOut" }}
              className="h-[1px] bg-luxury-bronze mt-4 mx-auto"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="mt-4 text-xs tracking-[0.3em] uppercase text-luxury-bronze/60"
            >
              Redefining Glamour
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
