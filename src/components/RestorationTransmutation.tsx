import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Droplet, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function RestorationTransmutation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [activeSimulation, setActiveSimulation] = useState<'fire' | 'water'>('fire');
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const [isSliding, setIsSliding] = useState(false);

  // Drag logic for the Before/After curtain
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isSliding) {
      handleMove(e.clientX);
    }
  };

  // Canvas visual effects (glowing heat embers, smokes, or flowing water currents on the "Before" side!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Array<{ x: number; y: number; s: number; vy: number; vx: number; alpha: number; hue: number }> = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initial embers
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height * (0.5 + Math.random() * 0.5),
        s: Math.random() * 3 + 1,
        vy: -Math.random() * 1.5 - 0.5,
        vx: (Math.random() - 0.5) * 0.5,
        alpha: Math.random() * 0.6 + 0.4,
        hue: activeSimulation === 'fire' ? Math.random() * 30 + 10 : Math.random() * 20 + 195, // Orange vs Blue
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const limitX = (sliderPosition / 100) * canvas.width;

      // Draw horizontal before/after labels
      ctx.fillStyle = 'rgba(13, 13, 13, 0.4)';
      ctx.fillRect(16, 16, 80, 24);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.font = 'bold 9px JetBrains Mono, monospace';
      ctx.fillText("DAMAGED STAGE", 24, 32);

      // Render custom atmospheric particles strictly on the LEFT ("damaged") side.
      // Embers/Smoke for Fire, or Rippling water moisture grids for Water.
      particles.forEach((p) => {
        // Update physics
        p.y += p.vy;
        p.x += p.vx;

        // Wrap or re-generate when leaving boundaries or exiting the "Before" vertical slice limitX
        if (p.y < 0 || p.x > limitX) {
          p.y = canvas.height * (0.8 + Math.random() * 0.2);
          p.x = Math.random() * limitX;
          p.alpha = Math.random() * 0.6 + 0.4;
        }

        if (p.x < limitX) {
          // Draw particle
          ctx.beginPath();
          if (activeSimulation === 'fire') {
            // Glowing Fire Embers
            ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${p.alpha})`;
            ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
            ctx.shadowColor = `hsla(${p.hue}, 100%, 50%, 0.5)`;
            ctx.shadowBlur = p.s * 3;
            ctx.fill();
          } else {
            // Flowing water moisture nodes
            ctx.fillStyle = `hsla(${p.hue}, 90%, 55%, ${p.alpha * 0.5})`;
            ctx.arc(p.x, p.y, p.s * 1.5, 0, Math.PI * 2);
            ctx.shadowColor = '#0EA5E9';
            ctx.shadowBlur = p.s;
            ctx.fill();
          }
          ctx.shadowBlur = 0; // reset
        }
      });

      // Draw high technical measuring grid lines strictly on the RIGHT ("restored") side
      if (limitX < canvas.width) {
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.08)';
        ctx.lineWidth = 1;
        for (let x = Math.ceil(limitX); x < canvas.width; x += 30) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 30) {
          ctx.beginPath();
          ctx.moveTo(limitX, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        // Draw structural safe nodes
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '8px JetBrains Mono, monospace';
        ctx.fillText("STRUCTURAL STRENGTH: OPTIMAL [100% OSHA SECURE]", canvas.width - 260, 32);
      }

      // Draw the slider dividing lines
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(limitX, 0);
      ctx.lineTo(limitX, canvas.height);
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [sliderPosition, activeSimulation]);

  return (
    <div className="space-y-8">
      {/* Simulation Selector Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase mb-1">
            <span>Section 06 / Mitigations</span>
          </div>
          <h3 className="text-2xl font-bold font-sans text-white tracking-narrow">
            Active Structural Transmutation
          </h3>
        </div>

        {/* Action Toggle buttons */}
        <div className="flex space-x-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
          <button
            onClick={() => {
              setActiveSimulation('fire');
              setSliderPosition(50);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-sans font-bold flex items-center space-x-2 transition ${
              activeSimulation === 'fire'
                ? 'bg-[#F97316] text-black shadow-lg shadow-[#F97316]/25'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Fire Damage Restoration</span>
          </button>
          
          <button
            onClick={() => {
              setActiveSimulation('water');
              setSliderPosition(50);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-sans font-bold flex items-center space-x-2 transition ${
              activeSimulation === 'water'
                ? 'bg-[#F97316] text-black shadow-lg shadow-[#F97316]/25'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Droplet className="w-4 h-4" />
            <span>Water Extraction Recovery</span>
          </button>
        </div>
      </div>

      {/* Comparison Slider Box */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => setIsSliding(true)}
        onMouseUp={() => setIsSliding(false)}
        className="relative w-full h-[450px] bg-[#0D0D0D] border border-white/10 rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl hover:border-[#F97316]/20 transition-all duration-300"
      >
        {/* Layer 1: After / Restored Stage (Background base) */}
        <div className="absolute inset-0 w-full h-full p-8 md:p-12 flex flex-col justify-end bg-gradient-to-t from-black via-white/[0.02] to-transparent">
          
          <div className="max-w-md space-y-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase font-mono">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Certified Structural Integrity</span>
            </div>
            
            <h4 className="text-3xl font-bold font-sans text-white tracking-tight leading-tight">
              {activeSimulation === 'fire' 
                ? 'Malibu Luxury Rebuild Masterwork' 
                : 'Seismic Grade Water Remediation'}
            </h4>
            
            <p className="text-sm text-neutral-300 leading-relaxed font-light">
              {activeSimulation === 'fire'
                ? 'Full post-fire structural remediation including carbon removal, steel member post-tensioning, reinforced concrete underpinning, and luxury architectural framing.'
                : 'Advanced dry-out and thermodynamic stabilization, using continuous remote sensor logging, high-pressure industrial vacuum extraction, and structural slab reinforcement.'}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <div className="text-[9px] font-mono text-neutral-500 uppercase">CURE INDEX</div>
                <div className="text-sm font-bold text-white mt-1">100% SECURE</div>
              </div>
              <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                <div className="text-[9px] font-mono text-neutral-500 uppercase">WARRANTY</div>
                <div className="text-sm font-bold text-white mt-1">35-Year Guarantee</div>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Before / Damaged Stage (Overlay curtain clipped in width) */}
        <div 
          className="absolute inset-0 h-full overflow-hidden bg-neutral-900 pointer-events-none"
          style={{ width: `${sliderPosition}%` }}
        >
          {/* We must duplicate the background dimensions and render a burned/flooded overlay */}
          <div 
            className="absolute inset-0 h-full p-8 md:p-12 flex flex-col justify-end bg-gradient-to-t from-black via-zinc-950/70 to-red-950/20"
            style={{ width: containerRef.current?.offsetWidth || '100vw' }}
          >
            <div className="max-w-md space-y-4 filter grayscale brightness-50">
              <div className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/20 text-red-500 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase font-mono">
                <Activity className="w-3.5 h-3.5" />
                <span>UNSTABLE STRUCTURE ADVISORY</span>
              </div>
              
              <h4 className="text-3xl font-bold font-sans text-neutral-400 tracking-tight leading-tight">
                {activeSimulation === 'fire' ? 'Immediate Carbon Exposure' : 'Sub-Slab Ingress Fracture'}
              </h4>
              
              <p className="text-sm text-neutral-500 leading-relaxed font-light">
                Critical thermal expansion stresses detected in load-bearing concrete cores. Delamination actively ongoing under 1200°C charcoal soot loads.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Canvas Particles Overlaid */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full pointer-events-none z-10" 
        />

        {/* Tactile Slider Handle Bar */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-[#F97316] cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#F97316] text-black border-2 border-white shadow-xl flex items-center justify-center font-bold text-xs select-none">
            ↔
          </div>
          
          {/* Label Overlays stating physical status */}
          <div className="absolute top-[20%] right-4 bg-[#F97316] text-black font-mono text-[9px] font-bold py-1 px-2.5 rounded-full uppercase tracking-wider shadow pointer-events-none">
            RESTORED
          </div>
          
          <div className="absolute top-[20%] left-[-80px] bg-white/5 border border-white/10 text-[#C8C8C8] font-mono text-[9px] font-semibold py-1 px-2.5 rounded-full uppercase tracking-wider shadow pointer-events-none">
            DAMAGED
          </div>
        </div>
      </div>

      {/* Insurance & Dispatch workflow card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#F97316]/20 transition-all duration-300">
          <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10 mb-4 text-[#F97316]">
            <Zap className="w-5 h-5 text-[#F97316]" />
          </div>
          <h5 className="font-sans font-bold text-base text-white">45-Min Union Dispatch</h5>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-light">
            Emergency crews standing by at regional depots with heavy extraction pumps, post-tension braces, and dry-out vacuums for structural containment.
          </p>
        </div>

        <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#F97316]/20 transition-all duration-300">
          <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10 mb-4 text-[#F97316]">
            <ShieldCheck className="w-5 h-5 text-[#F97316]" />
          </div>
          <h5 className="font-sans font-bold text-base text-white">Direct Insurance Integration</h5>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-light">
            Preferred general contractor for top-tier underwriting, including direct-to-carrier digital telemetry logs and immediate structural estimation.
          </p>
        </div>

        <div className="p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#F97316]/20 transition-all duration-300">
          <div className="p-3 bg-white/5 w-fit rounded-xl border border-white/10 mb-4 text-[#F97316]">
            <Droplet className="w-5 h-5 text-[#F97316]" />
          </div>
          <h5 className="font-sans font-bold text-base text-white">Advanced Thermal Loggers</h5>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-light">
            Non-destructive continuous dry index monitoring, scanning under-slab thermal anomalies to prevent hidden mold and concrete fracture.
          </p>
        </div>
      </div>
    </div>
  );
}
