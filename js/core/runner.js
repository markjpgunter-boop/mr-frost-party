'use strict';
/* ===================== GAME SHELL =====================
   Runner owns the top bar, the stage and clean-up. The game draws only inside ctx.stage. */
const Games = { list: [], register(g) { this.list.push(g); }, get(id) { return this.list.find(g => g.id === id); } };

const Runner = (() => {
  let cur = null;
  const stage = $('#stage');
  function measure() {
    const r = stage.getBoundingClientRect(), su = Math.max(8, Math.min(r.width / 16, r.height / 9));
    stage.style.setProperty('--su', su + 'px');
    return { W: r.width, H: r.height, su };
  }
  function start(gameId, set) {
    const game = Games.get(gameId), valid = validItems(set), usable = valid.filter(i => !game.usable || game.usable(i));
    if (!game || valid.length < (game.minItems || 1) || !usable.length) return false;
    stop();
    let items = usable.slice();
    if (O.shuffle) shuffle(items);
    show('game');
    const run = { game, set, items, results: new Map(), score: 0, alive: true, timeouts: new Set(), raf: 0, resize: [], dim: null, t0: performance.now() };
    cur = run;
    stage.className = 'stage g-' + game.id; stage.innerHTML = ''; stage.removeAttribute('style');
    run.dim = measure();
    try { WordAudio.preload(items.map(i => norm(i.word))); } catch (e) { /* ignore */ }
    const ctx = run.ctx = {
      set, items, pool: valid, g: gopt(game), stage, canSpeak: Speech.ok && O.speak !== 'off',
      word: it => caseWord(norm(it.word)),
      size: () => run.dim,
      onResize: fn => run.resize.push(fn),
      later(fn, ms) { const id = setTimeout(() => { run.timeouts.delete(id); if (run.alive) fn(); }, ms); run.timeouts.add(id); return id; },
      loop(fn) {
        let last = performance.now();
        const step = now => { if (!run.alive) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; fn(dt); run.raf = requestAnimationFrame(step); };
        run.raf = requestAnimationFrame(step);
      },
      addScore(n) { run.score += n; },
      progress(i, n) { $('#g-progress').textContent = i + ' / ' + n; },
      record(item, correct, note) { run.results.set(item.id, { correct, note }); },
      sfx: name => Sfx.play(name),
      say: it => Speech.say(norm(it.word)),
      advance(fn, ms) { return ctx.later(fn, ms || 1900); },
      stopClock() { if (!run.tEnd) run.tEnd = performance.now(); },
      finish: () => finish()
    };
    // top bar
    $('#g-name').replaceChildren(game.name); $('#g-set').textContent = '';
    $('#g-score').hidden = true; $('#g-progress').textContent = '';
    $('#g-sound').replaceChildren(art(O.sound ? 'sound' : 'mute', 'gb-i'));
    game.init(ctx); game.start();
    return true;
  }
  function stop() {
    const run = cur; if (!run) return;
    cur = null; run.alive = false;
    run.timeouts.forEach(clearTimeout); cancelAnimationFrame(run.raf);
    try { run.game.destroy(); } catch (e) { /* ignore */ }
    stage.innerHTML = ''; Speech.stop();
  }
  function finish() {
    const run = cur; if (!run) return;
    stop(); End.show(run);
  }
  // Re-measure after the size has settled, and only if it really changed (on the iPad, full screen can make the game flicker between sizes)
  let rzT = 0;
  const onResize = () => { clearTimeout(rzT); rzT = setTimeout(() => {
    if (!cur) return; const r = stage.getBoundingClientRect();
    if (cur.dim && Math.abs(r.width - cur.dim.W) < 2 && Math.abs(r.height - cur.dim.H) < 2) return;
    cur.dim = measure(); cur.resize.forEach(fn => { try { fn(); } catch (e) { /* ignore */ } });
  }, 180); };
  window.addEventListener('resize', onResize);
  if (window.visualViewport) visualViewport.addEventListener('resize', onResize);
  return { start, stop, get set() { return cur && cur.set; } };
})();

/* ===================== END ===================== */
const End = {
  show(run) {
    show('end'); const box = $('#end-box'); box.innerHTML = ''; box.parentNode.scrollTop = 0; $('#confetti').innerHTML = '';
    add(box, h('h2', { class: 'end-h' }, 'Merry Christmas!'), h('div', { class: 'end-trophy' }, h('img', { class: 'end-pic', src: GAME_ART.xmasparty, alt: '' })),
      h('div', { class: 'end-btns' },
        h('button', { class: 'btn big primary', onclick: () => Runner.start(run.game.id, run.set) }, 'Play again'),
        h('button', { class: 'btn big', onclick: () => Start.show() }, 'Back to the start')));
    const layer = $('#confetti'), cols = ['#ffd23f', '#ff8fab', '#7ae582', '#70d6ff'];
    for (let i = 0; i < 44; i++) layer.append(h('i', { style: 'left:' + (Math.random() * 100) + '%;background:' + cols[i % cols.length] +
      ';animation-delay:' + (Math.random() * 1.5) + 's;animation-duration:' + (2.4 + Math.random() * 2) + 's' }));
    Sfx.play('win');
  }
};
