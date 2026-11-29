import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { ErrorMessage } from '../components/ErrorMessage';
import { FavoriteButton } from '../components/FavoriteButton';
import { NoteForm } from '../components/NoteForm';
import { RatingBadge } from '../components/RatingBadge';
import { Spinner } from '../components/Spinner';
import { useFavorites } from '../context/FavoritesContext';
import { useMovieDetail } from '../hooks/useMovieDetail';
import { movieService } from '../services/movieService';
import { Movie, PersonalNote } from '../types';
import { formatReleaseDate, formatReleaseYear, formatRuntime } from '../utils/format';
import { getMoviePhase, getPhaseLabel } from '../utils/phases';
import './MovieDetailPage.css';

const SYNOPSIS_PREVIEW_LENGTH = 260;

export function MovieDetailPage() {
  const { id } = useParams();
  const movieId = id && /^\d+$/.test(id) ? Number(id) : -1;
  const { data: detail, loading, error, refetch } = useMovieDetail(movieId);
  const { getFavorite, saveNote } = useFavorites();

  // Local state: toggle "Lihat selengkapnya" untuk sinopsis panjang
  const [expandedSynopsis, setExpandedSynopsis] = useState(false);

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <Spinner label="Memuat detail film MCU..." size="lg" />
        </div>
      </section>
    );
  }

  if (error || !detail) {
    return (
      <section className="section">
        <div className="container">
          <ErrorMessage
            title="Detail Film Tidak Tersedia"
            message={error ?? 'Film tidak ditemukan di katalog Marvel.'}
            onRetry={refetch}
          />
          <div className="detail-error-back">
            <Link to="/film" className="btn btn--secondary btn--sm">
              &larr; Kembali ke Katalog Film
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const movieSummary: Movie = {
    id: detail.id,
    title: detail.title,
    original_title: detail.original_title,
    overview: detail.overview,
    poster_path: detail.poster_path,
    backdrop_path: detail.backdrop_path,
    release_date: detail.release_date,
    vote_average: detail.vote_average,
    vote_count: detail.vote_count,
    popularity: detail.popularity,
    genre_ids: detail.genres.map((g) => g.id),
  };

  const existingFavorite = getFavorite(detail.id);
  const phase = getMoviePhase(detail.release_date);
  const backdropUrl = detail.backdrop_path
    ? movieService.getImageUrl(detail.backdrop_path, 'w1280')
    : null;
  const posterUrl = movieService.getImageUrl(detail.poster_path, 'w500');
  const topCast = detail.credits.cast.slice(0, 8);
  const trailer =
    detail.videos.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official,
    ) ??
    detail.videos.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ??
    detail.videos.results.find((v) => v.site === 'YouTube');

  const synopsisText =
    detail.overview.trim() || 'Sinopsis dalam Bahasa Indonesia belum tersedia di TMDB.';
  const isLongSynopsis = synopsisText.length > SYNOPSIS_PREVIEW_LENGTH;
  const displayedSynopsis =
    isLongSynopsis && !expandedSynopsis
      ? `${synopsisText.slice(0, SYNOPSIS_PREVIEW_LENGTH).trimEnd()}...`
      : synopsisText;

  const handleSaveNote = (noteInput: Omit<PersonalNote, 'updatedAt'>) => {
    saveNote(movieSummary, noteInput);
  };

  return (
    <article className="movie-detail">
      <div className="movie-detail__hero">
        {backdropUrl && (
          <div
            className="movie-detail__backdrop"
            style={{ backgroundImage: `url(${backdropUrl})` }}
            aria-hidden="true"
          />
        )}
        <div className="movie-detail__backdrop-fade" aria-hidden="true" />

        <div className="container movie-detail__header">
          <div className="movie-detail__poster-wrap">
            <img
              src={posterUrl}
              alt={`Poster film ${detail.title}`}
              className="movie-detail__poster"
            />
          </div>

          <div className="movie-detail__info">
            <div className="movie-detail__badges">
              <span className="badge badge--solid">{getPhaseLabel(phase)}</span>
              <span className="badge">{formatReleaseYear(detail.release_date)}</span>
              <span className="badge">{formatRuntime(detail.runtime)}</span>
              <RatingBadge rating={detail.vote_average} />
            </div>

            <h1 className="movie-detail__title">{detail.title}</h1>
            {detail.tagline && <p className="movie-detail__tagline">&ldquo;{detail.tagline}&rdquo;</p>}

            <p className="movie-detail__release">
              Tanggal Rilis: <strong>{formatReleaseDate(detail.release_date)}</strong>
            </p>

            {detail.genres.length > 0 && (
              <ul className="movie-detail__genres" aria-label="Genre film">
                {detail.genres.map((genre) => (
                  <li key={genre.id} className="badge badge--accent">
                    {genre.name}
                  </li>
                ))}
              </ul>
            )}

            <div className="movie-detail__synopsis">
              <h2 className="movie-detail__subheading">Sinopsis</h2>
              <p className="movie-detail__overview">{displayedSynopsis}</p>
              {isLongSynopsis && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpandedSynopsis((prev) => !prev)}
                >
                  {expandedSynopsis ? 'Tampilkan lebih sedikit' : 'Lihat selengkapnya'}
                </Button>
              )}
            </div>

            <div className="movie-detail__actions">
              <FavoriteButton movie={movieSummary} showLabel />
            </div>
          </div>
        </div>
      </div>

      <div className="container movie-detail__sections">
        {topCast.length > 0 && (
          <section className="detail-panel">
            <h2 className="detail-panel__title">Pemeran Utama</h2>
            <ul className="cast-grid">
              {topCast.map((person) => (
                <li key={person.id} className="cast-card">
                  <div className="cast-card__avatar">
                    {person.profile_path ? (
                      <img
                        src={movieService.getImageUrl(person.profile_path, 'w185')}
                        alt={person.name}
                        loading="lazy"
                        className="cast-card__img"
                      />
                    ) : (
                      <span className="cast-card__initials" aria-hidden="true">
                        {person.name
                          .split(' ')
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join('')}
                      </span>
                    )}
                  </div>
                  <div className="cast-card__body">
                    <p className="cast-card__name">{person.name}</p>
                    <p className="cast-card__character">{person.character || '—'}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {trailer && (
          <section className="detail-panel">
            <h2 className="detail-panel__title">Trailer Resmi</h2>
            <div className="trailer-embed">
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}`}
                title={trailer.name || `Trailer ${detail.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        )}

        <section className="detail-panel" id="catatan-pribadi">
          <div className="detail-panel__head">
            <div>
              <h2 className="detail-panel__title">Catatan Pribadi</h2>
              <p className="detail-panel__desc">
                Simpan rating dan ulasan pribadimu untuk film ini. Menyimpan catatan akan
                otomatis menambahkan film ke daftar Favorit.
              </p>
            </div>
            {existingFavorite?.note && (
              <RatingBadge
                rating={existingFavorite.note.rating}
                variant="personal"
                label={`Rating pribadi ${existingFavorite.note.rating} dari 10`}
              />
            )}
          </div>

          <NoteForm
            initialNote={existingFavorite?.note}
            onSave={handleSaveNote}
            submitLabel={
              existingFavorite?.note ? 'Perbarui Catatan' : 'Simpan Catatan & Favoritkan'
            }
          />
        </section>
      </div>
    </article>
  );
}
