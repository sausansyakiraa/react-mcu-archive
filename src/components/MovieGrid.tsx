import { Movie } from '../types';
import { MovieCard } from './MovieCard';
import './MovieGrid.css';

export interface MovieGridProps {
  movies: Movie[];
  loading?: boolean;
  skeletonCount?: number;
}

export function MovieGrid({
  movies,
  loading = false,
  skeletonCount = 12,
}: MovieGridProps) {
  if (loading) {
    return (
      <div className="movie-grid" aria-busy="true" aria-label="Memuat daftar film">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <div key={index} className="movie-card-skeleton">
            <div className="movie-card-skeleton__poster skeleton" />
            <div className="movie-card-skeleton__body">
              <div className="movie-card-skeleton__meta skeleton" />
              <div className="movie-card-skeleton__title skeleton" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
