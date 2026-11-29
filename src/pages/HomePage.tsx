import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { MovieGrid } from '../components/MovieGrid';
import { useFavorites } from '../context/FavoritesContext';
import { useMarvelMovies } from '../hooks/useMarvelMovies';
import { envConfig } from '../services/config';
import { queryMarvelMovies } from '../utils/movieQuery';
import './HomePage.css';

export function HomePage() {
  const { movies, genres, loading, error, refetch } = useMarvelMovies();
  const { favorites } = useFavorites();

  const latestMovies = useMemo(
    () =>
      queryMarvelMovies(movies, {
        q: '',
        genre: null,
        phase: null,
        sort: 'release_desc',
        page: 1,
        pageSize: 6,
      }).items,
    [movies],
  );

  const topRatedMovies = useMemo(
    () =>
      queryMarvelMovies(movies, {
        q: '',
        genre: null,
        phase: null,
        sort: 'rating_desc',
        page: 1,
        pageSize: 6,
      }).items,
    [movies],
  );

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__blob hero__blob--primary" />
          <div className="hero__blob hero__blob--secondary" />
        </div>

        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              Katalog Resmi Marvel Studios &middot; TMDB API
            </p>
            <h1 className="hero__title">
              Jelajahi Semesta{' '}
              <span className="hero__title-accent">{envConfig.appName}</span>
            </h1>
            <p className="hero__subtitle">
              Arsip film <strong>Marvel Cinematic Universe</strong> yang telah rilis dari
              Fase 1 hingga Fase terbaru. Cari judul, saring berdasarkan genre dan fase,
              serta simpan catatan tontonan pribadimu.
            </p>
            <div className="hero__cta">
              <Link to="/film" className="btn btn--primary btn--md">
                <span>Jelajahi Katalog</span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </Link>
              <Link to="/favorit" className="btn btn--secondary btn--md">
                <span>Favorit Saya ({favorites.length})</span>
              </Link>
            </div>
          </div>

          <div className="hero__stats" aria-label="Ringkasan katalog MCU">
            <div className="hero-stat-card">
              <span className="hero-stat-card__value">
                {loading ? '—' : movies.length}
              </span>
              <span className="hero-stat-card__label">Film MCU Rilis</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-card__value">6</span>
              <span className="hero-stat-card__label">Fase MCU</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-card__value">
                {loading ? '—' : genres.length}
              </span>
              <span className="hero-stat-card__label">Genre Tersedia</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-card__value">{favorites.length}</span>
              <span className="hero-stat-card__label">Film Favorit</span>
            </div>
          </div>
        </div>
      </section>

      {error ? (
        <section className="section">
          <div className="container">
            <ErrorMessage
              title="Gagal Memuat Katalog MCU"
              message={error}
              onRetry={refetch}
            />
          </div>
        </section>
      ) : (
        <>
          <section className="section">
            <div className="container">
              <div className="section__header section__header--row">
                <div>
                  <span className="section__eyebrow">Terbaru di MCU</span>
                  <h2 className="section__title">Rilisan Terbaru</h2>
                  <p className="section__desc">
                    Film-film terbaru dari Marvel Studios yang sudah tayang di bioskop.
                  </p>
                </div>
                <Link to="/film?sort=release_desc" className="btn btn--secondary btn--sm">
                  Lihat Semua &rarr;
                </Link>
              </div>

              {!loading && latestMovies.length === 0 ? (
                <EmptyState
                  title="Belum ada film yang ditampilkan"
                  description="Data film Marvel Studios belum tersedia saat ini."
                  actionLabel="Muat ulang"
                  onAction={refetch}
                />
              ) : (
                <MovieGrid movies={latestMovies} loading={loading} skeletonCount={6} />
              )}
            </div>
          </section>

          <section className="section section--tinted">
            <div className="container">
              <div className="section__header section__header--row">
                <div>
                  <span className="section__eyebrow">Pilihan Penonton</span>
                  <h2 className="section__title">Rating Tertinggi</h2>
                  <p className="section__desc">
                    Film Marvel Studios dengan skor penilaian tertinggi di TMDB.
                  </p>
                </div>
                <Link to="/film?sort=rating_desc" className="btn btn--secondary btn--sm">
                  Lihat Peringkat &rarr;
                </Link>
              </div>

              {!loading && topRatedMovies.length === 0 ? (
                <EmptyState
                  title="Belum ada data peringkat"
                  description="Silakan muat ulang untuk mengambil data film dari TMDB."
                  actionLabel="Muat ulang"
                  onAction={refetch}
                />
              ) : (
                <MovieGrid movies={topRatedMovies} loading={loading} skeletonCount={6} />
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
