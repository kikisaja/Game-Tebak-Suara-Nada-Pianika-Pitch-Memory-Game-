// --- AMBIL ELEMEN DOM ---
const btnPlaySound = document.getElementById("btn-play-sound");
const btnHigher = document.getElementById("btn-higher");
const btnLower = document.getElementById("btn-lower");
const valScore = document.getElementById("val-score");
const valStreak = document.getElementById("val-streak");
const gameStatus = document.getElementById("game-status");

let score = 0;
let streak = 0;
let currentFreq = 0;
let nextFreq = 0;
let tonePlayedCount = 0; // 0 = Nada pertama, 1 = Nada kedua (yang ditebak)

// Daftar frekuensi nada dasar (skala mayor C / Do Re Mi Fa Sol La Si)
const scaleFrequencies = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25];

// --- FUNGSI MEMAINCKAN AUDIO VIA WEB AUDIO API ---
function playTone(frequency) {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContext();

        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = "sine"; // Jenis gelombang suara lembut
        oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.8);
    } catch (e) {
        console.log("Audio API tidak didukung atau diblokir browser.");
    }
}

// --- MULAI RONDE PERMAINAN BARU ---
function startNewRound() {
    tonePlayedCount = 0;
    
    // Pilih dua frekuensi acak yang berbeda
    let idx1 = Math.floor(Math.random() * scaleFrequencies.length);
    let idx2;
    do {
        idx2 = Math.floor(Math.random() * scaleFrequencies.length);
    } while (idx2 === idx1);

    currentFreq = scaleFrequencies[idx1];
    nextFreq = scaleFrequencies[idx2];

    btnPlaySound.disabled = false;
    btnPlaySound.textContent = "🔊 PUTAR NADA PERTAMA";
    btnHigher.disabled = true;
    btnLower.disabled = true;
    gameStatus.textContent = "Dengarkan nada pertama, lalu putar nada kedua!";
}

// --- TOMBOL PUTAR NADA ---
btnPlaySound.addEventListener("click", () => {
    if (tonePlayedCount === 0) {
        // Mainkan nada pertama
        playTone(currentFreq);
        gameStatus.textContent = "Nada pertama telah diputar. Putar nada kedua!";
        btnPlaySound.textContent = "🔊 PUTAR NADA KEDUA";
        tonePlayedCount = 1;
    } else if (tonePlayedCount === 1) {
        // Mainkan nada kedua yang harus ditebak
        playTone(nextFreq);
        gameStatus.textContent = "Apakah nada kedua lebih tinggi atau lebih rendah?";
        btnPlaySound.disabled = true;
        btnHigher.disabled = false;
        btnLower.disabled = false;
    }
});

// --- CEK JAWABAN PEMAIN ---
function makeGuess(guess) {
    let isCorrect = false;

    if (guess === "higher" && nextFreq > currentFreq) {
        isCorrect = true;
    } else if (guess === "lower" && nextFreq < currentFreq) {
        isCorrect = true;
    }

    if (isCorrect) {
        score += 10;
        streak += 1;
        gameStatus.textContent = "🎉 Benar! Telinga musikalmu tajam!";
    } else {
        streak = 0;
        gameStatus.textContent = `❌ Salah! Nada sebelumnya adalah ${Math.round(currentFreq)}Hz dan berikutnya ${Math.round(nextFreq)}Hz.`;
    }

    valScore.textContent = score;
    valStreak.textContent = `${streak} 🔥`;

    // Lanjut ke ronde berikutnya setelah jeda 1.5 detik
    btnHigher.disabled = true;
    btnLower.disabled = true;

    setTimeout(() => {
        startNewRound();
    }, 2000);
}

// --- EVENT LISTENERS TEBAKAN ---
btnHigher.addEventListener("click", () => makeGuess("higher"));
btnLower.addEventListener("click", () => makeGuess("lower"));

// Inisialisasi awal
startNewRound();
