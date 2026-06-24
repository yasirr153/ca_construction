import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Menu, X, Phone, Hammer, ChevronRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Interactive CAD', href: '#blueprint' },
    { label: 'Capabilities', href: '#services' },
    { label: 'Masterworks', href: '#projects' },
    { label: 'The Process', href: '#process' },
    { label: 'Restoration 24/7', href: '#restoration' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#0D0D0D]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          
          {/* Logo Brand in Artistic Flair Style */}
          <a href="#home" className="flex items-baseline space-x-2">
            <span className="text-2xl font-black tracking-tighter text-white">CA</span>
            <span className="text-xl sm:text-2xl font-light tracking-[0.3em] text-[#F97316]">CONSTRUCTION</span>
          </a>

          {/* Nav links (Desktop) using sleek theme styling */}
          <nav className="hidden md:flex items-center space-x-8 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C8C8C8]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#F97316] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Emergency Booking hotline / CTAs with theme styled buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            <a 
              href="tel:18005550190"
              className="flex items-center space-x-2 text-[10px] font-mono font-bold text-[#F97316] bg-[#F97316]/5 hover:bg-[#F97316]/10 border border-[#F97316]/25 px-4 py-2 transition tracking-wider uppercase"
            >
              <Phone className="w-3 h-3 animate-pulse text-[#F97316]" />
              <span>1-800-SOCAL-BUILD</span>
            </a>

            <a
              href="#contact"
              className="border border-white/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-white hover:bg-white hover:text-black transition-colors duration-300"
            >
              Request Bid
            </a>
          </div>

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-xl transition"
          >
            <Menu className="w-6 h-6" />
          </button>

        </div>
      </header>

      {/* Mobile navigation side slider drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Slider container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 right-0 bottom-0 w-[280px] bg-neutral-950 border-l border-neutral-900 p-6 flex flex-col justify-between"
            >
              <div className="space-y-8">
                {/* Close Drawer Button */}
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[9px] text-neutral-500">NAVIGATION MENU</span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1.5 text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Nav Links links */}
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-sans font-bold text-neutral-300 hover:text-orange-500 py-2 border-b border-neutral-900 flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-orange-500/50" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="space-y-4 pt-6 border-t border-neutral-900">
                <a
                  href="tel:18005550190"
                  className="flex items-center justify-center space-x-2 py-3 bg-orange-500/10 border border-orange-500/20 rounded-xl text-orange-500 font-mono text-xs font-bold w-full"
                >
                  <Phone className="w-4 h-4" />
                  <span>1-800-SOCAL-BUILD</span>
                </a>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-3 bg-white text-neutral-950 font-sans font-bold text-xs rounded-xl w-full"
                >
                  Request Bid Proposal
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
