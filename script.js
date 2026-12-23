const intro = document.getElementById('intro');
const main = document.getElementById('main');
const openBtn = document.getElementById('openBtn');
const musicPill = document.getElementById('musicPill');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const yt = document.getElementById('yt');
let playing = false;
const videoId = 'hKgl5-lkT8U'; // Daniel Caesar & H.E.R. — official "Best Part, a Visual"

function playMusic() {
  // A normal-size, visible YouTube player is much more reliable than a hidden 1×1 iframe.
  yt.innerHTML = `<div class="music-video"><div class="music-video-head"><span>NOW PLAYING · BEST PART</span><button id="closeMusic" aria-label="Close music player">×</button></div><iframe title="Daniel Caesar & H.E.R. — Best Part" src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`;
  playing = true;
  musicToggle.textContent = '×';
  musicToggle.setAttribute('aria-label', 'Close music player');
  musicLabel.textContent = 'Best Part · playing';
  document.getElementById('closeMusic').addEventListener('click', pauseMusic);
}
function pauseMusic() {
  yt.innerHTML = '';
  playing = false;
  musicToggle.textContent = '▶';
  musicToggle.setAttribute('aria-label', 'Open music player');
  musicLabel.textContent = 'Best Part · Daniel Caesar & H.E.R.';
}
openBtn.addEventListener('click', () => {
  intro.classList.add('hide');
  main.setAttribute('aria-hidden', 'false');
  document.body.classList.remove('lock');
  setTimeout(() => { intro.style.display = 'none'; }, 1150);
  musicPill.classList.add('visible');
  playMusic();
  setTimeout(() => document.querySelector('.hero').scrollIntoView({ behavior: 'smooth' }), 300);
  launchHearts();
});
musicToggle.addEventListener('click', () => playing ? pauseMusic() : playMusic());
document.getElementById('morePhotos').addEventListener('click', e => {
  const extra = document.getElementById('extraGallery');
  extra.classList.toggle('show');
  e.currentTarget.innerHTML = extra.classList.contains('show') ? 'Show fewer memories <span>−</span>' : 'See more memories <span>＋</span>';
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
// Photo lightbox with keyboard escape.
document.querySelectorAll('.gallery img,.extra-gallery img,.hero-photo img').forEach(img => img.addEventListener('click', () => {
  const light = document.createElement('div');
  light.className = 'lightbox';
  light.innerHTML = '<button aria-label="Close">×</button><img src="' + img.src + '" alt="A memory together">';
  document.body.appendChild(light);
  light.addEventListener('click', () => light.remove());
}));
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelector('.lightbox')?.remove(); });
// Floating hearts are decorative and respect reduced-motion preferences.
function launchHearts() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.getElementById('floaties');
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement('span');
    heart.className = 'float-heart'; heart.textContent = i % 3 === 0 ? '✦' : '♡';
    heart.style.left = (Math.random() * 100) + '%';
    heart.style.animationDelay = (Math.random() * 2.5) + 's';
    heart.style.setProperty('--drift', ((Math.random() * 100) - 50) + 'px');
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 6500);
  }
}
