# Kucing Mencari Ayam — Remotion

Animasi vertikal 1080×1920, 30 fps, 10 detik. Visual React/SVG dan audio sintetis dibuat lokal tanpa API video berbayar.

## Render
Buka tab **Actions** → **Render Kucing Mencari Ayam** → **Run workflow**. Setelah job selesai, unduh artifact `kucing-mencari-ayam-mp4`.

Workflow juga otomatis merender ketika source atau konfigurasi berubah di branch `main`.

## Lokal
Gunakan Node.js 20, lalu jalankan `npm install`, `npm run build:audio`, `npx remotion browser install`, dan `npm run render`.
