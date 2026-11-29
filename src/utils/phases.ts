import { Phase } from '../types';

/**
 * Pemetaan film MCU ke Fase berdasarkan tahun rilis film.
 * Fase 1: 2008–2012
 * Fase 2: 2013–2015
 * Fase 3: 2016–2019
 * Fase 4: 2021–2022
 * Fase 5: 2023–2025
 * Fase 6: 2026 dst.
 */
export interface PhaseOption {
  value: Phase;
  label: string;
  years: string;
}

export const PHASE_OPTIONS: readonly PhaseOption[] = [
  { value: 1, label: 'Fase 1', years: '2008–2012' },
  { value: 2, label: 'Fase 2', years: '2013–2015' },
  { value: 3, label: 'Fase 3', years: '2016–2019' },
  { value: 4, label: 'Fase 4', years: '2021–2022' },
  { value: 5, label: 'Fase 5', years: '2023–2025' },
  { value: 6, label: 'Fase 6', years: '2026+' },
] as const;

export function getMoviePhase(releaseDate: string): Phase {
  const year = Number(releaseDate.slice(0, 4));

  if (!Number.isFinite(year) || year <= 2012) {
    return 1;
  }
  if (year <= 2015) {
    return 2;
  }
  if (year <= 2019) {
    return 3;
  }
  if (year <= 2022) {
    return 4;
  }
  if (year <= 2025) {
    return 5;
  }
  return 6;
}

export function getPhaseLabel(phase: Phase): string {
  const found = PHASE_OPTIONS.find((item) => item.value === phase);
  return found ? found.label : `Fase ${phase}`;
}

export function parsePhaseParam(value: string | null): Phase | null {
  if (!value) return null;
  const num = Number(value);
  if (num === 1 || num === 2 || num === 3 || num === 4 || num === 5 || num === 6) {
    return num;
  }
  return null;
}
