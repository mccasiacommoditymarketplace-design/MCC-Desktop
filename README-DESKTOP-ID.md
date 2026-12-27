# MCC Desktop - kerangka awal Electron

Folder ini berisi source repository MCC asli ditambah kerangka Electron untuk Windows. HTML/CSS/JS modul belum dirombak.

## Menjalankan di Windows
1. Install Node.js versi LTS di Windows.
2. Ekstrak ZIP ini ke folder biasa, misalnya `C:\MCC-Desktop`.
3. Buka Terminal/Command Prompt di folder tersebut.
4. Jalankan `npm install` (butuh internet untuk mengunduh Electron dan electron-builder).
5. Jalankan `npm start` untuk membuka MCC sebagai aplikasi desktop.
6. Jika sudah diuji, jalankan `npm run dist` untuk membuat installer di folder `dist`.

## Status penting
Ini masih kerangka desktop, belum rilis offline final. Beberapa modul memanggil CDN/library eksternal (XLSX, jsPDF, PapaParse, Mammoth, PDF.js, Chart.js, Tailwind dan Google Fonts). Modul-modul tersebut perlu dipindahkan ke aset lokal dan diuji tanpa internet. Integrasi eksternal seperti SharePoint juga perlu diputuskan penggantinya.

Login yang ada saat ini tetap memakai mekanisme localStorage dari source asli; ini bukan autentikasi aman untuk data sensitif. Jangan gunakan untuk data rahasia sebelum mekanisme login dan penyimpanan diperkuat.
