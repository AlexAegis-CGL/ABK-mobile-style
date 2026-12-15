# ABK Mobile

Surcouche **non officielle** qui rend le site ABK lisible sur téléphone, sans toucher au site :
tout se passe dans votre navigateur, via un *userscript* ou un *userstyle*.

> Projet indépendant, sans lien avec le site ni ses propriétaires. La surcouche ne fait que
> remettre en forme l'affichage : elle ne contourne et ne modifie aucune fonctionnalité.

## Pourquoi un userscript plutôt qu'un simple CSS ?

Le site ne déclare pas de `<meta name="viewport">`. Sans cette balise, un téléphone affiche
la page comme un écran de 980 px puis la dézoome : aucun CSS ne peut corriger ça seul.
Le userscript ajoute la balise **et** injecte la feuille de style.
Le userstyle (CSS seul) reste utile sur ordinateur en fenêtre étroite ou avec les navigateurs
qui forcent la largeur de l'appareil.

## Ce que fait la surcouche (écrans ≤ 820 px uniquement)

- Page d'avertissement d'entrée sur une colonne, gros boutons.
- En-tête compact : logo, nombre de connectés et **Déconnexion** sur la même ligne ;
  liens du compte (pseudo, Activités, Messages…) agrandis et espacés ; drapeaux sur une ligne à part ;
  bannière 468×60 masquée.
- Barre de recherche déplacée en haut du pied de page.
- Menu principal et onglets de section en **bande défilante horizontale**.
- Mise en page sur une colonne : le contenu d'abord, la barre latérale (connexion, pub, traduction…) ensuite.
- Actualités, catégories, commentaires, pagination, formulaires (connexion/inscription) et pied de page adaptés.
- Liste des forums simplifiée (colonne « sujets populaires » masquée).
- Champs de saisie en 16 px pour éviter le zoom automatique d'iOS.

Sur ordinateur (> 820 px), rien ne change.

## Installation

Liens d'installation directs (à ouvrir avec le gestionnaire déjà installé) :
- Userscript : <https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.js>
- Userstyle : <https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.css>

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
