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