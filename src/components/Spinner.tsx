import './Spinner.css';

export interface SpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Spinner({
  label = 'Memuat data film...',
  size = 'md',
}: SpinnerProps) {
  return (
    <div className={`spinner-wrap spinner-wrap--${size}`} role="status" aria-live="polite">
      <span className="spinner-ring" aria-hidden="true" />
      {label && <p className="spinner-label">{label}</p>}
    </div>
  );
}
