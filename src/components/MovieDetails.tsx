import React from 'react';
import { X, Play, Plus, Check, Star, Clock, Calendar, Download, Share2 } from 'lucide-react';
import { Movie } from '../types.ts';
import { motion } from 'motion/react';

interface MovieDetailsProps {
  movie: Movie;
  onClose: () => void;
  onWatchlist: (id: string) => void;
  inWatchlist: boolean;
}

export default function MovieDetails({ movie, onClose, onWatchlist, inWatchlist }: MovieDetailsProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[110] flex items-center justify-center p-6 md:p-12 overflow-y-auto bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl bg-[#0a0a0a] rounded-3xl overflow-hidden shadow-2xl border border-white/10"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-3 rounded-full glass hover:bg-white/10 transition-all text-white/50 hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-video md:aspect-auto">
            <img 
              src={movie.backdrop} 
              alt={movie.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent md:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 rounded-full glass flex items-center justify-center pl-2 hover:scale-110 active:scale-95 transition-all text-white glow">
                <Play fill="white" size={32} />
              </button>
            </div>
          </div>

          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-brand-red font-black text-xs tracking-widest uppercase">Special Feature</span>
              <div className="flex text-yellow-500 gap-1">
                <Star fill="currentColor" size={14} />
                <span className="text-white font-bold text-xs">{movie.rating}</span>
              </div>
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-tight">
              {movie.title}
            </h2>

            <div className="flex flex-wrap items-center gap-6 mb-8 text-white/50 text-sm font-bold">
              <div className="flex items-center gap-2">
                <Calendar size={16} /> <span>{movie.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} /> <span>{movie.duration}</span>
              </div>
              <div className="px-2 py-0.5 border border-white/20 rounded text-[10px] uppercase tracking-widest text-white/60">
                4K Ultra HD
              </div>
            </div>

            <p className="text-white/70 text-lg leading-relaxed mb-10 font-medium italic">
              "{movie.synopsis}"
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button className="flex-1 bg-white text-black py-4 rounded-xl font-black text-sm flex items-center justify-center gap-3 hover:bg-white/90 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg">
                <Play fill="black" size={18} /> WATCH NOW
              </button>
              <button 
                onClick={() => onWatchlist(movie.id)}
                className={`p-4 rounded-xl glass transition-all hover:scale-105 active:scale-95 ${inWatchlist ? 'text-brand-red border-brand-red/50' : 'hover:bg-white/10'}`}
                title={inWatchlist ? "Remove from watchlist" : "Add to watchlist"}
              >
                {inWatchlist ? <Check size={24} /> : <Plus size={24} />}
              </button>
              <button className="p-4 rounded-xl glass hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-white/50 hover:text-white">
                <Share2 size={24} />
              </button>
              <button className="p-4 rounded-xl glass hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-white/50 hover:text-white">
                <Download size={24} />
              </button>
            </div>

            <div className="mt-10 pt-10 border-t border-white/5 grid grid-cols-2 gap-8">
              <div>
                <span className="block text-[10px] font-black text-white/20 tracking-widest uppercase mb-2">Category</span>
                <span className="text-sm font-bold text-white/60">{movie.genre}</span>
              </div>
              <div>
                <span className="block text-[10px] font-black text-white/20 tracking-widest uppercase mb-2">Audio</span>
                <span className="text-sm font-bold text-white/60">English, Spanish, Hindi</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
