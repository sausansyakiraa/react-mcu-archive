import { useCallback } from 'react';
import { movieService } from '../services/movieService';
import { Genre, Movie } from '../types';
import { filterAvailableGenres } from '../utils/movieQuery';
import { useFetch } from './useFetch';

export interface MarvelCatalogData {
  movies: Movie[];
  genres: Genre[];
}

export interface UseMarvelMoviesResult {
  movies: Movie[];
  genres: Genre[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMarvelMovies(): UseMarvelMoviesResult {
  const fetcher = useCallback(
    async (signal: AbortSignal, isRefetch: boolean): Promise<MarvelCatalogData> => {
      const [movies, allGenres] = await Promise.all([
        movieService.getMarvelMovies(signal, { forceRefresh: isRefetch }),
        movieService.getGenres(signal),
      ]);

      const genres = filterAvailableGenres(allGenres, movies);
      return { movies, genres };
    },
    [],
  );

  const { data, loading, error, refetch } = useFetch<MarvelCatalogData>(fetcher, []);

  return {
    movies: data?.movies ?? [],
    genres: data?.genres ?? [],
    loading,
    error,
    refetch,
  };
}
