'use strict';
/* ===================== RECORDED LINES =====================
   ChunkVoice.say(who, text) plays the recording of that line (voices/), or uses the device's voice if there is none.
   CK_VOICE_IDX maps 'who|text' to a file in voices/. */
const CK_VOICE_FILES = {};
const CK_VOICE_IDX = {
 "narrator|One": "num-1",
 "narrator|Two": "num-2",
 "narrator|Three": "num-3",
 "narrator|Four": "num-4",
 "narrator|Five": "num-5",
 "narrator|Six": "num-6",
 "frost|Ouch! My beautiful hair!": "bb-frost-ouch-my-beautiful-hair",
 "frost|Yuck! That's warm!": "bb-frost-yuck-thats-warm",
 "frost|Who threw that?": "bb-frost-who-threw-that",
 "frost|Hot cocoa? I hate hot cocoa! Mmm, it's yummy!": "bb-frost-hot-cocoa-i-hate-hot-cocoa-mmm-its-yummy",
 "frost|Not the Christmas jumper! It's too jolly!": "bb-frost-not-the-christmas-jumper-its-too-jolly",
 "frost|I can see ten snowmen!": "bb-frost-i-can-see-ten-snowmen",
 "frost|My turn! Catch my frozen sock!": "bb-frost-my-turn-catch-my-frozen-sock",
 "frost|Here comes a big snowball!": "bb-frost-here-comes-a-big-snowball",
 "frost|What? You moved! That's not fair!": "bb-frost-what-you-moved-thats-not-fair",
 "frost|Ha ha! Got you!": "bb-frost-ha-ha-got-you",
 "frost|You can't hit me behind my ice wall!": "bb-frost-you-cant-hit-me-behind-my-ice-wall",
 "frost|Oh no! My wall! It took me all day!": "bb-frost-oh-no-my-wall-it-took-me-all-day",
 "narrator|Choose your attack!": "bb-narrator-choose-your-attack",
 "narrator|Duck!": "bb-narrator-duck",
 "narrator|Jump!": "bb-narrator-jump",
 "narrator|Super hit!": "bb-narrator-super-hit",
 "narrator|Super move!": "bb-narrator-super-move",
 "frost|Hey! Stop that!": "frost-mood-2-stop-that",
 "frost|Too jolly! My ears!": "frost-mood-3-my-ears",
 "frost|Nooooo! I can't take it!": "frost-mood-4-cant-take-it",
 "frost|Oh no! I'm a marshmallow man!": "bb-frost-oh-no-im-a-marshmallow-man",
 "frost|Help! I'm a Christmas tree!": "bb-frost-help-im-a-christmas-tree",
 "frost|Oh! They're so fluffy!": "bb-frost-oh-theyre-so-fluffy",
 "frost|Pudding on my head? How rude!": "bb-frost-pudding-on-my-head-how-rude",
 "frost|My hair! It's too big!": "bb-frost-my-hair-its-too-big",
 "frost|Cookies! Get off me!": "bb-frost-cookies-get-off-me",
 "frost|Penguins! You are my friends!": "bb-frost-penguins-you-are-my-friends",
 "frost|Too many presents! Help!": "bb-frost-too-many-presents-help",
 "frost|Put me down, you big bear!": "bb-frost-put-me-down-you-big-bear",
 "frost|Here come my cold sprouts!": "bb-frost-here-come-my-cold-sprouts",
 "frost|Do you want some ice cream?": "bb-frost-do-you-want-some-ice-cream",
 "frost|Catch my frozen turkey!": "bb-frost-catch-my-frozen-turkey",
 "frost|Here comes my wet mitten!": "bb-frost-here-comes-my-wet-mitten",
 "frost|And one more!": "bb-frost-and-one-more",
 "frost|Ouch! That was mine!": "bb-frost-ouch-that-was-mine",
 "frost|Phew! I'm cool again.": "bb-frost-phew-im-cool-again",
 "narrator|Look out! He's angry!": "bb-narrator-look-out-hes-angry",
 "frost|Bah humbug! I don't like Christmas! And I don't want you to like it either!": "xp-frost-humbug",
 "frost|Ha ha! I've hidden all the presents under lots and lots of snowballs!": "xp-frost-hidden",
 "frost|Oh no! Stop that!": "xp-frost-stop-that",
 "frost|We need more snow!": "xp-frost-need-snow",
 "frost|Hey! Put those snowballs back!": "xp-frost-put-back",
 "frost|More snow! More snow! Ha ha!": "xp-frost-more-snow",
 "frost|Grrr! Not my snowballs!": "xp-frost-not-my-snowballs",
 "frost|Ha ha! The presents can't get over my icy canyon!": "xp-frost-icy-canyon",
 "frost|Right! I'll make the canyon even bigger!": "xp-frost-even-bigger",
 "frost|Even bigger! And here come my snowmen!": "xp-frost-snowmen",
 "frost|Oh no! The presents are getting to Santa!": "xp-frost-getting-to-santa",
 "frost|My heart feels... warm. Maybe Christmas is... fun!": "xp-frost-heart-warm",
 "frost|Merry Christmas, everyone!": "xp-frost-merry-christmas",
 "frost|Hmph! You know all the Christmas words!": "xp-frost-all-words",
 "frost|Stop cleaning! Stop it!": "xp-frost-stop-cleaning",
 "frost|My canyon is too big for you! Ha ha!": "xp-frost-too-big",
 "santa|Ho ho ho! Hello, children! Oh no, where are my presents?": "xp-santa-hello",
 "santa|I've left you some snowball vacuums in your classroom. Use them to clean up the snow and find the presents!": "xp-santa-vacuums",
 "santa|Come on, keep going!": "xp-santa-keep-going",
 "santa|You can do this, kids!": "xp-santa-you-can",
 "santa|Wow! Super cleaning!": "xp-santa-super-cleaning",
 "santa|Ho ho ho! Look at all that snow go!": "xp-santa-snow-go",
 "santa|How many presents did you find?": "xp-santa-how-many",
 "santa|Ho ho ho! Thank you, children! Now, let's warm up Mr Frost's heart!": "xp-santa-thank-you",
 "santa|Listen, kids, I need your help! Blow into your present cups and throw them over the canyon to me!": "xp-santa-cups",
 "santa|That's it, throw harder!": "xp-santa-throw-harder",
 "santa|Ho ho ho! I caught one!": "xp-santa-caught-one",
 "santa|Oh dear! The canyon is getting bigger!": "xp-santa-getting-bigger",
 "santa|Don't give up! I believe in you!": "xp-santa-dont-give-up",
 "santa|Wow! Look at all these presents!": "xp-santa-look-at-all",
 "santa|Ready? Throw!": "xp-santa-ready-throw",
 "narrator|Round two!": "xp-n-round-two",
 "narrator|Round three!": "xp-n-round-three"
};
const ChunkVoice = (() => {
  const cache = {}, missing = new Set();
  let src = null, n = 0;
  // iPad voice stand-ins: [pitch, rate] for each character
  const PV = { narrator: [1, 0.88], frost: [0.35, 0.9] };
  function load(f) {
    const a = Sfx.ac;
    if (!a || missing.has(f)) return Promise.reject(new Error('no clip'));
    if (!cache[f]) cache[f] = fetch('voices/' + f + '.mp3').then(r => { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
      .then(buf => new Promise((res, rej) => a.decodeAudioData(buf, res, rej)))
      .catch(e => { delete cache[f]; missing.add(f); throw e; });
    return cache[f];
  }
  function stop() { n++; if (src) { try { src.stop(); } catch (e) { /* ignore */ } src = null; } Speech.stop(); }
  /** Say a line as a character. Resolves when it has finished (or after a safe time, so a game never gets stuck).
      Tries, in order: the CK_VOICE_FILES name, the voices/lines.json name, a word-set recording of the same text,
      then the iPad voice. (8 Dec 2026: a missing CK_VOICE_FILES file used to skip straight to the iPad voice.) */
  function say(who, text) {
    stop();
    const my = n, key = who + '|' + text, est = 900 + text.length * 75;
    const files = [...new Set([CK_VOICE_FILES[key], CK_VOICE_IDX[key]].filter(Boolean))];
    return new Promise(res => {
      let done = false;
      const fin = () => { if (!done) { done = true; clearTimeout(guard); res(); } };
      const guard = setTimeout(fin, est + 3000);
      const tts = () => {
        if (my !== n) return fin();
        if (!Speech.ok) return void setTimeout(fin, est * 0.6);
        try {
          const lang = O.speak === 'off' ? 'en-GB' : O.speak, pv = PV[who] || [1, 0.9];
          const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.pitch = pv[0]; u.rate = pv[1];
          const v = Speech.voice(lang); if (v) u.voice = v;
          u.onend = fin; u.onerror = fin;
          Speech.speak(u);
        } catch (e) { fin(); }
      };
      const play = buf => {
        if (my !== n) return fin();
        const a = Sfx.ac; if (a.state === 'suspended') a.resume();
        const s = a.createBufferSource(), g = a.createGain(); g.gain.value = 1.4;
        s.buffer = buf; s.connect(g); g.connect(Sfx.out || a.destination); s.onended = fin; s.start(); src = s;
      };
      const wa = typeof WordAudio !== 'undefined' && WordAudio.has(text);   // a word-set recording of the same text
      const next = i => {
        if (my !== n) return fin();
        if (i < files.length) return load(files[i]).then(play, () => next(i + 1));
        if (wa) return WordAudio.get(text).then(play, tts);
        tts();
      };
      if ((files.length || wa) && O.sound && Sfx.ac) next(0); else tts();
    });
  }
  /** Load a game's clips at the start, so they play straight away later. */
  function preload(prefix) { if (!Sfx.ac || !O.sound) return; const ps = [].concat(prefix); [...new Set([...Object.values(CK_VOICE_FILES), ...Object.values(CK_VOICE_IDX)])].filter(f => ps.some(p => f.startsWith(p))).forEach(f => load(f).catch(() => {})); }
  /** Load the clips for these lines: [[who, text], …]. */
  function preloadLines(list) { if (!Sfx.ac || !O.sound) return; list.forEach(([who, text]) => { const f = CK_VOICE_FILES[who + '|' + text] || CK_VOICE_IDX[who + '|' + text]; if (f) load(f).catch(() => {}); }); }
  return { say, stop, preload, preloadLines };
})();
