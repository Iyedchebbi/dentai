import React from 'react';
import { motion } from 'framer-motion';

export const ValuePromise: React.FC = () => {
  return (
    <section className="w-full py-32 border-b border-dashed border-neutral-800 relative bg-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-6">
              Stop chasing leads. <br />
              <span className="text-neutral-500">Start treating patients.</span>
            </h2>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.2 }}
             className="text-lg text-neutral-400 leading-relaxed"
          >
            <p className="mb-6">
              Traditional marketing agencies sell you leads. We build you an infrastructure. 
              Our AI systems integrate directly with your PMS (Practice Management Software) 
              to identify gaps, confirm appointments, and fill cancellations automatically.
            </p>
            <ul className="space-y-3">
              {[
                "Zero staff training required",
                "Works with Dentrix, Eaglesoft, and OpenDental",
                "Results guaranteed in 30 days"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
};