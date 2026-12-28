# Jots

Blog Anifyuli, tayang di <https://anifyuli.github.io/jots/>. Tampilannya mengikuti [situs utama](https://github.com/Anifyuli/Anifyuli.github.io).

```bash
pnpm install
pnpm dev      # http://localhost:5173/jots/
pnpm test
pnpm build    # hasil statis di dist/
```

## Menulis

Satu tulisan = satu file `posts/<slug>.<bahasa>.md`, dengan bahasa `en`, `id`, atau `ja`. Contoh `posts/belajar-podman.id.md`:

```markdown
---
title: Belajar Podman
description: Satu kalimat untuk daftar tulisan dan hasil pencarian.
date: 2026-12-28
pinned: true
---

Isi tulisan dalam Markdown.

![Keterangan gambar](/jots/img/belajar-podman/instalasi.png)
```

- **Pin:** `pinned: true` menaruh tulisan di urutan teratas. Hapus barisnya untuk melepas. Tulis di setiap versi bahasanya.
- **Gambar:** simpan PNG/JPG di `public/img/<slug>/`, lalu panggil nama file aslinya dengan awalan `/jots/img/`. Saat push, build mengubahnya ke WebP dan menyesuaikan alamatnya.
- **Terjemahan:** buat file dengan slug yang sama dan bahasa lain. Bahasa yang tidak punya file diarahkan ke Google Translate.
- **Pencarian** mencocokkan judul dan deskripsi.

Push ke `main` untuk menayangkan.
