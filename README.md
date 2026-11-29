# MCU Archive

Aplikasi katalog film **Marvel Cinematic Universe (MCU)** berbasis **React 18 + TypeScript + Vite** untuk Tugas 8 mata kuliah **Pengembangan Aplikasi Web** (React Routing, State Management, Data Fetching, dan Application Architecture).

- **Nama Mahasiswa:** Sausan Syakira R (dapat disesuaikan di `.env`)
- **NIM:** Lihat `VITE_STUDENT_NIM` di `.env`
- **Program Studi:** Teknik Informatika, UIN Sunan Gunung Djati Bandung

---

## Ringkasan Arsitektur Teknis

### 1. Routing & Navigasi (`react-router-dom` v6)
Aplikasi menggunakan client-side routing dengan `BrowserRouter basename={import.meta.env.BASE_URL}` agar kompatibel dengan deploy di root maupun subpath.
- `/` — **Beranda**: hero bergaya web profil, ringkasan statistik, rilisan terbaru, dan film rating tertinggi.
- `/film` — **Katalog Film** (di dalam nested `FilmLayout` dengan `<Outlet />`): pencarian, filter genre, filter Fase MCU, pengurutan, dan pagination.
- `/film/:id` — **Detail Film** (dynamic route di dalam `FilmLayout`): backdrop, poster, sinopsis, 8 pemeran utama, trailer YouTube, tombol favorit, dan form catatan pribadi.
- `/favorit` — **Film Favorit**: daftar film yang disimpan beserta catatan & rating pribadi (dapat diedit langsung).
- `/tentang` — **Tentang**: dokumentasi teknis aplikasi, identitas mahasiswa, dan disclaimer.
- `*` — **404 Not Found**.

`RootLayout` (`Navbar`, `<Outlet />`, `Footer`) membungkus seluruh rute, sedangkan `FilmLayout` membungkus `/film` dan `/film/:id`.

### 2. Lima Jenis State Management
1. **Local State**: buka/tutup menu navbar mobile di `src/components/Navbar.tsx`, toggle *"Lihat selengkapnya"* sinopsis di `src/pages/MovieDetailPage.tsx`, dan mode edit inline di `src/pages/FavoritesPage.tsx`.
2. **Global State (Context API)**:
   - `src/context/FavoritesContext.tsx`: menyimpan film favorit & catatan pribadi ke `localStorage` melalui `useLocalStorage` (hook `useFavorites()`).
   - `src/context/ThemeContext.tsx`: mengelola mode terang/gelap (`data-theme="dark"`) dan menyimpannya ke `localStorage` (hook `useTheme()`).
3. **Server State**: `src/hooks/useFetch.ts`, `src/hooks/useMarvelMovies.ts`, dan `src/hooks/useMovieDetail.ts` mengelola `data`, `loading`, `error`, dan `refetch` serta membatalkan request lama menggunakan `AbortController`.
4. **URL State**: `src/pages/CatalogPage.tsx` menyinkronkan parameter `q`, `genre`, `phase`, `sort`, dan `page` melalui `useSearchParams` sehingga URL dapat dibagikan dan tetap konsisten saat di-refresh.
5. **Form State**: controlled inputs pada `src/components/SearchBar.tsx` dan form catatan tervalidasi pada `src/components/NoteForm.tsx`.

### 3. Alur Data Fetching & Strategi Query
Endpoint `/search/movie` milik TMDB tidak menyediakan filter berdasarkan rumah produksi (`with_companies`). Oleh sebab itu:
- `src/services/movieService.ts` memanggil `/discover/movie` dengan `with_companies=420` (Marvel Studios), `sort_by=primary_release_date.asc`, `primary_release_date.lte=<hari ini>`, `vote_count.gte=50`, `include_adult=false`, `without_genres=99`, dan `language=id-ID`.
- Halaman pertama diambil lebih dulu, lalu halaman `2..total_pages` diambil paralel dengan `Promise.all`, digabungkan, dideduplikasi berdasarkan `id`, dan di-cache di level modul (dibersihkan saat `refetch`).
- Pencarian, filter genre & Fase MCU (`src/utils/phases.ts`), sorting, dan pagination dikerjakan di sisi klien lewat fungsi murni `src/utils/movieQuery.ts`.
- Setiap halaman berdata memiliki state **Loading** (`MovieGrid` skeleton / `Spinner`), **Error** (`ErrorMessage` + tombol *"Coba lagi"*), dan **Empty State** (`EmptyState` + tombol reset filter).

### 4. Custom Hooks (`src/hooks/`)
- `useFetch<T>`: pengelolaan generic async fetch dengan `AbortController`.
- `useMarvelMovies`: mengambil katalog film Marvel Studios dan menyaring genre yang relevan.
- `useMovieDetail`: mengambil detail film (termasuk `credits` & `videos`) serta memvalidasi bahwa film diproduksi oleh Marvel Studios (company id `420`).
- `useDebounce<T>`: menunda pembaruan query pencarian selama 500ms.
- `useLocalStorage<T>`: persistensi state ke `localStorage`.

### 5. Struktur Folder & Separation of Concerns
```text
src/
  assets/       Aset gambar dari web profil
  components/   16 komponen UI reusable + CSS masing-masing
  context/      FavoritesContext & ThemeContext
  hooks/        5 custom hooks
  layouts/      RootLayout & FilmLayout
  pages/        HomePage, CatalogPage, MovieDetailPage, FavoritesPage, AboutPage, NotFoundPage
  services/     config.ts, http.ts, movieService.ts (satu-satunya layer fetch)
  styles/       tokens.css (design tokens web profil) & global.css
  types/        Interface & union types TypeScript (tanpa any)
  utils/        Fungsi murni: movieQuery.ts, phases.ts, validation.ts, format.ts
```

### 6. Environment Variables
Seluruh variabel env dibaca hanya di `src/services/config.ts`.
> **Catatan Keamanan:** Semua variabel berawalan `VITE_*` akan dibundle ke kode JavaScript frontend dan dapat dilihat oleh pengguna di browser. Jangan pernah menaruh secret backend/server pada variabel `VITE_*`. Untuk aplikasi produksi sungguhan, gunakan backend proxy untuk menyembunyikan API key.

### 7. Sumber Desain
Seluruh design tokens (`src/styles/tokens.css`) — termasuk palet warna Light Mode (Lilac `#7C5CD6`) dan Dark Mode (Pink Soft `#F5A3C7`), tipografi (`Fraunces` & `Plus Jakarta Sans`), border radius, shadow berlapis, gaya tombol, toolbar, kartu, serta breakpoint responsif — diekstrak langsung dari website profil pribadi Sausan Syakira R.

---

## Cara Mendapatkan API Key TMDB
1. Buat akun gratis di [https://www.themoviedb.org/signup](https://www.themoviedb.org/signup).
2. Masuk ke **Settings > API** pada akun TMDB Anda.
3. Ajukan **API Key (Developer)** untuk keperluan pendidikan/non-komersial.
4. Salin **API Key (v3 auth)** dan masukkan ke file `.env` pada variabel `VITE_TMDB_API_KEY`.

---

## Cara Install, Run, dan Build
```bash
# 1. Salin file contoh environment
cp .env.example .env
# Lalu isi VITE_TMDB_API_KEY, VITE_STUDENT_NAME, dan VITE_STUDENT_NIM di .env

# 2. Install dependency
npm install

# 3. Jalankan development server
npm run dev

# 4. Cek lint & TypeScript + build produksi
npm run lint
npm run build

# 5. Pratinjau hasil build
npm run preview
```

---

## Deploy ke Website Pribadi (Subpath)
1. Buka file `.env` dan atur `VITE_BASE_PATH` sesuai subpath tujuan, misalnya:
   ```env
   VITE_BASE_PATH=/mcu-archive/
   ```
2. Jalankan `npm run build`.
3. Unggah seluruh isi folder `dist/` ke folder subpath pada hosting Anda (misalnya `public_html/mcu-archive/`).
4. File `public/.htaccess` (untuk Apache/cPanel) dan `public/404.html` (untuk hosting statis seperti GitHub Pages) otomatis ikut tersalin ke `dist/` agar refresh langsung di `/film/123` tidak menghasilkan 404.

---

## Checklist Screenshot Laporan
- [ ] **Beranda (`/`)**: tampilan hero, rilisan terbaru, dan rating tertinggi (Light & Dark mode).
- [ ] **Katalog (`/film`)**: pencarian, filter genre, filter Fase MCU, sorting, pagination, dan URL query params (`?q=...&phase=...&sort=...&page=...`).
- [ ] **Detail Film (`/film/:id`)**: backdrop, poster, sinopsis, pemeran utama, trailer YouTube, dan tombol favorit.
- [ ] **Form Validasi Catatan Pribadi**: contoh pesan error saat input kosong/tidak valid dan pesan sukses saat tersimpan.
- [ ] **Halaman Favorit (`/favorit`)**: daftar film favorit dengan catatan pribadi yang dapat diedit.
- [ ] **Loading, Error, dan Empty State**:
  - Loading skeleton / spinner saat memuat data.
  - Error state (uji dengan mengisi `VITE_TMDB_API_KEY` yang salah/kosong).
  - Empty state (uji dengan kata kunci pencarian ngawur di `/film`).
- [ ] **Responsivitas**: tampilan pada lebar layar 360px (mobile), 768px (tablet), dan 1280px (desktop).

---

## Atribusi & Disclaimer
- Data film disediakan oleh TMDB. Aplikasi ini menggunakan TMDB API tetapi tidak didukung atau disertifikasi oleh TMDB.
- Proyek ini adalah tugas kuliah non-komersial dan tidak berafiliasi dengan, disponsori, atau didukung oleh Marvel Studios / The Walt Disney Company. Marvel dan nama terkait adalah merek dagang pemiliknya masing-masing.
