import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Building, ShieldAlert, CheckCircle, Scale, Hammer, Landmark } from 'lucide-react';

export default function ContactExperience() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    budget: '5M-10M',
    type: 'commercial',
    message: ''
  });

  const [formState, setFormState] = useState<'idle' | 'hoisting' | 'success'>('idle');
  const [hoverWeight, setHoverWeight] = useState(12.4); // tons loaded on crane

  const handleBudgetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setFormData(prev => ({ ...prev, budget: val }));
    
    // Changing budget dynamically adjusts simulated load weight for the crane!!
    if (val === 'under-1M') setHoverWeight(2.1);
    else if (val === '1M-5M') setHoverWeight(8.5);
    else if (val === '5M-10M') setHoverWeight(18.2);
    else if (val === '10M-50M') setHoverWeight(45.7);
    else setHoverWeight(120.4); // Megastructure load!
  };

  const handleInputFocus = () => {
    // Hoist crane slightly upwards when user interacts to provide amazing micro-feedback
    if (formState === 'idle') {
      setFormState('hoisting');
    }
  };

  const handleInputBlur = () => {
    if (formState === 'hoisting') {
      setFormState('idle');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    // Trigger full hoisting animation and transition into successful secure log!
    setFormState('hoisting');
    setTimeout(() => {
      setFormState('success');
    }, 1800);
  };

  return (
    <div id="contact" className="space-y-12">
      {/* Upper descriptor */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          <span>Procurement Portal</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
          Secure Capital Consultation
        </h2>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-light">
          Ready to initiate a premium development, corporate shoring tender, or immediate disaster restoration contract? Access secure dispatch lines.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
        
        {/* Contact info and Animated Crane Canvas/SVG Rigger (Left 5 Columns) */}
        <div className="lg:col-span-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden min-h-[420px] hover:border-[#F97316]/20 transition-all duration-300">
          {/* Subtle concrete texture backer */}
          <div className="absolute inset-0 bg-black/25 pointer-events-none" />

          {/* SVG Construction Crane Visual that hoists up/down based on formState */}
          <div className="absolute inset-0 pointer-events-none p-4 flex flex-col items-center justify-start">
            <svg viewBox="0 0 200 180" className="w-full h-full max-w-[280px] text-[#F97316] opacity-20">
              {/* Crane base anchor */}
              <rect x="30" y="150" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <line x1="40" y1="150" x2="40" y2="40" stroke="currentColor" strokeWidth="1.5" />
              <line x1="33" y1="150" x2="40" y2="40" stroke="currentColor" strokeWidth="0.75" />
              <line x1="47" y1="150" x2="40" y2="40" stroke="currentColor" strokeWidth="0.75" />

              {/* Crane arm Jib (horizontal) */}
              <line x1="10" y1="40" x2="190" y2="40" stroke="currentColor" strokeWidth="2" />
              <line x1="15" y1="30" x2="185" y2="40" stroke="currentColor" strokeWidth="0.5" />
              {/* Arm trusses structure */}
              <line x1="40" y1="40" x2="60" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="80" y1="40" x2="100" y2="30" stroke="currentColor" strokeWidth="0.5" />
              <line x1="120" y1="40" x2="140" y2="40" stroke="currentColor" strokeWidth="0.5" />

              {/* Dynamic Trolley Wire pulley shifting values */}
              <motion.g
                animate={{
                  x: formState === 'hoisting' ? 140 : formState === 'success' ? 170 : 100
                }}
                transition={{ type: 'spring', stiffness: 40, damping: 12 }}
              >
                {/* Trolley block */}
                <rect x="-6" y="38" width="12" height="6" fill="currentColor" />
                {/* Hoisting rope cable holding the load card */}
                <motion.line 
                  x1="0" 
                  y1="44" 
                  x2="0" 
                  y2={formState === 'hoisting' ? '90' : '120'} 
                  stroke="#FFFFFF" 
                  strokeWidth="1.2" 
                  strokeDasharray="2,2"
                  transition={{ duration: 1.5 }}
                />
                {/* Hook */}
                <circle cx="0" cy={formState === 'hoisting' ? '90' : '120'} r="3" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
              </motion.g>
            </svg>
          </div>

          <div className="space-y-6 z-10 relative">
            <div className="flex items-center space-x-2 text-[10px] font-mono text-[#F97316] font-bold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-ping inline-block" />
              <span>CA Construction Headquarters</span>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-bold font-sans text-white tracking-narrow">Corporate Contacts</h4>
              <p className="text-xs text-neutral-400 leading-relaxed font-light">
                Our main executive center supports immediate bidding tenders and emergency structural dispatch of our certified union engineers.
              </p>
            </div>

            {/* Direct contact specifications list */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-[#F97316] mt-1">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Headquarters</div>
                  <div className="text-xs md:text-sm text-neutral-300 font-medium">8900 Ocean Avenue, Santa Monica, CA 90401</div>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-[#F97316] mt-1">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Direct Bidding Lines</div>
                  <div className="text-xs md:text-sm text-neutral-300 font-medium font-mono">1-800-SOCAL-BUILD (310-555-0190)</div>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="p-2 bg-white/5 border border-white/10 rounded-xl text-[#F97316] mt-1">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-neutral-500 uppercase">Tender Office</div>
                  <div className="text-xs md:text-sm text-neutral-300 font-medium font-mono">tenders@caconstructs.com</div>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Live Crane Hook-scale hud */}
          <div className="border border-white/10 bg-white/5 p-4 rounded-2xl z-10 space-y-1.5 mt-6 font-mono text-[10px]">
            <div className="flex justify-between text-neutral-500">
              <span>CRANE HOIST STATUS</span>
              <span className={formState === 'hoisting' ? 'text-[#F97316] font-bold animate-pulse' : 'text-neutral-400'}>
                {formState.toUpperCase()}
              </span>
            </div>
            
            <div className="flex justify-between text-neutral-300">
              <span>ESTIMATED HOIST HOOK LOAD</span>
              <span className="text-white font-bold">{hoverWeight} METRIC TONS</span>
            </div>
            
            <div className="flex justify-between text-neutral-500">
              <span>SAFETY WIND VECTOR LOAD</span>
              <span className="text-green-500 font-bold">OSHA LEVEL SECURE (PASS)</span>
            </div>
          </div>

        </div>

        {/* SECURE SUBMISSION BOOKING FORM (Right 7 Columns) */}
        <div className="lg:col-span-7 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 relative hover:border-[#F97316]/20 transition-all duration-300">
          <AnimatePresence mode="wait">
            {formState === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#F97316]/10 border border-[#F97316]/20 flex items-center justify-center text-[#F97316] ring-4 ring-[#F97316]/5 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="text-xl font-bold text-white font-sans">Capital Request Transmitted</h4>
                  <p className="text-xs text-neutral-400 leading-relaxed font-mono font-light">
                    TENDER_ID: SECURE_REF_{Math.floor(Math.random() * 90000 + 10000)}Y
                  </p>
                  <p className="text-xs text-neutral-300 leading-relaxed mt-2 font-light">
                    Our chief engineering officer has been notified. Live telemetry links and initial design estimation proposal packages are already preparing for your secure email.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({ name: '', company: '', email: '', phone: '', budget: '5M-10M', type: 'commercial', message: '' });
                    setFormState('idle');
                  }}
                  className="px-6 py-2 bg-[#0D0D0D] border border-white/10 hover:border-[#F97316]/50 hover:bg-white/5 font-sans text-xs font-bold text-white rounded-xl transition"
                >
                  Initiate New Bidding Request
                </button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 md:space-y-6"
              >
                <div className="border-b border-white/10 pb-3">
                  <h4 className="text-lg font-bold font-sans text-white">Interactive Procurement Form</h4>
                  <p className="text-xs text-neutral-500 font-mono">ENCRYPTED INDUSTRIAL DIRECT ROUTE</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Contact Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition font-sans"
                      placeholder="e.g. Director Jameson"
                    />
                  </div>

                  {/* Company */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Company / Institution</label>
                    <input
                      type="text"
                      value={formData.company}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition font-sans"
                      placeholder="e.g. Sunchaser Malibu Group"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Secure Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition font-mono"
                      placeholder="e.g. jameson@sunchaser.com"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Contact Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition font-mono"
                      placeholder="e.g. 310-555-9000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Budget Allocation Selector */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Capital Allocation Target</label>
                    <select
                      value={formData.budget}
                      onChange={handleBudgetChange}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition cursor-pointer font-sans"
                    >
                      <option value="under-1M">Under $1,000,000 USD</option>
                      <option value="1M-5M">$1,000,000 – $5,000,000 USD</option>
                      <option value="5M-10M">$5,000,000 – $10,000,000 USD</option>
                      <option value="10M-50M">$10,000,000 – $50,000,000 USD</option>
                      <option value="above-50M">Over $50,000,000 USD (Megastructure)</option>
                    </select>
                  </div>

                  {/* Project Classification */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-[#F97316] uppercase font-bold">Project Core Sector</label>
                    <select
                      value={formData.type}
                      onFocus={handleInputFocus}
                      onBlur={handleInputBlur}
                      onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
                      className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition cursor-pointer font-sans font-semibold text-[#F97316]"
                    >
                      <option value="commercial">Commercial Infrastructure Build</option>
                      <option value="residential">Luxury Residential Development</option>
                      <option value="restoration">Disaster Mitigation & Restoration</option>
                    </select>
                  </div>
                </div>

                {/* Brief project specs */}
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase font-semibold">Tender Scope Description / Geotech parameters</label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full bg-[#0D0D0D] border border-white/10 focus:border-[#F97316]/40 p-3 rounded-xl text-xs md:text-sm text-white focus:outline-none transition font-sans resize-none"
                    placeholder="Describe building parameters, specialized cantilevers, sea walls, or immediate fire/water recovery timelines..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#F97316] hover:bg-[#F97316]/90 text-black font-sans font-bold text-xs uppercase tracking-widest rounded-xl transition shadow-xl shadow-[#F97316]/10 cursor-pointer"
                >
                  {formState === 'hoisting' ? 'TRANSMITTING VIA CRANE HOIST...' : 'SECURE TRANSMIT CAPITAL TENDER'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
