import React from 'react';
import { motion } from 'framer-motion';

export const Navigation: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6"
    >
      <div className="bg-neutral-900/80 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-12 shadow-2xl shadow-black/50">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-black rounded-full" />
          </div>
          <span className="font-semibold tracking-tight text-sm">DentAI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-6 text-sm text-neutral-400 font-medium">
          <a href="#features" className="hover:text-white transition-colors">Solutions</a>
          <a href="#proof" className="hover:text-white transition-colors">Results</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        <button className="text-sm font-medium bg-white text-black px-4 py-1.5 rounded-full hover:bg-neutral-200 transition-colors">
          Book Demo
        </button>
      </div>
    </motion.nav>
  );
};