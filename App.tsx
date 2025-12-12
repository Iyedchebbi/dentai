import React, { useRef } from 'react';
import { Hero } from './components/Hero';
import { ValuePromise } from './components/ValuePromise';
import { DetailedFeatures } from './components/DetailedFeatures';
import { SocialProof } from './components/SocialProof';
import { ROICalculator } from './components/ROICalculator';
import { CTA } from './components/CTA';
import { Navigation } from './components/Navigation';
import { motion, useScroll, useTransform } from 'framer-motion';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax background effect hook
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-black text-white selection:bg-white selection:text-black overflow-hidden font-sans antialiased">
      {/* Global Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Abstract shapes moving slowly */}
        <motion.div 
          style={{ y: backgroundY, opacity: 0.4 }}
          className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-900/20 blur-[120px]"
        />
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]), opacity: 0.3 }}
          className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/20 blur-[120px]"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <Navigation />

      <main className="relative z-10 flex flex-col items-center w-full">
        {/* 1. Hook */}
        <Hero />

        {/* 2. Promise of Value */}
        <ValuePromise />

        {/* 3. Detailed Breakdown (Tute tute a) */}
        <DetailedFeatures />

        {/* 4. Proof */}
        <SocialProof />
        
        {/* 5. ROI Calculator */}
        <ROICalculator />

        {/* 6. Call to Action */}
        <CTA />
      </main>

      <footer className="relative z-10 w-full border-t border-neutral-900 bg-black py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-neutral-500 text-sm">
          <p>© {new Date().getFullYear()} DentAI Scale. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;