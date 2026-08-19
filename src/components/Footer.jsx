import React from 'react';
import { Code2, ArrowUp, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-darkBg border-t border-darkBorder/60 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electricBlue to-vibrantOrange p-[1px]">
              <div className="w-full h-full bg-darkBg rounded-[7px] flex items-center justify-center">
                <Code2 className="w-4 h-4 text-electricBlue" />
              </div>
            </div>
            <span className="font-bold text-base tracking-tight font-mono text-white">
              Swapnil <span className="text-electricBlue font-extrabold">&lt;/&gt;</span>
            </span>
          </div>

          {/* Copyright & Tagline */}
          <div className="text-xs text-slate-400 font-mono text-center flex items-center gap-1">
            <span>© {new Date().getFullYear()} Swapnil. Senior Software Engineer. Built with Precision & Care.</span>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-darkSurface border border-darkBorder text-slate-400 hover:text-white hover:border-electricBlue transition-all shadow-glow-blue cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 text-electricBlue" />
          </button>

        </div>
      </div>
    </footer>
  );
}
