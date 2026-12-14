'use strict';
/* ===================== START PAGE ===================== */
/** Row of big choice buttons (one choice). */
function seg(label, choices, value, onpick) {
  const g = h('div', { class: 'seg' });
  choices.forEach(([v, l]) => {
    const b = h('button', { class: 'seg-b' + (String(v) === String(value) ? ' on' : ''), onclick: () => {
      g.querySelectorAll('.seg-b').forEach(x => x.classList.remove('on')); b.classList.add('on'); onpick(v);
    } }, l);
    g.append(b);
  });
  return h('div', { class: 'opt' }, h('span', { class: 'opt-l' }, label), g);
}
/** Row where several choices can be on at once (at least one stays on). */
function segMulti(label, choices, value, onpick) {
  const g = h('div', { class: 'seg multi' }), on = new Set((Array.isArray(value) ? value : [value]).map(String));
  choices.forEach(([v, l]) => {
    const b = h('button', { class: 'seg-b' + (on.has(String(v)) ? ' on' : ''), onclick: () => {
      const k = String(v);
      if (on.has(k)) { if (on.size <= 1) return toast('Keep at least one.'); on.delete(k); } else on.add(k);
      b.classList.toggle('on', on.has(k));
      onpick(choices.map(([x]) => x).filter(x => on.has(String(x))));
    } }, l);
    g.append(b);
  });
  return h('div', { class: 'opt' }, h('span', { class: 'opt-l' }, label, h('small', { class: 'opt-multi' }, ' (tap to choose several)')), g);
}

const Start = {
  more: false,
  show() { Runner.stop(); show('start'); this.render(); },
  render() {
    const g = Games.get('xmasparty'), go = gopt(g), box = $('#st-box'), top = box.parentNode.scrollTop;
    const opts = (g.options || []).filter(d => this.more || !d.more);
    box.innerHTML = '';
    add(box,
      h('div', { class: 'st-head' }, h('img', { class: 'st-art', src: GAME_ART.xmasparty, alt: '' }),
        h('div', null, h('h2', null, g.name),
          h('p', { class: 'st-blurb' }, 'Grumpy Mr Frost hates Christmas! Hit him with Christmas things to warm his icy heart, then play the game in the room.'))),
      opts.map(d => (d.multi ? segMulti : seg)(d.label, d.choices, go[d.key], v => { (O.game[g.id] = O.game[g.id] || {})[d.key] = v; saveOpts(); })),
      h('p', { class: 'hub-more' }, h('button', { class: 'btn link', onclick: () => { this.more = !this.more; this.render(); } }, this.more ? 'Fewer options' : 'More options')),
      this.more && h('div', { class: 'opt' }, h('span', { class: 'opt-l' }, 'Check the sound'),
        h('button', { class: 'btn sm', onclick: () => { Sfx.unlock(); const was = O.sound; O.sound = true; Sfx.play('correct'); O.sound = was; if (Speech.ok && O.speak !== 'off') Speech.say('Santa'); } }, '🔈 Play a test sound'),
        h('span', { class: 'hint', style: 'margin:0' }, 'No sound on the iPad? Check the volume, and that the iPad is not on silent.')),
      h('div', { class: 'st-play' }, h('button', { class: 'btn primary big', onclick: () => Runner.start(g.id, PARTY_SET) }, 'Play')));
    box.parentNode.scrollTop = top;
  }
};

(function wire() {
  // game bar
  $('#g-exit').onclick = () => Start.show();
  $('#g-sound').onclick = e => { O.sound = !O.sound; saveOpts(); e.currentTarget.replaceChildren(art(O.sound ? 'sound' : 'mute', 'gb-i')); };
  $('#g-full').replaceChildren(art('full', 'gb-i', '⛶'));
  // Full screen: the whole body goes full screen, and the page is pinned back to the top afterwards (iPad Safari).
  const fe = document.body, fsOn = () => document.fullscreenElement || document.webkitFullscreenElement;
  const settle = () => { [0, 120, 400, 900].forEach(t => setTimeout(() => { window.scrollTo(0, 0); window.dispatchEvent(new Event('resize')); }, t)); };
  document.addEventListener('fullscreenchange', settle); document.addEventListener('webkitfullscreenchange', settle);
  if ((fe.requestFullscreen || fe.webkitRequestFullscreen) && !navigator.standalone && !window.matchMedia('(display-mode: standalone)').matches) {
    $('#g-full').onclick = () => {
      try {
        if (fsOn()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        else { const p = (fe.requestFullscreen || fe.webkitRequestFullscreen).call(fe); if (p && p.catch) p.catch(() => {}); }
      } catch (e) { /* ignore */ }
    };
  } else $('#g-full').hidden = true;
  // iPad: unlock audio on the first touch; no pinch-zoom, double-tap zoom or page bounce during the game
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(ev => window.addEventListener(ev, () => Sfx.unlock(), { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Sfx.ac && Sfx.ac.state !== 'running') Sfx.ac.resume().catch(() => {}); });
  document.addEventListener('gesturestart', e => e.preventDefault());
  document.addEventListener('dblclick', e => e.preventDefault());
  document.addEventListener('touchmove', e => { if ($('#scr-game').classList.contains('active')) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', e => { if (!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) e.preventDefault(); });
  if (Speech.ok) { try { speechSynthesis.getVoices(); } catch (e) { /* ignore */ } }
  Start.show();
  // load the flashcards and the first pictures while the teacher chooses
  setTimeout(() => PARTY_SET.items.forEach(it => { const i = new Image(); i.src = it.image; }), 800);
})();
