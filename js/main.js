// ── Nav scroll ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40));

// ── Hamburger ──
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const [s1, s2] = hamburger.querySelectorAll('span');
  s1.style.cssText = open ? 'transform:rotate(45deg) translate(5px,5px)' : '';
  s2.style.cssText = open ? 'transform:rotate(-45deg) translate(4px,-4px)' : '';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
}));

// ── Active nav link ──
(function() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === page) a.classList.add('active');
  });
})();

// ── Scroll reveal ──
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ── Photo replacement ──
function replacePhoto(input, imgId) {
  if (!input.files[0]) return;
  const reader = new FileReader();
  reader.onload = e => document.getElementById(imgId).src = e.target.result;
  reader.readAsDataURL(input.files[0]);
}