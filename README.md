# ABK Mobile

Surcouche **non officielle** qui rend le site ABK lisible sur téléphone, sans toucher au site :
tout se passe dans votre navigateur, via un *userscript* ou un *userstyle*.

> Projet indépendant, sans lien avec le site ni ses propriétaires. La surcouche ne fait que
> remettre en forme l'affichage : elle ne contourne et ne modifie aucune fonctionnalité.

## Installation

Liens d'installation directs (à ouvrir avec le gestionnaire déjà installé) :
- Userscript : <https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.js?v=0.6.4>
- Userstyle : <https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.css?v=0.6.4>

Les mises à jour arrivent automatiquement quand la `version` augmente.

### Android — Firefox (recommandé)
1. Installez l'extension **Tampermonkey** ou **Violentmonkey** depuis les modules de Firefox.
2. Ouvrez le lien du userscript ci-dessus : le gestionnaire propose l'installation.

Autres navigateurs Android acceptant les extensions (Kiwi, Edge Canary, Lemur…) : même principe.

### iPhone / iPad — Safari
1. Installez l'app gratuite **Userscripts** (App Store) et activez-la dans *Réglages → Safari → Extensions*.
2. Ouvrez le lien du userscript dans Safari et installez-le via l'extension.

### Ordinateur
- Userscript : Tampermonkey / Violentmonkey, comme ci-dessus.
- CSS seul : extension **Stylus**, puis ouvrez le lien du userstyle.
  Les déplacements d'éléments (recherche, déconnexion, drapeaux) ne sont pas disponibles en CSS seul.

## Développement

```
src/mobile.css   ← la mise en forme
src/mobile.js    ← les déplacements d'éléments (recherche, déconnexion, drapeaux)
build.mjs        ← génère les fichiers de dist/
dist/            ← fichiers installables (commités pour l'installation en un clic)
```

```bash
node build.mjs     # ou : npm run build
```

Pensez à incrémenter `version` dans `package.json` : les gestionnaires de userscripts s'en servent
pour proposer la mise à jour.

### Tester sans téléphone
Outils de développement du navigateur → mode appareil (Ctrl+Shift+M), largeur ~375 px,
avec le userscript actif.

## Limites connues (premier jet)

- Testé sur l'accueil, la connexion, Images, Lecture et Shopping. Les forums et les pages
  réservées aux membres n'ont pas pu être vérifiés sans compte : les règles sont basées
  sur la structure visible et peuvent demander des retouches.
- Les règles visent des classes et des styles inline du site : une refonte du site peut les casser.

## Licence

MIT pour le code de ce dépôt. Le site, ses contenus et ses marques appartiennent à leurs propriétaires.
