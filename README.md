# Website PT Arunika Pelita Nusantara

Situs resmi PT Arunika Pelita Nusantara (arunikapelitanusantara.com).
Satu halaman, dua bahasa (Indonesia sebagai bahasa utama, Inggris di `/en`),
dengan mode gelap dan mode terang.

## Teknologi

- Nuxt 3 (Vue 3)
- Tailwind CSS 3
- @nuxtjs/i18n untuk dua bahasa (ID/EN)
- @nuxtjs/color-mode untuk dark mode (mengikuti sistem, dapat diganti manual)

## Struktur

- `pages/index.vue` : satu satunya halaman (hero, tentang, divisi, produk, kontak)
- `components/AppHeader.vue` : navigasi, pemilih bahasa, tombol dark mode
- `components/AppFooter.vue` : kaki situs
- `components/Reveal.vue` : animasi muncul saat section masuk layar
- `i18n/locales/id.json` dan `i18n/locales/en.json` : seluruh teks situs
- `assets/css/main.css` : gaya dasar dan animasi
- `tailwind.config.js` : palet warna brand (paper, ink, lamp) dan font

## Menjalankan

```bash
npm install
npm run dev      # pengembangan di http://localhost:3000
npm run build    # build produksi ke .output
npm run preview  # pratinjau hasil build
npm run generate # ekspor statis ke .output/public (untuk hosting statis)
```

## Konten

- Divisi produk: Sketch Dev Studio (https://sketchdev.my.id), studio game mobile.
- Kontak: hello@arunikapelitanusantara.com
