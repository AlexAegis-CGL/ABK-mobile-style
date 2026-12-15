// ==UserScript==
// @name         ABK Mobile
// @namespace    abk-mobile
// @version      1.0.2
// @description  Surcouche non officielle pour une lecture confortable sur téléphone.
// @match        https://abkingdom.com/*
// @match        https://www.abkingdom.com/*
// @homepageURL  https://github.com/AlexAegis-CGL/ABK-mobile-style
// @updateURL    https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.js
// @downloadURL  https://github.com/AlexAegis-CGL/ABK-mobile-style/raw/main/dist/abk-mobile.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const CSS = "/*\n * ABK Mobile — surcouche CSS\n * Source unique : build.mjs l'injecte dans le userscript et le userstyle.\n * Tout est limité aux écrans étroits : sur ordinateur, le site reste intact.\n */\n@media (max-width: 820px) {\n\n  /* ---------- Base ---------- */\n  html, body {\n    min-width: 0 !important;\n    width: 100% !important;\n    overflow-x: hidden !important;\n    -webkit-text-size-adjust: 100%;\n  }\n  body {\n    font-size: 15px !important;\n    line-height: 1.45 !important;\n  }\n  *, *::before, *::after { box-sizing: border-box; }\n  img, video, iframe, embed, object { max-width: 100% !important; height: auto; }\n  table { max-width: 100% !important; }\n  input, select, textarea, button { font-size: 16px !important; max-width: 100%; } /* 16px = pas de zoom auto iOS */\n\n  /* Largeurs fixes posées en style inline par le site */\n  [style*=\"width: 980px\"], [style*=\"width:980px\"],\n  [style*=\"width: 900px\"], [style*=\"width: 850px\"],\n  [style*=\"width: 775px\"], [style*=\"width: 750px\"],\n  [style*=\"width: 640px\"], [style*=\"width: 620px\"], [style*=\"width: 600px\"],\n  [style*=\"width: 400px\"] {\n    width: auto !important;\n    max-width: 100% !important;\n  }\n  [style*=\"margin-left: 400px\"], [style*=\"margin-left: 220px\"],\n  [style*=\"margin-left: 205px\"],\n  [style*=\"margin-left: 120px\"], [style*=\"margin-left: 100px\"],\n  [style*=\"margin-left: 80px\"] {\n    margin-left: 0 !important;\n  }\n\n  /* Conteneurs principaux */\n  #topcontainerbox, .topcontainerbox,\n  #bodycontainer, .bodycontainer,\n  .centercontainer, .fullwidth,\n  .maincontent, .maincontentlarge,\n  .partbox, .content_box1, .formbox {\n    width: 100% !important;\n    min-width: 0 !important;\n    max-width: 100% !important;\n    margin-left: 0 !important;\n    margin-right: 0 !important;\n  }\n\n  /* ---------- Page d'avertissement d'entrée ---------- */\n  #warningcontainer {\n    position: fixed !important;\n    inset: 0 !important;\n    height: auto !important;\n    overflow-y: auto !important;\n    padding: 12px !important;\n  }\n  #warningcontainer > div {\n    margin: 12px 0 !important;\n    width: auto !important;\n    padding: 16px !important;\n  }\n  #warningcontainer [style*=\"float: left\"] {\n    float: none !important;\n    margin: 0 auto 12px !important;\n    text-align: center;\n  }\n  #warningcontainer img[alt^=\"Age\"] { width: 120px !important; }\n  #warningcontainer [style*=\"text-align: justify\"] { text-align: left !important; }\n  #warningcontainer [style*=\"padding-top: 50px\"] { padding-top: 0 !important; }\n  #warningcontainer a.button-enter,\n  #warningcontainer a.button-exit {\n    display: block !important;\n    margin: 10px 0 !important;\n    padding: 12px !important;\n    font-size: 18px !important;\n  }\n\n  /* ---------- En-tête ---------- */\n  #topcontainer { height: auto !important; }\n  #topcontainerbox {\n    display: flex !important;\n    flex-direction: column-reverse;\n    padding: 8px 10px !important;\n    height: auto !important;\n  }\n  #topcontainerbox > div[style*=\"padding-top\"] {\n    padding-top: 0 !important;\n    display: flex; align-items: center; gap: 10px;\n  }\n  #topcontainerbox img[src*=\"logo1\"] { height: 48px !important; width: auto !important; float: none !important; }\n  #topcontainerbox p { margin: 0 !important; font-size: 13px !important; }\n  #usercontainer {\n    float: none !important;\n    width: 100% !important;\n    text-align: left !important;\n    padding-top: 0 !important;\n    height: auto !important;\n  }\n  /* Liens du compte (pseudo, Activités, Messages…) : vrais boutons.\n     Le userscript place l'icône de chaque lien dans le bouton. */\n  #usercontainer .userlinks {\n    display: flex; flex-wrap: nowrap; align-items: center; gap: 6px;\n    padding: 4px 0 2px;\n  }\n  #usercontainer .userlinks > img { display: none; } /* icône restée hors du lien (style seul) */\n  #usercontainer .userlinks > a,\n  #topcontainerbox a.abk-logout {\n    display: inline-flex; align-items: center; justify-content: center; gap: 6px;\n    min-height: 38px; padding: 0 10px !important;\n    border: 1px solid rgba(0, 0, 0, 0.15); border-radius: 8px;\n    background: rgba(255, 255, 255, 0.75);\n    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\n    font-size: 15px !important; text-decoration: none !important;\n    white-space: nowrap;\n  }\n  #usercontainer .userlinks > a { flex: 0 1 auto; min-width: 0; overflow: hidden; }\n  #usercontainer .userlinks > a:active,\n  #topcontainerbox a.abk-logout:active { background: rgba(255, 255, 255, 0.95); }\n  #usercontainer .userlinks > a img { flex: 0 0 auto; }\n  #usercontainer .vertsep { display: none; }\n  /* Pastille de notification (messages non lus) : sur le coin haut droit\n     du bouton Messages */\n  #usercontainer .userlinks .littlebox {\n    float: none !important; flex: 0 0 auto;\n    align-self: flex-start; position: relative; z-index: 1;\n    margin: -6px 0 0 -22px !important; /* -6 px d'écart + 16 px sur le bouton */\n    padding: 0 6px !important; min-width: 18px; text-align: center;\n    line-height: 18px; border-radius: 9px; font-size: 12px;\n  }\n\n  /* Déconnexion : en haut à droite, ligne du logo (déplacée par le userscript) */\n  #topcontainerbox a.abk-logout { margin-left: auto; }\n\n  /* Drapeaux : cartouche sous les boutons (créé par le userscript) */\n  .abk-flags {\n    display: inline-flex; align-self: flex-start; gap: 4px;\n    margin: 4px 0; padding: 2px 4px;\n    border: 1px solid rgba(0, 0, 0, 0.15); border-radius: 8px;\n    background: rgba(255, 255, 255, 0.75);\n  }\n  .abk-flags a { display: inline-flex; align-items: center; padding: 8px 8px; line-height: 0; }\n  .abk-flags img { width: 22px !important; height: auto !important; }\n\n  /* Recherche : déplacée en haut du pied de page par le userscript.\n     Sans userscript (userstyle seul), elle reste dans l'en-tête. */\n  #searchcontainer { float: none !important; margin: 0 !important; flex: 1 1 100%; }\n  #searchcontainer input[type=\"text\"] { width: 100% !important; padding: 6px 8px; }\n  #infocontainer #searchcontainer { padding: 4px 12px 16px; }\n  #infocontainer #searchcontainer input[type=\"text\"] { padding: 10px !important; }\n  #banner1 { display: none !important; } /* bannière 468x60 inutilisable sur mobile */\n\n  /* Menu : bande défilante horizontale */\n  #menucontainer { height: auto !important; background-size: auto 100% !important; }\n  #menucontainerbox {\n    width: 100% !important;\n    padding: 0 !important;\n    height: auto !important;\n    overflow-x: auto;\n    -webkit-overflow-scrolling: touch;\n    scrollbar-width: none;\n  }\n  #menucontainerbox::-webkit-scrollbar { display: none; }\n  #menucontainerbox > ul {\n    display: flex !important;\n    flex-wrap: nowrap;\n    margin: 0 !important;\n    padding: 0 6px !important;\n    white-space: nowrap;\n  }\n  #menucontainer ul li { float: none !important; flex: 0 0 auto; }\n  #menucontainer ul li a { display: block; padding: 10px 12px !important; height: auto !important; }\n\n  /* Onglets de section (Tous les produits / Meilleurs…) */\n  #tabcontainercontent {\n    display: flex !important;\n    height: auto !important;\n    overflow-x: auto;\n    width: 100% !important;\n    scrollbar-width: none;\n  }\n  #tabcontainercontent::-webkit-scrollbar { display: none; }\n  #tabcontainercontent .tabactive,\n  #tabcontainercontent .tabinactive {\n    float: none !important;\n    flex: 0 0 auto;\n    width: auto !important;\n    margin: 0 2px 0 0 !important;   /* écart minimal entre onglets */\n    padding: 0 !important;          /* le padding passe sur le lien… */\n    height: auto !important;        /* le site fixe 25 px */\n    white-space: nowrap;\n  }\n  #tabcontainercontent .tabactive a,\n  #tabcontainercontent .tabinactive a {\n    display: block;                 /* …pour que tout l'onglet soit cliquable */\n    padding: 9px 13px 7px;\n    font-size: 14px !important;\n  }\n\n  /* Ombre à droite : indique qu'une barre (menu principal, sous-onglets) défile.\n     Masquée par le userscript quand on est au bout ou s'il n'y a rien à faire défiler. */\n  #menucontainer, #tabcontainer { position: relative !important; }\n  #menucontainer::after, #tabcontainer::after {\n    content: \"\";\n    position: absolute;\n    top: 0; right: 0; bottom: 0;\n    width: 26px;\n    pointer-events: none;\n    background: linear-gradient(to left, rgba(0, 0, 0, 0.28), rgba(0, 0, 0, 0));\n    transition: opacity 0.2s;\n  }\n  #tabcontainer::after {\n    bottom: 25px;                   /* = hauteur + marge de #tabcontainerbottom */\n    border-top-right-radius: 8px;\n  }\n  #menucontainer.abk-scroll-end::after,\n  #tabcontainer.abk-scroll-end::after { opacity: 0; }\n\n  /* Fil d'Ariane : compact (le site met 20 px au-dessus et 25 px en dessous) */\n  #navcontainer { width: 100% !important; margin: 6px 0 0 !important; padding: 0 !important; }\n  #navcontainer .path {\n    width: 100% !important;\n    margin: 0 0 6px !important;\n    padding: 0 2px !important;\n    font-size: 12px !important;\n    line-height: 1.3 !important;\n  }\n  #navcontainer .path a { font-size: 12px !important; }\n\n  /* ---------- Corps : contenu d'abord, barre latérale ensuite ---------- */\n  #bodycontainer {\n    display: flex !important;\n    flex-direction: column;\n    padding: 0 8px !important;\n    overflow: visible !important;\n  }\n  #bodycontainer > * { order: 1; max-width: 100%; }\n  #bodycontainer > .tipscontainer { order: 5; }\n  .tipscontainer, .tipscontainer2 {\n    float: none !important;\n    width: 100% !important;\n    margin-top: 20px;\n  }\n  .advertbox_300x250, .advertbox_468x60 { margin-left: auto; margin-right: auto; max-width: 100%; height: auto !important; }\n  .advertbox_banner_300x250 { height: auto !important; min-height: 0 !important; }\n\n  /* Listes de catégories (images, shopping) */\n  .categlistcontainer {\n    float: none !important;\n    width: 100% !important;\n    margin-bottom: 12px;\n  }\n\n  /* ---------- Listes de catégories repliables (créées par src/mobile.js) ---------- */\n  details.abk-categ > summary,\n  details.abk-filters > summary {\n    display: flex; align-items: center; gap: 6px;\n    min-height: 40px;\n    padding: 8px 6px;\n    list-style: none;\n    cursor: pointer;\n    font-size: 15px;\n    font-weight: bold;\n    color: rgb(66, 127, 237);\n    -webkit-tap-highlight-color: transparent;\n  }\n  details.abk-categ > summary::-webkit-details-marker,\n  details.abk-filters > summary::-webkit-details-marker { display: none; }\n  .abk-fold-arrow { transition: transform 0.2s; }\n  details[open] > summary > .abk-fold-arrow { transform: rotate(180deg); }\n  details.abk-categ[open] > summary,\n  details.abk-filters[open] > summary { border-bottom: 1px solid rgba(0, 0, 0, 0.08); margin-bottom: 4px; }\n  /* Séparateur du site entre la liste et le formulaire : inutile une fois replié */\n  .categlistcontainer .sep1 { display: none; }\n\n  /* Shopping : catégories, sous-catégories et marques en lignes cliquables */\n  details.abk-categ div > a { display: flex; align-items: center; min-height: 40px; padding: 4px 8px; font-size: 15px; }\n  details.abk-categ div > a + br { display: none; }\n  details.abk-categ b { display: block; padding: 10px 8px 2px; font-size: 14px; }\n\n  /* Entrées : lignes pleine largeur de 44 px, entièrement cliquables.\n     Le retrait des sous-catégories (padding-left inline du site) est conservé. */\n  details.abk-categ { font-size: 15px; }\n  details.abk-categ .categlabel,\n  details.abk-categ .categlabelselected {\n    border-bottom: 1px solid rgba(0, 0, 0, 0.06);\n  }\n  details.abk-categ .categlabel > a,\n  details.abk-categ .categlabelselected > a,\n  details.abk-categ .categactive > a,\n  details.abk-categ .categinactive > a {\n    display: flex; align-items: center;\n    min-height: 44px;\n    padding: 6px 52px 6px 8px;   /* place pour le bouton ▶ à droite */\n    font-size: 15px;\n    line-height: 1.25;\n    -webkit-tap-highlight-color: rgba(241, 199, 116, 0.4);\n  }\n  details.abk-categ .categlabel > a:active,\n  details.abk-categ .categinactive > a:active { background: rgba(241, 199, 116, 0.35); }\n  details.abk-categ .categactive { border-radius: 6px; margin: 2px 0; }\n  /* Catégories principales en gras, pour les distinguer des sous-catégories */\n  details.abk-categ > div > .categlabel > a { font-weight: bold; }\n  /* Bouton ▶ « cette catégorie seule » : zone tactile de 44 × 44 px */\n  details.abk-categ div[style*=\"float: right\"] { float: right !important; position: relative; z-index: 1; }\n  details.abk-categ div[style*=\"float: right\"] > a {\n    display: flex; align-items: center; justify-content: center;\n    width: 44px; height: 44px;\n  }\n  details.abk-categ div[style*=\"float: right\"] img { width: 18px !important; height: 18px !important; }\n\n  /* ---------- Galerie d'images ---------- */\n  /* Le site range les vignettes en 5 colonnes de 150 px dans un bloc de 760 px\n     décalé de 220 px. src/mobile.js les redistribue en .abk-gal-col. */\n  .zzgallery_folderlist_picscontainer {\n    width: auto !important;\n    margin: 12px 0 0 !important;\n    padding: 6px !important;\n    display: flex !important;\n    gap: 6px;\n    align-items: flex-start;\n  }\n  .zzgallery_folderlist_picscontainer > div[style*=\"width: 150px\"] { display: none !important; } /* colonnes d'origine, vidées */\n  .abk-gal-col { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; gap: 6px; }\n  .abk-gal-col .gallery_picbox { margin: 0 !important; }\n  .abk-gal-col .gallery_picbox img {\n    display: block;\n    width: 100% !important;\n    height: auto !important;\n    border-radius: 4px;\n  }\n\n  /* ---------- Actualités (accueil) ---------- */\n  .news_box { width: 100% !important; }\n  .news_backbox2 { width: 100% !important; height: 170px !important; background-size: cover !important; }\n  .news_titlebox2 { width: 100% !important; font-size: 17px !important; padding: 8px 10px !important; }\n\n  /* ---------- Forums : accueil ---------- */\n  .forum_forumlistcont1 { display: none !important; } /* en-têtes de colonnes */\n  .forum_forumlistcont2 {\n    display: flex !important;\n    flex-wrap: wrap;\n    width: 100% !important;\n    height: auto !important;\n    padding: 10px 0 !important;\n  }\n  .forum_forumlistcol1 { flex: 0 0 26px; }\n  .forum_forumlistcol2 { flex: 1 1 0; width: auto !important; margin-right: 0 !important; }\n  .forum_forumlisttopictitle { font-size: 18px !important; line-height: 1.3; }\n  .forum_forumlisttopicdesc { font-size: 15px !important; }\n  /* Dernier message : bloc profil conservé, lien agrandi */\n  .forum_forumlistcol4 {\n    flex: 1 1 100%;\n    width: auto !important;\n    margin: 6px 0 0 26px;\n    font-size: 14px;\n    line-height: 1.4;\n    overflow: hidden;\n  }\n  .forum_forumlisttopiclastmsg { font-size: 14px !important; }\n  .forum_forumlisttopiclastmsg > a { font-size: 15px; }\n  /* Sujets populaires, sous le dernier message */\n  .forum_forumlistcol3 {\n    display: block !important;\n    flex: 1 1 100%;\n    width: auto !important; min-height: 0 !important;\n    float: none !important;\n    margin: 8px 0 0 26px !important;\n    font-size: 14px;\n  }\n  .forum_forumlistcol3::before {\n    content: \"Sujets populaires\";\n    display: block; margin-bottom: 2px;\n    font-size: 12px; color: #999; text-transform: uppercase; letter-spacing: 0.03em;\n  }\n  .forum_forumlisttopicpopular > div {\n    display: flex; align-items: center; gap: 8px;\n    min-height: 34px;\n    border-top: 1px solid rgba(0, 0, 0, 0.06);\n  }\n  .forum_forumlisttopicpopular > div > a { order: 1; flex: 1 1 auto; min-width: 0; }\n  .forum_forumlisttopicpopular > div > div[style*=\"float: right\"] {\n    order: 2; float: none !important; flex: 0 0 auto; white-space: nowrap; color: #999;\n  }\n\n  /* ---------- Forums : sujets d'une rubrique ---------- */\n  .forum_topiclistcont1 { display: none !important; } /* en-têtes de colonnes */\n  .forum_topiclistcont2, .forum_topiclistcont3, .forum_topiclistcont4, .forum_topiclistcont5 {\n    display: flex !important; flex-wrap: wrap; align-items: stretch;\n    padding: 8px 6px 8px 0 !important;\n  }\n  /* cartouche de couleur à gauche du titre */\n  .forum_topiclistcol1 {\n    float: none !important; flex: 0 0 8px; width: 8px !important;\n    margin: 0 10px 0 0 !important;\n  }\n  .forum_topiclistcol1 > div { height: 100%; min-height: 24px !important; background-size: 8px auto; }\n  .forum_topiclistcont2 .forum_topiclistcol2, .forum_topiclistcont3 .forum_topiclistcol2,\n  .forum_topiclistcont4 .forum_topiclistcol2, .forum_topiclistcont5 .forum_topiclistcol2 {\n    float: none !important; width: auto !important; min-width: 0;\n    flex: 1 1 calc(100% - 18px); /* toute la 1re ligne : auteur et dernier message passent dessous */\n  }\n  .forum_topic_listtopic_title {\n    font-size: 17px !important; line-height: 1.3 !important;\n    overflow-wrap: anywhere;\n  }\n  .forum_topic_listtopic_title > a { white-space: normal; }\n  .forum_topic_listtopic_msg { padding-right: 0 !important; }\n  .forum_topic_listtopic_msgcontent { font-size: 13.5px !important; line-height: 1.45 !important; }\n  /* auteur et dernier message côte à côte, sous le titre */\n  .forum_topiclistcol4, .forum_topiclistcol5 {\n    float: none !important; width: auto !important;\n    flex: 1 1 40%;\n    margin: 6px 0 0 18px !important;\n    font-size: 13px !important;\n  }\n  .forum_topiclistcol5 { margin-left: 8px !important; }\n\n  /* ---------- Forums : sujet ---------- */\n  /* date, profil, message pleine largeur, puis actions (Répondre, Signaler, pouce) */\n  .forum_messagelist { margin: 10px 0 0 !important; }\n  .forum_msg_content {\n    display: grid !important;\n    grid-template-columns: 1fr;\n    grid-template-areas: \"date\" \"user\" \"text\" \"opt\";\n  }\n  /* le site fixe une hauteur de quelques px : l'étiquette grise débordait sur le profil */\n  .forum_msg_date { grid-area: date; height: auto !important; margin: 0 0 10px !important; }\n  .forum_msg_date > span { display: inline-block; }\n  .forum_msg_user {\n    grid-area: user;\n    float: none !important; width: auto !important; margin: 0 !important;\n    display: flex; align-items: center; gap: 8px;\n  }\n  .forum_msg_user .authorboxmed { float: none !important; margin: 0 !important; }\n  .forum_msg_text {\n    grid-area: text;\n    width: auto !important; margin: 12px 0 10px !important;\n    font-size: 15px !important; line-height: 1.5;\n    text-align: left !important;\n    overflow-wrap: anywhere;\n  }\n  .forum_msg_text * { text-align: left !important; }\n  .forum_msg_opt {\n    grid-area: opt;\n    float: none !important; width: auto !important; margin: 0 0 6px !important;\n  }\n  .forum_msg_opt ul {\n    display: flex; flex-wrap: wrap; justify-content: flex-start; align-items: center;\n    gap: 6px 14px; padding: 0 !important; margin: 0 !important;\n  }\n  .forum_msg_opt li { margin: 0 !important; width: auto !important; }\n  /* zones tactiles plus hautes */\n  .forum_msg_opt li {\n    display: inline-flex !important; align-items: center; gap: 4px;\n    min-height: 40px;\n  }\n  .forum_msg_opt li > a { display: inline-flex; align-items: center; min-height: 40px; padding: 0 2px; }\n  .forum_msg_opt .forum_msg_opt_up a { display: inline-block; width: 32px !important; height: 32px !important; background-position: center !important; }\n\n  /* ---------- Lecture / commentaires / auteurs ---------- */\n  .authorboxmed { width: 64px !important; margin-left: 10px !important; }\n  .commentbox {\n    float: none !important;\n    width: 100% !important;\n  }\n  .title3 { margin-right: 0 !important; }\n\n  /* ---------- Conseils : sommaire des articles en boutons ---------- */\n  ul.faq_articlelist {\n    list-style: none !important;\n    margin: 12px 0 !important;\n    padding: 0 !important;\n    display: flex; flex-direction: column; gap: 6px;\n  }\n  ul.faq_articlelist > li { margin: 0 !important; padding: 0 !important; }\n  ul.faq_articlelist > li > a {\n    position: relative;\n    display: flex; align-items: center;\n    min-height: 48px;\n    padding: 8px 34px 8px 12px;\n    box-sizing: border-box;\n    background: #fff;\n    border: 1px solid rgba(0, 0, 0, 0.12);\n    border-radius: 8px;\n    font-size: 15px; line-height: 1.3;\n    text-decoration: none;\n    -webkit-tap-highlight-color: transparent;\n  }\n  ul.faq_articlelist > li > a::after {\n    content: \"›\";\n    position: absolute; right: 12px; top: 50%;\n    transform: translateY(-50%);\n    font-size: 22px; line-height: 1;\n    color: rgb(231, 177, 80);\n  }\n  ul.faq_articlelist > li > a:active {\n    background: rgba(241, 199, 116, 0.35);\n    border-color: rgb(231, 177, 80);\n  }\n\n  /* ---------- Évènements (classes posées par src/mobile.js) ---------- */\n  .abk-event { overflow: hidden; padding-bottom: 4px; }\n  /* Titre sur une ligne (« … » si trop long) */\n  .abk-event-title {\n    display: block !important;\n    margin: 0 0 2px !important;\n    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  }\n  .abk-event-title > a { display: inline; }\n  /* Cartouche d'état, en tête de la ligne des pictos */\n  .abk-event-state {\n    flex: 0 0 auto; margin-right: 6px;\n    font-size: 12px; padding: 2px 10px; border-radius: 999px;\n  }\n  .abk-event-stats {\n    float: none !important; clear: both;\n    display: flex; align-items: center; gap: 6px;\n    text-align: left !important;\n    margin-top: 8px; padding-top: 6px;\n    border-top: 1px solid rgba(0, 0, 0, 0.08);\n  }\n  .abk-event-stats .vertsep { margin: 0 4px; }\n  .abk-event-stats .title4 { margin: 0 0 0 auto !important; }\n\n  /* ---------- Annonces diverses (classes posées par src/mobile.js) ---------- */\n  .abk-classified .classified_contentbox > .title3 { margin: 0 0 4px !important; }\n  .abk-classified-row {\n    display: flex; align-items: center; justify-content: space-between; gap: 10px;\n  }\n  .abk-classified-row .classified_contentboxinfo { flex: 1 1 auto; min-width: 0; margin: 0 !important; }\n  .abk-classified-row .classified_contentboxinfo br { display: none; }\n  /* Bloc profil : apparence d'origine, seulement sorti de son flottement */\n  .abk-classified-row .authorboxmed { float: none !important; margin: 0 !important; flex: 0 0 auto; }\n  .abk-classified .classified_contentbox > div[style*=\"margin-right\"] {\n    margin: 10px 0 12px !important;\n  }\n  .abk-classified-actions {\n    display: flex; align-items: center; flex-wrap: wrap; gap: 4px 6px;\n    padding-top: 6px;\n    border-top: 1px solid rgba(0, 0, 0, 0.08);\n    font-size: 13px;\n  }\n  .abk-classified-actions .vertsep { margin: 0 2px; }\n  .abk-classified-actions .title4 {\n    float: none !important; margin: 0 0 0 auto !important; white-space: nowrap;\n  }\n\n  /* ---------- Shopping (classes posées par src/mobile.js) ---------- */\n  /* Liste : un produit par ligne, vignette à gauche, titre et pictos à droite */\n  .abk-product {\n    float: none !important; width: auto !important; margin: 0 !important;\n    display: grid !important;\n    grid-template-columns: 110px 1fr;\n    grid-template-areas: \"img title\" \"img stats\";\n    grid-template-rows: auto 1fr;\n    column-gap: 12px;\n    padding: 12px 0;\n    border-bottom: 1px solid rgba(0, 0, 0, 0.1);\n  }\n  .abk-product > .title3 { grid-area: title; min-height: 0 !important; margin: 0 0 6px !important; }\n  .abk-product > .title4 { grid-area: stats; text-align: left !important; }\n  .abk-product > div:not(.title3):not(.title4) { grid-area: img; margin: 0 !important; }\n  .abk-product > div:not(.title3):not(.title4) > div {\n    width: 110px !important; height: auto !important; max-height: 120px;\n  }\n  .abk-product > div:not(.title3):not(.title4) img { max-width: 110px !important; height: auto !important; display: block; }\n\n  /* Fiche : caractéristiques sur une ligne, pictos dessous, image pleine\n     largeur puis description */\n  .abk-product-specs {\n    display: flex; flex-wrap: nowrap; align-items: baseline;\n    margin: 4px 0;\n    white-space: nowrap; font-size: 14px;\n    overflow-x: auto; scrollbar-width: none;\n  }\n  .abk-product-specs::-webkit-scrollbar { display: none; }\n  .abk-product-specs br { display: none; }\n  .abk-spec ~ .abk-spec::before { content: \"·\"; margin: 0 8px; color: #999; }\n  .abk-product-stats {\n    float: none !important; text-align: left !important;\n    display: flex; align-items: center; flex-wrap: wrap; gap: 6px;\n    margin: 0 0 8px;\n  }\n  .abk-product-stats .title4 { margin: 0 0 0 auto !important; }\n  .product_item_desc > .product_item_comment_pics {\n    float: none !important; width: auto !important;\n    display: flex; flex-wrap: wrap; gap: 6px;\n    margin: 8px 0 12px !important;\n  }\n  .product_item_desc .product_item_descpicbox { float: none !important; margin: 0 !important; }\n  .product_item_desc .product_item_descpicbox.firstpic { flex: 0 0 100%; }\n  .product_item_desc .firstpic img { max-width: 100% !important; max-height: none !important; width: 100%; height: auto; display: block; }\n\n  /* Meilleurs produits : une carte par ligne. Titre en haut, image à gauche,\n     atouts à droite, notes sur toute la largeur dessous */\n  .abk-best {\n    float: none !important; width: auto !important;\n    margin: 0 0 12px !important;\n    display: grid !important;\n    grid-template-columns: 120px 1fr;\n    column-gap: 12px;\n    align-items: start;\n  }\n  .abk-best > .title3 { grid-column: 1 / -1; text-align: left !important; }\n  .abk-best > div[style*=\"height: 150px\"] { height: auto !important; margin: 0 0 8px !important; }\n  .abk-best > div[style*=\"height: 150px\"] img { max-width: 120px !important; height: auto !important; }\n  .abk-best > .title4 { grid-column: 1 / -1; }\n  .abk-best > .title4 > div[style*=\"width: 90px\"] { width: 130px !important; }\n\n  /* Boutiques : titre sur une ligne, pictos dessous, puis adresse */\n  .abk-shop-title {\n    margin: 0 0 4px !important;\n    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  }\n  .abk-shop-stats {\n    float: none !important; text-align: left !important;\n    display: flex; align-items: center; flex-wrap: wrap; gap: 6px;\n    margin: 0 0 4px;\n  }\n  .abk-shop-stats br { display: none; }\n  .abk-shop-flag { float: none !important; margin-left: auto; line-height: 0; }\n  .abk-shop-flag img { max-height: 22px; width: auto; }\n  .abk-shop-address { margin: 0 0 6px !important; }\n  .abk-shop { overflow: hidden; }\n  /* vignette du site (souvent cassée) : plus de flottement ni de marge */\n  .abk-shop > div[style*=\"float: left\"] { float: none !important; margin: 0 !important; }\n\n  /* ---------- Lecture : page d'une histoire ---------- */\n  .abk-doc-head { display: flex; align-items: flex-start; gap: 12px; margin: 0 0 10px; }\n  .abk-doc-head > .authorboxmed { float: none !important; margin: 0 !important; flex: 0 0 auto; }\n  .abk-doc-info { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }\n  .abk-doc-date { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n  .abk-doc-stats {\n    float: none !important; text-align: left !important;\n    display: flex; align-items: center; flex-wrap: wrap; gap: 4px 6px;\n  }\n  .abk-doc-stats > .title4 { flex: 0 0 100%; margin: 0 !important; }\n  .abk-doc-meta { margin-left: 0 !important; clear: both; }\n  .abk-doc-meta > br { display: none; }\n  .abk-doc-meta > div:first-of-type { margin-top: 0 !important; }\n\n  /* Texte de l'histoire : 60 px / 90 px de marge intérieure sur ordinateur */\n  .lib_textbox { padding: 16px 12px !important; }\n\n  /* ---------- Images : page d'une image ---------- */\n  /* En-tête compact : petit avatar et pseudo à gauche, titre et texte à droite,\n     fond réduit */\n  body:has(.gallery_picview_imgbox) .maincontentlarge > div[style*=\"background\"] {\n    display: flex; align-items: flex-start; gap: 10px;\n    padding: 8px !important;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorboxlarge {\n    flex: 0 0 72px; width: 72px !important; margin: 0 !important;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorboxlarge img {\n    width: 72px !important; height: 72px !important; object-fit: cover;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_nickname {\n    padding: 2px 0 !important; font-size: 12px !important;\n    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_back {\n    flex: 1 1 auto; min-width: 0; margin: 0 !important; padding: 6px 8px !important;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_back div[style*=\"width: 180px\"] { display: none !important; }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_back div[style*=\"font-size: 16px\"] {\n    font-size: 14px !important; margin-bottom: 2px !important; overflow-wrap: anywhere;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_back div[style*=\"max-height: 100px\"] {\n    max-height: 60px !important; padding-right: 0 !important;\n    font-size: 13px; line-height: 1.35; text-align: left !important;\n  }\n  body:has(.gallery_picview_imgbox) .maincontentlarge .authorbox_back .sep1 { margin: 4px 0 !important; }\n\n  /* Image : tient dans la largeur de l'écran */\n  .gallery_picview_imgbox { float: none !important; width: auto !important; max-width: 100%; }\n  .gallery_picview_imgbox > div { max-width: 100%; }\n  #picdisp { max-width: 100% !important; width: auto !important; height: auto !important; }\n  /* Flèches précédente / suivante : sur une ligne entre l'image et les\n     miniatures (leur marge de 395 px repoussait l'image vers le bas).\n     La boîte de l'image est « dissoute » pour intercaler les flèches. */\n  .gallery_picback { display: flex; flex-wrap: wrap; align-items: center; }\n  .gallery_picview_imgbox { display: contents !important; }\n  .gallery_picview_imgbox > div[style*=\"position: relative\"] { order: 0; flex: 1 1 100%; }\n  .gallery_picview_imgbox > div:not([style*=\"position: relative\"]) {\n    order: 2; flex: 1 1 100%; margin: 4px 0 10px !important;\n    display: flex; flex-wrap: wrap; justify-content: center;\n  }\n  .gallery_picback > .gallery_picarrow { order: 1; float: none !important; margin: 10px 14px 0 !important; }\n  .gallery_picback > #arrowright { margin-left: auto !important; }\n\n  /* ---------- Profil ---------- */\n  /* « Utilisateur connecté » : centré au lieu de flotter à droite */\n  div[style*=\"rgba(33,174,0\"][style*=\"float: right\"] {\n    float: none !important; display: table; margin: 0 auto 10px !important;\n  }\n  /* Pastilles de notification des onglets (Commentaires, Tests de produits…) :\n     à droite du libellé, centrées verticalement */\n  #tabcontainercontent > div:has(> .littlebox) { display: flex !important; align-items: center; }\n  #tabcontainercontent > div > .littlebox {\n    order: 2; float: none !important; flex: 0 0 auto;\n    margin: 0 8px 0 -6px !important;\n    padding: 0 6px !important; min-width: 18px; text-align: center;\n    line-height: 18px; border-radius: 9px; font-size: 12px;\n  }\n  #tabcontainercontent > div > .littlebox + a { order: 1; }\n\n  /* ---------- Profil : Commentaires ---------- */\n  /* profil à gauche ; « il y a… », confiance et note à côté ; texte dessous */\n  .commentbox {\n    display: grid !important;\n    grid-template-columns: auto 1fr;\n    grid-template-areas: \"author title\" \"author vote\" \"text text\";\n    column-gap: 12px; align-items: start;\n    overflow: hidden;\n  }\n  .commentbox > .authorboxsmall { grid-area: author; float: none !important; margin: 0 !important; }\n  .commentbox_content { display: contents !important; }\n  .commentbox_contenttitle { grid-area: title; font-size: 14px; }\n  .commentbox_contenttitle .title4 { font-size: 13px; line-height: 1.35; }\n  .commentbox_vote { grid-area: vote; float: none !important; margin-top: 6px; }\n  .commentbox_contenttext {\n    grid-area: text; margin: 10px 0 0 !important;\n    font-size: 15px; line-height: 1.5; text-align: left !important;\n    overflow-wrap: anywhere;\n  }\n\n  /* Récapitulatif : notes en grille de 2 colonnes, puis la confiance */\n  .abk-evals { display: flex; flex-direction: column; gap: 14px; }\n  .abk-evals > div:first-child {\n    float: none !important; width: auto !important; margin: 0 !important;\n    border-left: 0 !important; padding: 0 0 12px !important;\n    border-bottom: 1px solid #ddd;\n    display: grid; grid-template-columns: 1fr 1fr; gap: 6px 24px;\n  }\n  .abk-evals > div:first-child > div {\n    display: flex; align-items: center; justify-content: space-between;\n    margin: 0 !important; clear: none !important;\n  }\n  .abk-evals > div:first-child > div > * { float: none !important; margin: 0 !important; }\n  .abk-evals > div:first-child > div > .littlebox { order: 2; min-width: 18px; text-align: center; }\n  .abk-evals > div:first-child > div:last-child {\n    grid-column: 1 / -1; justify-content: flex-start; gap: 8px;\n  }\n  .abk-evals > div:first-child > div:last-child::before {\n    content: \"Moyenne\"; color: #999; font-size: 13px;\n  }\n  .abk-evals > div:last-child > div {\n    display: flex; align-items: center; gap: 6px;\n    min-height: 28px; font-size: 14px; line-height: 1.3;\n  }\n  .abk-evals > div:last-child .littlebox {\n    float: none !important; flex: 0 0 auto; margin: 0 !important;\n    min-width: 18px; text-align: center;\n  }\n  .abk-evals > div:last-child img { flex: 0 0 auto; }\n  .abk-evals > div:last-child > div:last-child::before { content: \"Total\"; color: #999; font-size: 13px; }\n\n  /* ---------- Profil : Tests de produits ---------- */\n  .abk-review { text-align: left !important; }\n  .abk-review .title4[style*=\"float: right\"] { float: none !important; margin: 0 0 6px !important; }\n  .abk-review-img { float: none !important; width: auto !important; margin: 0 0 10px !important; }\n  .abk-review-img img { width: 100% !important; height: auto !important; }\n  .abk-review-pros { margin: 0 0 10px !important; }\n  .abk-review > div:last-child { font-size: 15px; line-height: 1.5; }\n\n  /* ---------- Messagerie : conversation ---------- */\n  /* Sélecteurs :has() en plus des classes posées par le script : la mise en\n     page tient aussi avec le seul style Stylus. Structure d'un message :\n     [date flottante à droite, .authorboxsmall, texte avec margin-left 100px] */\n  .abk-msg,\n  #bodycontainer div:has(> .authorboxsmall + div[style*=\"margin-left: 100px\"]) {\n    display: grid !important;\n    grid-template-columns: auto minmax(0, 1fr);\n    grid-template-areas: \"author date\" \"text text\";\n    column-gap: 12px; align-items: center;\n    padding-bottom: 12px;\n  }\n  .abk-msg > .authorboxsmall,\n  #bodycontainer div:has(> .authorboxsmall + div[style*=\"margin-left: 100px\"]) > .authorboxsmall {\n    grid-area: author; float: none !important; margin: 0 !important;\n  }\n  .abk-msg-date,\n  #bodycontainer div:has(> .authorboxsmall + div[style*=\"margin-left: 100px\"]) > div[style*=\"float: right\"] {\n    grid-area: date; float: none !important;\n  }\n  .abk-msg-text,\n  #bodycontainer .authorboxsmall + div[style*=\"margin-left: 100px\"] {\n    grid-area: text; width: auto !important; margin: 10px 0 0 !important;\n    font-size: 15px; line-height: 1.5; text-align: left !important;\n    overflow-wrap: anywhere;\n  }\n\n  /* Liste des conversations : profil (et « NON LU ») sur une ligne, puis\n     les extraits de messages en pleine largeur */\n  .message_list_message {\n    display: grid !important;\n    grid-template-columns: auto 1fr;\n    column-gap: 12px; align-items: center;\n    padding: 10px 0 !important;\n  }\n  .message_list_message > .authorboxsmall {\n    grid-column: 1; grid-row: 1; float: none !important; margin: 0 !important;\n  }\n  .message_list_messagebody { display: contents !important; }\n  .message_list_messagebody > div:has(> .isnewbox) {\n    grid-column: 2; grid-row: 1; float: none !important; margin: 0 !important;\n  }\n  .message_list_messagebody > div[style*=\"margin-left: 90px\"] {\n    grid-column: 1 / -1; grid-row: 2;\n    margin: 8px 0 0 !important; min-height: 0 !important;\n    font-size: 15px; line-height: 1.4;\n  }\n  .message_list_messagebody > div[style*=\"margin-left: 90px\"] > div { padding: 4px 0 !important; }\n  .message_list_messagebody > div[style*=\"margin-left: 90px\"] > div[style*=\"font-size: 11px\"] { font-size: 13px !important; }\n  .message_list_messagebody .title4 { font-size: 12px; line-height: 1.4; margin-bottom: 2px; text-align: left !important; }\n\n  /* Bloc de réponse : sans le profil, pleine largeur ; statut en ligne,\n     puis le champ, puis le bouton Envoyer (style du bouton Rechercher) */\n  #bodycontainer div:has(> .formboxlite #sendmessage) > .authorboxsmall { display: none !important; }\n  .formboxlite:has(#sendmessage) {\n    display: flex; flex-direction: column;\n    margin: 0 0 20px !important; width: auto !important;\n  }\n  #messageslistonline, #messageslistoffline {\n    order: 0; float: none !important; align-self: flex-start;\n    margin: 0 0 8px !important; padding: 6px 10px !important;\n    font-size: 14px;\n  }\n  #sendmessage { order: 1; width: auto !important; }\n  #sendmessage fieldset { margin: 0 !important; padding: 0 !important; border: 0 !important; }\n  #sendmessage legend { display: none; }\n  #sendmessage dl, #sendmessage dd { margin: 0 !important; padding: 0 !important; }\n  #sendmessage textarea {\n    width: 100% !important; min-height: 120px; box-sizing: border-box;\n    font-size: 16px !important; /* pas de zoom automatique sur iOS */\n  }\n\n  /* ---------- Pagination ---------- */\n  /* Sur une seule ligne : pas de libellé « Pages : », cases de 36 px,\n     liste déroulante poussée à droite ; défilement horizontal en dernier recours */\n  .pagejump { width: 100% !important; }\n  .pagejump ul {\n    display: flex !important; flex-wrap: nowrap; align-items: center; gap: 4px;\n    padding: 0 !important; margin: 0 !important; width: auto !important;\n    overflow-x: auto; scrollbar-width: none;\n  }\n  .pagejump ul::-webkit-scrollbar { display: none; }\n  .pagejump li { float: none !important; flex: 0 0 auto; margin: 0 !important; }\n  .pagejump li.pageboxinfo:first-child { display: none; }\n  .pagejump li.pageboxinfo { padding: 0 2px !important; }\n  .pagejump a, .pagejump li.pageboxcurrent {\n    min-width: 36px !important; min-height: 36px; box-sizing: border-box;\n    display: flex !important; align-items: center; justify-content: center;\n    padding: 0 6px !important;\n  }\n  .pagejump li.pageboxform { margin-left: auto !important; padding: 0 !important; }\n  .pagejump select { height: 36px; font-size: 14px; }\n\n  /* Barre de tri (« Les plus récents | Les plus populaires | … »), repérée par src/mobile.js */\n  .abk-sortbar {\n    display: flex; flex-wrap: nowrap; align-items: center; gap: 0 10px;\n    margin: 4px 0 10px !important;\n    overflow-x: auto; scrollbar-width: none;\n    white-space: nowrap; font-size: 14px;\n  }\n  .abk-sortbar::-webkit-scrollbar { display: none; }\n  .abk-sortbar .vertsep { display: none; }\n  .abk-sortbar > a, .abk-sortbar > b { display: inline-flex; align-items: center; min-height: 36px; }\n  .abk-sortbar > img { margin-left: -10px; }\n\n  /* ---------- Formulaires (connexion, inscription…) ---------- */\n  form.form1, #loginform { width: 100% !important; padding: 0 !important; }\n  .form1 fieldset, .form1 dl, .form1 dd { width: 100% !important; margin-left: 0 !important; }\n  .form1 dt { float: none !important; width: 100% !important; text-align: left !important; }\n  .form1 input[type=\"text\"], .form1 input[type=\"password\"],\n  .form1 input[type=\"email\"], .form1 select, .form1 textarea {\n    width: 100% !important; padding: 8px !important;\n  }\n  #toploginform > div[style*=\"float: left\"] {\n    float: none !important; width: 100% !important; text-align: left !important;\n  }\n  #toploginform input[type=\"text\"], #toploginform input[type=\"password\"] { width: 100% !important; }\n  .title_big1 { width: 100% !important; font-size: 22px !important; }\n\n  /* ---------- Formulaires de recherche (préparés par src/mobile.js) ---------- */\n  /* Cadre jaune des recherches dépliables : conservé, avec plus de marge\n     latérale pour que les champs respirent. Seul le fond jaune pâle\n     intérieur (fieldset, plus bas) est retiré. */\n  .abk-form-box { padding: 6px 12px !important; }\n  /* Marge latérale dans les cadres gris (Annonces, Shopping, Sites web) */\n  .categlistcontainer .abk-form { padding: 4px 8px 8px !important; }\n  .abk-form fieldset { border: none !important; padding: 0 !important; margin: 0 0 8px !important; width: auto !important; background: none !important; }\n  .abk-form legend { display: none; }\n  .abk-form dl { margin: 0 !important; width: auto !important; }\n  .abk-form dt, .abk-form dd {\n    float: none !important; width: auto !important;\n    margin: 0 !important; padding: 0 !important; text-align: left !important;\n  }\n  .abk-form > div[style*=\"float\"], .abk-form fieldset > div[style*=\"float\"] {\n    float: none !important; width: auto !important;\n  }\n  .abk-form .sep1 { margin: 10px 0 !important; }\n\n  /* Titres : masqués quand ils servent de placeholder, petits au-dessus d'une liste déroulante,\n     titres de groupe (Type, Domaines…) un peu marqués */\n  .abk-form .abk-hidden-title { position: absolute !important; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }\n  .abk-form .abk-small-title { display: block; margin: 8px 0 3px; font-size: 13px; color: #666; }\n  .abk-form dt:not(.abk-hidden-title):not(.abk-small-title) { margin: 12px 0 6px !important; font-weight: bold; font-size: 14px; }\n\n  /* Champs : plus grands et arrondis */\n  .abk-form .abk-field {\n    display: block;\n    width: 100% !important;\n    min-height: 44px;\n    margin: 0 0 8px !important;\n    padding: 10px 12px !important;\n    border: 1px solid #c9c9c9;\n    border-radius: 8px;\n    background-color: #fff;\n    font-size: 16px !important;\n    color: #222;\n  }\n  .abk-form .abk-field:focus { outline: none; border-color: rgb(231, 177, 80); box-shadow: 0 0 0 3px rgba(241, 199, 116, 0.45); }\n  .abk-form .abk-field::placeholder { color: #8a8a8a; }\n  .abk-form [style*=\"overflow-y: scroll\"] { height: auto !important; overflow: visible !important; }\n\n  /* Cases à cocher / boutons radio → boutons « puces » à part entière */\n  .abk-form .abk-chip-wrap { display: inline !important; float: none !important; width: auto !important; margin: 0 !important; }\n  .abk-form .sitebox2 { float: none !important; width: auto !important; display: inline !important; background: none !important; border: none !important; padding: 0 !important; margin: 0 !important; }\n  label.abk-chip {\n    position: relative; /* garde la case masquée dans la puce : sinon le focus fait remonter la page */\n    display: inline-flex; align-items: center;\n    min-height: 38px;\n    margin: 0 6px 6px 0;\n    padding: 7px 14px;\n    border: 1px solid rgb(231, 177, 80);\n    border-radius: 999px;\n    background: #fff;\n    color: #333;\n    font-size: 14px;\n    line-height: 1.2;\n    cursor: pointer;\n    user-select: none;\n    -webkit-tap-highlight-color: transparent;\n    transition: background 0.15s, box-shadow 0.15s;\n  }\n  label.abk-chip input {\n    position: absolute; left: 0; top: 0; opacity: 0; width: 1px; height: 1px; margin: 0; pointer-events: none;\n  }\n  label.abk-chip.abk-checked {\n    background: rgb(241, 199, 116);\n    border-color: rgb(214, 152, 50);\n    font-weight: bold;\n    box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.12);\n  }\n  label.abk-chip.abk-checked::before { content: \"✓\"; margin-right: 6px; }\n  label.abk-chip:has(input:focus-visible) { box-shadow: 0 0 0 3px rgba(241, 199, 116, 0.6); }\n\n  /* Bouton Rechercher */\n  .abk-form input[type=\"submit\"], .abk-form button[type=\"submit\"],\n  .abk-form fieldset.submit input[type=\"button\"] {\n    display: block;\n    width: 100%;\n    min-height: 46px;\n    margin: 6px 0 0;\n    padding: 10px 16px;\n    border: 1px solid rgb(214, 152, 50);\n    border-radius: 8px;\n    background: rgb(241, 199, 116);\n    color: #222;\n    font-weight: bold;\n    font-size: 16px !important;\n    -webkit-appearance: none; appearance: none;\n  }\n  .abk-form fieldset.submit { text-align: center; }\n\n  /* Lien « Rechercher ▼ » qui déplie le formulaire : zone tactile plus grande */\n  #togglesearchform { display: inline-block; padding: 8px 4px; font-size: 15px; }\n\n  /* ---------- Pied de page ---------- */\n  #infocontainer .infocontainertop > div { display: flex; flex-wrap: wrap; height: auto !important; }\n  #infocontainer .infocontainertop > div > div {\n    float: none !important;\n    width: 50% !important;\n    margin: 0 !important;\n  }\n  #infocontainer .infocontainertop > div > div:first-child { width: 100% !important; text-align: center; }\n  #footercontainer { padding: 10px !important; font-size: 12px; }\n}\n";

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
})();
