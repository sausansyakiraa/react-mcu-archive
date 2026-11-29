import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { NoteForm } from '../components/NoteForm';
import { RatingBadge } from '../components/RatingBadge';
import { useFavorites } from '../context/FavoritesContext';
import { movieService } from '../services/movieService';
import { FavoriteMovie, PersonalNote } from '../types';
import { formatReleaseDate, formatReleaseYear } from '../utils/format';
import { getMoviePhase, getPhaseLabel } from '../utils/phases';
import './FavoritesPage.css';

export function FavoritesPage() {
  const { favorites, removeFavorite, saveNote } = useFavorites();
  const [editingMovieId, setEditingMovieId] = useState<number | null>(null);

  const handleSave = (item: FavoriteMovie, note: Omit<PersonalNote, 'updatedAt'>) => {
    saveNote(item.movie, note);
    setEditingMovieId(null);
  };

  return (
    <section className="section favorites-page">
      <div className="container">
        <div className="section__header section__header--row">
          <div>
            <span className="section__eyebrow">Koleksi Pribadi</span>
            <h1 className="section__title">Film Favorit &amp; Catatan</h1>
            <p className="section__desc">
              Daftar film MCU yang telah kamu simpan beserta rating dan catatan menonton
              pribadi (tersimpan otomatis di localStorage browser).
            </p>
          </div>
          <Link to="/film" className="btn btn--secondary btn--sm">
            + Jelajahi Katalog
          </Link>
        </div>

        {favorites.length === 0 ? (
          <EmptyState
            title="Belum ada film favorit"
            description="Tambahkan film Marvel favoritmu dari halaman katalog atau detail film, lalu tulis catatan tontonanmu di sini."
            extraAction={
              <Link to="/film" className="btn btn--primary btn--sm">
                Buka Katalog Film
              </Link>
            }
          />
        ) : (
          <div className="favorites-list">
            {favorites.map((item) => {
              const phase = getMoviePhase(item.movie.release_date);
              const isEditing = editingMovieId === item.movie.id;

              return (
                <article key={item.movie.id} className="favorite-card">
                  <div className="favorite-card__top">
                    <Link
                      to={`/film/${item.movie.id}`}
                      className="favorite-card__poster-link"
                    >
                      <img
                        src={movieService.getImageUrl(item.movie.poster_path, 'w185')}
                        alt={`Poster film ${item.movie.title}`}
                        loading="lazy"
                        className="favorite-card__poster"
                      />
                    </Link>

                    <div className="favorite-card__info">
                      <div className="favorite-card__badges">
                        <span className="badge badge--accent">
                          {getPhaseLabel(phase)}
                        </span>
                        <span className="badge">
                          {formatReleaseYear(item.movie.release_date)}
                        </span>
                        <RatingBadge rating={item.movie.vote_average} />
                        {item.note && (
                          <RatingBadge
                            rating={item.note.rating}
                            variant="personal"
                            label={`Rating pribadi ${item.note.rating} dari 10`}
                          />
                        )}
                      </div>

                      <h2 className="favorite-card__title">
                        <Link to={`/film/${item.movie.id}`}>{item.movie.title}</Link>
                      </h2>

                      {item.note ? (
                        <div className="favorite-card__note">
                          <p className="favorite-card__note-text">{item.note.note}</p>
                          {item.note.watchedDate && (
                            <p className="favorite-card__note-meta">
                              Ditonton pada {formatReleaseDate(item.note.watchedDate)}
                            </p>
                          )}
                        </div>
                      ) : (
                        <p className="favorite-card__empty-note">
                          Belum ada catatan pribadi untuk film ini.
                        </p>
                      )}

                      <div className="favorite-card__actions">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() =>
                            setEditingMovieId(isEditing ? null : item.movie.id)
                          }
                        >
                          {isEditing
                            ? 'Tutup Form'
                            : item.note
                              ? 'Edit Catatan'
                              : 'Tambah Catatan'}
                        </Button>
                        <Link
                          to={`/film/${item.movie.id}`}
                          className="btn btn--ghost btn--sm"
                        >
                          Lihat Detail
                        </Link>
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => removeFavorite(item.movie.id)}
                        >
                          Hapus Favorit
                        </Button>
                      </div>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="favorite-card__editor">
                      <NoteForm
                        initialNote={item.note}
                        onSave={(note) => handleSave(item, note)}
                        onCancel={() => setEditingMovieId(null)}
                        submitLabel="Simpan Perubahan"
                      />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
