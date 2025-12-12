import React from 'react';
import { motion } from 'framer-motion';

const logos = [
  "Pacific Dental", "Heartland", "SmileBrands", "Aspen", "Western"
];

export const SocialProof: React.FC = () => {
  return (
    <section id="proof" className="w-full py-24 bg-black border-b border-dashed border-neutral-800">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-neutral-500 uppercase tracking-widest mb-4">Trusted by industry leaders</p>
          
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {logos.map((logo, i) => (
                <span key={i} className="text-xl md:text-2xl font-bold font-sans tracking-tight text-white">{logo}</span>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-dashed border-neutral-800 pt-16">
           <StatItem value="$2.4M" label="Generated Revenue" delay={0} />
           <StatItem value="14k+" label="Appointments Booked" delay={0.1} />
           <StatItem value="24/7" label="System Uptime" delay={0.2} />
        </div>

      </div>
    </section>
  );
};

const StatItem = ({ value, label, delay }: { value: string, label: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className="text-center"
  >
    <h3 className="text-5xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-600 mb-2">
      {value}
    </h3>
    <p className="text-neutral-500 font-medium">{label}</p>
  </motion.div>
);