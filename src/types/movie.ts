export type Phase = 1 | 2 | 3 | 4 | 5 | 6;

export type SortOption =
  | 'release_desc'
  | 'release_asc'
  | 'rating_desc'
  | 'popularity_desc'
  | 'title_asc';

export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface VideoItem {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface MovieDetail extends Omit<Movie, 'genre_ids'> {
  tagline: string;
  runtime: number | null;
  genres: Genre[];
  production_companies: ProductionCompany[];
  status: string;
  credits: {
    cast: CastMember[];
  };
  videos: {
    results: VideoItem[];
  };
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface MovieQueryParams {
  q: string;
  genre: number | null;
  phase: Phase | null;
  sort: SortOption;
  page: number;
  pageSize: number;
}

export interface MovieQueryResult {
  items: Movie[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  startIndex: number;
  endIndex: number;
}

export interface PersonalNote {
  rating: number;
  note: string;
  watchedDate: string;
  updatedAt: string;
}

export interface FavoriteMovie {
  movie: Movie;
  note?: PersonalNote;
  addedAt: string;
}

export interface NoteFormValues {
  rating: string;
  note: string;
  watchedDate: string;
}

export interface NoteFormErrors {
  rating?: string;
  note?: string;
  watchedDate?: string;
}
