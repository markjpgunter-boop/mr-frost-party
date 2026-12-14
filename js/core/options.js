'use strict';
/* ===================== SETTINGS =====================
   Saved on this device only. The game's own choices live in O.game.xmasparty. */
const O = Object.assign({
  timer: 'none', seconds: 60, shuffle: true, count: 'all',
  letterCase: 'typed', sound: true, speak: 'en-GB', advance: 'auto', game: {}
}, LS.get('mrfrost.opts', {}));
if (!O.game || typeof O.game !== 'object') O.game = {};
const saveOpts = () => LS.set('mrfrost.opts', O);
const caseWord = w => O.letterCase === 'lower' ? w.toLowerCase() : O.letterCase === 'upper' ? w.toUpperCase() : w;
/** One game's options: the saved value or its default. */
function gopt(game) {
  const o = {}, saved = O.game[game.id] || {};
  (game.options || []).forEach(d => { o[d.key] = saved[d.key] === undefined ? d.def : saved[d.key]; });
  return o;
}
