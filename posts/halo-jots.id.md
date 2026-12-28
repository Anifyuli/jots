---
title: Tulisan contoh
description: Cara menambah tulisan di Jots. Ganti atau hapus file ini kalau sudah siap.
date: 2026-12-28
---

Ini tulisan contoh. Setiap tulisan adalah satu file Markdown di folder `posts/`.

## Menambah tulisan

Beri nama `<slug>.<bahasa>.md`, misalnya `belajar-podman.id.md`, lalu mulai dengan:

```yaml
---
title: Belajar Podman
description: Satu kalimat untuk daftar tulisan dan hasil pencarian.
date: 2026-12-28
---
```

Gambar disimpan di `public/img/` dan ditulis sebagai `![Keterangan](/jots/img/nama.webp)`.

## Menambah terjemahan

Buat file dengan slug yang sama dan bahasa lain, misalnya `belajar-podman.en.md`. Bahasa yang belum punya file otomatis diarahkan ke Google Translate.
