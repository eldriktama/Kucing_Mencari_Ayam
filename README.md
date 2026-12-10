# Kucing Mencari Ayam — 3D Remotion Production

Versi 2.0 mengganti ilustrasi SVG sederhana dengan karakter 3D procedural berbasis Three.js + React Three Fiber di dalam Remotion ThreeCanvas.

## Spesifikasi
- 1080 × 1920 (9:16), 30 fps, 300 frame / 10 detik.
- Kucing oranye dan ayam putih 3D, material, pencahayaan, bayangan, kandang dan lingkungan.
- Gerakan lari, sniffing, ekspresi terkejut, kepakan sayap, pengejaran, dan tumble.
- Kamera dinamis, caption kinetik, impact flash, speed lines.
- Musik komedi dan efek suara sintetis dibuat lokal. Tidak memakai API video berbayar.

## Render
GitHub Actions melakukan typecheck, membuat audio, merender MP4, memverifikasi file, lalu mengunggah artifact kucing-mencari-ayam-3d-mp4.

## Lokal
Node.js 20: npm install, npm run build:audio, npx remotion browser ensure, npm run typecheck, npm run render.
