import { ReactNode } from 'react';
import { Button } from './Button';
import './EmptyState.css';

export interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  extraAction?: ReactNode;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  extraAction,
}: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="30"
          height="30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path d="M8 11h6" />
        </svg>
      </div>
      <h3 className="empty-state__title">{title}</h3>
      <p className="empty-state__desc">{description}</p>
      {(onAction && actionLabel) || extraAction ? (
        <div className="empty-state__actions">
          {onAction && actionLabel && (
            <Button variant="secondary" size="sm" onClick={onAction}>
              {actionLabel}
            </Button>
          )}
          {extraAction}
        </div>
      ) : null}
    </div>
  );
}
