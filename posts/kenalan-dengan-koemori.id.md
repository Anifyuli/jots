---
title: Kenalan dengan Koemori: suara mikrofon lebih bersih di Linux
description: Peredam derau, noise gate, kompresor, dan kalibrasi otomatis untuk mikrofon di Linux. Cocok buat rapat, siaran langsung, dan rekaman.
date: 2026-12-28
---

Suara kipas ikut masuk waktu rapat, volume naik turun, atau huruf "s" terdengar menusuk. Masalah seperti ini tidak selalu harus diselesaikan dengan membeli mikrofon baru. Kadang suaranya cuma perlu dirapikan sebelum sampai ke lawan bicara.

Itulah tugas **Koemori Purevoice**, aplikasi efek suara untuk mikrofon di Linux. Koemori membuat mikrofon virtual, lalu aplikasi yang merekam otomatis diarahkan ke sana. Jadi aplikasi rapat, siaran, atau perekam langsung menerima suara yang sudah bersih.

![Halaman Voice di Koemori dengan meter mikrofon, kalibrasi, tes suara, dan kenop efek](/jots/img/koemori/voice.png)

## Mulai dari volume mikrofon

Sebelum mengutak-atik efek, cek dulu volume mikrofonnya. Mikrofon yang terlalu keras sudah pecah sejak di kartu suara, dan tidak ada efek yang bisa memperbaikinya. Di banyak laptop, volume 100% justru jauh berlebihan.

Bicaralah sekeras yang mungkin kamu lakukan nanti, lalu lihat meter **Microphone**. Puncaknya sebaiknya ada di antara -24 dan -6 dB.

![Peringatan bahwa mikrofon terlalu keras, dengan tombol Lower mic volume](/jots/img/koemori/clip.png)

Kalau terlalu keras, Koemori memberi peringatan. Tekan **Lower mic volume** untuk menurunkannya.

## Kalibrasi, lalu selesai

Tekan **Calibrate**, diam selama tiga detik, lalu bicara selama lima detik. Koemori menyesuaikan efeknya dengan mikrofon, ruangan, dan suaramu. Yang diukur hanya tingkat suaranya, tidak ada yang direkam.

Mau tahu hasilnya di telinga orang lain? Pakai **Voice test** untuk merekam sebentar dan memutarnya kembali. Tekan Ctrl+E untuk membandingkan suara asli dengan yang sudah diberi efek.

## Efek yang tersedia

| Efek | Gunanya |
|---|---|
| Gain | Mengatur keras suara yang masuk |
| Auto gain | Menjaga suara tetap di sekitar tingkat yang sama |
| Noise reduction | Meredam derau dengan RNNoise dan memotong dengung rendah |
| Noise gate | Mengecilkan suara ruangan saat tidak ada yang bicara |
| De-esser | Melunakkan bunyi "s" yang tajam |
| Compressor | Meratakan suara pelan dan keras |
| Limiter | Menahan suara supaya tidak pecah |

Koemori sengaja tidak punya *equalizer*. Fokusnya hanya membersihkan suara.

## Tidak mau repot? Pakai preset

![Halaman preset berisi Natural, Clean Voice, Teaching, Meeting, Recording, dan Podcast](/jots/img/koemori/presets.png)

Ada sepuluh preset bawaan, misalnya Meeting, Teaching, Podcast, dan Gaming. Pengaturannya diingat untuk tiap mikrofon, jadi *headset* dan mikrofon laptop bisa punya setelan masing-masing. Kamu juga bisa mengatur volume tiap aplikasi yang merekam, atau mengecualikannya dari efek.

## Cara memasang

**Fedora 43 ke atas:**

```bash
sudo dnf copr enable anifyuliansyah/koemori
sudo dnf install koemori
```

**openSUSE Tumbleweed:**

```bash
sudo zypper addrepo https://download.opensuse.org/repositories/home:shukaku/openSUSE_Tumbleweed/home:shukaku.repo
sudo zypper refresh
sudo zypper install koemori
```

**Debian 13 dan Ubuntu 26.04 ke atas:** ikuti langkah di [README Koemori](https://github.com/Anifyuli/koemori#debian-13-and-ubuntu-2604).

**Arch Linux dan distribusi lain:** unduh paket Arch atau AppImage dari [GitHub Releases](https://github.com/Anifyuli/koemori/releases/latest).

Koemori mengutamakan PipeWire dan tetap bisa jalan di PulseAudio. Tampilannya tersedia dalam bahasa Indonesia, dan lisensinya GPL-3.0 atau yang lebih baru.

## Pasangannya: Suzune

Koemori mengurus suara yang kamu kirim. Untuk suara yang kamu dengar, ada [Suzune](/jots/id/kenalan-dengan-suzune/), *equalizer* untuk speaker dan headphone. Keduanya bisa jalan bersamaan tanpa saling mengganggu.

Koemori masih baru, jadi masukanmu sangat membantu. Kalau ada yang aneh atau kurang, buka *issue* di [repositori Koemori](https://github.com/Anifyuli/koemori/issues).
