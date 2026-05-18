import React from 'react';
import { Play, Plus, Star, Check } from 'lucide-react';
import { Movie } from '../types.ts';
import { motion } from 'motion/react';

interface HeroProps {
  movie?: Movie;
  onMovieClick: (movie: Movie) => void;
  onWatchlist: (id: string) => void;
  inWatchlist: boolean;
}

export default function Hero({ movie, onMovieClick, onWatchlist, inWatchlist }: HeroProps) {
  if (!movie) return <div className="h-[70vh] w-full skeleton" />;

  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={movie.backdrop} 
          alt={movie.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>
      
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full flex flex-col justify-end px-12 pb-24 w-full md:w-2/3 lg:w-1/2"
      >
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-brand-red px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest uppercase shadow-lg glow">
            Trending Now
          </span>
          <span className="text-white/60 text-sm font-medium tracking-wide uppercase">
            {movie.genre}
          </span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter leading-none">
          {movie.title.toUpperCase()}
        </h1>
        
        <p className="text-lg text-white/70 leading-relaxed mb-10 max-w-xl font-medium">
          {movie.synopsis}
        </p>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onMovieClick(movie)}
            className="group bg-white text-black px-10 py-4 rounded-xl font-black text-sm flex items-center gap-3 hover:bg-white/90 transition-all hover:scale-105 active:scale-95 shadow-xl"
          >
            <Play fill="black" size={18} />
            WATCH NOW
          </button>
          
          <button 
            onClick={() => onWatchlist(movie.id)}
            className={`glass px-8 py-4 rounded-xl font-bold text-sm flex items-center gap-3 transition-all hover:scale-105 active:scale-95 ${inWatchlist ? 'text-brand-red border-brand-red/50 bg-brand-red/10' : 'hover:bg-white/10'}`}
          >
            {inWatchlist ? <Check size={18} /> : <Plus size={18} />}
            {inWatchlist ? 'IN WATCHLIST' : 'WATCHLIST'}
          </button>
          
          <div className="ml-8 flex items-center gap-3">
            <div className="flex text-yellow-500 bg-yellow-500/10 p-1.5 rounded-lg border border-yellow-500/20">
              <Star fill="currentColor" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl leading-none">{movie.rating}</span>
              <span className="text-white/40 text-[10px] font-bold tracking-widest uppercase">Rating</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
