# Membuat installer MCC lewat GitHub Actions

## Upload project ke GitHub
1. Buat repository baru di GitHub, misalnya `MCC-Desktop`.
2. Extract ZIP project ini di komputer.
3. Upload **isi folder `MCC-Desktop-Starter`** ke root repository (bukan folder pembungkusnya).
4. Pastikan `package.json`, `main.js`, `index.html`, `menu.html`, folder `m1`–`m14`, dan `.github/workflows/build-windows.yml` terlihat di halaman utama repository.
5. Commit perubahan.

## Jalankan build
1. Buka tab **Actions** pada repository GitHub.
2. Pilih workflow **Build MCC Windows Installer**.
3. Klik **Run workflow** lalu **Run workflow** sekali lagi.
4. Tunggu sampai job berstatus hijau (completed).
5. Buka hasil run tersebut, cari bagian **Artifacts**, lalu unduh `MCC-Windows-Installer`.
6. Extract ZIP artifact. File `MCC-Setup-1.0.0.exe` ada di dalamnya.

Workflow juga berjalan otomatis ketika tag dengan format `v...` dipush.

## Catatan
- GitHub Actions membangun installer Windows; komputer pengguna tetap dapat menjalankan installer/aplikasi tanpa internet setelah semua fitur dan dependensi MCC benar-benar dibuat offline.
- Source awal masih memiliki pemanggilan library/CDN dan integrasi layanan eksternal yang perlu diaudit. Build installer saja **tidak** menjamin seluruh M1–M14 berjalan 100% offline.
- Untuk repository private/public, Actions harus diaktifkan pada Settings → Actions → General sesuai kebijakan repository.
