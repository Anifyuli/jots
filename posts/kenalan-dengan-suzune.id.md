---
title: Kenalan dengan Suzune: equalizer sederhana untuk Linux
description: Bikin speaker laptop dan headphone terdengar lebih enak di Linux, lengkap dengan preset AutoEQ dan preset khusus laptop.
date: 2026-12-28
---

Speaker laptop terdengar cempreng, atau headphone baru bass-nya terlalu tebal? Sebagian masalah seperti ini bisa dibantu dengan *equalizer*. Repotnya, tidak semua orang tahu harus menggeser yang mana.

**Suzune Simpletune** saya buat supaya itu lebih gampang. Ini *equalizer* untuk keluaran audio di Linux, dan kamu bisa mulai dari preset yang sudah jadi, tanpa harus paham soal frekuensi.

![Tampilan utama Suzune dengan spektrum, kurva, dan sepuluh penggeser equalizer](/jots/img/suzune/equalizer.png)

## Cari preset untuk headphone-mu

![Pencarian headphone di Suzune menampilkan beberapa hasil untuk Sennheiser HD 600](/jots/img/suzune/autoeq.png)

Buka **Presets**, cari model headphone atau *earphone* yang kamu pakai, lalu impor dengan sekali klik. Presetnya berasal dari [AutoEQ](https://autoeq.app), proyek yang mengumpulkan koreksi suara berdasarkan hasil pengukuran. Pencarian ke [squig.link](https://squig.link) juga tersedia.

Sudah punya file `ParametricEQ.txt` atau konfigurasi Equalizer APO? Impor lewat tombol **Import file…**.

## Ada juga untuk speaker laptop

![Suzune mengenali laptop ThinkPad L15 Gen 2 dan menawarkan tiga preset](/jots/img/suzune/laptop.png)

Suzune mengenali laptopmu dan menawarkan preset yang dibuat untuk speakernya. Sejauh ini ada 70 laptop dari ASUS, Dell, dan Lenovo. Kalau laptopmu belum ada, kamu bisa ikut menambahkannya di [suzune-presets](https://github.com/Anifyuli/suzune-presets).

Cabut dulu headphone-nya sebelum mencoba, karena preset ini khusus untuk speaker bawaan.

## Atur sendiri juga bisa

- **Equalizer grafis** dengan sepuluh penggeser dan keterangan fungsi tiap rentangnya.
- **Kenop bass, treble, dan tilt** untuk perubahan cepat.
- **28 preset bawaan**, misalnya untuk film, gim, dan panggilan video.
- **Loudness**, supaya bass dan treble tetap terasa di volume kecil.
- **Crossfeed**, supaya rekaman stereo lama lebih nyaman didengar lewat headphone.
- **Volume per aplikasi**, termasuk mengecualikan aplikasi tertentu dari *equalizer*.

Tiap perangkat keluaran mengingat presetnya sendiri. Begitu pindah dari speaker ke headphone atau Bluetooth, setelannya ikut berganti.

## Bandingkan dengan adil

Suara yang lebih keras cenderung terdengar lebih bagus, padahal belum tentu. Karena itu, saat kamu menekan Ctrl+E untuk membandingkan suara asli dan hasil *equalizer*, Suzune menyamakan dulu kenyaringannya. Jadi yang kamu nilai benar-benar perubahan suaranya.

## Cara memasang

**Fedora 43 ke atas:**

```bash
sudo dnf copr enable anifyuliansyah/suzune
sudo dnf install suzune
```

**openSUSE Tumbleweed:**

```bash
sudo zypper addrepo https://download.opensuse.org/repositories/home:shukaku/openSUSE_Tumbleweed/home:shukaku.repo
sudo zypper refresh
sudo zypper install suzune
```

**Debian 13 dan Ubuntu 26.04 ke atas:** ikuti langkah di [README Suzune](https://github.com/Anifyuli/suzune#debian-13-and-ubuntu-2604).

**Flatpak:** tersedia di [FlatPark](https://flatpark.org/apps/io.github.anifyuli.suzune).

**Arch Linux dan distribusi lain:** unduh paket Arch atau AppImage dari [GitHub Releases](https://github.com/Anifyuli/suzune/releases/latest).

Suzune mengutamakan PipeWire dan tetap bisa jalan di PulseAudio. Tampilannya tersedia dalam bahasa Indonesia, dan lisensinya GPL-3.0 atau yang lebih baru.

## Pasangannya: Koemori

Kalau Suzune mengurus suara yang kamu dengar, [Koemori](/jots/id/kenalan-dengan-koemori/) mengurus suara mikrofonmu. Keduanya bisa jalan bersamaan.

Punya masukan atau menemukan masalah? Silakan buka *issue* di [repositori Suzune](https://github.com/Anifyuli/suzune/issues).
