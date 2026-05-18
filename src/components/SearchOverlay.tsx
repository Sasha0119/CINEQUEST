import React, { useState, useEffect } from 'react';
import { Search, X, Loader2, Play } from 'lucide-react';
import { Movie } from '../types.ts';
import { motion, AnimatePresence } from 'motion/react';

interface SearchOverlayProps {
  onClose: () => void;
  onMovieClick: (movie: Movie) => void;
}

export default function SearchOverlay({ onClose, onMovieClick }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await fetch('/api/movies/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query })
        });
        const data = await response.json();
        setResults(data);
      } catch (err) {
        console.error(err);
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-2xl flex flex-col items-center pt-20 px-12"
    >
      <button 
        onClick={onClose}
        className="absolute top-10 right-10 p-4 rounded-full glass hover:bg-white/10 transition-all text-white/50 hover:text-white"
      >
        <X size={24} />
      </button>

      <div className="w-full max-w-3xl">
        <div className="relative mb-12">
          <input
            autoFocus
            type="text"
            placeholder="Search for movies, actors, genres..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-16 text-2xl font-bold focus:outline-none focus:border-brand-red/50 transition-all shadow-2xl"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30" size={28} />
          {isSearching && (
            <Loader2 className="absolute right-6 top-1/2 -translate-y-1/2 text-brand-red animate-spin" size={24} />
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[60vh] pb-20 no-scrollbar">
          <AnimatePresence>
            {results.map((movie, idx) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => {
                  onMovieClick(movie);
                  onClose();
                }}
                className="flex gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition-all border-white/5 hover:border-white/20 cursor-pointer group"
              >
                <div className="w-24 aspect-[2/3] rounded-lg overflow-hidden flex-shrink-0">
                  <img src={movie.poster} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-bold text-lg group-hover:text-brand-red transition-colors">{movie.title}</h4>
                  <div className="text-xs text-white/40 mt-1 flex items-center gap-2">
                    <span>{movie.year}</span>
                    <span>•</span>
                    <span>{movie.genre}</span>
                  </div>
                  <p className="text-xs text-white/60 line-clamp-2 mt-2 leading-relaxed">
                    {movie.synopsis}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {query && !isSearching && results.length === 0 && (
            <div className="col-span-full py-20 text-center text-white/40 font-medium">
              No results found for "{query}"
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
