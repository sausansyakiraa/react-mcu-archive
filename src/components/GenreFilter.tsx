import { Genre } from '../types';
import './GenreFilter.css';

export interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: number | null;
  onChange: (genreId: number | null) => void;
}

export function GenreFilter({
  genres,
  selectedGenre,
  onChange,
}: GenreFilterProps) {
  return (
    <div className="genre-filter">
      <label htmlFor="genre-select" className="genre-filter__label">
        Genre
      </label>
      <select
        id="genre-select"
        className="genre-filter__select"
        value={selectedGenre === null ? '' : String(selectedGenre)}
        onChange={(event) => {
          const val = event.target.value;
          onChange(val ? Number(val) : null);
        }}
      >
        <option value="">Semua Genre</option>
        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
}
