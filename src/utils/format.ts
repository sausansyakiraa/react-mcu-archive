export function formatReleaseYear(releaseDate: string): string {
  if (!releaseDate) return '—';
  return releaseDate.slice(0, 4);
}

export function formatReleaseDate(releaseDate: string): string {
  if (!releaseDate) return 'Tanggal tidak diketahui';
  const parsed = new Date(`${releaseDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return releaseDate;
  }
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

export function formatRuntime(minutes: number | null): string {
  if (!minutes || minutes <= 0) return 'Durasi tidak diketahui';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} menit`;
  if (mins === 0) return `${hours} jam`;
  return `${hours} jam ${mins} menit`;
}

export function formatRating(voteAverage: number): string {
  if (!Number.isFinite(voteAverage) || voteAverage <= 0) {
    return 'N/A';
  }
  return voteAverage.toFixed(1);
}
