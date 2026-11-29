import { envConfig, isApiKeyConfigured } from './config';

export type ApiErrorCode =
  | 'MISSING_API_KEY'
  | 'UNAUTHORIZED'
  | 'NOT_FOUND'
  | 'RATE_LIMIT'
  | 'NETWORK'
  | 'HTTP_ERROR';

export class ApiError extends Error {
  readonly status?: number;
  readonly code: ApiErrorCode;

  constructor(message: string, code: ApiErrorCode, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
  }
}

export type QueryParamValue = string | number | boolean | undefined;

export async function request<T>(
  path: string,
  params: Record<string, QueryParamValue> = {},
  signal?: AbortSignal,
): Promise<T> {
  if (!isApiKeyConfigured()) {
    throw new ApiError(
      'API key TMDB belum dikonfigurasi. Silakan isi VITE_TMDB_API_KEY di file .env lalu muat ulang aplikasi.',
      'MISSING_API_KEY',
    );
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${envConfig.tmdbBaseUrl}${normalizedPath}`);

  url.searchParams.set('api_key', envConfig.tmdbApiKey);
  url.searchParams.set('language', 'id-ID');

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, String(value));
    }
  }

  let response: Response;
  try {
    response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal,
    });
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw err;
    }
    throw new ApiError(
      'Gagal terhubung ke server TMDB. Periksa koneksi internet Anda lalu coba lagi.',
      'NETWORK',
    );
  }

  if (!response.ok) {
    if (response.status === 401) {
      throw new ApiError(
        'API key TMDB tidak valid (401). Periksa kembali nilai VITE_TMDB_API_KEY di file .env.',
        'UNAUTHORIZED',
        401,
      );
    }
    if (response.status === 404) {
      throw new ApiError(
        'Data film tidak ditemukan di TMDB (404).',
        'NOT_FOUND',
        404,
      );
    }
    if (response.status === 429) {
      throw new ApiError(
        'Terlalu banyak permintaan ke TMDB API (429). Tunggu beberapa saat lalu coba lagi.',
        'RATE_LIMIT',
        429,
      );
    }
    throw new ApiError(
      `Permintaan ke TMDB gagal dengan status ${response.status}.`,
      'HTTP_ERROR',
      response.status,
    );
  }

  return (await response.json()) as T;
}
