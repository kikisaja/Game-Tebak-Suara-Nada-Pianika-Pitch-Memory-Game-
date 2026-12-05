# 🎵 Pitch Memory Game (Game Tebak Suara Nada Pianika)

Aplikasi game tebak nada musikal (*Pitch Memory Game*) berbasis JavaScript murni yang memanfaatkan *Web Audio API* untuk membunyikan frekuensi nada murni secara dinamis tanpa file aset suara eksternal, melatih kepekaan pendengaran nada tinggi dan rendah.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Web Audio API Oscillator Integration:**
   Membuat dan mengonversi gelombang suara sinus (*sine wave*) secara programatik menggunakan `AudioContext` untuk menghasilkan frekuensi nada musik nyata.
2. **State Management & Turn-based Logic:**
   Mengelola status giliran permainan (`tonePlayedCount`) dari pemutaran nada pertama hingga validasi tebakan pemain.
3. **Interactive Streak Scoring System:**
   Menghitung skor dan akumulasi keberhasilan beruntun (*streak*) secara dinamis pada papan skor antarmuka DOM.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Papan skor, arena tombol putar audio, & tombol tebakan
├── style.css        # Desain Neobrutalism kuning-pop, tombol tebak, & bayangan keras
└── script.js        # Logika Web Audio API, generator frekuensi nada, & game handler
