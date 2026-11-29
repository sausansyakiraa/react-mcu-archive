import { SortOption } from '../types';
import { SORT_OPTIONS } from '../utils/movieQuery';
import './SortSelect.css';

export interface SortSelectProps {
  value: SortOption;
  onChange: (nextSort: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="sort-select">
      <label htmlFor="movie-sort" className="sort-select__label">
        Urutkan
      </label>
      <select
        id="movie-sort"
        className="sort-select__control"
        value={value}
        onChange={(event) => onChange(event.target.value as SortOption)}
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
