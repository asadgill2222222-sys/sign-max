const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const wordmark = document.querySelector('.word');
const arabicName = wordmark.querySelector('[lang="ar"]');
const menuFooter = menu.querySelector('.menu-foot');
const menuControls = [...menu.querySelectorAll('button, a')];

toggle.addEventListener('click', () => {
  menuFooter.prepend(arabicName);
  menu.showModal();
  toggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('locked');
});

menu.querySelector('button').addEventListener('click', () => menu.close());
menu.addEventListener('close', () => {
  wordmark.append(arabicName);
  document.body.classList.remove('locked');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.focus({preventScroll: true});
});

menu.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const first = menuControls[0];
  const last = menuControls.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

const floating = document.querySelector('.float');
const header = document.querySelector('header');
const observer = new IntersectionObserver(([entry]) => {
  const pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
  floating.hidden = !pastHero;
  floating.inert = !pastHero;
  header.classList.toggle('past-hero', pastHero);
});
observer.observe(document.querySelector('.hero'));

const homePhoto = document.querySelector('[data-wide-alt]');
if (homePhoto) {
  const desktop = matchMedia('(min-width:800px)');
  function updateDescription() {
    homePhoto.alt = desktop.matches ? homePhoto.dataset.wideAlt : homePhoto.dataset.mobileAlt;
  }
  updateDescription();
  desktop.addEventListener('change', updateDescription);
}
