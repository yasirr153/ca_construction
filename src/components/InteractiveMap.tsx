import React, { useState, useEffect, useRef } from 'react';

interface ProjectLocation {
  id: string;
  name: string;
  city: string;
  coordinates: { x: number; y: number }; // Relative percentage coordinates on canvas
  latLon: string;
  status: 'In Development' | 'Completed' | 'Structural Phase' | 'Site Prep';
  cost: string;
  crews: number;
  craneHeight: string;
  concreteCureRate?: string;
  windSpeed: string;
  scope: string;
}

export default function InteractiveMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedLoc, setSelectedLoc] = useState<string>('malibu');
  const [radarPercent, setRadarPercent] = useState(0);

  const locations: ProjectLocation[] = [
    {
      id: 'malibu',
      name: 'The Malibu Horizon Crest Villa',
      city: 'Malibu',
      coordinates: { x: 22, y: 35 },
      latLon: '34.0259° N, 118.7798° W',
      status: 'Structural Phase',
      cost: '$42.5M USD',
      crews: 28,
      craneHeight: '124 FT',
      concreteCureRate: '94% (High-Strength Premium Concrete)',
      windSpeed: '12 MPH WNW',
      scope: 'Luxury oceanfront cantilever residential construct'
    },
    {
      id: 'la',
      name: 'Grand Avenue Commercial Tower',
      city: 'Downtown Los Angeles',
      coordinates: { x: 48, y: 48 },
      latLon: '34.0407° N, 118.2468° W',
      status: 'In Development',
      cost: '$180.0M USD',
      crews: 95,
      craneHeight: '385 FT',
      concreteCureRate: '72% (Foundation base post-tension slab)',
      windSpeed: '6 MPH S',
      scope: '42-story commercial steel truss & retail hub'
    },
    {
      id: 'newport',
      name: 'Orange County Coastal Center',
      city: 'Newport Beach',
      coordinates: { x: 62, y: 70 },
      latLon: '33.6189° N, 117.9298° W',
      status: 'Completed',
      cost: '$85.0M USD',
      crews: 0,
      craneHeight: '0 FT (Dismantled)',
      concreteCureRate: '100% (Cured of all post-tension stresses)',
      windSpeed: '9 MPH W',
      scope: 'Premium mixed-use corporate park/waterfront'
    },
    {
      id: 'sd',
      name: 'San Diego Civil Transit Terminal',
      city: 'San Diego Port',
      coordinates: { x: 80, y: 92 },
      latLon: '32.7157° N, 117.1611° W',
      status: 'Site Prep',
      cost: '$240.0M USD',
      crews: 42,
      craneHeight: '45 FT (Excavation rigs active)',
      windSpeed: '14 MPH NW',
      scope: 'County-wide civic hub and structural seismic restoration'
    },
    {
      id: 'palm',
      name: 'Desert Oasis Wellness Retreat',
      city: 'Palm Springs',
      coordinates: { x: 88, y: 45 },
      latLon: '33.8303° N, 116.5453° W',
      status: 'Structural Phase',
      cost: '$56.0M USD',
      crews: 34,
      craneHeight: '80 FT',
      concreteCureRate: '88%',
      windSpeed: '18 MPH E (Sand alert active)',
      scope: 'Eco-certified thermal concrete design resort'
    }
  ];

  // Radar animation effect
  useEffect(() => {
    let animId: number;
    const animateRadar = () => {
      setRadarPercent((prev) => (prev + 0.015) % 1.0);
      animId = requestAnimationFrame(animateRadar);
    };
    animId = requestAnimationFrame(animateRadar);
    return () => cancelAnimationFrame(animId);
  }, []);

  const currentProject = locations.find((l) => l.id === selectedLoc) || locations[0];

  // Draw Southern California stylistic abstract map on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;

    // Background
    ctx.fillStyle = '#0D0D0D';
    ctx.fillRect(0, 0, w, h);

    // Draw grid coordinate overlay
    ctx.strokeStyle = '#1F1F1F';
    ctx.lineWidth = 0.5;
    const step = 30;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw abstraction of Southern California coastline (elegant vectors)
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    // Start north of Malibu (top left)
    ctx.moveTo(w * 0.02, h * 0.15);
    // Ocean coastline curve leading past Malibu, LA, Orange County, San Diego
    ctx.bezierCurveTo(
      w * 0.15, h * 0.32, // control point 1
      w * 0.40, h * 0.55, // control point 2
      w * 0.72, h * 0.88  // end at San Diego border
    );
    ctx.lineTo(w * 0.85, h * 0.99);
    ctx.stroke();

    // Fill Ocean with darker tone
    ctx.lineTo(0, h);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(74, 74, 74, 0.05)';
    ctx.fill();

    // Draw topographical accent rings (cinematic mapping layer)
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.1)';
    ctx.lineWidth = 1;
    locations.forEach((loc) => {
      const px = (loc.coordinates.x / 100) * w;
      const py = (loc.coordinates.y / 100) * h;

      // Concentric circles representing GPS lock
      ctx.beginPath();
      ctx.arc(px, py, 15, 0, Math.PI * 2);
      ctx.stroke();

      // Sweeping radar if selected
      if (loc.id === selectedLoc) {
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.4)';
        ctx.beginPath();
        ctx.arc(px, py, radarPercent * 45, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(249, 115, 22, 0.05)';
        ctx.beginPath();
        ctx.arc(px, py, radarPercent * 45, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Draw high quality pins and cities name
    locations.forEach((loc) => {
      const px = (loc.coordinates.x / 100) * w;
      const py = (loc.coordinates.y / 100) * h;
      const isSelected = loc.id === selectedLoc;

      // Glow effect for pins
      ctx.shadowColor = isSelected ? '#F97316' : '#C8C8C8';
      ctx.shadowBlur = isSelected ? 8 : 2;

      // Pin center core
      ctx.fillStyle = isSelected ? '#F97316' : '#C8C8C8';
      ctx.beginPath();
      ctx.arc(px, py, isSelected ? 6.5 : 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Reset shadow
      ctx.shadowBlur = 0;

      // Labels shadow backplate
      ctx.fillStyle = 'rgba(13, 13, 13, 0.8)';
      ctx.fillRect(px + 8, py - 18, loc.city.length * 6.2 + 8, 14);

      // Label text
      ctx.fillStyle = isSelected ? '#FFFFFF' : '#C8C8C8';
      ctx.font = isSelected ? 'bold 10px sans-serif' : '9px sans-serif';
      ctx.fillText(loc.city, px + 12, py - 8);
    });

    // Draw a telemetry scale/legend decoration
    ctx.fillStyle = '#4A4A4A';
    ctx.font = '8px JetBrains Mono, monospace';
    ctx.fillText("CAD GEO MAPPING MODEL SW_COORD v9.11", 16, h - 16);
    ctx.fillText("SCALE 1 : 12,500,000", w - 120, h - 16);
  }, [selectedLoc, radarPercent]);

  return (
    <div className="relative w-full h-[550px] bg-[#0D0D0D] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row hover:border-[#F97316]/20 transition-all duration-300">
      {/* Visual Canvas Stage */}
      <div className="relative flex-1 h-[280px] lg:h-full">
        <canvas ref={canvasRef} className="w-full h-full block" />
        
        {/* Interactive buttons layover coordinates to click directly on tablet/mobile */}
        {locations.map((loc) => (
          <button
            key={loc.id}
            onClick={() => setSelectedLoc(loc.id)}
            style={{
              position: 'absolute',
              left: `${loc.coordinates.x}%`,
              top: `${loc.coordinates.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer group focus:outline-none"
            title={loc.name}
          >
            <span className="w-3 h-3 rounded-full bg-transparent group-hover:scale-150 transition-transform duration-200" />
          </button>
        ))}

        {/* GPS coordinate indicator overlay */}
        <div className="absolute top-6 left-6 font-mono text-[10px] text-neutral-400 bg-black/85 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl space-y-1">
          <div>LOCATOR REF: <span className="text-[#F97316] font-semibold">{currentProject.latLon}</span></div>
          <div>STATUS: <span className="text-white font-semibold">{currentProject.status}</span></div>
        </div>
      </div>

      {/* Structured Site Telemetry Control Center */}
      <div className="w-full lg:w-[380px] border-t lg:border-t-0 lg:border-l border-white/10 p-6 flex flex-col justify-between bg-white/[0.01] backdrop-blur-md">
        <div>
          <div className="flex items-center space-x-2 text-[10px] font-mono text-[#F97316] tracking-widest font-bold uppercase mb-2">
            <span className="w-2 h-2 rounded-full bg-[#F97316]" />
            <span>Digital Telemetry Portal</span>
          </div>
          <h3 className="text-xl font-sans font-bold text-white tracking-tight leading-snug">
            SoCal Regional Command
          </h3>
          <p className="text-xs text-neutral-400 mt-2 leading-relaxed font-light">
            Operating from active coastal hubs to inland developments. Select a site location pin below to connect with on-ground digital telemetry and active project parameters.
          </p>

          {/* Quick-Selector Tabs */}
          <div className="grid grid-cols-2 gap-2 mt-5">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setSelectedLoc(loc.id)}
                className={`py-2 px-3 rounded-xl text-left truncate transition cursor-pointer ${
                  selectedLoc === loc.id
                    ? 'bg-white/5 text-white border border-[#F97316]/40'
                    : 'bg-transparent text-neutral-400 border border-white/10 hover:border-white/20'
                }`}
              >
                <div className="text-[10px] font-mono text-neutral-500 font-semibold uppercase">{loc.city}</div>
                <div className="text-xs font-semibold mt-0.5 truncate">{loc.name}</div>
              </button>
            ))}
          </div>

          {/* Site stats overlay */}
          <div className="border border-white/10 bg-white/5 rounded-2xl p-4 mt-5 space-y-3">
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">PROJECT VALUE</span>
              <span className="text-xs font-bold text-white font-mono">{currentProject.cost}</span>
            </div>
            
            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">ACTIVE FIELD UNION CREW</span>
              <span className="text-xs font-semibold text-[#F97316] flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] inline-block animate-ping" />
                <span>{currentProject.crews} Specialists</span>
              </span>
            </div>

            <div className="flex justify-between items-center border-b border-white/10 pb-2">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">CRANE ELEVATION</span>
              <span className="text-xs text-neutral-200 font-mono">{currentProject.craneHeight}</span>
            </div>

            {currentProject.concreteCureRate && (
              <div className="flex justify-between items-center border-b border-white/10 pb-2">
                <span className="text-[10px] font-mono text-neutral-500 uppercase">SLAB STRUCTURAL CURE</span>
                <span className="text-xs text-neutral-200 mt-0.5 font-semibold text-white font-light">{currentProject.concreteCureRate}</span>
              </div>
            )}

            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">WIND LOADS</span>
              <span className="text-xs text-neutral-200 font-mono">{currentProject.windSpeed}</span>
            </div>
          </div>
        </div>

        {/* Safety log and direct contact */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="space-y-0.5">
            <div className="text-[9px] font-mono text-neutral-500 uppercase font-semibold">SITE COMPLIANCE STATUS</div>
            <div className="text-xs text-green-500 font-bold flex items-center space-x-1">
              <span>● SECURE (OSHA 100% PASS)</span>
            </div>
          </div>
          <a
            href="#contact"
            className="px-4 py-2 bg-[#0D0D0D] border border-white/10 hover:border-[#F97316]/50 hover:bg-white/5 text-white font-sans text-xs rounded-xl tracking-wide transition font-semibold"
          >
            Dispatch Log
          </a>
        </div>
      </div>
    </div>
  );
}
