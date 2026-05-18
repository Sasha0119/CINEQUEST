import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Movie, Genre } from './types.ts';

// Components
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import MovieRow from './components/MovieRow.tsx';
import SearchOverlay from './components/SearchOverlay.tsx';
import MovieDetails from './components/MovieDetails.tsx';

function MovieCard({ movie, onClick }: { movie: Movie, onClick: () => void }) {
  return (
    <motion.div 
      layoutId={`card-${movie.id}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative aspect-[2/3] rounded-xl overflow-hidden glass group cursor-pointer border-white/5 hover:border-white/20 hover:glow"
    >
      <img 
        src={movie.poster} 
        alt={movie.title} 
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 opacity-80 group-hover:opacity-100"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent">
        {movie.isNew && <div className="text-[9px] font-black text-brand-red mb-1 tracking-widest uppercase">DISCOVERY</div>}
        <h3 className="font-bold text-sm leading-tight line-clamp-1 group-hover:text-brand-red transition-colors">{movie.title}</h3>
        <div className="flex items-center gap-2 text-[10px] text-white/50 mt-1">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.duration}</span>
        </div>
      </div>
      <div className="absolute top-3 right-3 glass px-1.5 py-0.5 rounded text-[10px] font-bold text-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity">
        ★ {movie.rating}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [trendingMovies, setTrendingMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState('All');
  const [watchlist, setWatchlist] = useState<string[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [moviesRes, genresRes] = await Promise.all([
          fetch('/api/movies/trending'),
          fetch('/api/movies/genres')
        ]);
        const moviesData = await moviesRes.json();
        const genresData = await genresRes.json();
        setTrendingMovies(moviesData);
        setGenres(['All', ...genresData]);
        setIsLoading(false);
      } catch (err) {
        console.error("Failed to fetch data", err);
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  const toggleWatchlist = (id: string) => {
    setWatchlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredMovies = activeGenre === 'All' 
    ? trendingMovies 
    : trendingMovies.filter(m => m.genre.toLowerCase().includes(activeGenre.toLowerCase()));

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />
      
      <main className="pb-24">
        {trendingMovies.length > 0 && (
          <Hero 
            movie={trendingMovies[0]} 
            onMovieClick={setSelectedMovie} 
            onWatchlist={toggleWatchlist} 
            inWatchlist={watchlist.includes(trendingMovies[0]?.id)} 
          />
        )}
        
        <div className="px-12 -mt-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
            <div>
              <h2 className="text-3xl font-black tracking-tighter mb-1">DISCOVER WORLD</h2>
              <p className="text-white/40 text-sm font-medium">Explore hand-picked cinema collections for you.</p>
            </div>
            
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {genres.map(genre => (
                <button
                  key={genre}
                  onClick={() => setActiveGenre(genre)}
                  className={`text-[10px] font-black px-6 py-2.5 rounded-xl transition-all border whitespace-nowrap tracking-widest ${
                    activeGenre === genre 
                    ? 'bg-brand-red border-brand-red text-white shadow-xl glow' 
                    : 'bg-white/5 border-white/5 text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  {genre.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="movie-grid animate-fade-in">
            {isLoading ? (
              Array(10).fill(0).map((_, i) => (
                <div key={i} className="aspect-[2/3] skeleton" />
              ))
            ) : (
              filteredMovies.map(movie => (
                <MovieCard 
                  key={movie.id} 
                  movie={movie} 
                  onClick={() => setSelectedMovie(movie)}
                />
              ))
            )}
          </div>
          
           {!isLoading && trendingMovies.length > 5 && (
            <>
              <MovieRow 
                title="Recommended for You" 
                movies={trendingMovies.slice().reverse()} 
                onMovieClick={setSelectedMovie} 
              />
              <MovieRow 
                title="Critically Acclaimed" 
                movies={trendingMovies.slice(3, 8)} 
                onMovieClick={setSelectedMovie} 
              />
            </>
          )}
        </div>
      </main>

      <AnimatePresence>
        {isSearchOpen && (
          <SearchOverlay onClose={() => setIsSearchOpen(false)} onMovieClick={setSelectedMovie} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedMovie && (
          <MovieDetails 
            movie={selectedMovie} 
            onClose={() => setSelectedMovie(null)} 
            onWatchlist={toggleWatchlist} 
            inWatchlist={watchlist.includes(selectedMovie.id)} 
          />
        )}
      </AnimatePresence>
      
      <footer className="px-12 py-12 border-t border-white/5 mt-20 flex flex-col md:flex-row items-center justify-between gap-8 bg-black/40 backdrop-blur-md">
        <div className="flex flex-col items-center md:items-start">
          <span className="text-brand-red text-xl font-black tracking-tighter mb-2">CINEQUEST</span>
          <p className="text-white/30 text-[10px] font-bold tracking-widest uppercase">© 2026 Cinematic Arts. All rights reserved.</p>
        </div>
        <div className="flex gap-10 text-[10px] font-black text-white/40 tracking-widest uppercase">
          <span className="hover:text-brand-red cursor-pointer transition-colors">Privacy Policy</span>
          <span className="hover:text-brand-red cursor-pointer transition-colors">Terms of Use</span>
          <span className="hover:text-brand-red cursor-pointer transition-colors">Help Center</span>
          <span className="hover:text-brand-red cursor-pointer transition-colors">Contact</span>
        </div>
      </footer>
    </div>
  );
}
