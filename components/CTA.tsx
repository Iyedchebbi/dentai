import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="relative w-full py-40 bg-black overflow-hidden flex items-center justify-center">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-black to-black pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-8"
        >
          Ready to automate <br /> your growth?
        </motion.h2>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
            <button className="relative group px-8 py-4 bg-white text-black text-lg font-semibold rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                    Get Started Now <ArrowRight size={20} />
                </span>
            </button>
            <button className="px-8 py-4 text-neutral-400 hover:text-white font-medium transition-colors">
                Contact Sales
            </button>
        </motion.div>
      </div>

      {/* Footer Dotted Line Effect */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
    </section>
  );
};