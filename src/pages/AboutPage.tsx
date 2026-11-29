import fotoJpg from '../assets/foto-saya.jpg';
import fotoWebp from '../assets/foto-saya.webp';
import { envConfig } from '../services/config';
import './AboutPage.css';

export function AboutPage() {
  return (
    <section className="section about-page">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Dokumentasi Teknis &middot; Tugas 8 PAW</span>
          <h1 className="section__title">Tentang {envConfig.appName}</h1>
          <p className="section__desc">
            Aplikasi katalog film Marvel Cinematic Universe berbasis React 18,
            TypeScript, dan Vite yang dibangun untuk mata kuliah Pengembangan Aplikasi Web.
          </p>
        </div>

        <div className="about-profile-card">
          <div className="about-profile-card__photo-wrap">
            <picture>
              <source srcSet={fotoWebp} type="image/webp" />
              <img
                src={fotoJpg}
                alt={`Foto ${envConfig.studentName}`}
                className="about-profile-card__photo"
                loading="lazy"
              />
            </picture>
          </div>

          <div className="about-profile-card__info">
            <span className="badge badge--accent">Identitas Pembuat</span>
            <h2 className="about-profile-card__name">{envConfig.studentName}</h2>
            <p className="about-profile-card__meta">
              NIM: <strong>{envConfig.studentNim}</strong> &middot; S1 Teknik Informatika
              &middot; UIN Sunan Gunung Djati Bandung (Angkatan 2024, Semester 5)
            </p>
            <p className="about-profile-card__desc">
              Versi aplikasi: <strong>v{envConfig.appVersion}</strong>. Identitas visual
              aplikasi ini diselaraskan dengan website profil pribadi (palet Lilac/Pink
              Soft, tipografi Fraunces &amp; Plus Jakarta Sans, serta dukungan mode
              terang/gelap).
            </p>
            <div className="about-profile-card__links">
              <a
                href="https://github.com/sausansyakiraa"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                GitHub
              </a>
              <a
                href="https://instagram.com/snsyrrsy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="about-grid">
          <article className="about-card">
            <h2 className="about-card__title">1. Routing &amp; Layout</h2>
            <p className="about-card__text">
              Navigasi sisi klien menggunakan <code>react-router-dom</code> v6 dengan{' '}
              <code>basename=&#123;import.meta.env.BASE_URL&#125;</code> agar aman
              di-deploy pada subpath. <code>RootLayout</code> (Navbar, <code>Outlet</code>,
              Footer) membungkus seluruh halaman, sedangkan rute <code>/film</code> memakai
              nested layout <code>FilmLayout</code> (breadcrumb + <code>Outlet</code>).
            </p>
            <ul className="about-list">
              <li><code>/</code> &mdash; Beranda (hero, film terbaru, rating tertinggi)</li>
              <li><code>/film</code> &mdash; Katalog film MCU (search, filter, sort, pagination)</li>
              <li><code>/film/:id</code> &mdash; Dynamic route detail film MCU</li>
              <li><code>/favorit</code> &mdash; Daftar favorit &amp; editor catatan pribadi</li>
              <li><code>/tentang</code> &mdash; Dokumentasi arsitektur &amp; identitas</li>
              <li><code>*</code> &mdash; Halaman 404 Not Found</li>
            </ul>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">2. Lima Jenis State Management</h2>
            <ul className="about-list">
              <li>
                <strong>Local state:</strong> status buka/tutup menu hamburger (
                <code>Navbar.tsx</code>) dan toggle &ldquo;Lihat selengkapnya&rdquo; sinopsis (
                <code>MovieDetailPage.tsx</code>).
              </li>
              <li>
                <strong>Global state (Context API):</strong> <code>FavoritesContext</code>{' '}
                (favorit &amp; catatan) dan <code>ThemeContext</code> (mode terang/gelap)
                yang tersimpan di <code>localStorage</code> via <code>useLocalStorage</code>.
              </li>
              <li>
                <strong>Server state:</strong> data TMDB melalui <code>useFetch</code>,{' '}
                <code>useMarvelMovies</code>, dan <code>useMovieDetail</code> dengan{' '}
                <code>AbortController</code>.
              </li>
              <li>
                <strong>URL state:</strong> parameter <code>q</code>, <code>genre</code>,{' '}
                <code>phase</code>, <code>sort</code>, dan <code>page</code> melalui{' '}
                <code>useSearchParams</code> di <code>CatalogPage.tsx</code>.
              </li>
              <li>
                <strong>Form state:</strong> controlled inputs pada <code>SearchBar.tsx</code>{' '}
                dan form tervalidasi pada <code>NoteForm.tsx</code>.
              </li>
            </ul>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">3. Alur Data Fetching &amp; Error Handling</h2>
            <p className="about-card__text">
              Endpoint <code>/search/movie</code> pada TMDB tidak mendukung filter per
              rumah produksi. Oleh karena itu, <code>movieService.getMarvelMovies()</code>{' '}
              mengambil seluruh halaman <code>/discover/movie</code> dengan{' '}
              <code>with_companies=420</code> (Marvel Studios), menggabungkan hasilnya
              dengan <code>Promise.all</code>, melakukan deduplikasi berdasarkan{' '}
              <code>id</code>, lalu menyimpannya di cache level modul.
            </p>
            <p className="about-card__text">
              Pencarian, filter genre/fase, pengurutan, dan pagination selanjutnya
              dijalankan secara instan di sisi klien lewat fungsi murni di{' '}
              <code>src/utils/movieQuery.ts</code>. Setiap halaman berdata menyediakan
              tampilan <strong>Loading</strong> (skeleton/spinner), <strong>Error</strong>{' '}
              (dengan tombol &ldquo;Coba lagi&rdquo;), dan <strong>Empty State</strong>.
            </p>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">4. Custom Hooks</h2>
            <ul className="about-list">
              <li><code>useFetch&lt;T&gt;</code> &mdash; wrapper generik state async + pembatalan <code>AbortController</code>.</li>
              <li><code>useMarvelMovies</code> &mdash; memuat daftar film Marvel &amp; genre yang relevan.</li>
              <li><code>useMovieDetail</code> &mdash; memuat detail, cast, dan trailer film berdasarkan ID.</li>
              <li><code>useDebounce&lt;T&gt;</code> &mdash; menunda pembaruan pencarian selama 500ms.</li>
              <li><code>useLocalStorage&lt;T&gt;</code> &mdash; sinkronisasi state dengan <code>localStorage</code>.</li>
            </ul>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">5. Struktur Folder &amp; Separation of Concerns</h2>
            <p className="about-card__text">
              Kode dipisahkan secara tegas: <code>components/</code> fokus pada UI reusable,{' '}
              <code>pages/</code> menyusun tampilan per rute, <code>layouts/</code> menata
              kerangka halaman, <code>hooks/</code> mengelola logika &amp; siklus hidup
              request, <code>context/</code> menangani state global, <code>services/</code>{' '}
              menjadi satu-satunya layer yang memanggil <code>fetch</code>,{' '}
              <code>utils/</code> berisi fungsi murni (query, fase, validasi, format), dan{' '}
              <code>types/</code> mendefinisikan kontrak TypeScript tanpa <code>any</code>.
            </p>
          </article>

          <article className="about-card">
            <h2 className="about-card__title">6. Environment Variables &amp; Sumber Desain</h2>
            <p className="about-card__text">
              Seluruh variabel lingkungan (<code>VITE_APP_NAME</code>,{' '}
              <code>VITE_APP_VERSION</code>, <code>VITE_TMDB_API_KEY</code>, dll.) dibaca
              terpusat di <code>src/services/config.ts</code>. Perlu dicatat bahwa semua
              variabel berawalan <code>VITE_*</code> disisipkan ke bundle frontend saat build
              sehingga terlihat di browser; untuk aplikasi produksi berskala besar, kunci
              rahasia sebaiknya disembunyikan di balik backend proxy.
            </p>
            <p className="about-card__text">
              Token warna, tipografi, radius, shadow, serta komponen toolbar &amp; kartu
              diturunkan langsung dari web profil pribadi (<code>src/styles/tokens.css</code>).
            </p>
          </article>
        </div>

        <aside className="about-disclaimer" aria-label="Disclaimer dan Atribusi">
          <h2 className="about-disclaimer__title">Disclaimer &amp; Atribusi</h2>
          <p>
            Proyek ini adalah tugas kuliah non-komersial dan tidak berafiliasi dengan,
            disponsori, atau didukung oleh Marvel Studios / The Walt Disney Company. Marvel
            dan nama terkait adalah merek dagang pemiliknya masing-masing.
          </p>
          <p>
            Data film disediakan oleh TMDB. Aplikasi ini menggunakan TMDB API tetapi tidak
            didukung atau disertifikasi oleh TMDB.
          </p>
        </aside>
      </div>
    </section>
  );
}
