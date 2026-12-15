// Réorganisation de l'en-tête et du pied de page (mobile uniquement).
// Le CSS seul ne peut pas déplacer un élément d'un bloc à un autre :
// ce code le fait, et remet tout en place si l'écran redevient large.
// Inséré tel quel dans le userscript par build.mjs.

const MOBILE = window.matchMedia('(max-width: 820px)');
const moved = []; // { el, marker } pour pouvoir annuler

function moveTo(el, parent, before = null) {
  if (!el || !parent || el.dataset.abkMoved) return;
  const marker = document.createComment('abk-origin');
  el.parentNode.insertBefore(marker, el);
  parent.insertBefore(el, before);
  el.dataset.abkMoved = '1';
  moved.push({ el, marker });
}

function restoreAll() {
  while (moved.length) {
    const { el, marker } = moved.pop();
    marker.parentNode.insertBefore(el, marker);
    marker.remove();
    delete el.dataset.abkMoved;
  }
  document.querySelectorAll('.abk-flags').forEach((w) => w.remove());
}

function isLogout(a) {
  return /logout|deconnexion|disconnect/i.test(a.getAttribute('href') || '')
    || /^(déconnexion|logout|log out|abmelden|esci|disconnetti)$/i.test(a.textContent.trim());
}

function applyMobileLayout() {
  const links = document.querySelector('#usercontainer .userlinks');
  const logoRow = document.querySelector('#topcontainerbox > div[style*="padding-top"]');

  // 1. Recherche → en haut du pied de page
  const search = document.getElementById('searchcontainer');
  const footer = document.querySelector('#infocontainer .centercontainer') || document.getElementById('infocontainer');
  if (search && footer) moveTo(search, footer, footer.firstChild);

  if (!links) return;

  // 2. Déconnexion → à droite, sur la ligne du logo
  const logout = [...links.querySelectorAll('a')].find(isLogout);
  if (logout && logoRow) {
    logout.classList.add('abk-logout');
    moveTo(logout, logoRow);
  }

  // 3. Drapeaux → ligne à part, sous les liens
  const flags = [...links.querySelectorAll('a[href*="lang="]')];
  if (flags.length && !document.querySelector('.abk-flags')) {
    const row = document.createElement('div');
    row.className = 'abk-flags';
    links.parentNode.insertBefore(row, links.nextSibling);
    flags.forEach((a) => moveTo(a, row));
  }
}

// Ombre de défilement : la retire quand on est au bout (ou quand tout tient
// à l'écran). [conteneur qui porte l'ombre, bande qui défile]
const SCROLL_STRIPS = [
  ['menucontainer', 'menucontainerbox'],     // menu principal
  ['tabcontainer', 'tabcontainercontent'],   // sous-onglets (Images, Lecture, Shopping…)
];

function watchScroll([boxId, stripId]) {
  const box = document.getElementById(boxId);
  const strip = document.getElementById(stripId);
  if (!box || !strip || strip.dataset.abkWatched) return;
  strip.dataset.abkWatched = '1';
  const refresh = () => {
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    box.classList.toggle('abk-scroll-end', atEnd);
  };
  strip.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  refresh();
}

function update() {
  if (MOBILE.matches) applyMobileLayout();
  else restoreAll();
  SCROLL_STRIPS.forEach(watchScroll);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', update);
} else {
  update();
}
MOBILE.addEventListener('change', update);
