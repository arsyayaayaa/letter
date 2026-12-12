// EDIT ISI SURAT DI SINI — tulis teksmu sendiri untuk masing-masing halaman.
const LETTER_PAGE_1 = `Tuliskan isi surat halaman pertama di sini.

Kamu bisa membuat beberapa paragraf dengan menambahkan baris kosong.

Ganti teks ini dengan kata-katamu sendiri. ♡`;

const LETTER_PAGE_2 = `Tuliskan lanjutan suratmu di halaman kedua.

Semoga setiap kata yang kamu tulis bisa sampai ke hati orang yang membacanya.

With love, always. ♡`;

const $ = (id) => document.getElementById(id);
$('letterText1').textContent = LETTER_PAGE_1;
$('letterText2').textContent = LETTER_PAGE_2;

const envelope = $('envelope');
const stage = document.querySelector('.envelope-stage');
const letterView = $('letterView');
const pageOne = $('pageOne');
const pageTwo = $('pageTwo');
const startBtn = $('startBtn');
const hint = $('hint');
const ending = $('ending');
let currentPage = 1;
let opened = false;

function openLetter() {
  if (opened) return;
  opened = true;
  envelope.classList.add('open');
  stage.classList.add('opened');
  startBtn.style.display = 'none';
  hint.style.display = 'none';
  $('introTitle').textContent = 'A letter, just for you ♡';
  $('introSubtitle').textContent = 'Take your time and read it slowly.';
  setTimeout(() => {
    letterView.classList.add('visible');
    showPage(1);
    letterView.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 850);
}
$('openBtn').addEventListener('click', openLetter);
startBtn.addEventListener('click', openLetter);

function showPage(n) {
  currentPage = n;
  pageOne.classList.toggle('active', n === 1);
  pageTwo.classList.toggle('active', n === 2);
  $('pageStatus').textContent = `Page ${n} of 2`;
  $('backBtn').style.visibility = n === 1 ? 'hidden' : 'visible';
  $('nextBtn').style.display = n === 1 ? 'inline-block' : 'none';
  $('finishBtn').style.display = n === 2 ? 'inline-block' : 'none';
}
$('nextBtn').addEventListener('click', () => showPage(2));
$('backBtn').addEventListener('click', () => showPage(1));
$('finishBtn').addEventListener('click', () => {
  letterView.style.display = 'none';
  ending.classList.add('visible');
  ending.scrollIntoView({ behavior: 'smooth', block: 'center' });
});
$('againBtn').addEventListener('click', () => {
  ending.classList.remove('visible');
  letterView.style.display = 'block';
  showPage(1);
  letterView.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Register service worker agar web bisa dipasang sebagai PWA.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(console.error);
  });
}

// Pemutar lagu: browser meminta interaksi pengguna sebelum audio dimainkan.
const music = $('backgroundMusic');
const musicToggle = $('musicToggle');
const musicProgress = $('musicProgress');
let musicStarted = false;
async function toggleMusic() {
  if (!music) return;
  if (music.paused) {
    try {
      await music.play();
      musicStarted = true;
      musicToggle.textContent = 'Ⅱ';
      musicToggle.setAttribute('aria-label', 'Jeda musik');
    } catch (error) {
      musicToggle.textContent = '!';
      musicToggle.setAttribute('aria-label', 'File musik belum tersedia');
      console.warn('Tambahkan file assets/jatuh-suka.mp3 agar musik dapat diputar.', error);
    }
  } else {
    music.pause();
    musicToggle.textContent = '▶';
    musicToggle.setAttribute('aria-label', 'Putar musik');
  }
}
musicToggle.addEventListener('click', toggleMusic);
music.addEventListener('timeupdate', () => {
  if (music.duration) musicProgress.style.width = `${(music.currentTime / music.duration) * 100}%`;
});
// Mulai musik saat amplop disentuh, jika file MP3 sudah ditambahkan.
function tryStartMusicWithLetter() {
  if (!musicStarted && music.paused) toggleMusic();
}
$('openBtn').addEventListener('click', tryStartMusicWithLetter);
$('startBtn').addEventListener('click', tryStartMusicWithLetter);
// Foto yang belum diunggah tidak menampilkan ikon gambar rusak.
document.querySelectorAll('.memory-photo').forEach((photo) => {
  photo.addEventListener('error', () => { photo.style.display = 'none'; });
});
