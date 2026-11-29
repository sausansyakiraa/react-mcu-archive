import { Outlet } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import './RootLayout.css';

export function RootLayout() {
  return (
    <div className="root-layout">
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>
      <Navbar />
      <main id="main-content" className="root-layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
