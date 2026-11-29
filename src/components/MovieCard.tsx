import { Link } from 'react-router-dom';
import { movieService } from '../services/movieService';
import { Movie } from '../types';
import { formatReleaseYear } from '../utils/format';
import { getMoviePhase, getPhaseLabel } from '../utils/phases';
import { FavoriteButton } from './FavoriteButton';
import { RatingBadge } from './RatingBadge';
import './MovieCard.css';

export interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const phase = getMoviePhase(movie.release_date);
  const year = formatReleaseYear(movie.release_date);
  const posterUrl = movieService.getImageUrl(movie.poster_path, 'w342');

  return (
    <article className="movie-card">
      <div className="movie-card__media">
        <Link to={`/film/${movie.id}`} className="movie-card__poster-link">
          <img
            src={posterUrl}
            alt={`Poster film ${movie.title}`}
            loading="lazy"
            className="movie-card__poster"
          />
        </Link>
        <div className="movie-card__overlay-top">
          <RatingBadge rating={movie.vote_average} />
          <FavoriteButton movie={movie} size="sm" />
        </div>
      </div>

      <div className="movie-card__body">
        <div className="movie-card__meta">
          <span className="badge badge--accent">{getPhaseLabel(phase)}</span>
          <span className="movie-card__year">{year}</span>
        </div>
        <h3 className="movie-card__title">
          <Link to={`/film/${movie.id}`} className="movie-card__title-link">
            {movie.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}
