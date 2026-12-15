// Génère dist/abk-mobile.user.js et dist/abk-mobile.user.css
// à partir de src/mobile.css.  Usage : node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const css = readFileSync('src/mobile.css', 'utf8');
const js = readFileSync('src/mobile.js', 'utf8').trim().replace(/^/gm, '  ');
const version = pkg.version;
const RAW = 'https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist';
const desc ='Surcouche non officielle pour une lecture confortable sur téléphone.';

mkdirSync('dist', { recursive: true });

const userscript = `// ==UserScript==
// @name         ABK Mobile
// @namespace    abk-mobile
// @version      ${version}
// @description  ${desc}
// @match        https://abkingdom.com/*
// @match        https://www.abkingdom.com/*
// @homepageURL  https://github.com/AlexAegis-CGL/ABK-mobile-style
// @updateURL    ${RAW}/abk-mobile.user.js
// @downloadURL  ${RAW}/abk-mobile.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const CSS = ${JSON.stringify(css)};

  // Le site n'a pas de <meta name="viewport"> : sans lui, un téléphone
  // affiche la page à 980 px de large et dézoome. C'est le point clé.
  function ensureViewport() {
    if (!document.head) return false;
    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.prepend(meta);
    }
    meta.content = 'width=device-width, initial-scale=1';
    return true;
  }

  function injectStyle() {
    if (document.getElementById('abk-mobile-style')) return;
    const style = document.createElement('style');
    style.id = 'abk-mobile-style';
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  injectStyle();
  if (!ensureViewport()) {
    new MutationObserver((_, obs) => {
      if (ensureViewport()) obs.disconnect();
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  // Réinjecte en fin de <head> pour passer après les feuilles du site.
  document.addEventListener('DOMContentLoaded', () => {
    const s = document.getElementById('abk-mobile-style');
    if (s) document.head.appendChild(s);
    ensureViewport();
  });

  // ---- src/mobile.js ----
${js}
})();
`;

const userstyle = `/* ==UserStyle==
@name         ABK Mobile
@namespace    abk-mobile
@version      ${version}
@description  ${desc} (sans le meta viewport : préférez le userscript sur téléphone)
@license      MIT
@homepageURL  https://github.com/AlexAegis-CGL/ABK-mobile-style
@updateURL    ${RAW}/abk-mobile.user.css
==/UserStyle== */

@-moz-document domain("abkingdom.com") {
${css}
}
`;

writeFileSync('dist/abk-mobile.user.js', userscript);
writeFileSync('dist/abk-mobile.user.css', userstyle);
// Liens d'installation du README : ils pointent vers l'étiquette git de la
// version (raw/v<version>/…), une adresse neuve à chaque publication, donc
// jamais servie depuis le cache de GitHub. L'étiquette doit être poussée avec
// la version (git tag v<version> && git push origin v<version>).
// Les mises à jour automatiques (@updateURL) suivent toujours « main ».
const readme = readFileSync('README.md', 'utf8');
const readmeOut = readme.replace(
  /\/raw\/[^/\s>]+\/dist\/abk-mobile\.user\.(js|css)(\?v=[\w.-]+)?/g,
  `/raw/v${version}/dist/abk-mobile.user.$1`,
);
if (readmeOut !== readme) writeFileSync('README.md', readmeOut);

console.log(`Build ${version} OK -> dist/`);
