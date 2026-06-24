import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, Home, HeartHandshake, ShieldAlert, ArrowRight, ClipboardCheck, Scale } from 'lucide-react';

interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  specs: string[];
  features: string[];
  accentColor: string;
}

export default function ServiceHub() {
  const [activeTab, setActiveTab] = useState<string>('commercial');

  const services: Service[] = [
    {
      id: 'commercial',
      title: 'Commercial Construction',
      tagline: 'Multi-Million Dollar Southern California Commercial Assets',
      description: 'Engineering resilient structural frames, high-density civic terminals, and corporate workspaces. CA Construction has been the premier partner for civil masterworks and complex concrete shoring since 1990.',
      specs: [
        'Post-Tension Foundation Base Slab',
        'Composite Steel Truss Integration',
        'LEED Platinum Energy Framing',
        'High-Grade Seismic Dampening Systems'
      ],
      features: [
        'Full Structural & Civil Engineering',
        'BIM & 3D Laser Site Scan Mapping',
        'OSHA Certified Union Workforce'
      ],
      accentColor: 'border-orange-500 text-orange-500'
    },
    {
      id: 'residential',
      title: 'Luxury Residential',
      tagline: 'Sleek Cantilever Architectures in Malibu & Newport Beach',
      description: 'Crafting ultra-high-end private coastal villas and modernist architectural residences. We integrate custom cantilevers, structural concrete decks, high-strength columns, and floor-to-ceiling structural glass grids.',
      specs: [
        'Cantilever Concrete Structural Support',
        'Custom Marine-Grade Stainless Steel Bracing',
        'Sub-Terrain Concrete Seawall Underpinning',
        'Premium Floor-To-Ceiling Glass Columns'
      ],
      features: [
        'Elite Architectural Engineering Partnership',
        'Bespoke Materials Sourcing',
        'Full-Suite Digital CAD Walkthroughs'
      ],
      accentColor: 'border-orange-500 text-orange-500'
    },
    {
      id: 'restoration',
      title: 'Disaster Restoration',
      tagline: 'Immediate Emergency Core Shore & Thermal Dry-out',
      description: 'Providing structural stabilization, fire soot carbon extraction, state-of-the-art water removal, and complete reconstruction. Fully integrated with premium luxury claims underwriters.',
      specs: [
        'Thermal Dry-out Moisture Mapping',
        'Heavy Hydraulic Emergency Shore Scaffold',
        'Carbon Residue Sump Mitigation',
        'Complete Concrete Stress Assessment'
      ],
      features: [
        '45-Min Emergency Union Dispatch',
        'Sovereign Claims Estimation Alignment',
        'Total Structural Rebuild Guarantee'
      ],
      accentColor: 'border-orange-500 text-orange-500'
    }
  ];

  const currentService = services.find((s) => s.id === activeTab) || services[0];

  return (
    <div className="space-y-12">
      {/* Upper Headline */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-orange-500 tracking-widest font-bold uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          <span>Core Capabilities</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
          Specialized Pillars of Civil Engineering
        </h2>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
          From multi-story corporate infrastructures to luxury Malibu cantilever decks and emergency hazard shoring on unstable terrain.
        </p>
      </div>

      {/* Tabs & Full Details Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Selector Panel (Left columns) */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          {services.map((service, i) => {
            const isActive = activeTab === service.id;
            const stepNum = `0${i + 1}`;
            return (
              <button
                key={service.id}
                onClick={() => setActiveTab(service.id)}
                className={`relative w-full text-left p-6 rounded-2xl border text-white transition-all duration-300 ${
                  isActive
                    ? 'border-[#F97316] bg-[#F97316]/10 shadow-lg shadow-[#F97316]/5'
                    : 'border-white/10 bg-white/5 backdrop-blur-md hover:border-[#F97316]/50'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 right-6 -translate-y-1/2 bg-[#F97316] text-black font-mono text-[9px] font-bold px-2 py-0.5 uppercase tracking-wider">
                    ACTIVE CONTROL
                  </div>
                )}

                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-xl border ${
                    isActive ? 'bg-[#F97316]/10 border-[#F97316]/30 text-[#F97316]' : 'bg-white/5 border-white/10 text-neutral-400'
                  }`}>
                    {service.id === 'commercial' && <Building2 className="w-5 h-5" />}
                    {service.id === 'residential' && <Home className="w-5 h-5" />}
                    {service.id === 'restoration' && <HeartHandshake className="w-5 h-5" />}
                  </div>
                  <div>
                    <span className="text-[9px] text-[#F97316] font-mono block uppercase mb-0.5">
                      {stepNum} — {service.id === 'commercial' ? 'COMMERCIAL' : service.id === 'residential' ? 'RESIDENTIAL' : 'EMERGENCY'}
                    </span>
                    <h4 className="font-sans font-bold text-base tracking-tight">{service.title}</h4>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Details (Right columns) */}
        <div className="lg:col-span-8 border border-white/10 bg-white/5 backdrop-blur-md rounded-3xl p-6 md:p-10 relative overflow-hidden hover:border-[#F97316]/20 transition-all">
          {/* Subtle concrete texture overlay */}
          <div className="absolute inset-0 bg-neutral-950/20 backdrop-blur-sm pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 space-y-6"
            >
              <div className="space-y-2">
                <span className="text-[#F97316] font-mono text-[10px] font-bold uppercase tracking-wider">
                  {currentService.tagline}
                </span>
                <h3 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight">
                  {currentService.title}
                </h3>
                <p className="text-xs md:text-sm text-neutral-300 leading-relaxed mt-2 font-light">
                  {currentService.description}
                </p>
              </div>

              {/* Technical Specifications Blueprint block */}
              <div className="bg-[#0D0D0D]/60 border border-white/10 rounded-2xl p-5 md:p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center space-x-2">
                    <ClipboardCheck className="w-4 h-4 text-[#F97316]" />
                    <span className="text-[10px] font-mono text-neutral-400 uppercase font-bold">CAD Structural Specs</span>
                  </div>
                  <span className="text-[9px] font-mono text-neutral-600">REVISION GRID 4.2</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {currentService.specs.map((spec, i) => (
                    <div key={i} className="flex items-start space-x-2 text-xs font-mono text-[#C8C8C8]">
                      <span className="text-[#F97316] mt-0.5">▪</span>
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Operational Safety Certifications */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {currentService.features.map((feat, i) => (
                  <div key={i} className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-[#F97316]/20 transition-all">
                    <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">CERTIFICATION {i+1}</div>
                    <div className="text-xs font-semibold text-white mt-1">{feat}</div>
                  </div>
                ))}
              </div>

              {/* Interaction prompt to link back to 3D and contact */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-neutral-400 font-mono text-[10px] uppercase">
                    Ready to bid / Licensed in CA (#588921)
                  </span>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center space-x-2 text-xs font-sans font-bold text-white hover:text-[#F97316] transition group"
                >
                  <span>Request Bid Design Proposal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
