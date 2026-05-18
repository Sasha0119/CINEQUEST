import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Movie } from '../types.ts';
import { motion } from 'motion/react';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
}

export default function MovieRow({ title, movies, onMovieClick }: MovieRowProps) {
  return (
    <div className="mt-16 animate-fade-in">
      <div className="flex items-center justify-between px-12 mb-6 group cursor-pointer">
        <h2 className="text-xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
          {title}
        </h2>
        <div className="flex items-center gap-1 text-xs font-bold text-white/30 group-hover:text-brand-red transition-colors uppercase tracking-widest">
          View All <ChevronRight size={14} />
        </div>
      </div>
      
      <div className="movie-row-scroll">
        {movies.map((movie, idx) => (
          <motion.div 
            key={movie.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            onClick={() => onMovieClick(movie)}
            className="flex-shrink-0 w-[240px] aspect-[2/3] relative rounded-xl overflow-hidden glass group cursor-pointer border-white/5 hover:border-white/20 hover:glow transition-all"
          >
            <img 
              src={movie.poster} 
              alt={movie.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 scale-105 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black via-black/80 to-transparent translate-y-2 group-hover:translate-y-0 transition-transform">
              <div className="text-[9px] font-black text-brand-red mb-1 tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">PREMIUM</div>
              <h3 className="font-bold text-sm leading-tight line-clamp-1">{movie.title}</h3>
              <div className="flex items-center gap-2 text-[10px] text-white/40 mt-1.5">
                <span>{movie.year}</span>
                <span>•</span>
                <span>{movie.duration}</span>
              </div>
            </div>
            <div className="absolute top-3 right-3 glass px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
              ★ {movie.rating}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
