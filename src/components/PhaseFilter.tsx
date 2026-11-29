import { Phase } from '../types';
import { PHASE_OPTIONS } from '../utils/phases';
import './PhaseFilter.css';

export interface PhaseFilterProps {
  selectedPhase: Phase | null;
  onChange: (phase: Phase | null) => void;
}

export function PhaseFilter({ selectedPhase, onChange }: PhaseFilterProps) {
  return (
    <div className="phase-filter" role="group" aria-label="Filter berdasarkan Fase MCU">
      <button
        type="button"
        className={`phase-filter__btn ${selectedPhase === null ? 'is-active' : ''}`}
        onClick={() => onChange(null)}
        aria-pressed={selectedPhase === null}
      >
        Semua Fase
      </button>
      {PHASE_OPTIONS.map((option) => {
        const active = selectedPhase === option.value;
        return (
          <button
            key={option.value}
            type="button"
            className={`phase-filter__btn ${active ? 'is-active' : ''}`}
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            title={`${option.label} (${option.years})`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
