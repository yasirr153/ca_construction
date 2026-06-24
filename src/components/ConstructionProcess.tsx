import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ProcessStep } from '../types';
import { Compass, Users, Map, PenTool, ClipboardCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ConstructionProcess() {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps: ProcessStep[] = [
    {
      phase: 'Phase 01',
      title: 'Consultation & Spatial Surveying',
      description: 'The foundation of any landmark build. Our engineering teams align with architects, conduct 3D laser scanners of SoCal terrain, and outline structural and budget envelopes.',
      duration: '7 - 14 Days',
      details: [
        'Geotechnical subterranean soil drills',
        'Zoning feasibility, coastal permit assessment',
        'Direct-to-client financial estimation'
      ],
      blueprintCode: 'GRID_AXIS_SURVEY_COMPLETED'
    },
    {
      phase: 'Phase 02',
      title: 'Structural BIM & Design Engineering',
      description: 'Formulating high-integrity engineering. We translate architectural briefs into detailed 3D Building Information Modeling (BIM) wireframes, checking load tolerances.',
      duration: '14 - 30 Days',
      details: [
        '3D Finite Element load calculation',
        'Post-tension concrete cable routing layout',
        'Full structural glass thermal simulations'
      ],
      blueprintCode: 'BIM_3D_MODEL_V3.8_LOAD_PASS'
    },
    {
      phase: 'Phase 03',
      title: 'Planning & Permitting Procurement',
      description: 'Navigating regulatory environments. CA Construction handles complex Southern California zoning, including Coastal Commission reviews, seismic sign-offs, and critical path scheduling.',
      duration: '30 - 60 Days',
      details: [
        'Coastal Commission regulatory approval',
        'Environmental impact clearance logs',
         'Materials structural steel pre-purchasing'
      ],
      blueprintCode: 'MUNI_SEISMIC_STAMP_APPROVED'
    },
    {
      phase: 'Phase 04',
      title: 'Heavy Structural Construction',
      description: 'Physical core execution. Our certified union specialists pour post-tension foundations, hoist shear steel trusses, and configure safety scaffolding cages under rigid OSHA VPP standards.',
      duration: 'Active Horizon',
      details: [
        'Post-tension concrete column framing',
        'High-strength structural glass wrap hookup',
        'Steel shear scaffold structural locking'
      ],
      blueprintCode: 'HEAVY_CRANE_ACTIVE_LEVEL_4'
    },
    {
      phase: 'Phase 05',
      title: 'Final Handover & Certified Handoff',
      description: 'Perfect final closeout. We perform rigorous structural testing, obtain final city structural sign-offs, and carry out client punch lists for zero-deficit handover.',
      duration: '10 - 15 Days',
      details: [
        'Full OSHA compliance inspection clearance',
        'Thermal glass heat-loss logs validation',
        'Direct keys lock transition handoff session'
      ],
      blueprintCode: 'BUILD_CERTIFICATE_DELIVERED_100'
    }
  ];

  const currentStep = steps[activeStep];

  return (
    <div className="space-y-12">
      {/* Title block */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          <span>Execution Roadmap</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
          Pragmatic Luxury Lifecycle
        </h2>
        <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-light">
          The rigorous process that enables CA Construction to successfully deliver complex multimillion-dollar coastal and commercial properties.
        </p>
      </div>

      {/* Progress timeline navigation nodes */}
      <div className="relative border-b border-white/10 pb-2">
        {/* Horizontal bar backer */}
        <div className="absolute bottom-[-1px] left-0 h-[2px] bg-white/10 w-full" />
        
        {/* Active bar overlay */}
        <div 
          className="absolute bottom-[-1px] left-0 h-[2px] bg-[#F97316] transition-all duration-500 ease-out"
          style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
        />

        <div className="flex justify-between items-center overflow-x-auto pb-4 gap-4 scrollbar-none">
          {steps.map((st, i) => {
            const isCompleted = i < activeStep;
            const isActive = i === activeStep;

            return (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className="flex items-center space-x-3 text-left focus:outline-none shrink-0 group py-1"
              >
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                  isActive 
                    ? 'bg-[#F97316] text-black border-[#F97316] shadow-md shadow-[#F97316]/10 scale-110'
                    : isCompleted
                      ? 'bg-white/5 text-[#F97316] border-[#F97316]/40'
                      : 'bg-white/5 text-neutral-500 border-white/10 group-hover:border-[#F97316]/30'
                }`}>
                  {i + 1}
                </div>
                <div>
                  <div className={`text-[10px] font-mono font-semibold uppercase ${isActive ? 'text-[#F97316]' : 'text-neutral-500'}`}>
                    {st.phase}
                  </div>
                  <div className={`text-xs font-bold tracking-tight transition ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>
                    {st.title.split(' & ')[0]}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Expanded Interactive Detail Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Technical details sheet (Left 7 Columns) */}
        <div className="lg:col-span-7 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 md:p-8 flex flex-col justify-between hover:border-[#F97316]/20 transition-all duration-300">
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-[#F97316] font-mono text-[10px] font-bold uppercase tracking-widest">
                {currentStep.phase} / STAGE PARAMETER
              </span>
              <div className="flex items-center space-x-1.5 text-xs text-neutral-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                <span>PROJECT TIME FRAME:</span>
                <span className="text-white font-mono font-bold">{currentStep.duration}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight">
                {currentStep.title}
              </h4>
              <p className="text-xs md:text-sm text-neutral-400 leading-relaxed font-light">
                {currentStep.description}
              </p>
            </div>

            {/* Stage sub-tasks checklist */}
            <div className="space-y-3 pt-2">
              <h5 className="text-xs font-mono text-neutral-400 uppercase tracking-widest font-bold">Key Stage Deliverables:</h5>
              <div className="space-y-2">
                {currentStep.details.map((det, index) => (
                  <div key={index} className="flex items-start space-x-3 text-xs md:text-sm text-neutral-300">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#F97316] shrink-0 mt-0.5" />
                    <span className="font-light">{det}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Action button progression */}
          <div className="pt-6 border-t border-white/10 flex items-center justify-between mt-6">
            <div className="text-[10px] font-mono text-neutral-500 text-ellipsis overflow-hidden whitespace-nowrap mr-2">
              CAD SYSTEM STATUS: <span className="text-green-500 font-semibold">{currentStep.blueprintCode}</span>
            </div>

            {activeStep < steps.length - 1 ? (
              <button
                onClick={() => setActiveStep(prev => prev + 1)}
                className="inline-flex items-center space-x-2 text-xs font-sans font-bold text-white hover:text-[#F97316] transition shrink-0 group"
              >
                <span>Advance Phase</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            ) : (
              <button
                onClick={() => setActiveStep(0)}
                className="inline-flex items-center space-x-2 text-xs font-sans font-bold text-white hover:text-[#F97316] transition shrink-0"
              >
                <span>Loop Lifecycle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Blueprint graphical drafting board simulation (Right 5 Columns) */}
        <div className="lg:col-span-5 bg-black/40 border border-white/10 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden h-[300px] lg:h-auto min-h-[300px] hover:border-[#F97316]/20 transition-all duration-300">
          {/* Grid line grid overlay style */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000000_29px,rgba(255,255,255,0.03)_30px),linear-gradient(to_bottom,#00000000_29px,rgba(255,255,255,0.03)_30px)] bg-[size:30px_30px] opacity-60 pointer-events-none" />

          {/* Abstract SVG Blueprint representation rotating or shifting based on active index */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-8">
            <svg viewBox="0 0 200 200" className="w-full h-full max-w-[240px] opacity-35 text-[#F97316]">
              <AnimatePresence mode="wait">
                <motion.g
                  key={activeStep}
                  initial={{ rotate: -15, scale: 0.8, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 0.35 }}
                  exit={{ rotate: 15, scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Grid floor */}
                  <line x1="20" y1="180" x2="180" y2="180" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3,3" />
                  
                  {activeStep === 0 && (
                    <>
                      {/* Surveying tools, tripod triangle */}
                      <polygon points="100,60 70,180 130,180" fill="none" stroke="currentColor" strokeWidth="1" />
                      <circle cx="100" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
                      <line x1="100" y1="20" x2="100" y2="180" stroke="#FFFFFF" strokeWidth="0.5" strokeDasharray="2,2" />
                    </>
                  )}

                  {activeStep === 1 && (
                    <>
                      {/* 3D Box / BIM matrix */}
                      <rect x="50" y="60" width="100" height="90" fill="none" stroke="currentColor" strokeWidth="1" />
                      <rect x="70" y="40" width="100" height="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                      <line x1="50" y1="60" x2="70" y2="40" stroke="currentColor" strokeWidth="1" />
                      <line x1="150" y1="60" x2="170" y2="40" stroke="currentColor" strokeWidth="1" />
                      <line x1="150" y1="150" x2="170" y2="130" stroke="currentColor" strokeWidth="1" />
                      <line x1="50" y1="150" x2="70" y2="130" stroke="currentColor" strokeWidth="1" />
                    </>
                  )}

                  {activeStep === 2 && (
                    <>
                      {/* Architectural stamp / planning circular seal */}
                      <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1" />
                      <circle cx="100" cy="100" r="54" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4,2" />
                      <text x="100" y="95" fill="currentColor" fontSize="8" fontFamily="monospace" textAnchor="middle">APPROVED</text>
                      <text x="100" y="112" fill="currentColor" fontSize="6" fontFamily="monospace" textAnchor="middle">CITY OF LA</text>
                    </>
                  )}

                  {activeStep === 3 && (
                    <>
                      {/* Concrete core columns rising with scaffolding lines */}
                      <line x1="60" y1="180" x2="60" y2="40" stroke="currentColor" strokeWidth="3" />
                      <line x1="100" y1="180" x2="100" y2="40" stroke="currentColor" strokeWidth="3" />
                      <line x1="140" y1="180" x2="140" y2="40" stroke="currentColor" strokeWidth="3" />
                      {/* Cross scaffolding */}
                      <line x1="60" y1="60" x2="140" y2="140" stroke="#FFFFFF" strokeWidth="0.5" />
                      <line x1="140" y1="60" x2="60" y2="140" stroke="#FFFFFF" strokeWidth="0.5" />
                    </>
                  )}

                  {activeStep === 4 && (
                    <>
                      {/* Finished architectural luxury shield log */}
                      <polygon points="100,50 150,80 150,140 100,170 50,140 50,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M 75,100 L 95,120 L 130,85" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </>
                  )}
                </motion.g>
              </AnimatePresence>
            </svg>
          </div>

          {/* Calibration metrics on drafting board */}
          <div className="z-10 font-mono text-[9px] text-neutral-500 space-y-1 mt-auto">
            <div className="flex justify-between items-center border-b border-white/10 pb-1">
              <span>ACTIVE PLOTTER</span>
              <span className="text-[#F97316] font-bold">GRID-ALIGN v9</span>
            </div>
            <div className="flex justify-between items-center">
              <span>SCALE FACTOR</span>
              <span>1.0284X</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
