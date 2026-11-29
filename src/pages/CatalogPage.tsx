import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Button } from '../components/Button';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { GenreFilter } from '../components/GenreFilter';
import { MovieGrid } from '../components/MovieGrid';
import { Pagination } from '../components/Pagination';
import { PhaseFilter } from '../components/PhaseFilter';
import { SearchBar } from '../components/SearchBar';
import { SortSelect } from '../components/SortSelect';
import { useDebounce } from '../hooks/useDebounce';
import { useMarvelMovies } from '../hooks/useMarvelMovies';
import { Phase, SortOption } from '../types';
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
  parseSortParam,
  queryMarvelMovies,
} from '../utils/movieQuery';
import { parsePhaseParam } from '../utils/phases';
import './CatalogPage.css';

export function CatalogPage() {
  const { movies, genres, loading, error, refetch } = useMarvelMovies();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get('q') ?? '';
  const rawGenre = searchParams.get('genre');
  const selectedGenre = rawGenre && /^\d+$/.test(rawGenre) ? Number(rawGenre) : null;
  const selectedPhase = parsePhaseParam(searchParams.get('phase'));
  const selectedSort = parseSortParam(searchParams.get('sort'));
  const rawPage = Number(searchParams.get('page'));
  const requestedPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const [searchInput, setSearchInput] = useState<string>(urlQuery);
  const debouncedSearch = useDebounce(searchInput, 500);

  // Sinkronkan input saat URL berubah (mis. back/forward browser atau reset)
  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  // Perbarui param q setelah debounce 500ms & reset page ke 1
  useEffect(() => {
    const trimmedDebounced = debouncedSearch.trim();
    const trimmedUrl = urlQuery.trim();
    if (trimmedDebounced === trimmedUrl) return;

    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (trimmedDebounced) {
          next.set('q', trimmedDebounced);
        } else {
          next.delete('q');
        }
        next.delete('page');
        return next;
      },
      { replace: true },
    );
  }, [debouncedSearch, urlQuery, setSearchParams]);

  const queryResult = useMemo(
    () =>
      queryMarvelMovies(movies, {
        q: urlQuery,
        genre: selectedGenre,
        phase: selectedPhase,
        sort: selectedSort,
        page: requestedPage,
        pageSize: DEFAULT_PAGE_SIZE,
      }),
    [movies, urlQuery, selectedGenre, selectedPhase, selectedSort, requestedPage],
  );

  // Clamp param page di URL jika melebihi totalPages setelah data termuat
  useEffect(() => {
    if (loading || error) return;
    if (requestedPage > queryResult.totalPages) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (queryResult.totalPages <= 1) {
            next.delete('page');
          } else {
            next.set('page', String(queryResult.totalPages));
          }
          return next;
        },
        { replace: true },
      );
    }
  }, [loading, error, requestedPage, queryResult.totalPages, setSearchParams]);

  const handleGenreChange = (genreId: number | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (genreId !== null) {
        next.set('genre', String(genreId));
      } else {
        next.delete('genre');
      }
      next.delete('page');
      return next;
    });
  };

  const handlePhaseChange = (phase: Phase | null) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (phase !== null) {
        next.set('phase', String(phase));
      } else {
        next.delete('phase');
      }
      next.delete('page');
      return next;
    });
  };

  const handleSortChange = (sort: SortOption) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (sort === DEFAULT_SORT) {
        next.delete('sort');
      } else {
        next.set('sort', sort);
      }
      next.delete('page');
      return next;
    });
  };

  const handlePageChange = (page: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (page <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(page));
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const hasActiveFilters =
    Boolean(urlQuery.trim()) ||
    selectedGenre !== null ||
    selectedPhase !== null ||
    selectedSort !== DEFAULT_SORT;

  return (
    <section className="section catalog-page">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Katalog Lengkap</span>
          <h1 className="section__title">Film Marvel Cinematic Universe</h1>
          <p className="section__desc">
            Cari, filter berdasarkan genre atau Fase MCU, dan urutkan film sesuai
            keinginanmu. Semua filter tersinkronisasi dengan URL.
          </p>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-toolbar__top">
            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              placeholder="Cari judul film MCU (mis. Avengers, Spider-Man, Iron Man)..."
            />
            <div className="catalog-toolbar__selects">
              <GenreFilter
                genres={genres}
                selectedGenre={selectedGenre}
                onChange={handleGenreChange}
              />
              <SortSelect value={selectedSort} onChange={handleSortChange} />
            </div>
          </div>

          <div className="catalog-toolbar__bottom">
            <PhaseFilter
              selectedPhase={selectedPhase}
              onChange={handlePhaseChange}
            />

            <div className="catalog-toolbar__meta">
              {!loading && !error && (
                <p className="catalog-summary" aria-live="polite">
                  {queryResult.totalItems > 0 ? (
                    <>
                      Menampilkan{' '}
                      <strong>
                        {queryResult.startIndex}–{queryResult.endIndex}
                      </strong>{' '}
                      dari <strong>{queryResult.totalItems}</strong> film
                    </>
                  ) : (
                    <>Menampilkan 0 film</>
                  )}
                </p>
              )}

              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={handleResetFilters}>
                  Reset filter
                </Button>
              )}
            </div>
          </div>
        </div>

        {error ? (
          <ErrorMessage
            title="Gagal Memuat Katalog Film"
            message={error}
            onRetry={refetch}
          />
        ) : !loading && queryResult.totalItems === 0 ? (
          <EmptyState
            title="Film tidak ditemukan"
            description="Tidak ada film MCU yang cocok dengan kata kunci atau kombinasi filter yang dipilih."
            actionLabel="Atur ulang filter"
            onAction={handleResetFilters}
          />
        ) : (
          <>
            <MovieGrid
              movies={queryResult.items}
              loading={loading}
              skeletonCount={DEFAULT_PAGE_SIZE}
            />
            {!loading && (
              <Pagination
                currentPage={queryResult.currentPage}
                totalPages={queryResult.totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
