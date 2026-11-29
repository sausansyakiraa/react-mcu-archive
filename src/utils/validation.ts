import { NoteFormErrors, NoteFormValues } from '../types';

export const NOTE_MIN_LENGTH = 10;
export const NOTE_MAX_LENGTH = 300;

export function getTodayLocalDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateNoteForm(values: NoteFormValues): NoteFormErrors {
  const errors: NoteFormErrors = {};

  const trimmedRating = values.rating.trim();
  if (!trimmedRating) {
    errors.rating = 'Rating pribadi wajib diisi (1–10).';
  } else {
    const parsedRating = Number(trimmedRating);
    if (!Number.isFinite(parsedRating) || parsedRating < 1 || parsedRating > 10) {
      errors.rating = 'Rating pribadi harus berupa angka antara 1 sampai 10.';
    }
  }

  const trimmedNote = values.note.trim();
  if (!trimmedNote) {
    errors.note = 'Catatan pribadi wajib diisi.';
  } else if (trimmedNote.length < NOTE_MIN_LENGTH) {
    errors.note = `Catatan minimal ${NOTE_MIN_LENGTH} karakter (saat ini ${trimmedNote.length}).`;
  } else if (trimmedNote.length > NOTE_MAX_LENGTH) {
    errors.note = `Catatan maksimal ${NOTE_MAX_LENGTH} karakter (saat ini ${trimmedNote.length}).`;
  }

  const trimmedDate = values.watchedDate.trim();
  if (trimmedDate) {
    const today = getTodayLocalDateString();
    if (trimmedDate > today) {
      errors.watchedDate = 'Tanggal menonton tidak boleh di masa depan.';
    }
  }

  return errors;
}

export function isNoteFormValid(errors: NoteFormErrors): boolean {
  return !errors.rating && !errors.note && !errors.watchedDate;
}
