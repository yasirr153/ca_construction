import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { ArrowLeft, ArrowRight, Ruler, Landmark, Calendar, Search, X, CheckCircle } from 'lucide-react';

export default function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'all' | 'commercial' | 'residential' | 'restoration'>('all');

  const portfolio: Project[] = [
    {
      id: 'malibu_villa',
      title: 'The Malibu Horizon Crest Villa',
      category: 'residential',
      location: 'Malibu Overlook, CA',
      year: 2024,
      cost: '$42,500,000',
      squareFeet: '14,200 SQ FT',
      description: 'A masterpiece of modernist architectural design. Built on a precarious hillside facing direct Pacific winds, this oceanfront villa utilizes a specialized subterranean concrete seawall underpinning and dynamic 30-foot deep post-tension stress anchors to safely project an expansive cantilevered concrete sun deck & pool over the Malibu cliffside.',
      image: '/src/assets/images/luxury_villa_malibu_1782217052756.jpg',
      achievements: [
        '30-Foot High-Strength Concrete Cantilevers',
        'Seismic Tier-IV Shear Wall Underpinning',
        'Custom Marine-Grade Stainless Tension Frame',
        'OSHA Zero-Accident Structural Construction'
      ]
    },
    {
      id: 'la_tower',
      title: 'Grand Avenue Commercial Tower',
      category: 'commercial',
      location: 'Downtown Los Angeles, CA',
      year: 2023,
      cost: '$180,000,000',
      squareFeet: '420,000 SQ FT',
      description: 'A luxury commercial headquarters soaring 42-stories high in Downtown Los Angeles. This award-winning tower incorporates carbon-composite steel shear trusses, custom pre-cast concrete column grids, and custom high-efficiency structural glass wraps. Designed to withstand maximum San Andreas fault seismic displacement indexes.',
      image: '/src/assets/images/commercial_high_rise_la_1782217072345.jpg',
      achievements: [
        'Advanced Composite Steel Shear Cage',
        'LEED Platinum Energy Enclosure',
        'Integrated Seismic Dampening Pulleys',
        'Post-Tension Foundation Base Slab'
      ]
    },
    {
      id: 'restoration_complex',
      title: 'SoCal Civil Restoration Complex',
      category: 'restoration',
      location: 'Santa Barbara Coast, CA',
      year: 2025,
      cost: '$85,000,000',
      squareFeet: '110,000 SQ FT',
      description: 'An emergency structural shoring and complete reconstruction project of a historic waterfront complex severely damaged by thermal stress and water delamination. We executed direct-to-carrier insurance claiming, immediate hydraulic bracing scaffolding, sub-slab mudjacking stabilization, and full luxury civil reconstruction.',
      image: '/src/assets/images/luxury_restoration_scene_1782217094919.jpg',
      achievements: [
        '45-Min Emergency Critical Shore Setup',
        'Advanced Sub-Slab Mudjacking Alignment',
        'Full Structural Carbon Removal',
        'Certified Safe Oceanfront Soil Grounding'
      ]
    },
    {
      id: 'desert_retreat',
      title: 'Desert Oasis Wellness Retreat',
      category: 'commercial',
      location: 'Palm Springs, CA',
      year: 2024,
      cost: '$56,000,000',
      squareFeet: '65,000 SQ FT',
      description: 'An eco-certified premium thermal concrete resort nestled in the Palm Springs desert. Features self-cooling high-thermal double concrete columns, integrated solar structural pergolas, and sub-surface geothermal loops. Built with low-impact localized materials matching Southern California pristine regulatory standards.',
      image: '/src/assets/images/blueprint_planning_session_1782217115935.jpg',
      achievements: [
        'Thermal Concrete Self-Insulation Walls',
        'Sub-surface Geothermal Cooling Grid',
        'Solar Integrated Concrete Overhangs',
        'Complete Environment Friendly Build Certificate'
      ]
    }
  ];

  const filteredCollection = activeCategoryFilter === 'all'
    ? portfolio
    : portfolio.filter((p) => p.category === activeCategoryFilter);

  return (
    <div className="space-y-12">
      {/* Category selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-neutral-900 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-mono text-orange-500 tracking-widest font-bold uppercase mb-1">
            <span>Portfolio / Masterworks</span>
          </div>
          <h3 className="text-2xl md:text-4xl font-bold font-sans text-white tracking-narrow">
            Flagship Southern California Developments
          </h3>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2">
          {(['all', 'commercial', 'residential', 'restoration'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategoryFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-sans font-semibold border capitalize transition ${
                activeCategoryFilter === cat
                  ? 'bg-[#F97316] text-black border-[#F97316] shadow-md shadow-[#F97316]/10'
                  : 'bg-white/5 text-neutral-400 border-white/10 hover:border-[#F97316]/50 hover:text-white'
              }`}
            >
              {cat === 'all' ? 'All Masterworks' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of large stunning imagery cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredCollection.map((proj, idx) => (
          <motion.div
            key={proj.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:border-[#F97316]/30 transition-all duration-300"
          >
            {/* Project Image */}
            <div className="relative w-full h-[280px] md:h-[340px] overflow-hidden">
              {/* Overlay shadow gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent z-10" />
              
              <img
                src={proj.image}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Tag Category marker */}
              <div className="absolute top-6 left-6 z-20 bg-black/60 backdrop-blur border border-white/10 text-[#F97316] font-mono text-[9px] font-bold py-1 px-3 rounded-full uppercase tracking-widest">
                {proj.category}
              </div>

              {/* Interactive Inspect icon overlay */}
              <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button 
                  onClick={() => setSelectedProject(proj)}
                  className="p-3 bg-[#F97316] text-black rounded-full hover:bg-white hover:text-[#F97316] shadow-xl transition"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Title / Description info block */}
            <div className="p-6 md:p-8 space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-[#F97316] font-semibold">{proj.location}</div>
                <h4 className="text-xl font-bold font-sans text-white tracking-tight leading-snug">
                  {proj.title}
                </h4>
              </div>

              <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                {proj.description}
              </p>

              {/* Mini technical stats row */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
                <div className="space-y-0.5">
                  <span className="text-neutral-500 text-[9px] uppercase">CAPITAL</span>
                  <div className="text-white font-bold">{proj.cost}</div>
                </div>
                <div className="space-y-0.5 border-l border-white/10 pl-3">
                  <span className="text-neutral-500 text-[9px] uppercase">FOOTPRINT</span>
                  <div className="text-white font-bold">{proj.squareFeet}</div>
                </div>
                <div className="space-y-0.5 border-l border-white/10 pl-3">
                  <span className="text-neutral-500 text-[9px] uppercase">DELIVERED</span>
                  <div className="text-white font-bold">{proj.year}</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setSelectedProject(proj)}
                  className="w-full py-2.5 bg-white/5 hover:bg-[#F97316] hover:text-black border border-white/10 font-sans text-xs font-semibold text-white rounded-xl transition"
                >
                  Inspect Design Case Study
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Framer Motion Popup Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-neutral-950/90 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0D0D0D] border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto z-10"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 p-2 bg-white/10 border border-white/15 text-neutral-400 hover:text-white hover:border-white rounded-full transition z-30 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Head Cover Photo */}
              <div className="relative w-full h-[280px] md:h-[380px]">
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/20 z-10" />
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />

                <div className="absolute bottom-6 left-6 md:left-10 z-20 space-y-1">
                  <div className="text-xs font-mono text-[#F97316] font-bold uppercase tracking-widest">{selectedProject.location}</div>
                  <h4 className="text-2xl md:text-4xl font-bold font-sans text-white tracking-tight">
                    {selectedProject.title}
                  </h4>
                </div>
              </div>

              {/* Case Study breakdown details */}
              <div className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0D0D0D]">
                
                {/* Text column (Left 7 columns) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="space-y-2">
                    <h5 className="text-lg font-bold font-sans text-white">Project Scope &amp; Blueprint Overview</h5>
                    <p className="text-sm text-neutral-400 leading-relaxed font-light">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Core Technical Achievements */}
                  <div className="space-y-3">
                    <h5 className="text-base font-bold font-sans text-white">Engineering Achievements</h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {selectedProject.achievements.map((ach, i) => (
                        <div key={i} className="flex items-start space-x-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
                          <CheckCircle className="w-4.5 h-4.5 text-[#F97316] shrink-0 mt-0.5" />
                          <span className="text-xs font-mono text-neutral-300 leading-relaxed">{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technical data table (Right 5 columns) */}
                <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-white/10 lg:pl-8">
                  <div className="space-y-4 bg-white/5 border border-white/10 p-5 rounded-2xl">
                    <h5 className="text-sm font-bold font-mono text-[#F97316] uppercase tracking-widest border-b border-white/10 pb-2">
                      Site Registry Log
                    </h5>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2.5">
                        <span className="text-neutral-500">SECTOR/TYPE</span>
                        <span className="text-white font-bold capitalize">{selectedProject.category}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2.5">
                        <span className="text-neutral-500">PROJECT CAPITAL</span>
                        <span className="text-white font-bold">{selectedProject.cost}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2.5">
                        <span className="text-neutral-500">COVERAGE AREA</span>
                        <span className="text-white font-bold">{selectedProject.squareFeet}</span>
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono border-b border-white/10 pb-2.5">
                        <span className="text-neutral-500">DELIVERY DATE</span>
                        <span className="text-white font-bold">{selectedProject.year} UTC</span>
                      </div>

                      <div className="flex justify-between items-center text-xs font-mono pt-1">
                        <span className="text-neutral-500">FEDERAL CODE</span>
                        <span className="text-[#F97316] font-bold">OSHA-VPP-COMPLIANT</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedProject(null)}
                    className="w-full py-3 border border-white/20 bg-white/5 text-white hover:bg-white hover:text-black hover:border-white font-sans font-bold text-xs rounded-xl tracking-widest uppercase transition shadow-md"
                  >
                    Close Sheet Log
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
