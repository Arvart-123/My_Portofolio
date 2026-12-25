# Affan Putra Portfolio

Portfolio statis untuk Affan Radiansyah Putra. Website menggunakan HTML, CSS, dan JavaScript tanpa framework atau dependensi berbayar.

## Menjalankan secara lokal

```powershell
cd "D:\Coding\My Portofolio"
python -m http.server 4173
```

Buka `http://localhost:4173`.

## Menambah proyek

Edit array `PROJECTS` di `projects.js`. Setiap proyek dapat menggunakan field berikut:

- `name`
- `category`: `Web Development`, `Data Analytics`, `Data Visualization`, atau `Other Projects`
- `description`
- `purpose`
- `problem`
- `features`
- `technologies`
- `challenges`
- `liveUrl`
- `repoUrl`
- `image`

Masukkan gambar thumbnail ke folder `projects/` dan isi `image` dengan path relatif, misalnya `projects/nama-proyek.webp`.

Kosongkan `liveUrl` atau `repoUrl` jika tautannya belum tersedia. Jangan memasukkan informasi yang belum dikonfirmasi.

## Menambah sertifikat

Tambahkan data atau kartu baru di bagian `#certificates` pada `index.html`.

## Menambah kontak

Ganti tombol placeholder pada bagian `#contact` di `index.html` dengan URL email, LinkedIn, GitHub, atau platform profesional lain yang sudah dikonfirmasi.

## Deploy

### GitHub Pages

1. Buat repository GitHub.
2. Upload seluruh file dari folder website.
3. Buka `Settings > Pages`.
4. Pilih branch utama dan folder `/ (root)`.
5. Simpan; GitHub Pages akan menerbitkan website pada URL repository.

### Netlify

1. Masuk ke Netlify dan pilih `Deploy manually`.
2. Unggah folder proyek.
3. Tidak diperlukan build command atau environment variable.
4. Isi custom domain jika tersedia.
