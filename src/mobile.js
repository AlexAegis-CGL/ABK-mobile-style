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

// ---------------------------------------------------------------------------
// Formulaires de recherche (Images, Lecture, Évènements, Annonces, Shopping,
// Sites web…) : titres en placeholder, cases à cocher en boutons.
// Le site a deux structures :
//   A) <dl><dt><label>Titre</label></dt><dd><input></dd></dl>
//   B) Titre<br><input><br>
// et ses cases sont « <input type=checkbox>&nbsp;Texte » sans <label> :
// le texte n'est pas cliquable. On l'enveloppe dans un vrai <label>.

const FIELD_SEL = 'input[type="text"], input[type="search"], input[type="email"], input[type="number"], input:not([type]), textarea, select';
const textOf = (n) => (n.textContent || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

// Titre « libre » placé avant le champ (structure B) : [texte][<br>]<champ>
function findLooseTitle(field) {
  let n = field.previousSibling;
  const brs = [];
  while (n && n.nodeType === 3 && !textOf(n)) n = n.previousSibling;
  while (n && n.nodeName === 'BR') { brs.push(n); n = n.previousSibling; }
  while (n && n.nodeType === 3 && !textOf(n)) n = n.previousSibling;
  if (n && n.nodeType === 3 && textOf(n)) return { node: n, brs };
  return null;
}

function wrapTitle(node, cls) {
  const span = document.createElement('span');
  span.className = cls;
  span.textContent = textOf(node).replace(/\s*:$/, '');
  node.replaceWith(span);
  return span;
}

function enhanceField(field) {
  if (field.dataset.abkField) return;
  field.dataset.abkField = '1';
  field.classList.add('abk-field');

  let title = '';
  const dd = field.closest('dd');
  const dt = dd && dd.previousElementSibling && dd.previousElementSibling.tagName === 'DT'
    ? dd.previousElementSibling : null;
  const alone = dd && dd.querySelectorAll(FIELD_SEL + ', input[type="checkbox"], input[type="radio"]').length === 1;

  if (dt && alone) {
    title = textOf(dt).replace(/\s*:$/, '');
    if (field.tagName !== 'SELECT') dt.classList.add('abk-hidden-title');
    else dt.classList.add('abk-small-title');
  } else {
    const loose = findLooseTitle(field);
    if (loose) {
      title = textOf(loose.node).replace(/\s*:$/, '');
      loose.brs.forEach((br) => br.remove());
      wrapTitle(loose.node, field.tagName === 'SELECT' ? 'abk-small-title' : 'abk-hidden-title');
    }
  }
  // <br> juste après le champ : inutile, le champ est en bloc
  let next = field.nextSibling;
  while (next && next.nodeType === 3 && !textOf(next)) next = next.nextSibling;
  if (next && next.nodeName === 'BR') next.remove();

  if (title) {
    if (field.tagName !== 'SELECT' && !field.placeholder) field.placeholder = title;
    if (!field.getAttribute('aria-label')) field.setAttribute('aria-label', title);
  }
}

function enhanceCheck(input) {
  if (input.dataset.abkChip) return;
  input.dataset.abkChip = '1';
  let label = input.closest('label');
  if (!label) {
    label = document.createElement('label');
    input.parentNode.insertBefore(label, input);
    label.appendChild(input);
    // Le texte qui suit la case (jusqu'au prochain <br>, champ ou bloc)
    let n = label.nextSibling;
    while (n && (n.nodeType === 3 || ['SPAN', 'B', 'I', 'IMG'].includes(n.nodeName))) {
      const after = n.nextSibling;
      label.appendChild(n);
      n = after;
    }
    // nettoie le &nbsp; de tête
    const t = input.nextSibling;
    if (t && t.nodeType === 3) t.textContent = t.textContent.replace(/^[\s ]+/, ' ');
  }
  label.classList.add('abk-chip');
  if (input.type === 'radio') label.classList.add('abk-chip-radio');
  // Conteneur d'origine (div flottant de 200 px) : on le neutralise
  const wrap = label.parentElement;
  if (wrap && wrap.tagName === 'DIV' && wrap.children.length === 1) wrap.classList.add('abk-chip-wrap');
  const sync = () => {
    const group = input.type === 'radio' && input.name
      ? document.querySelectorAll(`input[type="radio"][name="${CSS.escape(input.name)}"]`)
      : [input];
    group.forEach((i) => { const l = i.closest('label'); if (l) l.classList.toggle('abk-checked', i.checked); });
  };
  input.addEventListener('change', sync);
  sync();
}

function modernizeForms() {
  document.querySelectorAll('#bodycontainer form').forEach((form) => {
    if (form.querySelector('input[type="password"]')) return; // connexion : on n'y touche pas
    // Pagination (gopage, gopage2…). getAttribute : certains formulaires ont
    // un champ caché nommé « name » qui masque form.name.
    if (/^gopage/.test(form.getAttribute('name') || '') || form.closest('.pagejump')) return;
    form.classList.add('abk-form');
    const box = form.closest('.formbox');
    if (box) box.classList.add('abk-form-box'); // cadre jaune pâle des recherches dépliables
    form.querySelectorAll(FIELD_SEL).forEach(enhanceField);
    form.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach(enhanceCheck);
  });
}

// Chaque étape est isolée : si l'une plante sur une page à la structure
// inattendue, les autres s'appliquent quand même.
function safe(label, fn) {
  try { fn(); } catch (e) { console.warn('[ABK Mobile] ' + label + ' :', e); }
}

function update() {
  if (MOBILE.matches) {
    safe('en-tête', applyMobileLayout);
    safe('formulaires', modernizeForms); // une seule fois par élément (marqueurs data-abk-*)
  } else {
    safe('restauration', restoreAll);
  }
  SCROLL_STRIPS.forEach((s) => safe('défilement', () => watchScroll(s)));
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', update);
} else {
  update();
}
MOBILE.addEventListener('change', update);
