import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Loader2, DollarSign, Send, CheckCircle2 } from 'lucide-react';

export const ROICalculator: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    leadValue: '',
    subscribers: '',
    emailsPerWeek: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [calculatedLoss, setCalculatedLoss] = useState<number | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateLostRevenue = () => {
    // Simple heuristic for immediate feedback: 
    // Assuming a 2% conversion rate on missing emails if they aren't emailing enough (benchmark 3x/week)
    // plus general list churn value.
    const subscribers = Number(formData.subscribers) || 0;
    const value = Number(formData.leadValue) || 0;
    const freq = Number(formData.emailsPerWeek) || 0;
    
    // Logic: If emailing less than 3 times a week, you lose potential engagement.
    // Base loss calculation (simplified for impact)
    const missedOpportunityFactor = Math.max(0, 3 - freq) * 0.01; // 1% loss per missed email freq
    const listStagnation = 0.02; // 2% loss from not nurturing
    
    const monthlyLoss = subscribers * value * (missedOpportunityFactor + listStagnation);
    return Math.round(monthlyLoss);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const loss = calculateLostRevenue();

    try {
      // Send data to n8n webhook
      await fetch('https://n8nadminadmin.app.n8n.cloud/webhook-test/2bfa4dac-24fa-4f2a-ac2b-28c81f178448', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          calculatedMonthlyLoss: loss,
          timestamp: new Date().toISOString()
        }),
      });

      setCalculatedLoss(loss);
      setStatus('success');
    } catch (error) {
      console.error('Submission error:', error);
      setStatus('error');
    }
  };

  return (
    <section className="w-full py-32 bg-neutral-950 border-b border-dashed border-neutral-800 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-32 opacity-10 pointer-events-none">
        <div className="w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          
          {/* Left Column: Text */}
          <div className="md:w-1/3 pt-8">
            <div className="inline-flex items-center gap-2 text-blue-500 mb-6">
              <Calculator size={20} />
              <span className="text-sm font-bold uppercase tracking-widest">Revenue Calculator</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter text-white mb-4">
              The Cost of Silence.
            </h2>
            <p className="text-neutral-400 leading-relaxed">
              Most dental practices sit on a goldmine of patient data. Use our calculator to see how much revenue you're losing monthly by not having an active email system.
            </p>
          </div>

          {/* Right Column: Form */}
          <div className="md:w-2/3 w-full">
            <div className="bg-white text-black border border-neutral-200 rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2">Analysis Complete</h3>
                    <p className="text-neutral-600 mb-8">We've sent a detailed breakdown to {formData.email}.</p>
                    
                    <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-6 mb-8">
                      <p className="text-sm text-neutral-500 uppercase tracking-widest mb-2">Estimated Monthly Loss</p>
                      <p className="text-4xl md:text-5xl font-bold text-neutral-900 tabular-nums">
                        ${calculatedLoss?.toLocaleString()}
                      </p>
                    </div>

                    <button 
                      onClick={() => setStatus('idle')}
                      className="text-sm text-neutral-500 hover:text-black transition-colors font-medium"
                    >
                      Calculate again
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <InputGroup label="Full Name" name="name" value={formData.name} onChange={handleInputChange} required />
                    <InputGroup label="Email Address" name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                    
                    <InputGroup label="Phone Number (Optional)" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} />
                    
                    <div className="h-px bg-neutral-200 my-2" />

                    <InputGroup 
                      label="Avg Value Per Lead ($)" 
                      name="leadValue" 
                      type="number" 
                      placeholder="e.g. 500" 
                      value={formData.leadValue} 
                      onChange={handleInputChange} 
                      required 
                      icon={<DollarSign size={14} className="text-neutral-500" />}
                    />
                    
                    <InputGroup 
                      label="Email Subscribers" 
                      name="subscribers" 
                      type="number" 
                      placeholder="e.g. 2500" 
                      value={formData.subscribers} 
                      onChange={handleInputChange} 
                      required 
                    />

                    <InputGroup 
                      label="Emails Sent Per Week" 
                      name="emailsPerWeek" 
                      type="number" 
                      placeholder="e.g. 1" 
                      value={formData.emailsPerWeek} 
                      onChange={handleInputChange} 
                      required 
                    />

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full relative group overflow-hidden bg-black text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-neutral-800 transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-4 shadow-lg"
                    >
                      {status === 'loading' ? (
                        <Loader2 className="animate-spin" size={20} />
                      ) : (
                        <>
                          <span>Calculate Lost Revenue</span>
                          <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface InputGroupProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, icon, className, ...props }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{label}</label>
    <div className="relative group">
      {icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
          {icon}
        </div>
      )}
      <input
        className={`w-full bg-neutral-50 border border-neutral-200 rounded-lg px-4 py-3 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all ${icon ? 'pl-9' : ''}`}
        {...props}
      />
    </div>
  </div>
);