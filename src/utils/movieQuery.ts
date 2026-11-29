import { Genre, Movie, MovieQueryParams, MovieQueryResult, SortOption } from '../types';
import { getMoviePhase } from './phases';

export const DEFAULT_SORT: SortOption = 'release_desc';
export const DEFAULT_PAGE_SIZE = 12;

export const SORT_OPTIONS: readonly { value: SortOption; label: string }[] = [
  { value: 'release_desc', label: 'Rilis terbaru' },
  { value: 'release_asc', label: 'Rilis terlama (kronologis)' },
  { value: 'rating_desc', label: 'Rating tertinggi' },
  { value: 'popularity_desc', label: 'Terpopuler' },
  { value: 'title_asc', label: 'Judul A–Z' },
] as const;

export function parseSortParam(value: string | null): SortOption {
  if (
    value === 'release_desc' ||
    value === 'release_asc' ||
    value === 'rating_desc' ||
    value === 'popularity_desc' ||
    value === 'title_asc'
  ) {
    return value;
  }
  return DEFAULT_SORT;
}

function compareMovies(a: Movie, b: Movie, sort: SortOption): number {
  switch (sort) {
    case 'release_desc':
      return (b.release_date || '').localeCompare(a.release_date || '');
    case 'release_asc':
      return (a.release_date || '').localeCompare(b.release_date || '');
    case 'rating_desc':
      if (b.vote_average !== a.vote_average) {
        return b.vote_average - a.vote_average;
      }
      return b.vote_count - a.vote_count;
    case 'popularity_desc':
      return b.popularity - a.popularity;
    case 'title_asc':
      return a.title.localeCompare(b.title, 'id');
  }
}

export function queryMarvelMovies(
  movies: Movie[],
  params: MovieQueryParams,
): MovieQueryResult {
  const normalizedQuery = params.q.trim().toLowerCase();

  const filtered = movies.filter((movie) => {
    if (normalizedQuery) {
      const inTitle = movie.title.toLowerCase().includes(normalizedQuery);
      const inOriginal = movie.original_title.toLowerCase().includes(normalizedQuery);
      const inOverview = movie.overview.toLowerCase().includes(normalizedQuery);
      if (!inTitle && !inOriginal && !inOverview) {
        return false;
      }
    }

    if (params.genre !== null && !movie.genre_ids.includes(params.genre)) {
      return false;
    }

    if (params.phase !== null && getMoviePhase(movie.release_date) !== params.phase) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => compareMovies(a, b, params.sort));

  const totalItems = sorted.length;
  const pageSize = Math.max(1, params.pageSize);
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(Math.max(1, Math.floor(params.page) || 1), totalPages);

  const offset = (currentPage - 1) * pageSize;
  const items = sorted.slice(offset, offset + pageSize);
  const startIndex = totalItems === 0 ? 0 : offset + 1;
  const endIndex = totalItems === 0 ? 0 : offset + items.length;

  return {
    items,
    totalItems,
    totalPages,
    currentPage,
    startIndex,
    endIndex,
  };
}

export function filterAvailableGenres(allGenres: Genre[], movies: Movie[]): Genre[] {
  const usedIds = new Set<number>();
  for (const movie of movies) {
    for (const gid of movie.genre_ids) {
      usedIds.add(gid);
    }
  }
  return allGenres.filter((genre) => usedIds.has(genre.id));
}
