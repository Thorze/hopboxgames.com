'use strict';
// Démo de hopboxgames.com/jouer, ajoutée par-dessus la version web figée (tools/demo_web/construire.py, qui
// copie web/ dans le site et charge ce fichier juste avant main.js). On ne touche pas à web/.
//  - Mode libre seul, avec le pseudo et le même classement que l'appli Android (serveur inchangé).
//  - Aventure, Map de la semaine et Duels grisés : les toucher ouvre la fenêtre « La suite sur Google Play ».
//  - Tous les imprévus arrivent vite : un imprévu à chaque partie dès la 2e, un mortel toutes les 3 parties.
//  - De temps en temps à la fin d'une partie, la même fenêtre rappelle que le jeu complet est sur Android.

const DEMO_PLAY = 'https://play.google.com/store/apps/details?id=com.sautique.game' +
  '&referrer=utm_source%3Dhopboxgames%26utm_medium%3Ddemo';
const DEMO_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const DEMO_T = {
  fr: {
    locked: 'Sur Google Play',
    title: 'La suite sur Google Play',
    msg: 'Ici, c\'est la démo : le mode libre et tous les imprévus. L\'appli Android ajoute l\'Aventure (32 chapitres), la Map de la semaine et les Duels entre amis. Gratuit.',
    msg_ios: 'Ici, c\'est la démo : le mode libre et tous les imprévus. L\'Aventure (32 chapitres), la Map de la semaine et les Duels sont dans l\'appli, qui n\'existe que sur Android.',
    play: 'Télécharger sur Google Play',
    later: 'Continuer la démo',
    ok: 'OK',
  },
  en: {
    locked: 'On Google Play',
    title: 'More on Google Play',
    msg: 'This is the demo: free mode and every surprise. The Android app adds the Adventure (32 chapters), the Weekly map and Duels with friends. Free.',
    msg_ios: 'This is the demo: free mode and every surprise. The Adventure (32 chapters), the Weekly map and Duels are in the app, which is only on Android.',
    play: 'Get it on Google Play',
    later: 'Keep playing the demo',
    ok: 'OK',
  },
};
function demoTr(key) { return (DEMO_T[I18n.lang] || DEMO_T.en)[key]; }

// ---------- Fenêtre « La suite sur Google Play » ----------
(() => {
  const css = document.createElement('style');
  css.textContent = `
    #demo-dialog { position: fixed; inset: 0; display: none; align-items: center; justify-content: center;
      background: rgba(6, 10, 26, 0.7); padding: 16px; z-index: 11; }
    #demo-dialog.open { display: flex; }
    #demo-dialog .card { text-align: center; }
    #demo-dialog .demo-logo { width: 72px; height: 72px; border-radius: 18px; margin: 0 auto 8px; display: block; }
    #demo-dialog .demo-play { display: block; text-decoration: none; color: #fff; margin: 4px 0 10px;
      font-family: "Lilita One", system-ui, sans-serif; font-size: 1.15rem; padding: 13px 16px; border-radius: 14px;
      background: linear-gradient(#5FD95A, #2FA63A); box-shadow: 0 4px 0 #1E7A28; text-shadow: 0 2px 2px rgba(0,0,0,0.3); }
    #demo-dialog .demo-later { font: inherit; background: none; border: 0; color: #B9C5E6; padding: 8px; cursor: pointer;
      text-decoration: underline; }`;
  document.head.appendChild(css);
  const box = document.createElement('div');
  box.id = 'demo-dialog';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = `<div class="card">
      <img class="demo-logo" src="icone-192.png" alt="">
      <h2 id="demo-title"></h2><p id="demo-msg"></p>
      <a class="demo-play" id="demo-play" target="_blank" rel="noopener"></a>
      <button type="button" class="demo-later" id="demo-later"></button>
    </div>`;
  document.body.appendChild(box);
  box.addEventListener('click', (e) => { if (e.target === box) demoClose(); });
  box.querySelector('#demo-later').addEventListener('click', demoClose);
  box.querySelector('#demo-play').addEventListener('click', () => {
    try { Telemetry.track('demo_play', {}); } catch (e) { /* ignoré */ }
    demoClose();
  });
  // Le jeu écoute le toucher sur toute la page : la fenêtre ne doit pas le faire sauter
  for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'keydown'])
    box.addEventListener(ev, (e) => e.stopPropagation());
})();

function demoOpen() {
  document.getElementById('demo-title').textContent = demoTr('title');
  document.getElementById('demo-msg').textContent = demoTr(DEMO_IOS ? 'msg_ios' : 'msg');
  const play = document.getElementById('demo-play');
  play.hidden = DEMO_IOS;
  play.textContent = demoTr('play');
  play.href = DEMO_PLAY;
  document.getElementById('demo-later').textContent = demoTr(DEMO_IOS ? 'ok' : 'later');
  document.getElementById('demo-dialog').classList.add('open');
}
function demoClose() { document.getElementById('demo-dialog').classList.remove('open'); }
function demoIsOpen() { return document.getElementById('demo-dialog').classList.contains('open'); }

// ---------- Accueil : seul le mode libre est ouvert ----------
// homeLocked() est le verrou du premier lancement : Aventure, Semaine et Duels grisés avec un cadenas, et absents du
// menu ☰ ; ici il ne s'ouvre jamais.
homeLocked = () => true;
const demoTrGame = tr;
tr = (key, args) => (key === 'home.locked' ? demoTr('locked') : demoTrGame(key, args));
// Toucher une case grisée : la fenêtre Google Play (au lieu de la secousse « termine ta première partie »)
const demoDrawHomeTile = drawHomeTile;
drawHomeTile = function (canvas, r, scene, title, desc0, u, badge0, lockable, action) {
  demoDrawHomeTile(canvas, r, scene, title, desc0, u, badge0, lockable, action);
  if (lockable) buttons[buttons.length - 1].action = demoOpen;
};
// Pas de fête (calendrier, défis) dans le menu : c'est un mode de l'appli
Fest.main = () => null;
Fest.badge = () => false;

// ---------- Tous les imprévus, vite ----------
// Dès la 2e partie, un imprévu non mortel à chaque partie (tirés sans remise : on les voit tous) ; à la 4e partie
// puis toutes les 3, un imprévu mortel à la place. Plus de partie « au repos » entre deux imprévus.
SurpriseCalendar.due = (n) => n >= 2;
Doom.due = (n) => n >= 4 && n % 3 === 1;
eventResting = () => false;

// ---------- Fin de partie : rappel de temps en temps ----------
// À la 3e partie finie, puis toutes les 6 ; attend que la fenêtre du pseudo soit fermée, oublié si on rejoue.
const demoEndGame = endGame;
endGame = function (reason) {
  demoEndGame(reason);
  let n = 0;
  try { n = (parseInt(localStorage.getItem('hopbox.demo_games') || '0', 10) || 0) + 1; localStorage.setItem('hopbox.demo_games', String(n)); } catch (e) { /* ignoré */ }
  if (n === 3 || (n > 3 && (n - 3) % 6 === 0)) {
    const tryOpen = () => {
      if (state !== State.GAME_OVER || demoIsOpen()) return;
      if (document.querySelector('#pseudo-dialog.open, #text-dialog.open')) setTimeout(tryOpen, 1000);
      else demoOpen();
    };
    setTimeout(tryOpen, 1800);
  }
};
