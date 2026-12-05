# hopboxgames.com

Page d'accueil de Hop Box, servie par GitHub Pages (fichier `CNAME`).

- Le jeu est sorti sur Google Play : la page n'a plus que le bouton de téléchargement (le bloc « test fermé » a été retiré du code pour que Google ne le résume plus).
- Liens réseaux sociaux dans le pied de page (YouTube, TikTok, Facebook).
- `jouer/` : démo dans le navigateur (mode libre + imprévus), fabriquée par `sautique/tools/demo_web/construire.py` à partir de la version web figée. Ne pas modifier à la main : changer `demo.js` dans `sautique/tools/demo_web/` et relancer le script.
- `en/index.html` : page anglaise, **fabriquée** par `sautique/tools/site/page_en.py` à partir de `index.html` (seule page à modifier à la main ; relancer le script après chaque changement). Les deux pages sont reliées par `hreflang` ; `sitemap.xml` et `robots.txt` les signalent à Google.
- Lien d'invitation : `https://hopboxgames.com/?ami=CODE` affiche le code ami à ajouter dans le jeu.
- `confidentialite.html` : règles de confidentialité (adresse à donner dans la Play Console).
- `googlef3f782b2f7697cd9.html` : validation Google Search Console, ne pas supprimer.
