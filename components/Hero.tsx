import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden border-b border-dashed border-neutral-800">
      
      {/* Grid Background with Mouse Mask */}
      <div 
        className="absolute inset-0 dotted-bg opacity-20 pointer-events-none"
        style={{
          maskImage: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
          WebkitMaskImage: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, black, transparent)`,
        }}
      />
      
      {/* Beam Effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-blue-500/50 to-transparent opacity-0 animate-beam delay-700" />
      <div className="absolute top-0 left-1/3 w-[1px] h-[60vh] bg-gradient-to-b from-transparent via-purple-500/20 to-transparent opacity-20" />
      <div className="absolute bottom-0 right-1/3 w-[1px] h-[60vh] bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-20" />

      <div className="relative z-10 max-w-5xl px-6 text-center flex flex-col items-center">
        
        {/* Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/50 backdrop-blur-sm text-xs font-medium text-neutral-300 mb-8 hover:border-neutral-700 transition-colors cursor-default"
        >
          <Sparkles size={12} className="text-yellow-400" />
          <span>New: Patient Reactivation 2.0</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-500 mb-8"
        >
          Inference is <br className="hidden md:block" />
          Patient Growth.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-neutral-400 leading-relaxed mb-10"
        >
          The fastest way to fill your chairs. Deploy autonomous agents that handle booking, inquiries, and insurance verification. Trusted by top dental engineering teams.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <button className="group relative px-8 py-3.5 bg-white text-black rounded-lg font-semibold tracking-tight overflow-hidden">
            <span className="relative z-10 flex items-center gap-2 group-hover:gap-3 transition-all">
              Start Scaling <ArrowRight size={16} />
            </span>
            <div className="absolute inset-0 bg-neutral-200 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
          </button>
          
          <button className="px-8 py-3.5 bg-neutral-900 text-white border border-neutral-800 rounded-lg font-medium tracking-tight hover:bg-neutral-800 transition-colors">
            View Live Demo
          </button>
        </motion.div>

        {/* Abstract Graphic / Diagram Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotateX: 20 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-20 relative w-full max-w-4xl aspect-[16/9] rounded-xl border border-neutral-800 bg-neutral-900/40 backdrop-blur-sm overflow-hidden shadow-2xl shadow-blue-900/10 group perspective-1000"
        >
          {/* Internal Diagram UI */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
          
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="relative">
                <div className="w-24 h-24 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center animate-pulse">
                   <div className="w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_20px_rgba(59,130,246,1)]" />
                </div>
                {/* Connecting Lines */}
                <div className="absolute top-1/2 left-full w-32 h-[1px] bg-gradient-to-r from-blue-500/50 to-transparent" />
                <div className="absolute top-1/2 right-full w-32 h-[1px] bg-gradient-to-l from-blue-500/50 to-transparent" />
                
                {/* Floating cards */}
                <div className="absolute -top-16 -left-40 p-4 bg-neutral-950 border border-neutral-800 rounded-lg shadow-xl">
                   <div className="h-2 w-20 bg-neutral-800 rounded mb-2" />
                   <div className="h-2 w-12 bg-green-500/20 rounded" />
                </div>

                <div className="absolute -bottom-16 -right-40 p-4 bg-neutral-950 border border-neutral-800 rounded-lg shadow-xl">
                   <div className="h-2 w-24 bg-neutral-800 rounded mb-2" />
                   <div className="h-2 w-16 bg-blue-500/20 rounded" />
                </div>
             </div>
          </div>
          
          {/* Subtle Scanline */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-[10%] w-full animate-beam" />
        </motion.div>
      </div>
    </section>
  );
};