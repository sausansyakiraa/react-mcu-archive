import { createContext, ReactNode, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { FavoriteMovie, Movie, PersonalNote } from '../types';

interface FavoritesContextValue {
  favorites: FavoriteMovie[];
  isFavorite: (movieId: number) => boolean;
  getFavorite: (movieId: number) => FavoriteMovie | undefined;
  addFavorite: (movie: Movie) => void;
  removeFavorite: (movieId: number) => void;
  toggleFavorite: (movie: Movie) => void;
  saveNote: (movie: Movie, note: Omit<PersonalNote, 'updatedAt'>) => void;
  removeNote: (movieId: number) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

const STORAGE_KEY = 'mcu-archive-favorites';

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useLocalStorage<FavoriteMovie[]>(STORAGE_KEY, []);

  const isFavorite = useCallback(
    (movieId: number) => favorites.some((item) => item.movie.id === movieId),
    [favorites],
  );

  const getFavorite = useCallback(
    (movieId: number) => favorites.find((item) => item.movie.id === movieId),
    [favorites],
  );

  const addFavorite = useCallback(
    (movie: Movie) => {
      setFavorites((prev) => {
        if (prev.some((item) => item.movie.id === movie.id)) {
          return prev;
        }
        return [
          {
            movie,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
    },
    [setFavorites],
  );

  const removeFavorite = useCallback(
    (movieId: number) => {
      setFavorites((prev) => prev.filter((item) => item.movie.id !== movieId));
    },
    [setFavorites],
  );

  const toggleFavorite = useCallback(
    (movie: Movie) => {
      setFavorites((prev) => {
        const exists = prev.some((item) => item.movie.id === movie.id);
        if (exists) {
          return prev.filter((item) => item.movie.id !== movie.id);
        }
        return [
          {
            movie,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
    },
    [setFavorites],
  );

  const saveNote = useCallback(
    (movie: Movie, noteInput: Omit<PersonalNote, 'updatedAt'>) => {
      const updatedNote: PersonalNote = {
        ...noteInput,
        updatedAt: new Date().toISOString(),
      };

      setFavorites((prev) => {
        const index = prev.findIndex((item) => item.movie.id === movie.id);
        if (index >= 0) {
          return prev.map((item) =>
            item.movie.id === movie.id
              ? { ...item, movie, note: updatedNote }
              : item,
          );
        }
        return [
          {
            movie,
            note: updatedNote,
            addedAt: new Date().toISOString(),
          },
          ...prev,
        ];
      });
    },
    [setFavorites],
  );

  const removeNote = useCallback(
    (movieId: number) => {
      setFavorites((prev) =>
        prev.map((item) =>
          item.movie.id === movieId ? { ...item, note: undefined } : item,
        ),
      );
    },
    [setFavorites],
  );

  const value = useMemo(
    () => ({
      favorites,
      isFavorite,
      getFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      saveNote,
      removeNote,
    }),
    [
      favorites,
      isFavorite,
      getFavorite,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      saveNote,
      removeNote,
    ],
  );

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites harus digunakan di dalam FavoritesProvider');
  }
  return ctx;
}
