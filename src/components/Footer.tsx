import { Link } from 'react-router-dom';
import { envConfig } from '../services/config';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__top">
          <div className="footer__identity">
            <p className="footer__app">
              <strong>{envConfig.appName}</strong>{' '}
              <span className="badge badge--accent">v{envConfig.appVersion}</span>
            </p>
            <p className="footer__author">
              Dibuat oleh <strong>{envConfig.studentName}</strong> (NIM: {envConfig.studentNim}) &middot;
              Teknik Informatika, UIN Sunan Gunung Djati Bandung
            </p>
          </div>

          <div className="footer__links">
            <Link to="/film" className="footer__link">
              Katalog
            </Link>
            <Link to="/favorit" className="footer__link">
              Favorit
            </Link>
            <Link to="/tentang" className="footer__link">
              Tentang
            </Link>
            <a
              href="https://github.com/sausansyakiraa"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              GitHub
            </a>
            <a
              href="https://instagram.com/snsyrrsy"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="footer__legal">
          <p>
            Data film disediakan oleh TMDB. Aplikasi ini menggunakan TMDB API tetapi tidak
            didukung atau disertifikasi oleh TMDB.
          </p>
          <p>
            Proyek ini adalah tugas kuliah non-komersial dan tidak berafiliasi dengan,
            disponsori, atau didukung oleh Marvel Studios / The Walt Disney Company. Marvel
            dan nama terkait adalah merek dagang pemiliknya masing-masing.
          </p>
        </div>
      </div>
    </footer>
  );
}
