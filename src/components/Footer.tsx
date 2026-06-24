import React from 'react';
import { Hammer, ShieldCheck, Mail, Phone, Calendar } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0D0D0D] border-t border-white/10 pt-16 pb-8 text-neutral-500 font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 border-b border-white/10 pb-12">
        
        {/* Col 1: Corporate Brand */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="relative w-8 h-8 rounded-lg bg-[#F97316] flex items-center justify-center text-black font-sans font-bold">
              CA
            </div>
            <div>
              <span className="font-sans font-black text-white text-sm tracking-widest block leading-none">CA CONSTRUCTION</span>
              <span className="font-mono text-[8px] text-neutral-500 uppercase tracking-widest mt-0.5 block">ESTABLISHED 1990</span>
            </div>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            Multi-million dollar Southern California general contracting firm specializing in coastal luxury cantilevers, commercial towers, and priority civil disaster restoration.
          </p>
          <div className="font-mono text-[9px] uppercase tracking-wide space-y-1">
            <div>CSLB LICENSE: <span className="text-white font-semibold">#588921</span></div>
            <div className="text-green-500 font-semibold flex items-center space-x-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
              <span>OSHA VPP SHIELD COMPLIANT</span>
            </div>
          </div>
        </div>

        {/* Col 2: Services directories */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold font-mono text-white uppercase tracking-widest">Sectors</h5>
          <ul className="space-y-2 text-xs text-neutral-400 font-light">
            <li><a href="#services" className="hover:text-[#F97316] transition">Multi-Story Commercial Towers</a></li>
            <li><a href="#services" className="hover:text-[#F97316] transition">Malibu Cantilever Residences</a></li>
            <li><a href="#services" className="hover:text-[#F97316] transition">Water Extraction & Fire Rebuilds</a></li>
            <li><a href="#services" className="hover:text-[#F97316] transition">Seismic Rehabilitation & Shoring</a></li>
          </ul>
        </div>

        {/* Col 3: SoCal Area Grid Coverage */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold font-mono text-white uppercase tracking-widest">Regional Depots</h5>
          <ul className="space-y-2 text-xs text-neutral-400 font-mono text-[10px] font-light">
            <div>• Greater Los Angeles Hub</div>
            <div>• Orange County Coastal Depot</div>
            <div>• San Diego Marine Terminal</div>
            <div>• Palm Springs Inland Operations</div>
          </ul>
        </div>

        {/* Col 4: Rapid Dispatches */}
        <div className="space-y-4">
          <h5 className="text-xs font-bold font-mono text-[#F97316] uppercase tracking-widest">Emergency Dispatch</h5>
          <p className="text-xs text-neutral-400 leading-relaxed font-light">
            Dedicated team standing by for high-integrity claim estimating and structural shoring. Deployed in under 45 minutes of incident logger timestamp.
          </p>
          <a
            href="tel:18005550190"
            className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-white bg-[#0D0D0D] border border-white/10 px-4 py-2 rounded-xl hover:border-[#F97316]/50 hover:bg-white/5 transition w-full justify-center"
          >
            <Phone className="w-4 h-4 text-[#F97316]" />
            <span>1-800-SOCAL-BUILD</span>
          </a>
        </div>

      </div>

      {/* Under copyright bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-neutral-600">
        <div>
          © {new Date().getFullYear()} CA CONSTRUCTION CORP. ALL RIGHTS RESERVED. SOUTHERN CALIFORNIA GENERAL CONTRACTOR.
        </div>
        <div className="flex space-x-4">
          <span>TERMS OF ENGEDEMENT</span>
          <span>•</span>
          <span>UNION CERTIFICATION</span>
          <span>•</span>
          <span>CAD DATA INTEGRITY</span>
        </div>
      </div>
    </footer>
  );
}
