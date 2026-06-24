import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Building2, Home, HeartHandshake, ShieldAlert, Phone, ChevronRight, 
  Play, Quote, Star, ArrowUpRight, Scale, Hammer, Layers, Compass 
} from 'lucide-react';

// Import our custom modular components
import Header from './components/Header';
import StatCounters from './components/StatCounters';
import ServiceHub from './components/ServiceHub';
import InteractiveBlueprint from './components/InteractiveBlueprint';
import ProjectShowcase from './components/ProjectShowcase';
import ConstructionProcess from './components/ConstructionProcess';
import RestorationTransmutation from './components/RestorationTransmutation';
import InteractiveMap from './components/InteractiveMap';
import ContactExperience from './components/ContactExperience';
import Footer from './components/Footer';

export default function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Julianne Vachon',
      role: 'VP of Development',
      company: 'High-Line West Commercial',
      quote: "CA Construction delivers steel towers and tension structures with unparalleled scheduling precision. Their OSHA compliance and engineering telemetry are unmatched.",
      stars: 5,
      capital: '$180M Project',
      projectType: 'Commercial Structural'
    },
    {
      name: 'Soren Sorensen',
      role: 'Principal Architect',
      company: 'Crestline Malibu Studio',
      quote: "Engineering the Horizon Crest residence cantilever on a 45-degree sand cliff was deemed impossible. CA Construction brought the geological anchors and executed flawlessly.",
      stars: 5,
      capital: '$42.5M Project',
      projectType: 'Coastal Cantilever'
    },
    {
      name: 'Captain Marcus Diaz',
      role: 'Regional Facilities Director',
      company: 'SoCal Civil Underwriters',
      quote: "When water delamination occurred, their emergency shoring saved our harbor complex within 45 minutes of the alarm. Their claims integration is seamless.",
      stars: 5,
      capital: '$85.0M Project',
      projectType: 'Disaster Restoration'
    }
  ];

  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen font-sans selection:bg-[#F97316] selection:text-white overflow-x-hidden relative">
      
      {/* Background CAD matrix lines from Artistic Flair */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none z-0" 
        style={{ 
          backgroundImage: 'linear-gradient(#4A4A4A 1px, transparent 1px), linear-gradient(90deg, #4A4A4A 1px, transparent 1px)', 
          backgroundSize: '50px 50px' 
        }} 
      />

      {/* Decorative vertical crosshairs columns */}
      <div className="absolute top-0 right-[40%] w-[1px] h-full bg-white/5 pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 pointer-events-none z-0" />

      {/* Premium Apple-Header */}
      <Header />

      {/* SECTION 1: HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#0D0D0D]">
        
        {/* Subtle glowing CAD design layer in the background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(74,74,74,0.12),#0D0D0D_80%)]" />

        {/* Dynamic rolling coordinates telemetry background streamer */}
        <div className="absolute bottom-12 right-12 font-mono text-[9px] text-[#C8C8C8]/30 pointer-events-none hidden lg:block space-y-1 z-10">
          <div>GEODESIC ORIENTATION: 34.0522° N, 118.2437° W</div>
          <div>ESTABLISHED GROUND ELEV-OFFSET: 284 FT</div>
          <div>FRAMEWORK DRIFT LIMIT INDEXX: OPTIMAL [12-PASS]</div>
        </div>

        {/* Hero visual content */}
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[calc(100vh-80px)]">
          
          {/* Main Headline text Column (Left 7) */}
          <div className="lg:col-span-7 relative">
            
            {/* Massive watermark background year */}
            <div className="absolute -left-12 top-1/2 -translate-y-1/2 text-[15rem] sm:text-[20rem] font-black text-white/5 pointer-events-none select-none z-0">
              1990
            </div>

            <div className="space-y-6 relative z-10">
              {/* Artistic top subtitle banner */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-[1px] bg-[#F97316]"></div>
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#F97316] font-bold">
                  Southern California Premier
                </span>
              </div>

              {/* Giant Luxury Headlines with text-stroke from Artistic Flair */}
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold font-sans tracking-tight leading-[0.9] text-white">
                Building<br />
                The Future<br />
                <span className="text-transparent text-stroke-white select-none">Since 1990.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#C8C8C8] max-w-md font-light leading-relaxed">
                Expert general contracting for luxury residential, high-stakes commercial, and emergency disaster restoration.
              </p>

              {/* Premium CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
                <a
                  href="#blueprint"
                  className="bg-[#F97316] text-black px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-white hover:scale-[1.02] transition-all duration-300 text-center flex items-center justify-center space-x-2"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="border border-white/30 px-8 py-4 font-bold uppercase text-xs tracking-widest text-[#C8C8C8] hover:text-white hover:border-white transition-all duration-300 text-center"
                >
                  Request Consultation
                </a>
              </div>

              {/* Micro license and credentials row */}
              <div className="flex items-center space-x-6 pt-4 text-[#C8C8C8]/60 font-mono text-[10px]">
                <div className="flex items-center space-x-2">
                  <Layers className="w-4 h-4 text-[#F97316]" />
                  <span>OSHA UNION SHIELD</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Compass className="w-4 h-4 text-[#F97316]" />
                  <span>BIM/CAD INTEGRATED</span>
                </div>
              </div>
            </div>

          </div>

          {/* Minimal Floating 3D Building Assembling Preview (Right 5) */}
          <div className="lg:col-span-5 h-[340px] lg:h-[480px] w-full bg-neutral-900/10 border border-neutral-900/60 rounded-3xl relative overflow-hidden flex flex-col justify-between p-6">
            {/* Grid line background */}
            <div className="absolute inset-0 bg-neutral-950/20" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:25px_25px] opacity-40" />

            <div className="text-[10px] font-mono text-neutral-500 flex justify-between items-center z-10">
              <span>CAD STRUCTURAL LOADER v0.98</span>
              <span className="text-orange-500 animate-pulse font-bold">READY TO ORBIT</span>
            </div>

            {/* Abstract animated blueprint drawing assembly lines */}
            <div className="absolute inset-0 flex items-center justify-center h-full pointer-events-none p-12">
              <svg viewBox="0 0 100 100" className="w-full h-full max-w-[200px] text-orange-500/30">
                <motion.g
                  animate={{ rotateY: 360 }}
                  transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                >
                  {/* Ground circle */}
                  <ellipse cx="50" cy="80" rx="35" ry="10" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
                  
                  {/* Building framing */}
                  <motion.rect 
                    x="25" y="20" width="50" height="60" 
                    fill="none" stroke="#F97316" strokeWidth="1"
                    initial={{ strokeDasharray: "100", strokeDashoffset: "100" }}
                    animate={{ strokeDashoffset: "0" }}
                    transition={{ duration: 4, repeat: Infinity, repeatType: 'reverse' }}
                  />
                  {/* Diagonals */}
                  <line x1="25" y1="20" x2="75" y2="80" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="75" y1="20" x2="25" y2="80" stroke="currentColor" strokeWidth="0.5" />
                  {/* Inner floors */}
                  <line x1="25" y1="40" x2="75" y2="40" stroke="currentColor" strokeWidth="0.75" />
                  <line x1="25" y1="60" x2="75" y2="60" stroke="currentColor" strokeWidth="0.75" />
                </motion.g>
              </svg>
            </div>

            {/* Redirect block to the actual fully interactive CAD engine */}
            <div className="z-10 bg-neutral-950 p-4 rounded-xl border border-neutral-900/80 flex items-center justify-between mt-auto">
              <div>
                <div className="text-[9px] font-mono text-neutral-500 uppercase">TENSION STRUCTURE CAD</div>
                <div className="text-xs font-bold text-white">Full-Scale 3D Render Desk</div>
              </div>
              <a
                href="#blueprint"
                className="p-2 bg-orange-500 text-white rounded-lg hover:bg-white hover:text-black transition flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: COMPANY STATISTICS */}
      <StatCounters />

      {/* SECTION 3: INTERACTIVE SERVICE HUB */}
      <section id="services" className="py-20 md:py-32 max-w-7xl mx-auto px-6">
        <ServiceHub />
      </section>

      {/* SECTION 4: THREE.JS 3D INTERACTIVE BLUEPRINT HUB */}
      <section id="blueprint" className="py-20 md:py-24 bg-[#0D0D0D]/90 border-y border-white/10 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Section banner description */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <span>3D CAD Sandbox</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
              Interactive 3D Blueprint CAD
            </h2>
            <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-light">
              Interact directly with our digital wireframe models. Click and drag to inspect the structural steel columns, post-tension slabs, and cantilever stress offsets.
            </p>
          </div>

          {/* Interactive wireframe structure generator desk */}
          <InteractiveBlueprint />
        </div>
      </section>

      {/* SECTION 5: PROJECT SHOWCASE (CASES STUDIES) */}
      <section id="projects" className="py-20 md:py-32 max-w-7xl mx-auto px-6 relative z-10">
        <ProjectShowcase />
      </section>

      {/* SECTION 6: CONSTRUCTION PROCESS TIMELINE */}
      <section id="process" className="py-20 md:py-24 bg-[#0D0D0D]/90 border-y border-white/10 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <ConstructionProcess />
        </div>
      </section>

      {/* SECTION 7: EMERGENCY RESTORATION BEFORE & AFTER (TRANSFORMATION) */}
      <section id="restoration" className="py-20 md:py-32 max-w-7xl mx-auto px-6 relative z-10">
        <RestorationTransmutation />
      </section>

      {/* SECTION 8: INTERACTIVE SOUTHERN CALIFORNIA TELEMETRY MAP */}
      <section id="map" className="py-20 md:py-24 bg-[#0D0D0D]/90 border-y border-white/10 relative z-10 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* Header descriptor */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <span>Sovereign Mapping GPS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
              Southern California Site Logs
            </h2>
            <p className="text-sm md:text-base text-neutral-400 leading-relaxed font-light">
              Connect with active coastal developments, inland projects, and rapid emergency mitigator channels.
            </p>
          </div>

          {/* Live telemetry interactive regional map */}
          <InteractiveMap />
        </div>
      </section>

      {/* SECTION 9: CLIENT TESTIMONIALS */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-6 relative z-10">
        <div className="space-y-16">
          {/* Descriptor */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <span>Verifiable Trust Marks</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-sans text-white tracking-tight">
              Approved by Civil Authorities
            </h2>
            <p className="text-sm text-neutral-400 leading-relaxed font-light">
              Real testimonials from leading commercial underwriters, private luxury owners, and premium architectural planners throughout California.
            </p>
          </div>

          {/* Luxury bento layout for quote slider */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-white/10 bg-white/5 backdrop-blur-md rounded-3xl p-6 md:p-12 relative hover:border-[#F97316]/20 transition-all duration-300">
            
            {/* Cinematic Video Testimonial Spot placeholder (Left 4 columnas) */}
            <div className="lg:col-span-4 h-[240px] lg:h-[300px] bg-black/40 border border-white/10 rounded-2xl relative overflow-hidden flex flex-col justify-between p-5 group">
              <div className="absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px] z-10" />
              
              {/* Fake abstract visual placeholder as video wallpaper background */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,#1f130c,transparent)] opacity-80" />

              <div className="text-[#F97316] font-mono text-[9px] uppercase tracking-widest z-10 font-bold">
                Cinematic Interview Reel
              </div>

              {/* Play symbol button trigger */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <button className="w-12 h-12 rounded-full bg-[#F97316] text-black flex items-center justify-center hover:scale-110 active:scale-95 transition shadow-lg group-hover:bg-white group-hover:text-[#F97316]">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
              </div>

              <div className="z-10 text-neutral-400 font-mono text-[9px] mt-auto">
                DURATION: 4m 12s | SECURE STREAMING
              </div>
            </div>

            {/* Testimonials Quote Slider (Right 8 columns) */}
            <div className="lg:col-span-8 space-y-6 lg:pl-6">
              <Quote className="w-10 h-10 text-[#F97316]/20" />
              
              <div className="space-y-4">
                <p className="text-base md:text-xl font-medium font-sans text-neutral-200 leading-relaxed">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div className="flex items-center space-x-1 text-[#F97316]">
                  {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current" />
                  ))}
                </div>
              </div>

              {/* Authority reference */}
              <div className="flex justify-between items-end pt-4 border-t border-white/10">
                <div>
                  <div className="font-sans font-bold text-base text-white">{testimonials[activeTestimonial].name}</div>
                  <div className="text-sm text-neutral-400 mt-0.5">{testimonials[activeTestimonial].role} at <span className="text-[#F97316] font-semibold">{testimonials[activeTestimonial].company}</span></div>
                </div>

                {/* Switchers */}
                <div className="flex space-x-2">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      className={`w-2.5 h-2.5 rounded-full transition-all ${
                        activeTestimonial === i ? 'bg-[#F97316] w-6' : 'bg-white/10 hover:bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Verified Badge */}
              <div className="grid grid-cols-2 gap-4 pt-1 text-[10px] font-mono text-neutral-500">
                <div>CAPITAL INVOLVED: <span className="text-white font-bold">{testimonials[activeTestimonial].capital}</span></div>
                <div>CLASSIFICATION: <span className="text-white font-bold uppercase">{testimonials[activeTestimonial].projectType}</span></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 10: CONTACT EXPERIENCE WITH CRANE ATTACHMENT */}
      <section className="py-20 md:py-32 max-w-7xl mx-auto px-6 pb-28">
        <ContactExperience />
      </section>

      {/* BRAND FOOTER WITH UNION LICENSING */}
      <Footer />

    </div>
  );
}
