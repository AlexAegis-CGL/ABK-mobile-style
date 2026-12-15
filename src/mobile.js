// Réorganisation de l'en-tête et du pied de page (mobile uniquement).
// Le CSS seul ne peut pas déplacer un élément d'un bloc à un autre :
// ce code le fait, et remet tout en place si l'écran redevient large.
// Inséré tel quel dans le userscript par build.mjs.

const MOBILE = window.matchMedia('(max-width: 820px)');
const moved = []; // { el, marker } pour pouvoir annuler

const movedNodes = new WeakSet(); // éléments et nœuds texte déplacés

function moveTo(el, parent, before = null) {
  if (!el || !parent || movedNodes.has(el)) return;
  const marker = document.createComment('abk-origin');
  el.parentNode.insertBefore(marker, el);
  parent.insertBefore(el, before);
  movedNodes.add(el);
  if (el.dataset) el.dataset.abkMoved = '1';
  moved.push({ el, marker });
}

// ---------------------------------------------------------------------------
// Galerie : le site livre 5 colonnes fixes de 150 px. On redistribue les
// vignettes en 2 colonnes (3 sur grand téléphone/tablette), dans l'ordre de
// lecture d'origine (ligne par ligne), chacune dans la colonne la plus courte.

function rebuildGallery() {
  document.querySelectorAll('.zzgallery_folderlist_picscontainer').forEach((box) => {
    if (box.dataset.abkGallery) return;
    const srcCols = [...box.children].filter((c) => c.querySelector('.gallery_picbox'));
    if (!srcCols.length) return;
    box.dataset.abkGallery = '1';

    // Ordre de lecture : 1re vignette de chaque colonne, puis 2e, etc.
    const lists = srcCols.map((c) => [...c.querySelectorAll('.gallery_picbox')]);
    const items = [];
    for (let i = 0; lists.some((l) => i < l.length); i++) {
      lists.forEach((l) => { if (l[i]) items.push(l[i]); });
    }

    const n = window.innerWidth >= 560 ? 3 : 2;
    const cols = [];
    const heights = [];
    for (let i = 0; i < n; i++) {
      const col = document.createElement('div');
      col.className = 'abk-gal-col';
      box.appendChild(col);
      cols.push(col);
      heights.push(0);
    }
    items.forEach((item) => {
      const img = item.querySelector('img');
      // Hauteur relative : vraie proportion si l'image est chargée, sinon ~4/3
      const ratio = img && img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1.3;
      const k = heights.indexOf(Math.min(...heights));
      moveTo(item, cols[k]);
      heights[k] += ratio;
    });
  });
}

// ---------------------------------------------------------------------------
// Listes de catégories (Images, Shopping…) : repliées dans un menu
// déployable dont le titre est la catégorie sélectionnée. Seules les entrées
// de catégorie sont repliées : un formulaire de recherche voisin reste visible.

const ICON_DOWN = 'https://abkingdom.com/images/main/icons/control_down_blue.png';
const ICON_SEARCH = 'https://abkingdom.com/images/main/icons/magnifier.png';

// Crée <details class=cls><summary>[icône] titre ▼</summary></details> avant `before`
function makeFold(cls, title, before, leadIcon) {
  const details = document.createElement('details');
  details.className = cls;
  const summary = document.createElement('summary');
  if (leadIcon) {
    const lead = document.createElement('img');
    lead.src = leadIcon;
    lead.alt = '';
    lead.className = 'abk-fold-lead';
    summary.appendChild(lead);
  }
  const label = document.createElement('span');
  label.textContent = title;
  const icon = document.createElement('img');
  icon.src = ICON_DOWN;
  icon.alt = '';
  icon.className = 'abk-fold-arrow';
  summary.append(label, icon);
  details.appendChild(summary);
  before.parentNode.insertBefore(details, before);
  return details;
}

// Nom de la sélection courante : catégorie, puis marque éventuelle (Shopping)
function selectionName(host) {
  const names = [...host.querySelectorAll('.categlabelselected a, .categactive > a')]
    .map(textOf)
    .filter((t, i, all) => t && all.indexOf(t) === i);
  if (!names.length) return 'Catégories';
  const [first, ...rest] = names;
  const extra = rest.filter((t) => !/^tou(s|tes)\b/i.test(t)); // ignore « Toutes les marques »
  return [first, ...extra].join(' · ');
}

function collapseCategories() {
  document.querySelectorAll('.categlistcontainer').forEach((list) => {
    if (list.dataset.abkCateg) return;

    // Images : les entrées sont directement dans la liste
    const entries = [...list.children].filter((c) => c.matches('.categactive, .categinactive'));
    if (entries.length >= 4) {
      list.dataset.abkCateg = '1';
      const details = makeFold('abk-categ', selectionName(list), entries[0]);
      entries.forEach((e) => moveTo(e, details));
      return;
    }

    // Annonces diverses : les entrées partagent un bloc avec le formulaire
    const inner = [...list.children].find((c) => c.tagName === 'DIV'
      && c.querySelectorAll(':scope > .categactive, :scope > .categinactive').length >= 3);
    if (inner) {
      const kids = [...inner.children];
      const idx = kids.map((c, i) => (c.matches('.categactive, .categinactive') ? i : -1)).filter((i) => i >= 0);
      const run = kids.slice(idx[0], idx[idx.length - 1] + 1); // entrées + séparateurs entre elles
      list.dataset.abkCateg = '1';
      const details = makeFold('abk-categ', selectionName(inner), run[0]);
      run.forEach((e) => moveTo(e, details));
      return;
    }

    // Shopping : un bloc (sans formulaire) qui contient catégories et marques
    const block = [...list.children].find((c) => c.tagName === 'DIV' && !c.querySelector('form')
      && c.querySelectorAll('a').length >= 4);
    if (block) {
      list.dataset.abkCateg = '1';
      const details = makeFold('abk-categ', selectionName(block), block);
      moveTo(block, details);
    }
  });
}

// Formulaires de filtres toujours affichés (Annonces, Shopping, Sites web) :
// repliés dans un menu « Rechercher », comme sur Images.
// Aussi : formulaires de recherche (GET) dans une .formbox sans bouton de
// bascule du site (Boutiques). Ceux qui ont #togglesearchform sont déjà
// repliés par le site ; les formulaires d'envoi (POST) ne sont pas touchés.
function collapseFilters() {
  document.querySelectorAll('.categlistcontainer form.abk-form, #bodycontainer .formbox form.abk-form').forEach((form) => {
    if (form.dataset.abkFold || form.closest('details')) return;
    const box = form.closest('.formbox');
    if (box && !form.closest('.categlistcontainer')) {
      if (box.querySelector('#togglesearchform')) return;
      if ((form.getAttribute('method') || 'get').toLowerCase() !== 'get') return;
    }
    form.dataset.abkFold = '1';
    const details = makeFold('abk-filters', 'Rechercher', form, ICON_SEARCH);
    moveTo(form, details);
  });
}

function restoreAll() {
  while (moved.length) {
    const { el, marker } = moved.pop();
    marker.parentNode.insertBefore(el, marker);
    marker.remove();
    movedNodes.delete(el);
    if (el.dataset) delete el.dataset.abkMoved;
  }
  document.querySelectorAll('.abk-flags, .abk-gal-col, .abk-categ, .abk-filters, .abk-sortbar, .abk-product-specs, .abk-spec, .abk-doc-head, .abk-doc-info, .abk-doc-date').forEach((w) => w.remove());
    document.querySelectorAll('[data-abk-doc]').forEach((e) => delete e.dataset.abkDoc);
  document.querySelectorAll('.abk-doc-meta, .abk-doc-stats').forEach((e) => e.classList.remove('abk-doc-meta', 'abk-doc-stats'));
  document.querySelectorAll('[data-abk-shop]').forEach((e) => delete e.dataset.abkShop);
  document.querySelectorAll('.abk-best, .abk-shop, .abk-shop-title, .abk-shop-stats, .abk-shop-flag, .abk-shop-address').forEach((e) => e.classList.remove('abk-best', 'abk-shop', 'abk-shop-title', 'abk-shop-stats', 'abk-shop-flag', 'abk-shop-address'));
  document.querySelectorAll('.abk-product, .abk-product-stats').forEach((e) => e.classList.remove('abk-product', 'abk-product-stats'));
  document.querySelectorAll('[data-abk-product]').forEach((e) => delete e.dataset.abkProduct);
  document.querySelectorAll('.abk-classified-row').forEach((r) => r.remove());
  document.querySelectorAll('[data-abk-classified]').forEach((e) => delete e.dataset.abkClassified);
  document.querySelectorAll('.abk-classified, .abk-classified-actions').forEach((e) => e.classList.remove('abk-classified', 'abk-classified-actions'));
  document.querySelectorAll('[data-abk-event]').forEach((e) => delete e.dataset.abkEvent);
  document.querySelectorAll('.abk-event, .abk-event-title, .abk-event-stats, .abk-event-state').forEach((e) => e.classList.remove('abk-event', 'abk-event-title', 'abk-event-stats', 'abk-event-state'));
  const ABK_MARKS = ['abk-msg', 'abk-msg-date', 'abk-msg-text', 'abk-review', 'abk-review-img', 'abk-review-pros', 'abk-evals'];
  document.querySelectorAll(ABK_MARKS.map((c) => '.' + c).join(', ')).forEach((e) => e.classList.remove(...ABK_MARKS));
  document.querySelectorAll('[data-abk-fold]').forEach((f) => delete f.dataset.abkFold);
  document.querySelectorAll('[data-abk-gallery]').forEach((b) => delete b.dataset.abkGallery);
  document.querySelectorAll('[data-abk-categ]').forEach((b) => delete b.dataset.abkCateg);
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

  // 4. Boutons : l'icône qui précède chaque lien passe dans le lien
  [...links.children].forEach((img) => {
    const a = img.nextElementSibling;
    if (img.tagName === 'IMG' && a && a.tagName === 'A') moveTo(img, a, a.firstChild);
  });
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

// Barres de tri (« Les plus récents | Les préférés | Trier par nom ») :
// suite de liens « ?sort=N » (et du choix courant en <b>) séparés par des
// .vertsep. Elle est regroupée dans un conteneur à elle (sur Lecture, elle
// partage son bloc avec la liste). Les fiches, qui ont aussi des .vertsep et
// des liens « sort=…#comments », ne correspondent pas.
const SORT_HREF = /[?&]sort=\d+(&|$)/;

function isSortRunNode(n) {
  if (n.nodeType === 3) return !n.textContent.trim();
  if (n.nodeType !== 1) return false;
  if (n.matches('span.vertsep, b, img')) return true;
  return n.tagName === 'A' && SORT_HREF.test(n.getAttribute('href') || '');
}

function markSortBars() {
  document.querySelectorAll('#bodycontainer .vertsep').forEach((sep) => {
    if (sep.closest('.abk-sortbar, #usercontainer')) return;
    // étend la suite autour du séparateur
    let first = sep;
    while (first.previousSibling && isSortRunNode(first.previousSibling)) first = first.previousSibling;
    let last = sep;
    while (last.nextSibling && isSortRunNode(last.nextSibling)) last = last.nextSibling;
    const run = [];
    for (let n = first; n; n = n.nextSibling) { run.push(n); if (n === last) break; }
    const links = run.filter((n) => n.tagName === 'A');
    const options = run.filter((n) => n.tagName === 'A' || n.tagName === 'B');
    if (links.length < 1 || options.length < 2) return;

    const bar = document.createElement('div');
    bar.className = 'abk-sortbar';
    sep.parentNode.insertBefore(bar, first);
    run.filter((n) => n.nodeType === 1).forEach((n) => moveTo(n, bar));
  });
}

// Évènements : titre en tête d'annonce sur une ligne, pictos
// (participants, commentaires, « il y a X jours ») déplacés en bas.
function layoutEvents() {
  document.querySelectorAll('#bodycontainer .title3 > a[href*="/event/info/"]').forEach((link) => {
    const title = link.parentElement;
    const item = title.parentElement;
    if (!item || item.dataset.abkEvent) return;
    item.dataset.abkEvent = '1';
    item.classList.add('abk-event');
    title.classList.add('abk-event-title');
    moveTo(title, item, item.firstChild);
    const stats = [...item.children].find((c) => c !== title && c.querySelector('a[href*="#comments"]'));
    if (stats) {
      stats.classList.add('abk-event-stats');
      moveTo(stats, item);
      // l'état (« En ce moment », « Terminé ») ouvre la ligne des pictos
      const state = title.querySelector(':scope > span');
      if (state) {
        state.classList.add('abk-event-state');
        moveTo(state, stats, stats.firstChild);
      }
    }
  });
}

// Annonces diverses : titre en tête sur toute la largeur, région et profil
// partagent la 2e ligne, texte pleine largeur, « il y a X jours » rejoint la
// ligne d'actions (Répondre, Signaler) en bas.
function layoutClassifieds() {
  document.querySelectorAll('.classified_container').forEach((c) => {
    const box = c.querySelector(':scope > .classified_contentbox');
    const title = box && box.querySelector(':scope > .title3');
    if (!title || c.dataset.abkClassified) return;
    c.dataset.abkClassified = '1';
    c.classList.add('abk-classified');
    moveTo(title, box, box.firstChild);

    const info = box.querySelector(':scope > .classified_contentboxinfo');
    const author = box.querySelector(':scope > .authorboxmed');
    if (info && author) {
      const row = document.createElement('div');
      row.className = 'abk-classified-row';
      box.insertBefore(row, info);
      moveTo(info, row);
      moveTo(author, row);
    }

    const date = box.querySelector(':scope > .title4');
    const actions = c.querySelector(':scope > div[style*="clear: both"]');
    if (date && actions) {
      actions.classList.add('abk-classified-actions');
      moveTo(date, actions);
    }
  });
}

// Shopping, liste : chaque produit (bloc flottant de 175 px) devient une ligne.
function markProducts() {
  document.querySelectorAll('#bodycontainer .title3 > a[href*="/product/item/"]').forEach((a) => {
    const cell = a.parentElement.parentElement;
    if (cell && /width:\s*175px/.test(cell.getAttribute('style') || '')) cell.classList.add('abk-product');
  });
}

// Shopping, fiche produit : caractéristiques (texte libre séparé par des
// <br>) regroupées sur une ligne, pictos sur la 2e ligne.
function layoutProductItem() {
  const desc = document.querySelector('#bodycontainer .partbox > .product_item_desc');
  const box = desc && desc.parentElement;
  if (!box || box.dataset.abkProduct) return;
  const h1 = box.querySelector(':scope > h1');
  const stats = h1 && h1.nextElementSibling;
  if (!stats || !stats.querySelector('a[href*="#comments"]')) return;
  box.dataset.abkProduct = '1';

  // nœuds entre les pictos et le séparateur / la description
  const nodes = [];
  for (let n = stats.nextSibling; n && !(n.nodeType === 1 && n.matches('.sep1, .product_item_desc')); n = n.nextSibling) nodes.push(n);

  const specs = document.createElement('div');
  specs.className = 'abk-product-specs';
  box.insertBefore(specs, stats);
  let group = null;
  nodes.forEach((n) => {
    if (n.nodeType === 1 && n.tagName === 'BR') { group = null; moveTo(n, specs); return; } // <br> masqués (sinon : vide sous les pictos)
    if (n.nodeType === 3 && !n.textContent.trim()) return;
    if (!group) {
      group = document.createElement('span');
      group.className = 'abk-spec';
      specs.appendChild(group);
    }
    moveTo(n, group);
  });

  stats.classList.add('abk-product-stats');
  moveTo(stats, box, specs.nextSibling);
}

// Shopping, Meilleurs produits : cartes de 180 px pleine largeur.
function markBestProducts() {
  document.querySelectorAll('#bodycontainer .title3 > a[href*="/product/item/"]').forEach((a) => {
    const card = a.parentElement.parentElement;
    if (card && /width:\s*180px/.test(card.getAttribute('style') || '')) card.classList.add('abk-best');
  });
}

// Shopping, Boutiques : titre (une ligne), pictos et notation, puis adresse.
// Une fiche = un bloc qui contient un lien de boutique et, en enfant direct,
// le bloc de pictos flottant à droite (certaines fiches n'ont ni nom ni
// commentaires).
function layoutShops() {
  if (!/^\/product\/shoplist/.test(location.pathname)) return;
  const shops = new Set();
  document.querySelectorAll('#bodycontainer a[href^="/product/shop/?id="]').forEach((a) => {
    const shop = [...document.querySelectorAll('#bodycontainer .partbox > div')].find((d) => d.contains(a));
    if (shop) shops.add(shop);
  });
  shops.forEach((shop) => {
    if (shop.dataset.abkShop) return;
    const isStats = (c) => /float:\s*right;\s*text-align:\s*right/.test(c.getAttribute('style') || '');
    const stats = [...shop.children].find(isStats);
    if (!stats) return;
    shop.dataset.abkShop = '1';
    shop.classList.add('abk-shop');
    stats.classList.add('abk-shop-stats');
    const title = shop.querySelector(':scope > .title3');
    if (title) {
      title.classList.add('abk-shop-title');
      moveTo(title, shop, shop.firstChild);
      moveTo(stats, shop, title.nextSibling);
    } else {
      moveTo(stats, shop, shop.firstChild);
    }
    // drapeau « boutique dédiée » (bloc flottant à droite avec une image seule)
    const flag = [...shop.children].find((c) => c !== stats && /float:\s*right/.test(c.getAttribute('style') || '')
      && c.querySelector('img') && !c.textContent.trim());
    if (flag) { flag.classList.add('abk-shop-flag'); moveTo(flag, stats); }
    const address = shop.querySelector(':scope > .title4');
    if (address) { address.classList.add('abk-shop-address'); moveTo(address, shop, stats.nextSibling); }
  });
}

// Lecture, page d'une histoire : à côté de l'avatar, « Ajouté le … » sur une
// ligne, puis pictos et notation, puis vues ; description, tags et
// vérifications ensuite sur toute la largeur.
function layoutDocHeader() {
  document.querySelectorAll('#bodycontainer .partbox').forEach((pb) => {
    if (pb.dataset.abkDoc) return;
    const author = pb.querySelector(':scope > .authorboxmed');
    const meta = pb.querySelector(':scope > div[style*="margin-left: 110px"]');
    const stats = [...pb.children].find((c) => /float:\s*right/.test(c.getAttribute('style') || '')
      && c.querySelector('a[href*="#comments"]'));
    if (!author || !meta || !stats) return;
    const dateNode = [...meta.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
    pb.dataset.abkDoc = '1';
    meta.classList.add('abk-doc-meta');
    stats.classList.add('abk-doc-stats');

    const head = document.createElement('div');
    head.className = 'abk-doc-head';
    pb.insertBefore(head, author);
    moveTo(author, head);
    const info = document.createElement('div');
    info.className = 'abk-doc-info';
    head.appendChild(info);
    if (dateNode) {
      const date = document.createElement('div');
      date.className = 'abk-doc-date';
      info.appendChild(date);
      moveTo(dateNode, date);
    }
    moveTo(stats, info);
  });
}

// Messagerie, conversation : chaque message = [date flottante à droite,
// .authorboxsmall flottant à gauche, texte avec margin-left 100px]. On marque
// les trois pour les placer en grille (profil + date sur une ligne, texte dessous).
function markMessages() {
  document.querySelectorAll('#bodycontainer .authorboxsmall').forEach((author) => {
    const box = author.parentElement;
    if (!box || box.classList.contains('abk-msg')) return;
    const kids = [...box.children];
    const date = kids.find((c) => c !== author && /float:\s*right/.test(c.getAttribute('style') || '') && c.querySelector('.title4'));
    const text = kids.find((c) => /margin-left:\s*100px/.test(c.getAttribute('style') || ''));
    if (!date || !text) return;
    box.classList.add('abk-msg');
    date.classList.add('abk-msg-date');
    text.classList.add('abk-msg-text');
  });
}

// Profil, onglet « Tests de produits » : image flottante de 250 px et
// Pour/Contre décalés de 265 px ; on les marque pour les empiler.
function markProdReviews() {
  if (!/^\/user\/prodreviews/.test(location.pathname)) return;
  document.querySelectorAll('#bodycontainer .partbox div[style*="margin-left: 265px"]').forEach((pros) => {
    const head = pros.parentElement;
    const img = [...head.children].find((c) => /width:\s*250px/.test(c.getAttribute('style') || ''));
    if (!img || !head.parentElement) return;
    head.parentElement.classList.add('abk-review');
    img.classList.add('abk-review-img');
    pros.classList.add('abk-review-pros');
  });
}

// Profil, onglet « Commentaires » : récapitulatif des notes et de la confiance
function markEvaluations() {
  const d = document.getElementById('commentsdetails');
  if (d) d.classList.add('abk-evals');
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
    safe('galerie', rebuildGallery);
    safe('catégories', collapseCategories);
    safe('tri', markSortBars);
    safe('évènements', layoutEvents);
    safe('annonces', layoutClassifieds);
    safe('produits', markProducts);
    safe('fiche produit', layoutProductItem);
    safe('meilleurs produits', markBestProducts);
    safe('boutiques', layoutShops);
    safe('histoire', layoutDocHeader);
    safe('messages', markMessages);
    safe('tests de produits', markProdReviews);
    safe('évaluations', markEvaluations);
    safe('filtres', collapseFilters); // après modernizeForms (cible form.abk-form)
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
