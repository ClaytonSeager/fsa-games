const header = document.querySelector('.topbar');
const menu = document.querySelector('.menu-btn');
const navigation = document.querySelector('#navigation');
const narrow = window.matchMedia('(max-width: 760px)');

function toggleMenu(open) {
  menu.hidden = !narrow.matches;
  navigation.hidden = narrow.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => toggleMenu(navigation.hidden));
navigation.addEventListener('click', () => toggleMenu(false));
narrow.addEventListener('change', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
for (const event of ['click', 'focusin']) {
  document.addEventListener(event, e => {
    if (!header.contains(e.target)) toggleMenu(false);
  });
}
toggleMenu(false);

function updateNavigation() {
  if (!navigation.querySelector('[aria-current="page"]')) return;
  const active = Array.from(navigation.querySelectorAll('a'))
    .find(link => link.hash === location.hash) || navigation.querySelector('a');
  for (const link of navigation.querySelectorAll('a')) {
    if (link === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

// With JS disabled, each media link opens the original file.
const viewer = document.querySelector('#viewer');
if (viewer?.showModal) {
  const media = viewer.querySelector('.media');
  const close = viewer.querySelector('button');
  for (const link of document.querySelectorAll('a[data-view]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      const trailer = link.dataset.view === 'trailer';
      const item = document.createElement(trailer ? 'video' : 'img');
      item.src = link.href;
      if (trailer) {
        item.playsInline = true;
        item.controls = true;
        item.setAttribute('aria-label', viewer.dataset.videoTitle);
        const captions = document.createElement('track');
        captions.kind = 'captions';
        captions.label = 'English';
        captions.srclang = 'en';
        captions.src = new URL('trailer.vtt' + link.search, link.href).href;
        item.append(captions);
      } else {
        item.alt = link.querySelector('img').alt;
      }
      media.replaceChildren(item);
      viewer.setAttribute('aria-label', trailer ? viewer.dataset.videoTitle : 'Game screenshot');
      viewer.showModal();
      close.focus();
      if (trailer) item.play().catch(() => { /* Native controls remain available. */ });
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    // A previous chapter's close event can arrive after the next one opens.
    if (viewer.open) return;
    media.querySelector('video')?.pause();
    media.replaceChildren();
  });
}
