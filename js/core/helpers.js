'use strict';
/* ===================== SMALL HELPERS ===================== */
const rnd = n => Math.floor(Math.random() * n);
/** Append children, skipping null / false / ''. */
function add(el, ...kids) { el.append(...kids.flat(Infinity).filter(k => k != null && k !== false && k !== '')); return el; }
/** Button and menu pictures. */
const GAME_ART = { xmasparty: 'pics/game-art/xmasparty.webp', sound: 'pics/game-art/sound.webp', mute: 'pics/game-art/mute.webp', full: 'pics/game-art/full.webp' };
function art(key, cls, fallback) {
  const u = GAME_ART[key];
  return u ? h('img', { class: 'gi ' + (cls || ''), src: u, alt: '', draggable: 'false' }) : h('span', { class: cls || '' }, fallback || '');
}
const validItems = set => set.items.filter(i => norm(i.word));
function show(name) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'scr-' + name)); }
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2800); }
