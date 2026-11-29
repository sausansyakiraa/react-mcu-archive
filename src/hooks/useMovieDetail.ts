import { useCallback } from 'react';
import { movieService } from '../services/movieService';
import { MovieDetail } from '../types';
import { useFetch, UseFetchResult } from './useFetch';

export function useMovieDetail(id: number): UseFetchResult<MovieDetail> {
  const fetcher = useCallback(
    async (signal: AbortSignal): Promise<MovieDetail> => {
      return movieService.getMovieDetail(id, signal);
    },
    [id],
  );

  return useFetch<MovieDetail>(fetcher, [id]);
}
