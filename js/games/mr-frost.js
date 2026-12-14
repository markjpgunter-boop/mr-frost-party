'use strict';
/* ===================== MR FROST: pictures, attacks, lines and sounds =====================
   BOSS_ART = his pictures (pics/boss/), BOSSES.snow = his poses, attacks, the things he throws and his lines,
   BossAudio = his sound effects and music (sounds/boss/), BOSS_LOOPS = where the music goes round (seconds). */
const BOSS_ART = {
 "f-rwind": "pics/boss/f-rwind.webp",
 "f-rthrow": "pics/boss/f-rthrow.webp",
 "f-cocoa": "pics/boss/f-cocoa.webp",
 "f-jumper": "pics/boss/f-jumper.webp",
 "f-dizzy": "pics/boss/f-dizzy.webp",
 "f-hide": "pics/boss/f-hide.webp",
 "f-run": "pics/boss/f-run.webp",
 "f-cross1": "pics/boss/f-cross1.webp",
 "f-cross2": "pics/boss/f-cross2.webp",
 "f-red1": "pics/boss/f-red1.webp",
 "f-red2": "pics/boss/f-red2.webp",
 "f-mad1": "pics/boss/f-mad1.webp",
 "f-mad2": "pics/boss/f-mad2.webp",
 "f-cool": "pics/boss/f-cool.webp",
 "f-marshmallow": "pics/boss/f-marshmallow.webp",
 "f-tinsel": "pics/boss/f-tinsel.webp",
 "f-earmuffs": "pics/boss/f-earmuffs.webp",
 "f-pudding": "pics/boss/f-pudding.webp",
 "f-hairdryer": "pics/boss/f-hairdryer.webp",
 "f-gingerbread": "pics/boss/f-gingerbread.webp",
 "f-penguins": "pics/boss/f-penguins.webp",
 "f-sleigh": "pics/boss/f-sleigh.webp",
 "f-bearhug": "pics/boss/f-bearhug.webp",
 "s-snowball": "pics/boss/s-snowball.webp",
 "s-bells": "pics/boss/s-bells.webp",
 "s-cocoa": "pics/boss/s-cocoa.webp",
 "s-jumper": "pics/boss/s-jumper.webp",
 "s-reindeer": "pics/boss/s-reindeer.webp",
 "s-snowman": "pics/boss/s-snowman.webp",
 "s-sock": "pics/boss/s-sock.webp",
 "s-bigball": "pics/boss/s-bigball.webp",
 "s-sack": "pics/boss/s-sack.webp",
 "s-marshmallow": "pics/boss/s-marshmallow.webp",
 "s-tinsel": "pics/boss/s-tinsel.webp",
 "s-earmuffs": "pics/boss/s-earmuffs.webp",
 "s-pudding": "pics/boss/s-pudding.webp",
 "s-hairdryer": "pics/boss/s-hairdryer.webp",
 "s-gingerbread": "pics/boss/s-gingerbread.webp",
 "s-penguins": "pics/boss/s-penguins.webp",
 "s-sleigh": "pics/boss/s-sleigh.webp",
 "s-present": "pics/boss/s-present.webp",
 "s-bear": "pics/boss/s-bear.webp",
 "s-sprouts": "pics/boss/s-sprouts.webp",
 "s-icecream": "pics/boss/s-icecream.webp",
 "s-turkey": "pics/boss/s-turkey.webp",
 "s-mitten": "pics/boss/s-mitten.webp",
 "steam": "pics/boss/steam.webp",
 "bg-snow": "pics/boss/bg-snow.webp",
 "end-snow": "pics/boss/end-snow.webp"
};
const BOSS_LOOPS = {"snow": [1.9389, 48.0266], "snow-fast": [2.1943, 37.1121]};
const BOSSES = { snow: {
 "name": "Mr Frost",
 "who": "frost",
 "prize": "s-sack",
 "prizeName": "presents",
 "pose": {
  "laugh": [
   "pics/snowy-village/laugh.webp",
   1
  ],
  "point": [
   "pics/snowy-village/frost.webp",
   1
  ],
  "happy": [
   "pics/snowy-village/laugh.webp",
   1
  ],
  "sneaky": [
   "pics/snowy-village/frost.webp",
   1
  ],
  "annoyed": [
   "pics/snowy-village/annoyed.webp",
   1
  ],
  "ears": [
   "pics/snowy-village/ears.webp",
   1
  ],
  "squirm": [
   "pics/snowy-village/squirm.webp",
   0.84
  ],
  "shock": [
   "f-run",
   1
  ],
  "beaten": [
   "pics/snowy-village/beaten.webp",
   0.54
  ],
  "wind": [
   "f-rwind",
   0.99
  ],
  "throw": [
   "f-rthrow",
   0.98
  ],
  "cross1": [
   "f-cross1",
   1
  ],
  "cross2": [
   "f-cross2",
   1
  ],
  "red1": [
   "f-red1",
   1
  ],
  "red2": [
   "f-red2",
   1.01
  ],
  "mad1": [
   "f-mad1",
   1.01
  ],
  "mad2": [
   "f-mad2",
   1.07
  ],
  "cool": [
   "f-cool",
   1
  ],
  "marshmallow": [
   "f-marshmallow",
   1
  ],
  "tinsel": [
   "f-tinsel",
   1
  ],
  "earmuffs": [
   "f-earmuffs",
   1
  ],
  "pudding": [
   "f-pudding",
   1.12
  ],
  "hairdryer": [
   "f-hairdryer",
   1.05
  ],
  "gingerbread": [
   "f-gingerbread",
   1.03
  ],
  "penguins": [
   "f-penguins",
   0.92
  ],
  "sleigh": [
   "f-sleigh",
   0.86
  ],
  "bearhug": [
   "f-bearhug",
   1.04
  ],
  "cocoa": [
   "f-cocoa",
   1
  ],
  "jumper": [
   "f-jumper",
   1.02
  ],
  "dizzy": [
   "f-dizzy",
   1.04
  ],
  "hide": [
   "f-hide",
   0.8
  ],
  "run": [
   "f-run",
   0.98
  ]
 },
 "attacks": {
  "safe": [
   {
    "id": "snowball",
    "name": "Snowball",
    "pic": "s-snowball",
    "fx": "lob",
    "snd": "snowball",
    "pose": "ears",
    "say": [
     "Ouch! My beautiful hair!",
     "Who threw that?"
    ]
   },
   {
    "id": "bells",
    "name": "Jingle bells",
    "pic": "s-bells",
    "fx": "ring",
    "snd": "bells",
    "pose": "ears",
    "say": [
     "Too jolly! My ears!",
     "Hey! Stop that!"
    ]
   },
   {
    "id": "marshmallow",
    "name": "Marshmallows",
    "pic": "s-marshmallow",
    "fx": "shower",
    "snd": "marshmallow",
    "pose": "marshmallow",
    "say": [
     "Oh no! I'm a marshmallow man!"
    ]
   },
   {
    "id": "tinsel",
    "name": "Tinsel tangle",
    "pic": "s-tinsel",
    "fx": "wrap",
    "snd": "tinsel",
    "pose": "tinsel",
    "say": [
     "Help! I'm a Christmas tree!"
    ]
   },
   {
    "id": "earmuffs",
    "name": "Fluffy earmuffs",
    "pic": "s-earmuffs",
    "fx": "plop",
    "snd": "earmuffs",
    "pose": "earmuffs",
    "say": [
     "Oh! They're so fluffy!"
    ]
   }
  ],
  "strong": [
   {
    "id": "cocoa",
    "name": "Hot cocoa",
    "pic": "s-cocoa",
    "fx": "lob",
    "snd": "cocoa",
    "pose": "cocoa",
    "spin": 1,
    "say": [
     "Hot cocoa? I hate hot cocoa! Mmm, it's yummy!",
     "Yuck! That's warm!"
    ]
   },
   {
    "id": "jumper",
    "name": "Christmas jumper",
    "pic": "s-jumper",
    "fx": "lob",
    "snd": "jumper",
    "pose": "jumper",
    "spin": 1,
    "say": [
     "Not the Christmas jumper! It's too jolly!"
    ]
   },
   {
    "id": "pudding",
    "name": "Christmas pudding",
    "pic": "s-pudding",
    "fx": "plop",
    "sz": 3.4,
    "snd": "pudding",
    "pose": "pudding",
    "say": [
     "Pudding on my head? How rude!"
    ]
   },
   {
    "id": "hairdryer",
    "name": "Hairdryer",
    "pic": "s-hairdryer",
    "fx": "sneeze",
    "sz": 4,
    "y": 46,
    "air": true,
    "snd": "hairdryer",
    "pose": "hairdryer",
    "say": [
     "My hair! It's too big!"
    ]
   },
   {
    "id": "gingerbread",
    "name": "Gingerbread army",
    "pic": "s-gingerbread",
    "fx": "walk",
    "sz": 4.4,
    "y": 84,
    "snd": "gingerbread",
    "pose": "gingerbread",
    "say": [
     "Cookies! Get off me!"
    ]
   }
  ],
  "lucky": [
   {
    "id": "reindeer",
    "name": "Reindeer run",
    "pic": "s-reindeer",
    "fx": "run",
    "snd": "reindeer",
    "pose": "squirm",
    "say": [
     "Hey! Stop that!",
     "Nooooo! I can't take it!"
    ]
   },
   {
    "id": "snowman",
    "name": "Giant snowman",
    "pic": "s-snowman",
    "fx": "drop",
    "snd": "snowman",
    "pose": "squirm",
    "say": [
     "Nooooo! I can't take it!",
     "Who threw that?"
    ]
   },
   {
    "id": "penguins",
    "name": "Penguin party",
    "pic": "s-penguins",
    "fx": "walk",
    "sz": 5,
    "y": 84,
    "snd": "penguins",
    "pose": "penguins",
    "say": [
     "Penguins! You are my friends!"
    ]
   },
   {
    "id": "sleigh",
    "name": "Santa's sleigh",
    "pic": "s-sleigh",
    "shot": "s-present",
    "fx": "flyby",
    "snd": "sleigh",
    "pose": "sleigh",
    "say": [
     "Too many presents! Help!"
    ]
   },
   {
    "id": "bear",
    "name": "Polar bear hug",
    "pic": "s-bear",
    "fx": "walk",
    "sz": 5.6,
    "y": 66,
    "snd": "bearhug",
    "pose": "bearhug",
    "say": [
     "Put me down, you big bear!"
    ]
   }
  ]
 },
 "hold": [
  -0.34,
  0.75,
  0.34
 ],
 "throws": [
  {
   "pic": "s-sock",
   "say": "My turn! Catch my frozen sock!"
  },
  {
   "pic": "s-bigball",
   "say": "Here comes a big snowball!"
  },
  {
   "pic": "s-sprouts",
   "say": "Here come my cold sprouts!"
  },
  {
   "pic": "s-icecream",
   "say": "Do you want some ice cream?"
  },
  {
   "pic": "s-turkey",
   "say": "Catch my frozen turkey!"
  },
  {
   "pic": "s-mitten",
   "say": "Here comes my wet mitten!"
  }
 ],
 "breakSnd": "icewall",
 "lines": {
  "super": "I can see ten snowmen!",
  "miss": "What? You moved! That's not fair!",
  "got": "Ha ha! Got you!",
  "again": "And one more!",
  "bonk": "Ouch! That was mine!",
  "cool": "Phew! I'm cool again.",
  "hide": "You can't hit me behind my ice wall!",
  "broke": "Oh no! My wall! It took me all day!"
 }
} };

/** Recorded sounds and music through the game's Web Audio. */
const BossAudio = (() => {
  const cache = {}, peaks = {}, MIX = { full: .38, soft: .18, low: .13 }; let mus = null, want = '', now = 'full', musOn = true;
  function load(f) {
    const a = Sfx.ac; if (!a) return Promise.reject(new Error('no audio'));
    if (!cache[f]) cache[f] = fetch('sounds/boss/' + f + '.mp3?v=' + (typeof BUILD !== 'undefined' ? BUILD : '')).then(r => { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
      .then(b => new Promise((res, rej) => a.decodeAudioData(b, res, rej))).catch(e => { delete cache[f]; throw e; });
    return cache[f];
  }
  function play(f, v) {
    if (!O.sound || !Sfx.ac) return;
    load(f).then(b => {
      const a = Sfx.ac; if (!O.sound) return; if (a.state !== 'running') a.resume();
      const s = a.createBufferSource(), g = a.createGain(); if (!peaks[f]) { const d = b.getChannelData(0); let m = .01; for (let i = 0; i < d.length; i++) { const x = Math.abs(d[i]); if (x > m) m = x; } peaks[f] = m; }
      g.gain.value = Math.min(v || 1.5, .44 / peaks[f]); s.buffer = b;   // never loud enough to clip (Sfx.out adds x1.6): no harsh sounds
      s.connect(g); g.connect(Sfx.out || a.destination); s.start();
    }).catch(() => { /* no sound: the game goes on */ });
  }
  const level = () => (O.sound && musOn ? MIX[now] : 0.0001);
  function stopMusic(fade) {
    want = ''; const m = mus; mus = null; if (!m) return;
    try { const t = Sfx.ac.currentTime, f = fade || .25; m.g.gain.cancelScheduledValues(t); m.g.gain.setTargetAtTime(.0001, t, f / 3); m.s.stop(t + f + .1); } catch (e) { /* ignore */ }
  }
  /** A track from its start; battle tracks then go round and round between their loop points. */
  function music(k) {
    if (want === k) return; stopMusic(.3); want = k; if (!musOn || !Sfx.ac) return;
    load('music-' + k).then(b => {
      if (want !== k) return; const a = Sfx.ac, s = a.createBufferSource(), g = a.createGain(), lp = BOSS_LOOPS[k];
      s.buffer = b; if (lp) { s.loop = true; s.loopStart = lp[0]; s.loopEnd = lp[1]; }
      g.gain.value = level(); s.connect(g); g.connect(Sfx.out || a.destination); s.start(); mus = { s, g };
    }).catch(() => { /* no music */ });
  }
  /** Music volume: 'full', 'soft' (a question is open) or 'low' (someone is talking). */
  function mix(k) { now = MIX[k] ? k : 'full'; if (mus) try { mus.g.gain.setTargetAtTime(level(), Sfx.ac.currentTime, .12); } catch (e) { /* ignore */ } }
  return {
    play, music, mix, stopMusic, setMusic(on) { musOn = on; },
    preload(list) { if (Sfx.ac && O.sound) list.forEach(f => load(f).catch(() => {})); },
    tick() { mix(now); },   // the sound button was tapped
    free() { stopMusic(.3); Object.keys(cache).filter(k => /^music/.test(k)).forEach(k => delete cache[k]); }
  };
})();
