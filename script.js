// ==================================
// 1. TOMBOL MEMBUKA SURAT
// ==================================
const openBtn = document.getElementById('openBtn');
const letter = document.getElementById('letter');
const photo = document.getElementById('photoFrame');
const hint = document.getElementById('hint');

openBtn.addEventListener('click', () => {
  letter.classList.add('show');
  photo.classList.add('show');
  openBtn.textContent = 'Suratnya sudah terbuka ♡';
  hint.textContent = 'Semoga pesan kecil ini membuat harimu lebih hangat.';
  openBtn.disabled = true;
});

// ==================================
// 2. MUSIK MP3 LOKAL
// ==================================
const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');

let musicEnabled = false;
music.volume = 0.75;

musicBtn.addEventListener('click', async () => {
  if (!musicEnabled) {
    try {
      await music.play();
      musicEnabled = true;
      musicBtn.textContent = '♫ Matikan musik';
    } catch (error) {
      console.error('Musik gagal diputar:', error);
      musicBtn.textContent = 'Musik gagal diputar';
    }
  } else {
    music.pause();
    musicEnabled = false;
    musicBtn.textContent = '♫ Aktifkan musik';
  }
});

music.addEventListener('error', () => {
  musicBtn.textContent = 'File musik tidak ditemukan';
});

// Sinkronkan tombol jika audio dijeda/diputar dari kontrol lain
music.addEventListener('pause', () => {
  musicEnabled = false;
  musicBtn.textContent = '♫ Aktifkan musik';
});
music.addEventListener('play', () => {
  musicEnabled = true;
  musicBtn.textContent = '♫ Matikan musik';
});

// ==================================
// 3. ANIMASI BUNGA BERJATUHAN
// ==================================
const symbols = ['🌸', '🌷', '✿', '❀', '🌼'];

for (let i = 0; i < 22; i++) {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (12 + Math.random() * 15) + 'px';
  p.style.animationDuration = (9 + Math.random() * 13) + 's';
  p.style.animationDelay = (-Math.random() * 18) + 's';
  p.style.setProperty('--drift', (Math.random() * 180 - 90) + 'px');
  document.body.appendChild(p);
}
