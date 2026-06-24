import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export default function StatCounters() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Intersection observer to trigger counters animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Ambient Concrete Dust Particles Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];
    const maxParticles = 60;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -Math.random() * 0.5 - 0.1, // Floating upwards gently
        size: Math.random() * 2.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Floating dust particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }

        ctx.fillStyle = `rgba(200, 200, 200, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtle abstract horizontal lines representing layers of concrete laying
      ctx.strokeStyle = 'rgba(74, 74, 74, 0.05)';
      ctx.lineWidth = 1;
      for (let i = 50; i < canvas.height; i += 80) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative bg-[#0D0D0D] border-y border-white/10 overflow-hidden py-16 md:py-24"
    >
      {/* Interactive Concrete Particle Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none" 
      />

      <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 z-10">
        
        {/* Milestone 1: Experience */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col items-center text-center space-y-3"
        >
          <div className="font-mono text-[9px] text-[#F97316] uppercase tracking-[0.3em] font-bold">
            ESTABLISHED 1990
          </div>
          <div className="text-5xl md:text-6xl font-black font-sans text-white tracking-tighter flex items-baseline justify-center">
            <Counter value={35} trigger={inView} />
            <span className="text-[#F97316] ml-0.5">+</span>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8C8C8]">
            Years Experience
          </div>
          <p className="text-xs text-neutral-400 max-w-xs leading-relaxed font-light">
            Delivering multimillion-dollar premium constructs throughout Southern California for three and a half decades.
          </p>
        </motion.div>

        {/* Milestone 2: Completed Projects */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center text-center space-y-3 border-y md:border-y-0 md:border-x border-white/10 py-8 md:py-0"
        >
          <div className="font-mono text-[9px] text-[#F97316] uppercase tracking-[0.3em] font-bold">
            SOCAL FOOTPRINT
          </div>
          <div className="text-5xl md:text-6xl font-black font-sans text-white tracking-tighter flex items-baseline justify-center">
            <Counter value={1250} trigger={inView} steps={25} />
            <span className="text-[#F97316] ml-0.5">+</span>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8C8C8]">
            Projects Completed
          </div>
          <p className="text-xs text-neutral-400 max-w-xs leading-relaxed font-light">
            Leading high-rise commercial structures, elite residential masterworks, and critical seismic restoration.
          </p>
        </motion.div>

        {/* Milestone 3: 24/7 Operations */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col items-center text-center space-y-3"
        >
          <div className="font-mono text-[9px] text-[#F97316] uppercase tracking-[0.3em] font-bold flex items-center space-x-2 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] animate-ping inline-block" />
            <span>DISPATCH CENTER</span>
          </div>
          <div className="text-5xl md:text-6xl font-black font-sans text-white tracking-tighter flex items-baseline justify-center">
            <span className="text-[#F97316] text-3xl font-mono mr-1">24/7</span>
            <span>RESTORE</span>
          </div>
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#C8C8C8]">
            Managed Recovery Capital
          </div>
          <p className="text-xs text-neutral-400 max-w-xs leading-relaxed font-light">
            Certified insurance-integrated response teams deployed within 45 minutes for smoke, fire, and water mitigation.
          </p>
        </motion.div>

      </div>
    </div>
  );
}

// Micro Counter Sub-component to increment numbers on scroll in-view
function Counter({ value, trigger, steps = 15 }: { value: number; trigger: boolean; steps?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let current = 0;
    const increment = value / steps;
    const interval = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(interval);
      } else {
        setCount(Math.ceil(current));
      }
    }, 45); // increment over a short period

    return () => clearInterval(interval);
  }, [trigger, value, steps]);

  return <span>{count.toLocaleString()}</span>;
}
