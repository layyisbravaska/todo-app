# Todo App

Aplikasi daftar interaktif dengan React.

## Fitur

- Tambah, edit, dan hapus kegiatan
- Tandai kegiatan selesai
- Filter kegiatan
- Data tersimpan di `localStorage`

## Teknologi

- React
- Vite

## Cara Menjalankan

1. Salin repository ini.
2. Jalankan `npm install`.
3. Jalankan `npm run dev`.
4. Buka alamat yang muncul di terminal.

## Struktur Komponen

```
App                 state: todos, filter
├── TodoForm        state: input
├── TodoFilter
└── TodoList
    └── TodoItem    state: isEditing, editText
```

| Komponen | State | Props yang diterima | Fungsi yang dipanggil ke atas |
|---|---|---|---|
| `App` | `todos`, `filter` | - | - |
| `TodoForm` | `input` | `addTodo` | `addTodo` |
| `TodoFilter` | - | `filter`, `setFilter` | `setFilter` |
| `TodoList` | - | `todos`, `toggleTodo`, `deleteTodo`, `editTodo` | - |
| `TodoItem` | `isEditing`, `editText` | `todo`, `toggleTodo`, `deleteTodo`, `editTodo` | `toggleTodo`, `deleteTodo`, `editTodo` |

**Keterangan:** data mengalir ke bawah lewat props, dan aksi pengguna naik ke `App` lewat pemanggilan fungsi. State `todos` dan `filter` dipegang oleh `App`.

## Jurnal AI

| Bagian | Isi |
|---|---|
| **Alat** | ChatGPT |
| **Prompt** | aku mau membuat aplikasi daftar interaktif menggunakan React. Aplikasinya harus memiliki fitur tambah, edit, hapus, menandai kegiatan selesai, filter kegiatan, dan menyimpan data menggunakan localStorage. Bagaimana struktur komponen yang sesuai? |
| **Hasil AI** | Commit pertama (`283743e`) "Add initial todo app components": kode awal aplikasi beserta komponen `TodoForm`, `TodoList`, `TodoItem`, `TodoFilter`, dibuat apa adanya dari ChatGPT. |
| **Verifikasi** | (1) Materi WAD03 sesi 2<br><br>(2) Materi WAD03 sesi 4<br><br>(3) Materi WAD03 sesi 5<br><br>(4) MDN Web Docs, "ARIA: aria-pressed attribute"<br><br>(5) WebAIM Contrast Checker |
| **Perubahan** | Beberapa sudah sesuai, tapi masih ada kesalahan:<br><br>(1) `TodoForm`: input tanpa label. Hanya ada placeholder. Perbaikan: saya menambah label dan id pada input.<br><br>(2) `TodoItem`: menandai selesai lewat `<span onClick>`. Itu tidak bisa dipakai dengan keyboard dan screen reader tidak tahu itu bisa diklik. Perbaikan: diganti checkbox.<br><br>(3) `TodoItem`: tombol Batal hanya menutup mode edit (`setIsEditing(false)`) tanpa mengembalikan `editText`, sehingga teks yang dibatalkan muncul lagi saat Edit dibuka. Perbaikan: dibuat fungsi `handleCancel` yang menjalankan `setEditText(todo.text)` lalu `setIsEditing(false)`, dan tombol Batal memakai `handleCancel`.<br><br>(4) `TodoItem`: input edit tanpa label, dan setelah klik Edit fokus keyboard hilang (tombolnya lenyap dari layar). Perbaikan: tambah label dan autofocus.<br><br>(5) Tombol "Edit" dan "Hapus" terbaca sama untuk semua item. Pengguna screen reader tidak tahu itu untuk kegiatan yang mana. Perbaikan: saya memberi nama yang menyebut kegiatannya.<br><br>(6) Teks yang hanya berisi spasi bisa tersimpan (`handleEdit` memeriksa `trim` tetapi mengirim teks tanpa `trim`). Perbaikan: `trim` sebelum menyimpan.<br><br>(7) State input dikelola di induk lalu dikirim lewat props. Perbaikan: dipindah ke `TodoForm`.<br><br>(8) Kontras teks dan border kurang kuat.<br><br>(9) Container aplikasi memakai `div`. Perbaikan: diganti `main` sebagai landmark.<br><br>(10) Tombol filter hanya menandai pilihan aktif lewat warna atau class. Perbaikan: tambah `aria-pressed`.<br><br>(11) `lang` masih "en" padahal isi berbahasa Indonesia, dan judul halaman masih bawaan. Perbaikan: `lang` dan judul diatur. |



## Jurnal AI — Tugas 4

### 1. Jurnal AI (1)
| Bagian | Isi |
| :--- | :--- |
| **Alat** | Agen di VScode |
| **Prompt** | Tolong saya, gini:<br>Konteks: proyek React + Vite (JavaScript) di folder ini. Sudah ada aplikasi to-do (App, TodoForm, TodoFilter, TodoList, TodoItem; state todos dan filter di App; localStorage). Package react-router-dom sudah terpasang.<br><br>Tugas: tambahkan routing sisi client dengan react-router-dom. Route: "/" menampilkan aplikasi to-do yang sekarang, "/posts" menampilkan halaman Posts sementara (judul saja), "/posts/:id" menampilkan halaman PostDetail sementara yang menampilkan id dari useParams, dan "*" menampilkan halaman 404. Tambahkan navigasi di atas dengan Link (Beranda dan Posts).<br><br>Batasan: jangan ubah logika to-do yang ada. Tanpa library baru. Pakai Link, bukan a. Ikuti gaya kode yang ada dan ubah file sesedikit mungkin. Navigasi pakai elemen nav dengan aria-label.<br><br>Format: tampilkan dulu rencana singkat dan daftar file yang akan diubah, tunggu persetujuan saya. Setelah itu berikan kode, lalu daftar asumsi dan bagian yang paling mungkin salah. |
| **Hasil AI** | Kriteria: aplikasi to-do lama tetap berjalan, klik Link tidak memuat ulang halaman, dan URL yang tidak dikenal menampilkan halaman 404.<br>Rencana singkat:<br>• Tambahkan BrowserRouter, Routes, dan Route beserta navigasi Link dalam App.jsx.<br>• Pertahankan logika to-do apa adanya; tambahkan halaman Posts, PostDetail, dan 404 di file yang sama.<br>File yang akan diubah: App.jsx.<br>Saya tidak akan mengedit sebelum Anda menyetujui rencana ini. |
| **Verifikasi** | (1) Materi pertemuan 5 (Tabel 3 dan Tabel 1)<br>(2) Materi Pertemuan 2 (Tabel 1)<br>(3) React Router Docs, "Installation" (reactrouter.com) |
| **Perubahan** | Agen berencana Halaman Posts, PostDetail, dan 404 digabung di App.jsx, sedangkan materi pertemuan 5, Tabel 3 tertulis "Semua dalam satu komponen besar" membuat kode sulit dibaca dan diuji, perbaikannya pecah per tanggung jawab. jadi saya meminta untuk memisah ke file sendiri di src/pages.<br><br>lalu Agennya juga berencana untuk BrowserRouter dipasang di App.jsx, sedangkan di dokumentasi React Router, BrowserRouter dipasang membungkus komponen App di file yang merender aplikasi, maka saya memintanya untuk dipasang di main.jsx.<br><br>dan juga Agen tidak menyebut &lt;main&gt; dan &lt;h1&gt;, sedangkan di materi pertemuan 2, Tabel 1: main hanya satu per halaman, dan satu hl. jadi saya memberikan prompt lagi seperti di tabel selanjutnya |

### 2. Jurnal AI (2)
| Bagian | Isi |
| :--- | :--- |
| **Alat** | Agen di VScode |
| **Prompt** | oke saya setuju sebagian, tolong revisi rencananya<br>1. Pasang BrowserRouter di main.jsx, bukan di App.jsx.<br>2. Buat file terpisah untuk halaman sementara: src/pages/Posts.jsx, src/pages/PostDetail.jsx, dan src/pages/NotFound.jsx. Jangan digabung di App.jsx.<br>3. State todos dan filter tetap di App. Halaman to-do tetap tampil di route "/" tanpa mengubah logikanya.<br><br>4. Setiap halaman hanya punya satu elemen &lt;main&gt; dan satu &lt;h1&gt;.<br>5. Navigasi memakai &lt;nav aria-label="Navigasi utama"&gt; berisi Link, ditaruh di atas dan di luar kartu to-do.<br>Tampilkan dulu rencana revisinya, jangan edit file sebelum saya setuju. |
| **Hasil AI** | Rencana revisi:<br>• Pasang BrowserRouter di main.jsx.<br>• Di App.jsx, pertahankan state dan logika to-do; tambahkan route serta &lt;nav aria-label="Navigasi utama"&gt; berisi Link di luar kartu to-do.<br>• Buat halaman terpisah: Posts.jsx, PostDetail.jsx, dan NotFound.jsx. Pastikan tiap halaman memiliki tepat satu &lt;main&gt; dan satu &lt;h1&gt;. Tidak perlu mengubah dependensi atau file CSS.<br>Saya akan menunggu persetujuan sebelum mengedit. |
| **Verifikasi** | (1) materi pertemuan 5 (Tabel 3 "semua dalam satu komponen besar")<br>(2) React Router Docs, "Installation" (reactrouter.com) |
| **Perubahan** | Rencana revisi sudah sesuai permintaan: halaman dipisah, BrowserRouter di main.jsx, satu &lt;main&gt; dan satu &lt;h1&gt; per halaman. Saya menyetujuinya dengan tambahan pada prompt berikutnya. |

### 3. Jurnal AI (3)
| Bagian | Isi |
| :--- | :--- |
| **Alat** | Agen di VScode |
| **Prompt** | Oke saya setuju, lanjutkan dengan tambahan:<br>1. Taruh halaman di src/pages/ dan pakai className="app" pada &lt;main&gt; tiap halaman supaya tampilannya konsisten dengan kartu yang sudah ada.<br>2. Route yang dibuat: "/" (to-do), "/posts", "/posts/:id", dan "*" (404). Pakai Link, bukan a.<br>3. Setelah selesai, tampilkan daftar file yang diubah dan asumsi yang kamu buat. |
| **Hasil AI** | Routing selesai diterapkan. State todos dan filter serta logika to-do tetap di App. Navigasi memakai Link dan tampil di luar kartu; setiap route menampilkan satu &lt;main className="app"&gt; dan satu &lt;h1&gt;.<br>File yang diubah:<br>• main.jsx<br>• App.jsx<br>• Posts.jsx-baru<br>• PostDetail.jsx - baru<br>• NotFound.jsx baru<br>Asumsi: halaman Posts hanya menampilkan judul; PostDetail menampilkan judul dan ID dari URL; halaman 404 menampilkan pesan singkat. Navigasi juga tersedia di halaman 404.<br>Verifikasi: npm run build dan npm run lint berhasil. |
| **Verifikasi** | (1) Materi WAD03 Pertemuan 2 (Tabel 1: satu &lt;main&gt; dan satu &lt;h1&gt; per halaman, nav dengan aria-label)<br>(2) Materi WAD03 Pertemuan 5 &amp; 6 (Link bukan &lt;a&gt;, pemisahan komponen/halaman, route dinamis /posts/:id dan fallback *)<br>(3) Uji manual di browser fungsi to-do (tambah, centang, ubah, hapus), klik Posts, alamat /abc, /posts/1 berjalan.<br>(4) Menjalankan npm run build: berhasil (31 modul, selesai dalam 446 ms).<br>(5) Menjalankan npm run lint: tidak ada peringatan maupun galat.<br>(6) React Router Docs, "Installation" (reactrouter.com) |
| **Perubahan** | Tidak ada kesalahan pada kode agen di tahap ini. Saya memeriksa bahwa semua impor dari react-router-dom sesuai paket terpasang, tidak ada tag &lt;a&gt; biasa, dan logika to-do serta localStorage tidak berubah. Klaim agen 'build dan lint berhasil' saya uji sendiri |

### 4. Jurnal AI (4)
| Bagian | Isi |
| :--- | :--- |
| **Alat** | Gemini |
| **Prompt** | Tolong buatkan kode lengkap src/pages/Posts.jsx dan src/pages/PostDetail.jsx di React + Vite + React Router untuk mengambil data dari jsonplaceholder.typicode.com dengan status loading, error, success, cek response.ok, serta AbortController di useEffect (abaikan AbortError). |
| **Hasil AI** | Menghasilkan implementasi Posts.jsx dan PostDetail.jsx menggunakan fetch, AbortController, pengecekan response.ok, serta tampilan sesuai status loading, error, dan success.<br>kode commitnya adalah 4d7c341 |
| **Verifikasi** | (1) Uji manual di browser (npm run dev), mengecek tampilan /posts, /posts/1, dan /posts/999999<br>(2) memeriksa request dan status di tab Network DevTools |
| **Perubahan** | Ada sedikit koreksi pada iterasi berikutnya: ditambahkan tombol Coba Lagi (handleRetry/retryCount) ketika terjadi galat, dan juga pemindahan tampilan ID post di PostDetail.jsx ke blok success agar tidak tampil saat galat. |
```[cite: 7, 8, 9]