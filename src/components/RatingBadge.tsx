import { formatRating } from '../utils/format';
import './RatingBadge.css';

export interface RatingBadgeProps {
  rating: number;
  max?: number;
  label?: string;
  variant?: 'tmdb' | 'personal';
}

export function RatingBadge({
  rating,
  max = 10,
  label,
  variant = 'tmdb',
}: RatingBadgeProps) {
  const formatted = variant === 'personal' ? String(rating) : formatRating(rating);
  const ariaLabel = label ?? `Rating ${formatted} dari ${max}`;

  return (
    <span
      className={`rating-badge rating-badge--${variant}`}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <svg
        viewBox="0 0 24 24"
        width="14"
        height="14"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <span>{formatted}</span>
      {variant === 'personal' && <span className="rating-badge__max">/{max}</span>}
    </span>
  );
}
