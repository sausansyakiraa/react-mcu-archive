import './Pagination.css';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

type PageItem = number | 'ellipsis-left' | 'ellipsis-right';

function buildPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items: PageItem[] = [1];

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    items.push('ellipsis-left');
  }

  for (let p = start; p <= end; p += 1) {
    items.push(p);
  }

  if (end < totalPages - 1) {
    items.push('ellipsis-right');
  }

  items.push(totalPages);
  return items;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const items = buildPageItems(currentPage, totalPages);

  const handleSelect = (page: number) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="pagination" aria-label="Navigasi halaman katalog">
      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        onClick={() => handleSelect(currentPage - 1)}
        disabled={currentPage <= 1}
        aria-label="Halaman sebelumnya"
      >
        &larr; Sebelumnya
      </button>

      <ul className="pagination__list">
        {items.map((item) => {
          if (item === 'ellipsis-left' || item === 'ellipsis-right') {
            return (
              <li key={item} className="pagination__ellipsis" aria-hidden="true">
                &hellip;
              </li>
            );
          }
          const isCurrent = item === currentPage;
          return (
            <li key={item}>
              <button
                type="button"
                className={`pagination__btn ${isCurrent ? 'is-active' : ''}`}
                onClick={() => handleSelect(item)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Halaman ${item}`}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        className="pagination__btn pagination__btn--nav"
        onClick={() => handleSelect(currentPage + 1)}
        disabled={currentPage >= totalPages}
        aria-label="Halaman berikutnya"
      >
        Berikutnya &rarr;
      </button>
    </nav>
  );
}
