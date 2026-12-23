const root = document.documentElement;
const themeButton = document.querySelector('.theme-button');
themeButton.setAttribute('aria-pressed', root.dataset.theme === 'dark');
themeButton.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', dark);
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.navigation');
const header = document.querySelector('.masthead');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
}

menuButton.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});

const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));

function highlightSection() {
  const cutoff = header.offsetHeight + 60;
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= cutoff) index = i;
  });
  if (links[index].hasAttribute('aria-current')) return;
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  links[index].setAttribute('aria-current', 'location');
}

window.addEventListener('scroll', highlightSection, { passive: true });
window.addEventListener('resize', highlightSection);
window.addEventListener('load', highlightSection);
highlightSection();

const viewer = document.querySelector('.viewer');
const original = viewer.querySelector('a');
const enlarged = viewer.querySelector('img');
if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('.zoom').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      original.href = link.href;
      enlarged.src = link.href;
      enlarged.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.closest('button')) viewer.close();
  });
  viewer.addEventListener('close', () => enlarged.removeAttribute('src'));
}

document.getElementById('year').textContent = new Date().getFullYear();
