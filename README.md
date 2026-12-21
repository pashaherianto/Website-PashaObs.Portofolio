# Pasha Herianto — Celestial Constellation

## Menjalankan
Ekstrak, lalu buka `index.html`. Atau: `python3 -m http.server 8000` dan buka http://localhost:8000. Perlu internet (CDN dan Google Fonts).

## Struktur
css/styles.css (dasar), css/effects.css (nebula, Liquid Glass), js/main.js (bintang, kontrol bola, scroll), js/constellation.js (WebGL), js/interactions.js (sentuhan). Tidak ada aset gambar.

## Dependency
Three.js r134, GSAP + ScrollTrigger 3.12.5, Lenis 1.0.42, Rough Notation 0.5.1.

## Perubahan revisi ini
Palet ungu dan nebula bergerak; bola WebGL (fallback Canvas 2D); Liquid Glass untuk mouse dan sentuhan; koneksi bintang dan parallax pointer; bola ikut terurai saat scroll; navbar, underline, floating card; Contact ungu; kode dipisah.

## Belum dibuat
Distorsi permukaan (refraksi hanya ilusi gradien), custom cursor, suara ambient.
