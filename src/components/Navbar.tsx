import React from 'react';
import { Search } from 'lucide-react';

export default function Navbar({ onSearchClick }: { onSearchClick: () => void }) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-20 flex items-center justify-between px-12 z-50 glass transition-all bg-[#050505]/40 backdrop-blur-xl">
      <div className="flex items-center gap-10">
        <span className="text-brand-red text-2xl font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
          CINEQUEST
        </span>
        <div className="hidden md:flex gap-8 text-sm font-bold text-white/50">
          <span className="text-white cursor-pointer relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-red scale-x-100 transition-transform origin-left"></span>
          </span>
          <span className="hover:text-white cursor-pointer transition-colors">Movies</span>
          <span className="hover:text-white cursor-pointer transition-colors">TV Shows</span>
          <span className="hover:text-white cursor-pointer transition-colors">Originals</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div 
          onClick={onSearchClick}
          className="glass px-4 py-2 rounded-xl flex items-center gap-3 w-64 cursor-pointer hover:bg-white/10 transition-all group border-white/5 hover:border-white/20"
        >
          <Search size={16} className="text-white/40 group-hover:text-white transition-colors" />
          <span className="text-xs text-white/40 group-hover:text-white/60">Search titles, actors...</span>
        </div>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-red to-orange-500 border border-white/20 shadow-lg glow cursor-pointer hover:scale-105 transition-transform" title="Profile"></div>
      </div>
    </nav>
  );
}
