import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { ThemeProvider } from './context/ThemeContext';
import { FilmLayout } from './layouts/FilmLayout';
import { RootLayout } from './layouts/RootLayout';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

function StaticHostingRedirectHandler() {
  const navigate = useNavigate();

  useEffect(() => {
    const savedRedirect = sessionStorage.getItem('mcu-archive-redirect');
    if (!savedRedirect) return;
    sessionStorage.removeItem('mcu-archive-redirect');

    const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
    const stripped =
      base && savedRedirect.startsWith(base)
        ? savedRedirect.slice(base.length) || '/'
        : savedRedirect;

    navigate(stripped, { replace: true });
  }, [navigate]);

  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <FavoritesProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <StaticHostingRedirectHandler />
          <Routes>
            <Route element={<RootLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/film" element={<FilmLayout />}>
                <Route index element={<CatalogPage />} />
                <Route path=":id" element={<MovieDetailPage />} />
              </Route>
              <Route path="/favorit" element={<FavoritesPage />} />
              <Route path="/tentang" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritesProvider>
    </ThemeProvider>
  );
}

export default App;
