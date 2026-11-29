export interface AppConfig {
  appName: string;
  appVersion: string;
  tmdbBaseUrl: string;
  tmdbImageUrl: string;
  tmdbApiKey: string;
  studentName: string;
  studentNim: string;
  basePath: string;
}

export const MARVEL_STUDIOS_COMPANY_ID = 420;

const rawApiKey = (import.meta.env.VITE_TMDB_API_KEY ?? '').trim();

export const envConfig: AppConfig = {
  appName: (import.meta.env.VITE_APP_NAME ?? 'MCU Archive').trim() || 'MCU Archive',
  appVersion: (import.meta.env.VITE_APP_VERSION ?? '1.0.0').trim() || '1.0.0',
  tmdbBaseUrl:
    (import.meta.env.VITE_TMDB_BASE_URL ?? 'https://api.themoviedb.org/3')
      .trim()
      .replace(/\/+$/, ''),
  tmdbImageUrl:
    (import.meta.env.VITE_TMDB_IMAGE_URL ?? 'https://image.tmdb.org/t/p')
      .trim()
      .replace(/\/+$/, ''),
  tmdbApiKey: rawApiKey,
  studentName: (import.meta.env.VITE_STUDENT_NAME ?? 'Sausan Syakira R').trim() || 'Sausan Syakira R',
  studentNim: (import.meta.env.VITE_STUDENT_NIM ?? '000000000').trim() || '000000000',
  basePath: (import.meta.env.VITE_BASE_PATH ?? '/').trim() || '/',
};

export function isApiKeyConfigured(): boolean {
  return (
    envConfig.tmdbApiKey.length > 0 &&
    envConfig.tmdbApiKey !== 'isi_api_key_tmdb_di_sini'
  );
}
