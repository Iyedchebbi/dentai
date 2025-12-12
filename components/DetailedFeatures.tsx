import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Phone, Calendar, ShieldCheck, Activity } from 'lucide-react';

export const DetailedFeatures: React.FC = () => {
  return (
    <section id="features" className="w-full py-32 bg-black relative border-b border-dashed border-neutral-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20">
            <h3 className="text-sm font-semibold text-blue-500 uppercase tracking-widest mb-4">The Infrastructure</h3>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-white">Complete Patient Lifecycle Automation</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {/* Card 1: Large Span */}
          <FeatureCard 
            title="AI Receptionist" 
            description="Handles missed calls and after-hours inquiries with human-like voice synthesis. Never miss a new patient opportunity."
            colSpan="md:col-span-2"
            icon={<Phone className="text-white" size={24} />}
          >
            <div className="absolute right-0 bottom-0 w-2/3 h-full bg-gradient-to-l from-neutral-900 to-transparent flex items-end justify-end p-6">
               {/* Visual abstraction of voice waves */}
               <div className="flex items-end gap-1 h-12">
                  {[40, 70, 30, 80, 50, 90, 40, 60].map((h, i) => (
                    <motion.div 
                      key={i}
                      animate={{ height: [10, h * 0.5, 10] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-2 bg-blue-500/40 rounded-t-sm"
                    />
                  ))}
               </div>
            </div>
          </FeatureCard>

          {/* Card 2 */}
          <FeatureCard 
            title="Smart Booking" 
            description="Real-time calendar sync. Fills cancellations instantly."
            colSpan="md:col-span-1"
            icon={<Calendar className="text-white" size={24} />}
          >
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-black to-black pointer-events-none" />
          </FeatureCard>

          {/* Card 3 */}
          <FeatureCard 
            title="Insurance Verify" 
            description="Checks eligibility before the patient arrives."
            colSpan="md:col-span-1"
            icon={<ShieldCheck className="text-white" size={24} />}
          />

          {/* Card 4: Large Span */}
          <FeatureCard 
            title="Hygiene Reactivation" 
            description="Identifies patients overdue for cleaning and engages them with personalized SMS/Email campaigns that actually convert."
            colSpan="md:col-span-2"
            icon={<Activity className="text-white" size={24} />}
          >
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-30">
                <div className="w-full h-full border border-dashed border-neutral-800 rounded-full animate-spin-slow" />
             </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

interface FeatureCardProps {
  title: string;
  description: string;
  colSpan?: string;
  children?: React.ReactNode;
  icon: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, colSpan = "md:col-span-1", children, icon }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative group bg-neutral-900/40 border border-neutral-800 rounded-xl overflow-hidden ${colSpan} flex flex-col justify-between p-8`}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-colors duration-300">
          <div className="group-hover:text-black transition-colors duration-300 text-neutral-400">
            {React.cloneElement(icon as React.ReactElement, { 
                className: "transition-colors duration-300 group-hover:stroke-black" 
            })}
          </div>
        </div>
        <h4 className="text-xl font-semibold text-white mb-2">{title}</h4>
        <p className="text-neutral-400 text-sm leading-relaxed max-w-sm">{description}</p>
      </div>

      {children}
    </motion.div>
  );
};