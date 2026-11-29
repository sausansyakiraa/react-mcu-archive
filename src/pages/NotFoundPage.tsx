import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="section not-found-page">
      <div className="container">
        <div className="not-found-card">
          <span className="not-found-card__code">404</span>
          <h1 className="not-found-card__title">Halaman Tidak Ditemukan</h1>
          <p className="not-found-card__desc">
            Maaf, alamat yang kamu tuju tidak tersedia di MCU Archive. Periksa kembali
            URL atau kembali ke halaman utama.
          </p>
          <div className="not-found-card__actions">
            <Link to="/" className="btn btn--primary btn--md">
              Kembali ke Beranda
            </Link>
            <Link to="/film" className="btn btn--secondary btn--md">
              Buka Katalog Film
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
