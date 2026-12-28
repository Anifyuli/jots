---
title: Kenalan dengan Kryu: SDK Manager for Android
description: Aplikasi desktop untuk mengelola Android SDK, emulator, dan perangkat tanpa harus memasang Android Studio.
date: 2026-12-28
pinned: true
---

Untuk membuat aplikasi Android dengan Flutter atau React Native, yang dibutuhkan sebenarnya cuma Android SDK. Editornya bisa apa saja. Namun, cara paling umum untuk mendapatkan SDK adalah memasang Android Studio, IDE lengkap yang belum tentu dipakai. Pilihan lainnya `sdkmanager` dan `avdmanager`, yang semuanya dijalankan lewat terminal.

Kryu saya buat untuk mengisi celah di antara keduanya: aplikasi desktop yang mengurus SDK, emulator, dan perangkat Android, tanpa IDE. Kryu dibangun dengan Qt 6 dan QML, berlisensi MIT, dan berjalan di Linux, Windows, serta macOS.

Sudah memakai Android Studio? Keduanya bisa berdampingan. Kryu memakai folder SDK dan emulator yang sama, dan tidak mengubah pengaturan Android Studio.

## Mulai dari Starter Pack

![Jendela Starter Pack berisi daftar komponen SDK beserta penjelasannya](/jots/img/kryu/starter.webp)

Kalau SDK belum ada, Kryu langsung membuka **Starter Pack**. Isinya daftar komponen yang diperlukan untuk membuat dan menjalankan aplikasi Android, masing-masing dengan penjelasan singkat. Centang yang dibutuhkan, tekan **Install**, dan semuanya diunduh sekaligus.

Emulator bersifat opsional. Kalau hanya menguji di ponsel sungguhan, hilangkan centangnya untuk menghemat ruang penyimpanan.

## Mengelola paket SDK

![Halaman SDK Packages dengan paket yang dikelompokkan per versi Android](/jots/img/kryu/sdk.webp)

Halaman **SDK Packages** disusun seperti SDK Manager di Android Studio: ada tab SDK Platforms dan SDK Tools, dan paketnya dikelompokkan per versi Android. Kamu bisa memasang, menghapus, atau memperbarui paket dari sini. Persetujuan lisensinya diurus otomatis.

## Membuat emulator

![Wizard pembuatan perangkat virtual dengan daftar profil perangkat](/jots/img/kryu/avd-wizard.webp)

Pembuatan emulator dipandu dalam tiga langkah: pilih perangkat, pilih *system image*, lalu atur konfigurasinya. *System image* yang belum ada akan diunduh dulu. Setelah jadi, emulator bisa dijalankan dan dihentikan dari kartunya di halaman **Emulators**.

## Mengendalikan ponsel dari komputer

![Halaman Devices menampilkan layar perangkat dan konsol ADB](/jots/img/kryu/devices.webp)

Halaman **Devices** menampilkan ponsel yang tersambung lewat USB atau Wi-Fi, juga emulator yang sedang berjalan. Dari sini kamu bisa:

- melihat dan mengendalikan layarnya di dalam bingkai perangkat,
- membukanya di jendela terpisah,
- memasang APK dengan menyeret filenya ke layar,
- mengambil tangkapan layar,
- membaca Logcat dan menjalankan perintah ADB.

Pasang [scrcpy](https://github.com/Genymobile/scrcpy) 2.0 atau yang lebih baru supaya tampilan layar ponsel mulus. Tanpa scrcpy, Kryu memakai tangkapan layar berkala yang lebih lambat.

## Yang sering terlupa: *environment variable*

SDK sudah terpasang, tetapi terminal belum tentu bisa menemukannya. Halaman **Environment** menuliskan `ANDROID_HOME`, `JAVA_HOME`, dan `PATH` ke profil bash, zsh, fish, atau PowerShell. Kryu hanya mengelola bloknya sendiri di file itu, dan isinya bisa dilihat dulu sebelum ditulis.

## Bisa juga lewat terminal

Kryu dilengkapi perintah `kryu` dengan kemampuan dan pengaturan yang sama:

```bash
kryu sdk list --updates
kryu sdk install platforms/android-36 build-tools/36.0.0
kryu avd start Pixel
kryu devices install app-release.apk
```

## Cara memasang

**Fedora dan RHEL/EPEL:**

```bash
sudo dnf copr enable anifyuliansyah/kryu-android-sdk-manager
sudo dnf install kryu-android-sdk-manager
```

**openSUSE, Debian, dan Ubuntu:** pilih distribusimu di [Open Build Service](https://software.opensuse.org/download.html?project=home%3Ashukaku&package=kryu-android-sdk-manager).

**Nix, langsung coba tanpa memasang:**

```bash
nix run github:Anifyuli/kryu-android-sdk-manager
```

**Windows, macOS, dan distribusi Linux lainnya:** unduh `.msi`, `.dmg`, atau AppImage dari [GitHub Releases](https://github.com/Anifyuli/kryu-android-sdk-manager/releases/latest).

Tampilan Kryu juga tersedia dalam bahasa Indonesia. Tangkapan layar di tulisan ini berasal dari versi yang lebih lama, jadi versi terbarunya bisa sedikit berbeda.

Kalau menemukan masalah atau punya usulan, silakan buka *issue* di [repositori Kryu](https://github.com/Anifyuli/kryu-android-sdk-manager/issues).

*Android adalah merek dagang Google LLC. Kryu tidak berafiliasi dengan atau didukung oleh Google.*
