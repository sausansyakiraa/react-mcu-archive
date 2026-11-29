import { Link, Outlet, useParams } from 'react-router-dom';
import './FilmLayout.css';

export function FilmLayout() {
  const { id } = useParams();

  return (
    <div className="film-layout">
      <div className="film-layout__bar">
        <div className="container film-layout__bar-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="breadcrumb__link">
              Beranda
            </Link>
            <span className="breadcrumb__sep" aria-hidden="true">
              /
            </span>
            {id ? (
              <>
                <Link to="/film" className="breadcrumb__link">
                  Katalog Film
                </Link>
                <span className="breadcrumb__sep" aria-hidden="true">
                  /
                </span>
                <span className="breadcrumb__current" aria-current="page">
                  Detail Film #{id}
                </span>
              </>
            ) : (
              <span className="breadcrumb__current" aria-current="page">
                Katalog Film
              </span>
            )}
          </nav>

          {id && (
            <Link to="/film" className="film-layout__back">
              &larr; Kembali ke Katalog
            </Link>
          )}
        </div>
      </div>

      <Outlet />
    </div>
  );
}
