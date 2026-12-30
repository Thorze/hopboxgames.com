'use strict';
// « Défi par lien » de la démo (tools/demo_web/construire.py le charge juste après demo.js).
//  - Le lien contient tout (map, score, code ami, pseudo), en code illisible : …/jouer/#defi=CODE. Rien n'est enregistré sur le serveur, et ce qui
//    suit le # n'est jamais envoyé à un serveur par le navigateur.
//  - La graine donne exactement la même suite de blocs à tout le monde, dans l'appli comme ici (Duel.block).
//  - Le score du lien n'est qu'un défi entre amis : il n'entre dans aucun classement.
//  - Le code ami part dans le « referrer » du Play Store : l'ami qui installe reçoit ses pièces de bienvenue et une
//    demande d'ami part toute seule (Referral.kt).
// Même format dans ShareLinks.kt (challengeLink) : changer les deux ensemble.

const DEFI_URL = 'https://hopboxgames.com/jouer/';
const DEFI_MAX_SEED = 999999, DEFI_MAX_SCORE = 9999, DEFI_NAME_MAX = 16;

const DEFI_T = {
  fr: { bad: "Ce lien de défi ne marche pas. Demandes-en un autre !", tile: 'Défi par lien', desc: 'Joue, puis défie un ami', someone: 'Un ami', beat: 'Score à battre : {n}', same: 'Les mêmes blocs pour vous deux.', how: 'Garde le doigt appuyé, lâche pour sauter.', send: 'Défier un ami', back: 'Renvoyer le défi', msg: 'J\'ai fait {n} sur Hop Box. Mêmes blocs pour toi, tu fais mieux ? 😏', copied: 'Lien copié !' },
  en: { bad: "This challenge link doesn't work. Ask for a new one!", tile: 'Link challenge', desc: 'Play, then dare a friend', someone: 'A friend', beat: 'Score to beat: {n}', same: 'Same blocks for both of you.', how: 'Hold to charge, let go to jump.', send: 'Challenge a friend', back: 'Send it back', msg: 'I scored {n} on Hop Box. Same blocks for you, can you beat it? 😏', copied: 'Link copied!' },
  de: { bad: "Dieser Link funktioniert nicht. Bitte um einen neuen!", tile: 'Link-Duell', desc: 'Spiel und fordere Freunde heraus', someone: 'Jemand', beat: 'Zu schlagen: {n}', same: 'Gleiche Blöcke für euch beide.', how: 'Halten zum Aufladen, loslassen zum Springen.', send: 'Freund herausfordern', back: 'Revanche fordern', msg: 'Ich habe {n} Punkte in Hop Box. Gleiche Blöcke für dich, schaffst du mehr? 😏', copied: 'Link kopiert!' },
  es: { bad: "Este enlace de reto no funciona. ¡Pide otro!", tile: 'Reto por enlace', desc: 'Juega y reta a un amigo', someone: 'Alguien', beat: 'Puntos a superar: {n}', same: 'Los mismos bloques para los dos.', how: 'Mantén pulsado y suelta para saltar.', send: 'Retar a un amigo', back: 'Devolver el reto', msg: 'He hecho {n} en Hop Box. Mismos bloques para ti, ¿me superas? 😏', copied: '¡Enlace copiado!' },
  it: { bad: "Questo link di sfida non funziona. Chiedine un altro!", tile: 'Sfida via link', desc: 'Gioca e sfida un amico', someone: 'Qualcuno', beat: 'Punteggio da battere: {n}', same: 'Gli stessi blocchi per entrambi.', how: 'Tieni premuto, rilascia per saltare.', send: 'Sfida un amico', back: 'Rilancia la sfida', msg: 'Ho fatto {n} su Hop Box. Stessi blocchi per te, fai di meglio? 😏', copied: 'Link copiato!' },
  pt: { bad: "Este link de desafio não funciona. Peça outro!", tile: 'Desafio por link', desc: 'Jogue e desafie um amigo', someone: 'Alguém', beat: 'Pontos a bater: {n}', same: 'Os mesmos blocos para os dois.', how: 'Segure e solte para pular.', send: 'Desafiar um amigo', back: 'Devolver o desafio', msg: 'Fiz {n} no Hop Box. Mesmos blocos para você, consegue mais? 😏', copied: 'Link copiado!' },
  pl: { bad: "Ten link nie działa. Poproś o nowy!", tile: 'Wyzwanie z linku', desc: 'Zagraj i rzuć wyzwanie', someone: 'Ktoś', beat: 'Wynik do pobicia: {n}', same: 'Te same bloki dla was obojga.', how: 'Przytrzymaj, puść, aby skoczyć.', send: 'Rzuć wyzwanie', back: 'Odeślij wyzwanie', msg: 'Mam {n} pkt w Hop Box. Te same bloki dla ciebie, pobijesz mnie? 😏', copied: 'Link skopiowany!' },
  tr: { bad: "Bu meydan okuma linki çalışmıyor. Yenisini iste!", tile: 'Linkle meydan oku', desc: 'Oyna, arkadaşına meydan oku', someone: 'Biri', beat: 'Geçilecek skor: {n}', same: 'İkiniz için de aynı bloklar.', how: 'Basılı tut, zıplamak için bırak.', send: 'Arkadaşına meydan oku', back: 'Geri meydan oku', msg: 'Hop Box\'ta {n} yaptım. Aynı bloklar sende, geçebilir misin? 😏', copied: 'Link kopyalandı!' },
  ru: { bad: "Эта ссылка не работает. Попроси новую!", tile: 'Вызов по ссылке', desc: 'Сыграй и брось вызов другу', someone: 'Кто-то', beat: 'Нужно побить: {n}', same: 'Одинаковые блоки для вас обоих.', how: 'Удерживай палец, отпусти для прыжка.', send: 'Бросить вызов другу', back: 'Ответный вызов', msg: 'Мой счёт в Hop Box: {n}. Блоки те же, сможешь больше? 😏', copied: 'Ссылка скопирована!' },
  id: { bad: "Link tantangan ini tidak berfungsi. Minta yang baru!", tile: 'Tantangan lewat link', desc: 'Main, lalu tantang teman', someone: 'Seseorang', beat: 'Skor yang harus dikalahkan: {n}', same: 'Balok yang sama untuk kalian berdua.', how: 'Tahan, lalu lepas untuk melompat.', send: 'Tantang teman', back: 'Balas tantangan', msg: 'Skorku {n} di Hop Box. Baloknya sama, bisa lebih tinggi? 😏', copied: 'Link disalin!' },
  ja: { bad: "このリンクは使えません。新しいリンクをもらってね！", tile: 'リンクで対戦', desc: '遊んで友だちに挑戦', someone: '友だち', beat: '目標スコア：{n}', same: '二人とも同じブロック。', how: '長押しして、離すとジャンプ。', send: '友だちに挑戦', back: '挑戦を返す', msg: 'Hop Boxで{n}点！同じブロックで勝てる？😏', copied: 'リンクをコピーしました！' },
  ko: { bad: "이 대결 링크는 쓸 수 없어요. 새 링크를 받아 보세요!", tile: '링크 대결', desc: '플레이하고 친구에게 도전', someone: '친구', beat: '목표 점수: {n}', same: '둘 다 같은 블록이에요.', how: '길게 누르고, 떼면 점프!', send: '친구에게 도전', back: '도전 돌려주기', msg: 'Hop Box에서 {n}점! 같은 블록인데 이길 수 있어? 😏', copied: '링크를 복사했어요!' },
  zh: { bad: "这个挑战链接无效，请朋友重新发一个！", tile: '链接挑战', desc: '先玩一局，再挑战好友', someone: '好友', beat: '目标分数：{n}', same: '你们的方块完全一样。', how: '按住蓄力，松开跳跃。', send: '挑战好友', back: '回敬挑战', msg: '我在 Hop Box 得了 {n} 分。方块一样，你能超过我吗？😏', copied: '链接已复制！' },
};
function defiTr(key, n) {
  const t = (DEFI_T[I18n.lang] || DEFI_T.en)[key] || DEFI_T.en[key];
  return n === undefined ? t : t.replace('{n}', String(n));
}

// ---------- Le lien ----------
/** Pseudo venu d'un lien : n'importe qui peut écrire un lien, donc lettres, chiffres, espace, _ et - seulement. */
function defiCleanName(s) {
  const t = String(s || '').replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/\s+/g, ' ').trim();
  return [...t].slice(0, DEFI_NAME_MAX).join('');
}
// Le contenu du lien est illisible et contrôlé (4 octets de contrôle, puis le reste brouillé à partir d'eux) : un score
// changé à la main fait refuser le lien. Même calcul dans core/ChallengeCode.kt, à changer ensemble. Ce fichier est
// public : cela arrête les petits malins, pas quelqu'un qui sait programmer.
const DEFI_SALT = 0x5EED1E57, DEFI_KEY = 0x2B0C5A71;
function defiChecksum(data) {
  let h = DEFI_SALT;
  for (const b of data) h = Math.imul(h ^ b, 16777619);
  h = Math.imul(h ^ (h >>> 16), -2048144789);
  h = Math.imul(h ^ (h >>> 13), -1028477387);
  return h ^ (h >>> 16);
}
/** Brouille, ou remet en clair : la même opération dans les deux sens. */
function defiScramble(data, check) {
  let x = (check ^ DEFI_KEY) || DEFI_KEY;
  return data.map((b) => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (b ^ (x >>> 8)) & 255; });
}
function defiEncode(seed, score, code, name) {
  const ascii = [...code].map((c) => c.charCodeAt(0));
  const data = [code.length, seed >> 16, (seed >> 8) & 255, seed & 255, score >> 8, score & 255, ...ascii, ...new TextEncoder().encode(name)];
  const k = defiChecksum(data);
  const bytes = [k >>> 24, (k >>> 16) & 255, (k >>> 8) & 255, k & 255, ...defiScramble(data, k)];
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
/** Le défi d'un lien ; null si l'adresse n'en contient pas, false si le lien est abîmé ou modifié. */
function defiParse(hash) {
  const m = /^#defi=(.*)$/.exec(hash || '');
  if (!m) return null;
  try {
    if (!/^[\w-]{14,120}$/.test(m[1])) return false;
    const bytes = [...atob(m[1].replace(/-/g, '+').replace(/_/g, '/'))].map((c) => c.charCodeAt(0));
    const k = (bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3];
    const data = defiScramble(bytes.slice(4), k);
    if (defiChecksum(data) !== k) return false;
    const at = 6 + data[0];
    const seed = (data[1] << 16) | (data[2] << 8) | data[3], score = (data[4] << 8) | data[5];
    const code = String.fromCharCode(...data.slice(6, at));
    const name = new TextDecoder().decode(new Uint8Array(data.slice(at)));
    if (seed < 1 || seed > DEFI_MAX_SEED || score < 1 || score > DEFI_MAX_SCORE || !/^([A-HJ-NP-Z2-9]{6})?$/.test(code)) return false;
    // Refait à l'identique : refuse aussi un dernier caractère changé que la base 64 ignore
    if (defiEncode(seed, score, code, name) !== m[1]) return false;
    return { seed, score, code, name: defiCleanName(name) };
  } catch (e) { return false; }
}
function defiLink(seed, score) {
  const code = /^[A-HJ-NP-Z2-9]{6}$/.test(myCode()) ? myCode() : '';
  return `${DEFI_URL}#defi=${defiEncode(seed, Math.min(score, DEFI_MAX_SCORE), code, defiCleanName(profile.pseudo))}`;
}

// ---------- La partie ----------
/** Défi en cours : graine, score à battre (0 : c'est ce joueur qui lance le défi), pseudo et code de l'ami, son meilleur. */
let defi = null;
function defiName() { return defi.name || defiTr('someone'); }
/** Pseudo raccourci pour le titre du panneau, qui ne rétrécit pas son texte. */
function defiShort(s) { const t = [...s]; return t.length > 11 ? t.slice(0, 10).join('') + '…' : s; }
function defiTrack(what, more) { try { Telemetry.track('duel', Object.assign({ what }, more)); } catch (e) { /* ignoré */ } }
function defiStart(d) {
  defi = Object.assign({ best: 0, last: 0, time: 0 }, d);
  defiPlay();
}
function defiPlay() {
  if (menu) { menu.cards = false; menu.open = false; }
  startDuelRun(defi.seed, 0, null);
}
/** Nouveau défi : une graine au hasard. */
function defiNew() { defiTrack('link_new'); defiStart({ seed: 1 + Math.floor(Math.random() * DEFI_MAX_SEED), score: 0, code: '', name: '' }); }

const defiEndRun = endDuelRun;
endDuelRun = function (reason) {
  if (!defi || duel.weekly || duel.id) { defiEndRun(reason); return; }
  state = State.DUEL_END;
  gameOverTime = 0;
  gameOverReason = reason;
  if (duel.goAt && !duel.stopAt) duel.stopAt = performance.now();
  defi.last = score;
  defi.time = duelClock();
  defi.best = Math.max(defi.best, score);
  defiTrack('link_done', { score });
  sounds.playGameOver(() => {});
};
const defiLeaveRun = leaveDuelRun;
leaveDuelRun = function (toDuels) {
  const link = !!defi;
  defi = null;
  defiLeaveRun(link ? false : toDuels);
};
const defiHudLine = duelHudLine;
duelHudLine = function () {
  if (!defi) return defiHudLine();
  return defi.score > 0 ? tr('duel.vs', { a: Math.max(defi.best, score), name: defiName(), b: defi.score }) : defiTr('same');
};

// ---------- Envoyer ----------
function defiSend() {
  const url = defiLink(defi.seed, defi.best), text = defiTr('msg', defi.best);
  defiTrack('link_send', { score: defi.best });
  const copy = () => {
    const ok = () => { defi && (defi.toast = defiTr('copied')); if (defi) defi.toastT = time; };
    try { navigator.clipboard.writeText(`${text}\n${url}`).then(ok, () => { window.prompt('Hop Box', url); }); }
    catch (e) { window.prompt('Hop Box', url); }
  };
  // Fenêtre de partage du téléphone ; sur ordinateur, le lien est copié
  if (navigator.share && /Android|iPhone|iPad|iPod/.test(navigator.userAgent)) navigator.share({ text, url }).catch((e) => { if (e && e.name !== 'AbortError') copy(); });
  else copy();
}

// ---------- Écran de fin ----------
const defiDrawEnd = drawDuelEnd;
drawDuelEnd = function (canvas) {
  if (!defi) { defiDrawEnd(canvas); return; }
  canvas.drawRect(0, 0, w, h, overlayPaint);
  const vs = defi.score > 0, won = vs && defi.best > defi.score, draw = vs && defi.best === defi.score;
  const bh = w * 0.13, sh = w * 0.115, left = w * 0.08, right = w * 0.92, cx = w / 2;
  const canSend = defi.best > 0;
  const ph = w * (0.66 + (vs ? 0.14 : 0)) + (canSend ? bh + w * 0.04 : 0) + bh + sh + w * 0.09;
  const top = Math.max(insetTop + w * 0.17, (insetTop + ub()) / 2 - ph / 2), bottom = top + ph;
  drawPanel(canvas, new RectF(left, top, right, bottom), '⚔️ ' + (vs ? tr('duel.against', { name: defiShort(defiName()) }) : defiTr('tile')));
  greyTextPaint.textAlign = Align.CENTER;
  if (gameOverReason) { greyTextPaint.textSize = w * 0.036; canvas.drawText(fitText(gameOverReason, greyTextPaint, right - left - w * 0.1), cx, top + w * 0.2, greyTextPaint); }
  const pop = clamp(gameOverTime / 0.35, 0, 1), s = String(defi.last);
  drawGoldNumber(canvas, s, cx, top + w * 0.415, w * 0.19 * (1.4 - 0.4 * pop) * Math.min(1, 3.2 / Math.max(3.2, s.length)), pop);
  const toast = defi.toast && time - defi.toastT < 2.5 ? defi.toast : '';
  const line = toast || (vs ? tr('duel.vs', { a: defi.best, name: defiName(), b: defi.score }) : defiTr('same'));
  drawInfoPill(canvas, cx, top + w * 0.51, line, w * 0.036, right - left - w * 0.06, toast ? UI.GOLD : UI.SOFT);
  let y = top + w * 0.6;
  if (vs) {
    drawTitleRibbon(canvas, cx, y + w * 0.05, tr(won ? 'duel.win' : draw ? 'duel.draw' : 'duel.loss'), Color.parseColor(won ? '#F5A623' : draw ? '#3B8DF5' : '#66749A'), w * 0.06, w * 0.5);
    y += w * 0.14;
  }
  const row = (label, paint, size, hgt, action) => {
    drawButton(canvas, new RectF(left + w * 0.07, y, right - w * 0.07, y + hgt), label, paint, size, action);
    y += hgt + w * 0.035;
  };
  const again = (paint) => row('↻ ' + tr('duel.retry'), paint, w * 0.055, bh, () => defiPlay());
  const send = (paint) => { if (canSend) row('⚔️ ' + defiTr(won || draw ? 'back' : 'send'), paint, w * 0.055, bh, defiSend); };
  // Battu : on a surtout envie de rejouer ; sinon, le défi part vers l'ami
  if (vs && !won && !draw) { again(primaryBtnPaint); send(backBtnPaint); } else { send(primaryBtnPaint); again(backBtnPaint); }
  row(tr('duel.home'), greyBtnPaint, w * 0.05, sh, () => leaveDuelRun(false));
};

// ---------- Accueil : la case Duels, grisée dans la démo, lance un défi ----------
const defiDrawTile = drawHomeTile;
drawHomeTile = function (canvas, r, scene, title, desc0, u, badge0, lockable, action) {
  if (scene === SCENE_DUELS) defiDrawTile(canvas, r, scene, defiTr('tile'), defiTr('desc'), u, false, false, defiNew);
  else defiDrawTile(canvas, r, scene, title, desc0, u, badge0, lockable, action);
};

// ---------- Arrivée par un lien ----------
(() => {
  const box = document.createElement('div');
  box.id = 'defi-dialog';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = `<div class="card">
      <img class="demo-logo" src="icone-192.png" alt="">
      <h2 id="defi-title"></h2><p id="defi-beat"></p><p id="defi-same"></p><p id="defi-how"></p>
      <button type="button" class="demo-play" id="defi-go"></button>
    </div>`;
  const css = document.createElement('style');
  css.textContent = `
    #defi-dialog { position: fixed; inset: 0; display: none; align-items: center; justify-content: center;
      background: rgba(6, 10, 26, 0.7); padding: 16px; z-index: 11; }
    #defi-dialog.open { display: flex; }
    #defi-dialog .card { text-align: center; }
    #defi-dialog .demo-logo { width: 72px; height: 72px; border-radius: 18px; margin: 0 auto 8px; display: block; }
    #defi-title { overflow-wrap: anywhere; }
    #defi-beat { font: 400 1.7rem "Lilita One", system-ui, sans-serif; color: #FFD54F; margin: 6px 0; }
    #defi-dialog p { margin: 6px 0; }
    #defi-go { width: 100%; border: 0; cursor: pointer; color: #fff; margin: 12px 0 4px; font: 400 1.25rem "Lilita One", system-ui, sans-serif;
      padding: 13px 16px; border-radius: 14px; background: linear-gradient(#FFB03A, #F07C12); box-shadow: 0 4px 0 #A84E05;
      text-shadow: 0 2px 2px rgba(0,0,0,0.3); }`;
  document.head.appendChild(css);
  document.body.appendChild(box);
  for (const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'keydown'])
    box.addEventListener(ev, (e) => e.stopPropagation());
  let waiting = null;
  const $ = (id) => document.getElementById(id);
  $('defi-go').addEventListener('click', () => {
    box.classList.remove('open');
    if (!waiting || waiting === 'bad') { waiting = null; return; }
    defiTrack('link_accept');
    defiStart(waiting);
    waiting = null;
  });
  function show() {
    if (!waiting) return;
    // Le jeu finit d'abord de démarrer (textes, sons, premier bloc)
    // ou la partie en cours ; un écran de fin, lui, laisse la place
    const free = state === State.READY || state === State.DUEL_END || state === State.GAME_OVER;
    if (!free || !(time > 0.3)) { setTimeout(show, 150); return; }
    const bad = waiting === 'bad';
    for (const id of ['defi-beat', 'defi-same', 'defi-how']) $(id).style.display = bad ? 'none' : '';
    if (bad) {
      $('defi-title').textContent = defiTr('bad');
      $('defi-go').textContent = 'OK';
      box.classList.add('open');
      return;
    }
    $('defi-title').textContent = tr('duel.received', { name: waiting.name || defiTr('someone') });
    $('defi-beat').textContent = defiTr('beat', waiting.score);
    $('defi-same').textContent = defiTr('same');
    $('defi-how').textContent = '👆 ' + defiTr('how');
    $('defi-go').textContent = tr('duel.accept');
    box.classList.add('open');
  }
  function arrive() {
    const d = defiParse(location.hash);
    if (d === null) return;
    if (d && !waiting) defiTrack('link_open');
    waiting = d || 'bad';
    show();
  }
  window.addEventListener('hashchange', arrive);
  window.addEventListener('load', arrive);
})();

/** Page Google Play : avec le code de l'ami qui défie, pour la demande d'ami et les pièces de bienvenue. */
function defiStoreUrl(url) { return defi && defi.code ? url + '%26ami%3D' + defi.code : url; }
