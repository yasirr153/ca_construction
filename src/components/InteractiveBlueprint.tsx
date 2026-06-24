import React, { useRef, useEffect, useState } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Edge {
  a: number; // index of starting point
  b: number; // index of ending point
  color?: string; // custom rendering style color
}

interface Model3D {
  points: Point3D[];
  edges: Edge[];
  name: string;
}

export default function InteractiveBlueprint() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activePreset, setActivePreset] = useState<'commercial' | 'residential' | 'restoration'>('commercial');
  const [assemblyProgress, setAssemblyProgress] = useState(0.85);
  const [isAssembling, setIsAssembling] = useState(true);
  const [rotation, setRotation] = useState<Point3D>({ x: -0.3, y: 0.6, z: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1.1);

  // Define 3D wireframe models
  const presets: Record<'commercial' | 'residential' | 'restoration', Model3D> = {
    commercial: {
      name: "LA Commercial Tower Project #190B",
      points: [
        // Foundation & Ground
        { x: -100, y: 120, z: -100 }, // 0
        { x: 100, y: 120, z: -100 },  // 1
        { x: 100, y: 120, z: 100 },   // 2
        { x: -100, y: 120, z: 100 },  // 3

        // Floor 1
        { x: -90, y: 40, z: -90 },    // 4
        { x: 90, y: 40, z: -90 },     // 5
        { x: 90, y: 40, z: 90 },      // 6
        { x: -90, y: 40, z: 90 },     // 7

        // Floor 2
        { x: -90, y: -40, z: -90 },   // 8
        { x: 90, y: -40, z: -90 },    // 9
        { x: 90, y: -40, z: 90 },     // 10
        { x: -90, y: -40, z: 90 },    // 11

        // Roof / Spire peak
        { x: -60, y: -120, z: -60 },  // 12
        { x: 60, y: -120, z: -60 },   // 13
        { x: 60, y: -120, z: 60 },    // 14
        { x: -60, y: -120, z: 60 },   // 15

        // Spire Tip
        { x: 0, y: -180, z: 0 },      // 16
      ],
      edges: [
        // Ground Ring
        { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 },
        // Floor 1 Ring
        { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 },
        // Floor 2 Ring
        { a: 8, b: 9 }, { a: 9, b: 10 }, { a: 10, b: 11 }, { a: 11, b: 8 },
        // Roof Ring
        { a: 12, b: 13 }, { a: 13, b: 14 }, { a: 14, b: 15 }, { a: 15, b: 12 },

        // Vertical columns
        { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 },
        { a: 4, b: 8 }, { a: 5, b: 9 }, { a: 6, b: 10 }, { a: 7, b: 11 },
        { a: 8, b: 12 }, { a: 9, b: 13 }, { a: 10, b: 14 }, { a: 11, b: 15 },

        // Diagonal bracing (Structural engineering flair)
        { a: 4, b: 9, color: '#F97316' }, { a: 5, b: 8, color: '#F97316' },
        { a: 6, b: 11, color: '#F97316' }, { a: 7, b: 10, color: '#F97316' },
        { a: 8, b: 13, color: '#F97316' }, { a: 9, b: 12, color: '#F97316' },
        { a: 10, b: 15, color: '#F97316' }, { a: 11, b: 14, color: '#F97316' },

        // Spire connectors
        { a: 12, b: 16 }, { a: 13, b: 16 }, { a: 14, b: 16 }, { a: 15, b: 16 },
      ]
    },
    residential: {
      name: "Malibu Luxury Villa Project #044C",
      points: [
        // Lower Level (Ground)
        { x: -140, y: 100, z: -80 },    // 0
        { x: 140, y: 100, z: -80 },     // 1
        { x: 140, y: 100, z: 80 },      // 2
        { x: -140, y: 100, z: 80 },     // 3

        // Middle deck
        { x: -140, y: 20, z: -80 },     // 4
        { x: 140, y: 20, z: -80 },      // 5
        { x: 140, y: 20, z: 80 },       // 6
        { x: -140, y: 20, z: 80 },      // 7

        // Infinite pool cantilevers / High-end glass decks
        { x: 40, y: 20, z: 120 },       // 8 (Pool far right out)
        { x: 140, y: 20, z: 120 },      // 9 (Pool edge out)

        // Upper Penthouse floor
        { x: -80, y: -60, z: -60 },     // 10
        { x: 80, y: -60, z: -60 },      // 11
        { x: 80, y: -60, z: 60 },       // 12
        { x: -80, y: -60, z: 60 },      // 13

        // Floating sun roof overhang
        { x: -100, y: -80, z: -70 },    // 14
        { x: 100, y: -80, z: -70 },     // 15
        { x: 100, y: -80, z: 80 },      // 16
        { x: -100, y: -80, z: 80 },     // 17
      ],
      edges: [
        // Lower footprint
        { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 },
        // Middle floor footprint
        { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 },
        // Middle columns
        { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 },

        // Pool cantilever deck (Sleek engineering detail shown in orange)
        { a: 6, b: 9, color: '#F97316' }, { a: 9, b: 8, color: '#F97316' }, { a: 8, b: 2, color: '#F97316' },

        // Upper floor framing
        { a: 10, b: 11 }, { a: 11, b: 12 }, { a: 12, b: 13 }, { a: 13, b: 10 },
        // Upper floor vertical support structure
        { a: 4, b: 10 }, { a: 5, b: 11 }, { a: 6, b: 12 }, { a: 7, b: 13 },

        // Roof overhang
        { a: 14, b: 15 }, { a: 15, b: 16 }, { a: 16, b: 17 }, { a: 17, b: 14 },
        { a: 10, b: 14 }, { a: 11, b: 15 }, { a: 12, b: 16 }, { a: 13, b: 17 },
      ]
    },
    restoration: {
      name: "SoCal Civil Restoration Complex #505R",
      points: [
        // Ground footprint
        { x: -110, y: 110, z: -110 },   // 0
        { x: 110, y: 110, z: -110 },    // 1
        { x: 110, y: 110, z: 110 },     // 2
        { x: -110, y: 110, z: 110 },    // 3

        // Damaged collapsing floor
        { x: -100, y: 30, z: -100 },    // 4
        { x: 100, y: 10, z: -100 },     // 5 (Skewed due to theoretical historical shift)
        { x: 100, y: 25, z: 100 },      // 6
        { x: -110, y: -5, z: 110 },     // 7 (Heavily elevated stress fracture point)

        // Restoration structural scaffolding cage (Sleek Orange Truss system)
        { x: -130, y: 110, z: -130 },   // 8 (Scaffolding bases)
        { x: 130, y: 110, z: -130 },    // 9
        { x: 130, y: 110, z: 130 },     // 10
        { x: -130, y: 110, z: 130 },    // 11

        { x: -130, y: -80, z: -130 },   // 12 (Scaffolding peaks)
        { x: 130, y: -80, z: -130 },    // 13
        { x: 130, y: -80, z: 130 },     // 14
        { x: -130, y: -80, z: 130 },    // 15
      ],
      edges: [
        // Damaged original frame (steel silver/gray color)
        { a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 0 },
        { a: 4, b: 5 }, { a: 5, b: 6 }, { a: 6, b: 7 }, { a: 7, b: 4 },
        { a: 0, b: 4 }, { a: 1, b: 5 }, { a: 2, b: 6 }, { a: 3, b: 7 },

        // External structural shoring system
        { a: 8, b: 9, color: '#C8C8C8' }, { a: 9, b: 10, color: '#C8C8C8' }, { a: 10, b: 11, color: '#C8C8C8' }, { a: 11, b: 8, color: '#C8C8C8' },
        { a: 12, b: 13, color: '#F97316' }, { a: 13, b: 14, color: '#F97316' }, { a: 14, b: 15, color: '#F97316' }, { a: 15, b: 12, color: '#F97316' },

        // Vertical safety steel shores
        { a: 8, b: 12, color: '#F97316' }, { a: 9, b: 13, color: '#F97316' }, { a: 10, b: 14, color: '#F97316' }, { a: 11, b: 15, color: '#F97316' },

        // Braced support crossbeams holding the load!
        { a: 4, b: 12, color: '#F97316' }, { a: 5, b: 13, color: '#F97316' },
        { a: 6, b: 14, color: '#F97316' }, { a: 7, b: 15, color: '#F97316' },
      ]
    }
  };

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotation(prev => ({
      x: prev.x + dy * 0.007,
      y: prev.y + dx * 0.007,
      z: prev.z
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Automated gentle rotation during passive view
  useEffect(() => {
    if (isDragging) return;
    let animId: number;
    const rotateGentle = () => {
      setRotation(prev => ({
        ...prev,
        y: prev.y + 0.002 // Auto-rotating Y-axis slightly
      }));
      animId = requestAnimationFrame(rotateGentle);
    };
    animId = requestAnimationFrame(rotateGentle);
    return () => cancelAnimationFrame(animId);
  }, [isDragging]);

  // Assembly effect
  useEffect(() => {
    if (!isAssembling) return;
    let animId: number;
    let dir = 0.008;
    const animatePercent = () => {
      setAssemblyProgress(prev => {
        let next = prev + dir;
        if (next >= 1.0) {
          next = 1.0;
          dir = -0.002; // slow retracting
        } else if (next <= 0.15) {
          next = 0.15;
          dir = 0.008; // assemble speed
        }
        return next;
      });
      animId = requestAnimationFrame(animatePercent);
    };
    animId = requestAnimationFrame(animatePercent);
    return () => cancelAnimationFrame(animId);
  }, [isAssembling]);

  // Custom 3D Projection Canvas Render Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI display
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    // Load active model dataset
    const model = presets[activePreset];

    // Clear background
    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, w, h);

    // Draw dynamic tech-grid/blueprint floor lines
    ctx.strokeStyle = 'rgba(74, 74, 74, 0.15)';
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < w; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Concentric blueprint circles indicating scanner radar
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.05)';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 100, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 180, 0, Math.PI * 2);
    ctx.stroke();

    // 3D rotation projection helper
    const rx = rotation.x;
    const ry = rotation.y;

    const projected: Point3D[] = model.points.map(pt => {
      // 1. Rotate Y (yaw)
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = pt.x * cosY - pt.z * sinY;
      const z1 = pt.x * sinY + pt.z * cosY;

      // 2. Rotate X (pitch)
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = pt.y * cosX - z1 * sinX;
      const z2 = pt.y * sinX + z1 * cosX;

      // 3. Simple perspective scaling & transform to screen center
      const distance = 400;
      const factor = (distance / (distance + z2)) * scale;
      const screenX = w / 2 + x1 * factor;
      const screenY = h / 2 + y2 * factor;

      return { x: screenX, y: screenY, z: z2 };
    });

    // Draw Ground Grid Floor in 3D
    ctx.strokeStyle = 'rgba(200, 200, 200, 0.08)';
    ctx.beginPath();
    for (let i = -150; i <= 150; i += 50) {
      // Draw grid lines along X
      let p1 = rotateAndProject(i, 120, -150, rx, ry, w, h, scale);
      let p2 = rotateAndProject(i, 120, 150, rx, ry, w, h, scale);
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);

      // Draw grid lines along Z
      let p3 = rotateAndProject(-150, 120, i, rx, ry, w, h, scale);
      let p4 = rotateAndProject(150, 120, i, rx, ry, w, h, scale);
      ctx.moveTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
    }
    ctx.stroke();

    // Draw edges
    model.edges.forEach(edge => {
      // Don't draw points outside the assembly progress frame to represent rendering state
      const ptA = model.points[edge.a];
      const ptB = model.points[edge.b];
      const heightThreshold = 120 - assemblyProgress * 300; // Assemble bottom-to-top

      if (ptA.y < heightThreshold && ptB.y < heightThreshold) return;

      const pA = projected[edge.a];
      const pB = projected[edge.b];

      // Dynamic color styling
      if (edge.color) {
        ctx.strokeStyle = edge.color;
        ctx.lineWidth = 2.5;
        ctx.shadowColor = edge.color;
        ctx.shadowBlur = 4;
      } else {
        ctx.strokeStyle = 'rgba(200, 200, 200, 0.65)';
        ctx.lineWidth = 1.25;
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    });

    // Draw vertex blueprint node dots & coordinates text
    projected.forEach((p, idx) => {
      const orig = model.points[idx];
      const heightThreshold = 120 - assemblyProgress * 300;
      if (orig.y < heightThreshold) return;

      // Blueprint dot
      ctx.fillStyle = idx % 3 === 0 ? '#F97316' : '#C8C8C8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, idx % 3 === 0 ? 3.5 : 2, 0, Math.PI * 2);
      ctx.fill();

      // Display technical node label (only for selected points to reduce clutter)
      if (idx % 4 === 0) {
        ctx.fillStyle = 'rgba(200, 200, 200, 0.45)';
        ctx.font = '9px JetBrains Mono, monospace';
        ctx.fillText(`N0${idx} [${orig.x}, ${orig.y}, ${orig.z}]`, p.x + 8, p.y - 4);
      }
    });

    // UI overlays on the canvas
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '11px JetBrains Mono, monospace';
    ctx.fillText("CAD PERSPECTIVE: ACTIVE ORBIT ENGINE", 24, 30);

    // Draw an Orange Radar line sweeping vertically
    const radarY = h / 2 + Math.sin(Date.now() / 600) * (h / 3);
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.12)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, radarY);
    ctx.lineTo(w - 20, radarY);
    ctx.stroke();

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [activePreset, rotation, assemblyProgress, scale]);

  return (
    <div className="relative w-full h-[500px] bg-[#0D0D0D] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row hover:border-[#F97316]/20 transition-all duration-300">
      {/* 3D Blueprint Interactive Stage */}
      <div 
        className="relative flex-1 h-3/4 md:h-full cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
      >
        <canvas 
          ref={canvasRef} 
          className="w-full h-full block"
        />
        
        {/* Apple-style floating model controls */}
        <div className="absolute top-6 right-6 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          <button 
            onClick={() => setScale(prev => Math.min(prev + 0.1, 1.8))}
            className="text-white hover:text-[#F97316] text-xs font-mono font-bold w-6 h-6 flex items-center justify-center transition"
            title="Zoom In"
          >
            +
          </button>
          <span className="w-px h-3 bg-white/10" />
          <button 
            onClick={() => setScale(prev => Math.max(prev - 0.1, 0.6))}
            className="text-white hover:text-[#F97316] text-xs font-mono font-bold w-6 h-6 flex items-center justify-center transition"
            title="Zoom Out"
          >
            -
          </button>
          <span className="w-px h-3 bg-white/10" />
          <button 
            onClick={() => setRotation({ x: -0.3, y: 0.6, z: 0 })}
            className="text-neutral-400 hover:text-white text-[10px] font-mono px-1 transition"
          >
            RESET
          </button>
        </div>

        {/* Dynamic bottom telemetry */}
        <div className="absolute bottom-6 left-6 font-mono text-[10px] text-[#C8C8C8] pointer-events-none space-y-1">
          <div>MODEL: <span className="text-[#F97316] font-bold">{presets[activePreset].name}</span></div>
          <div>YAW: {rotation.y.toFixed(2)} rad | PITCH: {rotation.x.toFixed(2)} rad</div>
          <div className="flex items-center space-x-2">
            <span>SCAN RATE: 120Hz</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F97316] animate-pulse" />
          </div>
        </div>
      </div>

      {/* Cybernetic sidebar details */}
      <div className="w-full md:w-80 border-t md:border-t-0 md:border-l border-white/10 p-6 flex flex-col justify-between bg-black/40 backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-[#F97316]" />
            <span>Interactive 3D Hub</span>
          </div>
          <h3 className="text-xl font-sans font-bold text-white tracking-tight leading-snug">
            Shoring &amp; Truss CAD Sandbox
          </h3>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-light">
            Rotate the vector matrix with your mouse to view construction grids real-time. Feel the precision engineered load limits of our major portfolio landmarks.
          </p>

          {/* Preset Buttons */}
          <div className="space-y-2 mt-6">
            {(['commercial', 'residential', 'restoration'] as const).map((preset) => (
              <button
                key={preset}
                onClick={() => {
                  setActivePreset(preset);
                  setAssemblyProgress(0.15); // restart assembly visual on switch
                }}
                className={`w-full text-left px-4 py-3 rounded-xl border font-sans text-xs flex items-center justify-between transition-all ${
                  activePreset === preset
                    ? 'bg-[#F97316]/10 text-white border-[#F97316] shadow-lg shadow-[#F97316]/5'
                    : 'bg-white/5 text-neutral-400 border-white/10 hover:border-[#F97316]/50'
                }`}
              >
                <div>
                  <div className="font-semibold capitalize">{preset} Project</div>
                  <div className="text-[10px] text-neutral-500 font-mono mt-0.5">
                    {preset === 'commercial' && 'High-rise steel shear framework'}
                    {preset === 'residential' && 'Malibu glass cantilever deck'}
                    {preset === 'restoration' && 'Underpinning emergency shores'}
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${activePreset === preset ? 'bg-[#F97316]' : 'bg-white/10'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Assembly Controls & Scanner indicators */}
        <div className="space-y-4 mt-6">
          <div className="space-y-1">
            <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
              <span>BLUEPRINT ASSEMBLY PROGRESS</span>
              <span className="text-[#F97316] font-semibold">{(assemblyProgress * 100).toFixed(0)}%</span>
            </div>
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#F97316] transition-all duration-300" 
                style={{ width: `${assemblyProgress * 100}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setIsAssembling(!isAssembling)}
            className="w-full py-3 border border-white/20 hover:border-white hover:bg-white hover:text-black text-white font-sans font-bold text-[10px] tracking-widest uppercase rounded-xl transition shadow"
          >
            {isAssembling ? 'Pause Auto-Assembly' : 'Resume Auto-Assembly'}
          </button>
        </div>
      </div>
    </div>
  );
}

// Projection helper function outside hook to avoid re-allocation
function rotateAndProject(
  x: number, y: number, z: number, 
  rx: number, ry: number, 
  width: number, height: number, 
  scale: number
): { x: number; y: number } {
  // Rotate Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  // Rotate X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const distance = 400;
  const factor = (distance / (distance + z2)) * scale;
  return {
    x: width / 2 + x1 * factor,
    y: height / 2 + y2 * factor
  };
}
