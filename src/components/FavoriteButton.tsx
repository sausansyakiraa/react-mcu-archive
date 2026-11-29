import { MouseEvent } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import { Movie } from '../types';
import './FavoriteButton.css';

export interface FavoriteButtonProps {
  movie: Movie;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export function FavoriteButton({
  movie,
  size = 'md',
  showLabel = false,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movie.id);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(movie);
  };

  return (
    <button
      type="button"
      className={`fav-btn fav-btn--${size} ${active ? 'is-active' : ''} ${showLabel ? 'fav-btn--labeled' : ''}`}
      onClick={handleClick}
      aria-pressed={active}
      aria-label={
        active
          ? `Hapus ${movie.title} dari favorit`
          : `Tambahkan ${movie.title} ke favorit`
      }
      title={active ? 'Hapus dari favorit' : 'Simpan ke favorit'}
    >
      <svg
        viewBox="0 0 24 24"
        width={size === 'sm' ? 16 : 18}
        height={size === 'sm' ? 16 : 18}
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
      {showLabel && <span>{active ? 'Tersimpan di Favorit' : 'Tambah ke Favorit'}</span>}
    </button>
  );
}
