import { FormEvent, useEffect, useState } from 'react';
import { NoteFormValues, PersonalNote } from '../types';
import {
  getTodayLocalDateString,
  isNoteFormValid,
  NOTE_MAX_LENGTH,
  NOTE_MIN_LENGTH,
  validateNoteForm,
} from '../utils/validation';
import { Button } from './Button';
import './NoteForm.css';

export interface NoteFormProps {
  initialNote?: PersonalNote;
  onSave: (note: Omit<PersonalNote, 'updatedAt'>) => void;
  onCancel?: () => void;
  submitLabel?: string;
}

interface TouchedFields {
  rating: boolean;
  note: boolean;
  watchedDate: boolean;
}

function toInitialValues(note?: PersonalNote): NoteFormValues {
  return {
    rating: note ? String(note.rating) : '',
    note: note ? note.note : '',
    watchedDate: note ? note.watchedDate : '',
  };
}

export function NoteForm({
  initialNote,
  onSave,
  onCancel,
  submitLabel = 'Simpan Catatan & Favoritkan',
}: NoteFormProps) {
  const [values, setValues] = useState<NoteFormValues>(() =>
    toInitialValues(initialNote),
  );
  const [touched, setTouched] = useState<TouchedFields>({
    rating: false,
    note: false,
    watchedDate: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    setValues(toInitialValues(initialNote));
    setTouched({ rating: false, note: false, watchedDate: false });
    setSubmitted(false);
  }, [initialNote]);

  const errors = validateNoteForm(values);
  const valid = isNoteFormValid(errors);
  const noteLength = values.note.trim().length;

  const handleFieldChange = (field: keyof NoteFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (successMessage) {
      setSuccessMessage(null);
    }
  };

  const handleBlur = (field: keyof TouchedFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setTouched({ rating: true, note: true, watchedDate: true });

    const currentErrors = validateNoteForm(values);
    if (!isNoteFormValid(currentErrors)) {
      return;
    }

    onSave({
      rating: Number(values.rating),
      note: values.note.trim(),
      watchedDate: values.watchedDate.trim(),
    });

    setSuccessMessage('Catatan pribadi berhasil disimpan dan film ditambahkan ke Favorit!');
  };

  const showRatingError = (touched.rating || submitted) && Boolean(errors.rating);
  const showNoteError = (touched.note || submitted) && Boolean(errors.note);
  const showDateError = (touched.watchedDate || submitted) && Boolean(errors.watchedDate);

  return (
    <form className="note-form" onSubmit={handleSubmit} noValidate>
      <div className="note-form__row">
        <div className="note-form__field">
          <label htmlFor="note-rating" className="note-form__label">
            Rating Pribadi (1–10) <span className="note-form__req">*</span>
          </label>
          <input
            id="note-rating"
            name="rating"
            type="number"
            min={1}
            max={10}
            step={1}
            className={`note-form__input ${showRatingError ? 'is-invalid' : ''}`}
            value={values.rating}
            onChange={(event) => handleFieldChange('rating', event.target.value)}
            onBlur={() => handleBlur('rating')}
            placeholder="Contoh: 9"
            aria-invalid={showRatingError}
            aria-describedby={showRatingError ? 'note-rating-error' : undefined}
          />
          {showRatingError && (
            <p id="note-rating-error" className="note-form__error" role="alert">
              {errors.rating}
            </p>
          )}
        </div>

        <div className="note-form__field">
          <label htmlFor="note-date" className="note-form__label">
            Tanggal Menonton <span className="note-form__opt">(opsional)</span>
          </label>
          <input
            id="note-date"
            name="watchedDate"
            type="date"
            max={getTodayLocalDateString()}
            className={`note-form__input ${showDateError ? 'is-invalid' : ''}`}
            value={values.watchedDate}
            onChange={(event) => handleFieldChange('watchedDate', event.target.value)}
            onBlur={() => handleBlur('watchedDate')}
            aria-invalid={showDateError}
            aria-describedby={showDateError ? 'note-date-error' : undefined}
          />
          {showDateError && (
            <p id="note-date-error" className="note-form__error" role="alert">
              {errors.watchedDate}
            </p>
          )}
        </div>
      </div>

      <div className="note-form__field">
        <div className="note-form__label-row">
          <label htmlFor="note-text" className="note-form__label">
            Catatan Pribadi <span className="note-form__req">*</span>
          </label>
          <span
            className={`note-form__counter ${
              noteLength > NOTE_MAX_LENGTH || (noteLength > 0 && noteLength < NOTE_MIN_LENGTH)
                ? 'is-warn'
                : ''
            }`}
          >
            {noteLength}/{NOTE_MAX_LENGTH} karakter (min. {NOTE_MIN_LENGTH})
          </span>
        </div>
        <textarea
          id="note-text"
          name="note"
          rows={4}
          className={`note-form__textarea ${showNoteError ? 'is-invalid' : ''}`}
          value={values.note}
          onChange={(event) => handleFieldChange('note', event.target.value)}
          onBlur={() => handleBlur('note')}
          placeholder="Tulis kesan, adegan favorit, atau ulasan singkat Anda tentang film ini..."
          aria-invalid={showNoteError}
          aria-describedby={showNoteError ? 'note-text-error' : undefined}
        />
        {showNoteError && (
          <p id="note-text-error" className="note-form__error" role="alert">
            {errors.note}
          </p>
        )}
      </div>

      {successMessage && (
        <p className="note-form__success" role="status" aria-live="polite">
          {successMessage}
        </p>
      )}

      <div className="note-form__actions">
        <Button type="submit" variant="primary" size="sm" disabled={submitted && !valid}>
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            Batal
          </Button>
        )}
      </div>
    </form>
  );
}
