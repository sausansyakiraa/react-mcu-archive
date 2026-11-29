import { Genre, Movie, MovieDetail, PaginatedResponse } from '../types';
import { envConfig, MARVEL_STUDIOS_COMPANY_ID } from './config';
import { ApiError, request } from './http';

export type ImageSize = 'w185' | 'w342' | 'w500' | 'w780' | 'w1280' | 'original';

let cachedMarvelMovies: Movie[] | null = null;
let cachedGenres: Genre[] | null = null;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function clearMarvelMoviesCache(): void {
  cachedMarvelMovies = null;
}

export async function getMarvelMovies(
  signal?: AbortSignal,
  options: { forceRefresh?: boolean } = {},
): Promise<Movie[]> {
  if (options.forceRefresh) {
    clearMarvelMoviesCache();
  }

  if (cachedMarvelMovies) {
    return cachedMarvelMovies;
  }

  const baseParams = {
    with_companies: MARVEL_STUDIOS_COMPANY_ID,
    sort_by: 'primary_release_date.asc',
    'primary_release_date.lte': getTodayIsoDate(),
    'vote_count.gte': 50,
    include_adult: false,
    without_genres: '99',
  };

  const firstPage = await request<PaginatedResponse<Movie>>(
    '/discover/movie',
    { ...baseParams, page: 1 },
    signal,
  );

  const totalPages = Math.max(1, firstPage.total_pages);
  let allResults: Movie[] = [...firstPage.results];

  if (totalPages > 1) {
    const pageNumbers: number[] = [];
    for (let p = 2; p <= totalPages; p += 1) {
      pageNumbers.push(p);
    }

    const remainingPages = await Promise.all(
      pageNumbers.map((page) =>
        request<PaginatedResponse<Movie>>(
          '/discover/movie',
          { ...baseParams, page },
          signal,
        ),
      ),
    );

    for (const pageData of remainingPages) {
      allResults = allResults.concat(pageData.results);
    }
  }

  const dedupedMap = new Map<number, Movie>();
  for (const movie of allResults) {
    if (!dedupedMap.has(movie.id)) {
      dedupedMap.set(movie.id, movie);
    }
  }

  const dedupedMovies = Array.from(dedupedMap.values());
  cachedMarvelMovies = dedupedMovies;
  return dedupedMovies;
}

export async function getMovieDetail(
  id: number,
  signal?: AbortSignal,
): Promise<MovieDetail> {
  if (!Number.isInteger(id) || id <= 0) {
    throw new ApiError('Film tidak ditemukan di katalog Marvel.', 'NOT_FOUND', 404);
  }

  const detail = await request<MovieDetail>(
    `/movie/${id}`,
    { append_to_response: 'credits,videos' },
    signal,
  );

  const isMarvelStudios = detail.production_companies.some(
    (company) => company.id === MARVEL_STUDIOS_COMPANY_ID,
  );

  if (!isMarvelStudios) {
    throw new ApiError('Film tidak ditemukan di katalog Marvel', 'NOT_FOUND', 404);
  }

  return detail;
}

interface GenreListResponse {
  genres: Genre[];
}

export async function getGenres(signal?: AbortSignal): Promise<Genre[]> {
  if (cachedGenres) {
    return cachedGenres;
  }

  const response = await request<GenreListResponse>('/genre/movie/list', {}, signal);
  cachedGenres = response.genres;
  return response.genres;
}

const POSTER_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 342 513'%3E%3Crect width='342' height='513' fill='%23232030'/%3E%3Crect x='24' y='24' width='294' height='465' rx='16' fill='none' stroke='%237C5CD6' stroke-opacity='0.4' stroke-width='2'/%3E%3Ctext x='50%25' y='48%25' dominant-baseline='middle' text-anchor='middle' font-family='Georgia,serif' font-size='26' font-weight='700' fill='%23F1ECFC'%3EMCU Archive%3C/text%3E%3Ctext x='50%25' y='56%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23B4B4BD'%3EPoster tidak tersedia%3C/text%3E%3C/svg%3E";

export function getImageUrl(path: string | null, size: ImageSize = 'w500'): string {
  if (!path) {
    return POSTER_PLACEHOLDER;
  }
  return `${envConfig.tmdbImageUrl}/${size}${path}`;
}

export const movieService = {
  getMarvelMovies,
  getMovieDetail,
  getGenres,
  getImageUrl,
  clearMarvelMoviesCache,
};
