/* Grammar Quest: game logic. No build step, no libraries. */
{
'use strict';

const D = window.GQ_DATA;
const KEY = 'grammarQuest.v1';
const ROW = 118;                 // vertical distance between map nodes
const LEVEL_Q = 10, BOSS_Q = 12, PRACTICE_Q = 10;
const OLD_Q = 12;   // questions per level in the first version (saved progress from then is migrated in load())

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const heT = s => esc(s).replace(/\*([^*]+)\*/g, (m, e) => `<bdi class="en${e.length <= 26 ? ' nw' : ''}" dir="ltr">${e}</bdi>`);   // Hebrew text, *english* parts isolated (short ones never wrap)
const enT = s => esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>');                      // English text, [highlight]
const plain = s => String(s).replace(/[[\]*]/g, '');
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const dayStr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const tokNorm = t => t.replace(/^[^\w']+|[^\w']+$/g, '').toLowerCase();
const sentNorm = s => s.toLowerCase().replace(/[^\w' ]+/g, '').replace(/\s+/g, ' ').trim();
const inFrame = (() => { try { return window.top !== window; } catch (e) { return true; } })();

const PRAISE = ['מעולה!', 'בול!', 'יפה מאוד!', 'נכון!', 'אלוף!', 'מצוין!', 'פגיעה!'];
const OOPS = ['לא בדיוק...', 'אופס!', 'כמעט!', 'לא נורא, לומדים'];
const TYPE_LABEL = { c: 'השלם את המשפט', f: 'הקש על המילה השגויה', o: 'סדר את המילים למשפט', tf: 'המשפט נכון?' };

/* ---------- nodes on the map ---------- */
const NODES = [];
const QBY = {};
let num = 0;
D.chapters.forEach((ch, ci) => {
  ch.levels.forEach(lid => {
    const L = D.levels[lid];
    L.id = lid;
    L.qs.forEach((q, i) => { q.id = lid + '-' + i; q.lvl = lid; QBY[q.id] = q; });
    NODES.push({ id: lid, kind: 'level', ch: ci, L, num: ++num, name: L.name, pool: L.qs });
  });
  // a chapter test has its own questions (D.exams), not the ones from the levels; q.l is the topic
  const bid = 'boss' + (ci + 1), exam = (D.exams && D.exams[bid]) || [];
  exam.forEach((q, i) => { q.id = bid + '-' + i; q.lvl = q.l; QBY[q.id] = q; });
  NODES.push({ id: bid, kind: 'boss', ch: ci, levels: ch.levels, name: ch.boss, pool: exam.length ? exam : ch.levels.flatMap(l => D.levels[l].qs) });
});
const MAX_STARS = NODES.length * 3;

/* ---------- saved progress ---------- */
const fresh = () => ({ v: 2, done: {}, mistakes: [], seen: {}, served: {}, sound: true, unlockAll: false, streak: { last: '', n: 0 } });
let P = fresh();
function load(hot) {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }
  if (!saved && hot && hot.v >= 1) saved = hot;
  P = Object.assign(fresh(), saved || {});
  P.mistakes = (P.mistakes || []).filter(id => QBY[id]);
  if (!P.served || typeof P.served !== 'object') P.served = {};
  for (const k of Object.keys(P.served)) P.served[k] = (Array.isArray(P.served[k]) ? P.served[k] : []).filter(id => QBY[id]);
  if ((P.v || 1) < 2) {
    // version 1 had only the first OLD_Q questions of each level: count them as seen in levels already played, so the new ones come first
    NODES.forEach(n => { if (n.kind === 'level' && P.done[n.id] && !P.served[n.id]) P.served[n.id] = n.pool.slice(0, OLD_Q).map(q => q.id); });
    P.v = 2;
  }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* private mode: keep going in memory */ } }
const isOpen = i => P.unlockAll || i === 0 || !!P.done[NODES[i - 1].id];
const curIndex = () => { for (let i = 0; i < NODES.length; i++) if (!P.done[NODES[i].id] && isOpen(i)) return i; return -1; };
function addMistake(id) { if (!P.mistakes.includes(id)) P.mistakes.push(id); }
function removeMistake(id) { P.mistakes = P.mistakes.filter(x => x !== id); }
function bumpStreak() {
  const t = dayStr(new Date()), y = new Date(); y.setDate(y.getDate() - 1);
  if (P.streak.last === t) return;
  P.streak.n = P.streak.last === dayStr(y) ? P.streak.n + 1 : 1;
  P.streak.last = t;
}
function streakNow() {
  const y = new Date(); y.setDate(y.getDate() - 1);
  return (P.streak.last === dayStr(new Date()) || P.streak.last === dayStr(y)) ? P.streak.n : 0;
}

/* ---------- sound (synthesised, no files) ---------- */
let AC = null, OUT = null, silentEl = null, unlocked = false;
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function ac() {
  if (!AC) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    try {
      AC = new C();
      const comp = AC.createDynamicsCompressor(); comp.connect(AC.destination);   // louder on phone speakers without clipping
      OUT = AC.createGain(); OUT.gain.value = 0.9; OUT.connect(comp);
    } catch (e) { AC = null; return null; }
  }
  if (AC.state !== 'running') AC.resume().catch(() => {});   // 'suspended', or 'interrupted' on iPhone after locking the screen
  return AC;
}
function silentWav() {   // 0.1 s of silence, made here so no sound file is needed
  const n = 800, buf = new ArrayBuffer(44 + n), v = new DataView(buf);
  const w = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}
/* Phones only allow sound from inside a tap, so every tap wakes the audio.
   On iPhone, Web Audio is muted by the silent switch: asking for the "playback" audio session
   (or, on older iOS, keeping a silent <audio> element playing) lets the game sounds through. */
function unlockAudio(force) {
  if (!P.sound && force !== true) return;   // force: the read-aloud button plays even when game sounds are off
  const a = ac(); if (!a) return;
  if (!unlocked) {
    unlocked = true;
    try { const s = a.createBufferSource(); s.buffer = a.createBuffer(1, 1, 22050); s.connect(a.destination); s.start(0); } catch (e) { /* ignore */ }
  }
  try { if (navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
  if (isIOS && !navigator.audioSession && !document.hidden) {
    try {
      if (!silentEl) { silentEl = new Audio(silentWav()); silentEl.loop = true; silentEl.setAttribute('playsinline', ''); silentEl.setAttribute('x-webkit-airplay', 'deny'); }
      if (silentEl.paused) silentEl.play().catch(() => {});
    } catch (e) { /* ignore */ }
  }
}
['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => addEventListener(ev, unlockAudio, { capture: true, passive: true }));
document.addEventListener('visibilitychange', () => { if (document.hidden && silentEl) silentEl.pause(); });
function tone(f, t0, dur, type = 'triangle', vol = 0.3) {
  const a = ac(); if (!a) return;
  const t = a.currentTime + t0, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(OUT); o.start(t); o.stop(t + dur + 0.03);
}
/* phone speakers hardly play anything under ~300 Hz, so the low "wrong" sounds use buzzy waves with audible overtones */
const SFX = {
  ok: () => { tone(660, 0, 0.13); tone(990, 0.09, 0.22); },
  bad: () => { tone(330, 0, 0.18, 'sawtooth', 0.2); tone(247, 0.12, 0.3, 'sawtooth', 0.2); },
  tap: () => tone(700, 0, 0.05, 'square', 0.07),
  combo: () => [784, 988, 1175].forEach((f, i) => tone(f, i * 0.06, 0.13)),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3)),
  lose: () => [440, 370, 294].forEach((f, i) => tone(f, i * 0.2, 0.38, 'triangle', 0.32)),
  star: k => tone(880 + k * 220, 0, 0.2),
  stamp: () => { tone(196, 0, 0.22, 'square', 0.22); tone(392, 0, 0.12, 'square', 0.1); }
};
const sfx = (n, ...a) => { if (P.sound) try { SFX[n](...a); } catch (e) { /* audio blocked */ } };
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) { /* no vibration */ } };

/* ---------- speech (English sentences) ----------
   Every sentence in the game is recorded in voice/ (a natural female voice, see voice/voice.js).
   The clips play through Web Audio, so they need no extra tap and follow the iPhone settings above.
   The phone's own voice is only a fallback, e.g. offline for a clip that was never loaded. */
const VOICE = window.GQ_VOICE || {};
const hasWebAudio = !!(window.AudioContext || window.webkitAudioContext);
const canSpeak = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
const canSay = canSpeak || (hasWebAudio && Object.keys(VOICE).length > 0);
const voiceKey = t => plain(t).replace(/(^|\s)[AB]: /g, '$1').replace(/\s+/g, ' ').trim();
const clips = new Map();   // sentence -> Promise of the MP3 bytes, then of the decoded AudioBuffer
let clipSrc = null, sayN = 0;
function fetchClip(k) {
  if (!VOICE[k]) return null;
  if (!clips.has(k)) {
    const p = fetch(`voice/${VOICE[k]}.mp3`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); });
    p.catch(() => clips.delete(k));
    clips.set(k, p);
  }
  return clips.get(k);
}
const preloadSay = list => { if (hasWebAudio) list.forEach(t => { const p = fetchClip(voiceKey(t)); if (p) p.catch(() => {}); }); };
function stopClip() { if (clipSrc) { try { clipSrc.stop(); } catch (e) { /* already ended */ } clipSrc = null; } }
function stopVoice() {
  stopClip();
  if (canSpeak) try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}
async function playClip(k, n) {
  const a = ac(); if (!a) throw new Error('no Web Audio');
  let buf = await fetchClip(k);
  if (!(buf instanceof AudioBuffer)) {
    // slice: decoding takes the bytes away, and a second tap may still need them
    buf = await new Promise((ok, no) => a.decodeAudioData(buf.slice(0), ok, no));
    clips.set(k, Promise.resolve(buf));
  }
  if (n !== sayN) return;   // a newer sentence was tapped meanwhile
  stopVoice();
  const src = clipSrc = a.createBufferSource();
  src.buffer = buf; src.connect(a.destination); src.start();
  src.onended = () => { if (clipSrc === src) clipSrc = null; };
}
function speak(text) {
  const k = voiceKey(text), n = ++sayN;
  unlockAudio(true);
  if (hasWebAudio && VOICE[k]) playClip(k, n).catch(() => { if (n === sayN) speakTTS(k); });
  else speakTTS(k);
}

/* fallback: the phone's built-in voice; prefer natural-sounding female English voices */
let voices = [];
if (canSpeak) {
  const getV = () => { voices = speechSynthesis.getVoices(); };
  getV(); try { speechSynthesis.addEventListener('voiceschanged', getV); } catch (e) { /* old browser */ }
}
function pickVoice() {
  const score = v => (/^en[-_]US/i.test(v.lang) ? 3 : 0)
    + (/natural|neural|premium|enhanced|online|wavenet/i.test(v.name) ? 8 : 0)
    + (/samantha|\bava\b|allison|susan|\bzoe\b|joelle|nicky|\baria\b|jenny|michelle|google us english|female|karen|moira|serena|tessa/i.test(v.name) ? 6 : 0)
    - (/compact|eloquence|\bmale\b|fred|albert|daniel|\balex\b|aaron|arthur|gordon|rishi|reed|rocko|grandpa|eddy|ralph|junior|bad news|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox/i.test(v.name) ? 12 : 0);
  return voices.filter(v => /^en/i.test(v.lang)).sort((a, b) => score(b) - score(a))[0];
}
let utter = null;   // keep a reference: some browsers drop an utterance that gets garbage-collected mid-sentence
function speakTTS(text) {
  if (!canSpeak) { toast('הדפדפן הזה לא יודע להקריא'); return; }
  try {
    const s = window.speechSynthesis;
    if (!voices.length) voices = s.getVoices();
    stopClip();
    const u = utter = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US'; u.rate = 0.92; u.volume = 1;
    const v = pickVoice(); if (v) u.voice = v;
    u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') toast('הטלפון לא הצליח להקריא באנגלית'); };
    // cancelling and speaking in the same moment makes some phones drop the new sentence
    if (s.speaking || s.pending) { s.cancel(); setTimeout(() => s.speak(u), 80); } else s.speak(u);
    if (s.paused) s.resume();
  } catch (e) { toast('הטלפון לא הצליח להקריא באנגלית'); }
}

/* ---------- confetti ---------- */
const FX = (() => {
  const cv = $('#fx'), cx = cv.getContext('2d');
  const COLS = ['#2346ff', '#ffd400', '#e5383b', '#17a865', '#ff8fab', '#5cc8ff'];
  let parts = [], raf = 0, W = 0, H = 0;
  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
    W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function add(x, y, vx, vy, g) { parts.push({ x, y, vx, vy, g, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.35, w: 7 + Math.random() * 6, h: 4 + Math.random() * 4, c: pick(COLS), life: 0 }); }
  function tick() {
    cx.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.y < H + 40 && p.life < 420);
    for (const p of parts) {
      p.life++; p.vy += p.g; p.vx *= 0.985; p.vy *= 0.995; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      cx.fillRect(-p.w / 2, -p.h / 2, p.w, Math.max(1, Math.abs(Math.cos(p.r * 1.7)) * p.h)); cx.restore();
    }
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) cx.clearRect(0, 0, W, H);
  }
  const go = () => { if (!raf) { size(); raf = requestAnimationFrame(tick); } };
  return {
    clear() { parts = []; },
    burst(x, y, n = 34) { if (reduced()) return; size(); for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 7; add(x, y, Math.cos(a) * s, Math.sin(a) * s - 4, 0.24); } go(); },
    rain(n = 150) { if (reduced()) return; size(); for (let i = 0; i < n; i++) add(Math.random() * W, -20 - Math.random() * H * 0.7, (Math.random() - 0.5) * 2, 1.5 + Math.random() * 2.5, 0.045); go(); }
  };
})();
function burstFrom(el, n) {
  const a = $('#app').getBoundingClientRect(), r = el.getBoundingClientRect();
  FX.burst(r.left - a.left + r.width / 2, r.top - a.top + Math.min(70, r.height / 2), n);
}

/* ---------- mascot ---------- */
const PENCIL = `<svg viewBox="0 0 60 112" aria-hidden="true"><ellipse cx="30" cy="109" rx="15" ry="3" fill="rgba(0,0,0,.14)"/><g class="pc">
<path d="M14 18v-6a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v6z" fill="#ff8fab"/><path d="M14 18v-6a8 8 0 0 1 8-8h3v14z" fill="#ffb5c8"/>
<rect x="13" y="18" width="34" height="11" fill="#c3cad6"/><path d="M13 21.5h34M13 25.5h34" stroke="#8f99ab" stroke-width="1.6"/>
<rect x="13" y="29" width="34" height="50" fill="#ffc531"/><rect x="13" y="29" width="9" height="50" fill="#ffdb70"/><rect x="38" y="29" width="9" height="50" fill="#eaa514"/>
<path d="M13 79L30 106L47 79z" fill="#f4d3a1"/><path d="M38 79H47L30 106z" fill="#ddb176"/><path d="M25.2 98.6L30 106L34.8 98.6z" fill="#2b2f3a"/>
<g class="eyes-o"><circle cx="23.5" cy="45" r="5.3" fill="#fff"/><circle cx="36.5" cy="45" r="5.3" fill="#fff"/><circle class="pupil" cx="24.3" cy="45.8" r="2.8" fill="#151a2b"/><circle class="pupil" cx="37.3" cy="45.8" r="2.8" fill="#151a2b"/></g>
<g class="eyes-h" fill="none" stroke="#151a2b" stroke-width="2.5" stroke-linecap="round"><path d="M19.6 46.5q3.9-5 7.8 0"/><path d="M32.6 46.5q3.9-5 7.8 0"/></g>
<circle cx="18.6" cy="54" r="3" fill="#ff8fab" opacity=".6"/><circle cx="41.4" cy="54" r="3" fill="#ff8fab" opacity=".6"/>
<path class="mo mo-idle" d="M25.5 56q4.5 4 9 0" fill="none" stroke="#151a2b" stroke-width="2.5" stroke-linecap="round"/>
<path class="mo mo-happy" d="M23.5 54q6.5 10 13 0z" fill="#151a2b"/>
<path class="mo mo-sad" d="M25.5 59.5q4.5-4.6 9 0" fill="none" stroke="#151a2b" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
const mascotEl = $('#mascot');
mascotEl.innerHTML = PENCIL;
function setMascot(state) {
  mascotEl.className = 'mascot';
  void mascotEl.offsetWidth;
  if (state !== 'idle') mascotEl.classList.add(state);
}

/* ---------- screens, modals, back button ---------- */
let screen = 'home';
const canHist = !inFrame && !!history.pushState;
let pushed = false, skipPop = false;
function pushNav() { if (canHist && !pushed) { try { history.pushState({ gq: 1 }, ''); pushed = true; } catch (e) { /* ignore */ } } }
function popNav() { if (canHist && pushed) { pushed = false; skipPop = true; history.back(); } }
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id));
  screen = id;
  if (id !== 'home') pushNav();
}
const openModals = () => [...document.querySelectorAll('.modal-wrap.on')];
function openModal(id) { $('#' + id).classList.add('on'); }
function closeModal(id) { $('#' + id).classList.remove('on'); }
document.querySelectorAll('.modal-wrap').forEach(w => {
  w.addEventListener('click', e => {
    if (e.target === w && w.id !== 'result' && w.id !== 'dlg') { closeModal(w.id); if (w.id === 'peek') resumeTimer(); }
    if (e.target.closest('[data-close]')) { closeModal(w.id); if (w.id === 'peek') resumeTimer(); }
  });
});
addEventListener('popstate', () => {
  if (skipPop) { skipPop = false; return; }
  pushed = false;
  const m = openModals().filter(w => w.id !== 'result');
  if (m.length) { m.forEach(w => closeModal(w.id)); if (screen !== 'home') pushNav(); if (screen === 'play') resumeTimer(); return; }
  if (screen === 'play' && R && !$('#result').classList.contains('on')) { pushNav(); askQuit(); return; }
  goHome(true);
});
function goHome(fromPop) {
  openModals().forEach(w => closeModal(w.id));
  stopTimer(); R = null;
  if (!fromPop) popNav();
  show('home');
  renderStats(); renderMap(); layoutMap();
  requestAnimationFrame(() => scrollToCurrent(false));
}
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }
function dialog(title, text, yes, no) {
  $('#dlgTitle').textContent = title; $('#dlgText').textContent = text; $('#dlgYes').textContent = yes; $('#dlgNo').textContent = no;
  openModal('dlg');
  return new Promise(res => {
    const done = v => { closeModal('dlg'); $('#dlgYes').onclick = $('#dlgNo').onclick = null; res(v); };
    $('#dlgYes').onclick = () => done(true); $('#dlgNo').onclick = () => done(false);
  });
}

/* ---------- home: stats + map ---------- */
function renderStats() {
  const stars = NODES.reduce((s, n) => s + ((P.done[n.id] || {}).stars || 0), 0);
  $('#stStars').innerHTML = `<bdi>${stars}/${MAX_STARS}</bdi>`;
  $('#stStreak').textContent = streakNow();
  $('#stMist').textContent = P.mistakes.length;
}
const miniStars = (k, cls = 'mini') => `<span class="${cls}">${[0, 1, 2].map(i => ic('star', i < k ? 'on' : '')).join('')}</span>`;
let lastCur = null;
function renderMap() {
  const cur = curIndex();
  const fresh = lastCur !== null && cur !== lastCur ? cur : -1;
  lastCur = cur;
  let html = '';
  D.chapters.forEach((ch, ci) => {
    const idx = NODES.map((n, i) => i).filter(i => NODES[i].ch === ci);
    const got = idx.reduce((s, i) => s + ((P.done[NODES[i].id] || {}).stars || 0), 0);
    html += `<section class="chapter"><header class="ch-head"><span class="ch-tag">פרק ${ci + 1}</span><h2>${esc(ch.name)}</h2><span class="ch-stars">${ic('star')}${got}/${idx.length * 3}</span></header>
      <div class="trail" style="height:${idx.length * ROW}px"><svg class="trail-svg" aria-hidden="true"></svg>${idx.map(i => nodeHTML(i, cur, fresh)).join('')}</div></section>`;
  });
  if (cur === -1) html += `<p class="map-end">סיימת את כל המסע! אפשר לחזור לכל שלב ולשפר כוכבים, או לתרגל את הטעויות.</p>`;
  $('#map').innerHTML = html;
}
function nodeHTML(i, cur, fresh) {
  const n = NODES[i], st = P.done[n.id], open = isOpen(i);
  const cls = ['node', n.kind, open ? 'open' : 'locked', st ? 'done' : '', i === cur ? 'cur' : '', i === fresh ? 'unlocked' : ''].join(' ');
  const inner = !open ? ic('lock') : n.kind === 'boss' ? ic('trophy') : n.num;
  const label = `${n.kind === 'boss' ? 'מבחן' : 'שלב ' + n.num}: ${n.name}${open ? '' : ' (נעול)'}${st ? `, ${st.stars} כוכבים` : ''}`;
  return `<button class="${cls}" data-i="${i}" aria-label="${esc(label)}"><span class="disc">${inner}</span><span class="lbl">${esc(n.name)}</span>${miniStars(st ? st.stars : 0)}</button>`;
}
function layoutMap() {
  const cur = curIndex();
  let mascotSpot = null;
  document.querySelectorAll('#map .trail').forEach((tr, ci) => {
    const W = tr.clientWidth, btns = [...tr.querySelectorAll('.node')];
    if (!W || !btns.length) return;
    const amp = Math.min(W * 0.25, 105);
    const pts = btns.map((b, k) => ({ x: W / 2 + amp * Math.sin(k * 1.2 + ci * 1.9), y: k * ROW + 52 }));
    btns.forEach((b, k) => { b.style.left = pts[k].x + 'px'; b.style.top = pts[k].y + 'px'; });
    const seg = (a, b) => ` C${a.x} ${a.y + ROW * 0.55} ${b.x} ${b.y - ROW * 0.55} ${b.x} ${b.y}`;
    let d = `M${pts[0].x} ${pts[0].y}`, dd = d, last = -1;
    btns.forEach((b, k) => { if (b.classList.contains('done')) last = k; });
    for (let k = 1; k < pts.length; k++) { d += seg(pts[k - 1], pts[k]); if (k <= last + 1 && last >= 0 && !btns[k].classList.contains('locked')) dd += seg(pts[k - 1], pts[k]); }
    tr.querySelector('.trail-svg').innerHTML = `<path class="tr-base" d="${d}"/>${last >= 0 ? `<path class="tr-done" d="${dd}"/>` : ''}`;
    btns.forEach((b, k) => {
      const i = +b.dataset.i;
      if (i === cur || (cur === -1 && i === NODES.length - 1)) mascotSpot = { tr, p: pts[k], W, boss: NODES[i].kind === 'boss' };
    });
  });
  const old = $('#map .map-mascot'); if (old) old.remove();
  if (mascotSpot) {
    const { tr, p, W, boss } = mascotSpot, m = document.createElement('div');
    m.className = 'map-mascot'; m.innerHTML = PENCIL;
    const side = p.x > W / 2 ? -1 : 1, off = boss ? 56 : 50;
    m.style.left = (p.x + side * off - 20) + 'px'; m.style.top = (p.y - 52) + 'px';
    tr.appendChild(m);
  }
}
function scrollToCurrent(smooth) {
  const map = $('#map'), c = map.querySelector('.node.cur') || [...map.querySelectorAll('.node.done')].pop();
  if (!c) return;
  const top = map.scrollTop + c.getBoundingClientRect().top - map.getBoundingClientRect().top - map.clientHeight * 0.42;
  map.scrollTo({ top: Math.max(0, top), behavior: smooth && !reduced() ? 'smooth' : 'auto' });
}
$('#map').addEventListener('click', e => { const b = e.target.closest('.node'); if (b) { sfx('tap'); openSheet(+b.dataset.i); } });
let layoutRaf = 0;
const mapRO = new ResizeObserver(() => { cancelAnimationFrame(layoutRaf); layoutRaf = requestAnimationFrame(layoutMap); });
mapRO.observe($('#map'));

/* ---------- level sheet ---------- */
function openSheet(i) {
  const n = NODES[i], open = isOpen(i), st = P.done[n.id];
  const disc = `<span class="ns-disc ${n.kind === 'boss' ? 'boss' : ''} ${st ? 'done' : ''} ${open ? '' : 'locked'}">${!open ? ic('lock') : n.kind === 'boss' ? ic('trophy') : n.num}</span>`;
  const sub = n.kind === 'boss' ? `פרק ${n.ch + 1}: ${D.chapters[n.ch].name}` : n.L.en;
  const desc = n.kind === 'boss'
    ? `מבחן מסכם על כל הנושאים בפרק, עם שאלות חדשות שלא הופיעו בשלבים: ${BOSS_Q} שאלות, שעון לכל שאלה ו-3 לבבות. בלי הצצה בחוק!`
    : n.L.desc;
  const meta = st ? `${miniStars(st.stars)}<span>שיא: ${st.best} נקודות</span>` : `<span>${n.kind === 'boss' ? BOSS_Q : LEVEL_Q} שאלות · 3 לבבות</span>`;
  const total = n.pool.length, left = unseenCount(n);
  const pool = left === total ? `${total} שאלות במאגר. כל משחק מביא שאלות שעוד לא ראית` : left > 0 ? `${left} מתוך ${total} השאלות עוד לא ראית` : `ראית את כל ${total} השאלות, אז מתחיל סבב חדש`;
  const lock = open ? '' : `<div class="ns-lock">${ic('lock')}<span>נעול. סיים את השלב הקודם כדי לפתוח.${n.kind === 'level' ? ' את השיעור אפשר לקרוא כבר עכשיו.' : ''}</span></div>`;
  let btns;
  if (n.kind === 'boss') btns = `<div class="ns-btns one"><button class="btn primary big" data-act="play" ${open ? '' : 'disabled'}>${ic('clock')}${st ? 'שוב למבחן' : 'למבחן'}</button></div>`;
  else btns = `<div class="ns-btns"><button class="btn" data-act="lesson">${ic('book')}שיעור</button><button class="btn primary" data-act="play" ${open ? '' : 'disabled'}>${ic('play')}${st ? 'שחק שוב' : 'שחק'}</button></div>`;
  $('#sheetBody').innerHTML = `<div class="ns-head">${disc}<div><h3>${esc(n.name)}</h3><p dir="auto">${esc(sub)}</p></div></div><p class="ns-desc">${heT(desc)}</p><div class="ns-meta">${meta}</div><p class="ns-pool">${pool}</p>${lock}${btns}`;
  $('#sheetBody').onclick = e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    closeModal('nodeSheet');
    if (b.dataset.act === 'lesson') openLesson(i);
    else if (n.kind === 'level' && !P.seen[n.id]) openLesson(i);
    else startRun(n.kind, i);
  };
  openModal('nodeSheet');
}

/* ---------- lesson ---------- */
function lessonHTML(L) {
  const s = L.lesson;
  return `<p class="ls-intro">${heT(s.intro)}</p>
    <ol class="rules">${s.rules.map(r => `<li>${heT(r)}</li>`).join('')}</ol>
    <h3 class="ls-h">דוגמאות</h3>
    <div class="exs">${s.ex.map(([en, he]) => `<div class="ex"><p class="ex-en" dir="ltr">${enT(en)}</p><p class="ex-he">${heT(he)}</p>${canSay ? `<button class="icon-btn say" data-say="${esc(plain(en))}" aria-label="השמע">${ic('speaker')}</button>` : ''}</div>`).join('')}</div>
    <div class="tip"><b>טיפ למי שחושב בעברית</b><p>${heT(s.tip)}</p></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) speak(b.dataset.say); });
let lessonIdx = -1;
function openLesson(i) {
  const n = NODES[i];
  lessonIdx = i;
  $('#lsKicker').innerHTML = `שלב ${n.num} · <bdi dir="ltr">${esc(n.L.en)}</bdi>`;
  $('#lsTitle').textContent = n.L.lesson.title;
  $('#lsBody').innerHTML = lessonHTML(n.L);
  preloadSay(n.L.lesson.ex.map(e => e[0]));
  $('#lsGo').textContent = isOpen(i) ? 'יאללה, לתרגול' : 'חזרה למפה';
  P.seen[n.id] = 1; save();
  show('lesson');
  $('#lsBody').scrollTop = 0;
}
$('#lsBack').onclick = () => goHome();
$('#lsGo').onclick = () => { if (lessonIdx >= 0 && isOpen(lessonIdx)) startRun('level', lessonIdx); else goHome(); };

/* ---------- a run (one level / test / practice) ---------- */
let R = null;
/* Questions not served yet in this round come first, so playing again brings new ones.
   When every question was served, a new round starts. A test spreads its questions over its topics. */
function spread(list, n) {
  const groups = {};
  shuffle(list.slice()).forEach(q => (groups[q.lvl] = groups[q.lvl] || []).push(q));
  const gs = shuffle(Object.values(groups)), out = [];
  while (out.length < n && gs.some(g => g.length)) gs.forEach(g => { if (g.length && out.length < n) out.push(g.pop()); });
  return out;
}
function pickQs(node, n) {
  const served = new Set(P.served[node.id] || []);
  const unseen = node.pool.filter(q => !served.has(q.id));
  if (unseen.length >= n) return shuffle(spread(unseen, n));
  P.served[node.id] = [];   // new round: what is left of the old one, topped up from the questions already seen
  return shuffle(unseen.concat(spread(node.pool.filter(q => served.has(q.id)), n - unseen.length)));
}
function markServed(q) {
  const s = P.served[R.node.id] || (P.served[R.node.id] = []);
  if (!s.includes(q.id)) s.push(q.id);
}
const unseenCount = n => { const s = new Set(P.served[n.id] || []); return n.pool.filter(q => !s.has(q.id)).length; };
function startRun(kind, idx) {
  openModals().forEach(w => closeModal(w.id));
  const node = idx != null ? NODES[idx] : null;
  let qs;
  if (kind === 'level' || kind === 'boss') qs = pickQs(node, kind === 'boss' ? BOSS_Q : LEVEL_Q);
  else qs = shuffle(P.mistakes.map(id => QBY[id]).filter(Boolean)).slice(0, PRACTICE_Q);
  FX.clear();
  R = { kind, idx, node, qs, i: 0, hearts: 3, miss: 0, right: 0, score: 0, combo: 0, best: 0, wrong: [], again: new Set(), cleared: 0 };
  $('#play').dataset.kind = kind;
  show('play');
  renderHearts(); updHUD();
  nextQ();
}
function renderHearts() {
  const h = $('#hearts');
  if (R.kind === 'practice') { h.innerHTML = `<span class="inf">${ic('heart')}∞</span>`; return; }
  h.innerHTML = [0, 1, 2].map(k => `<span class="hrt ${k < R.hearts ? '' : 'gone'}">${ic('heart')}</span>`).join('');
}
function breakHeart() {
  const el = $('#hearts').querySelectorAll('.hrt')[R.hearts];
  if (!el) return;
  el.classList.add('breaking');
  setTimeout(() => { el.classList.remove('breaking'); el.classList.add('gone'); }, 720);
}
function updHUD() {
  $('#scoreN').textContent = R.score;
  const c = $('#combo');
  if (R.combo >= 2) {
    const mult = R.combo >= 6 ? 3 : R.combo >= 3 ? 2 : 1;
    c.innerHTML = `${ic('bolt')}רצף ${R.combo}${mult > 1 ? ` · x${mult}` : ''}`;
    c.classList.add('on'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  } else c.classList.remove('on', 'bump');
}

function nextQ() {
  $('#fb').classList.remove('on');
  if (R.i >= R.qs.length) return finish(true);
  const q = R.q = R.qs[R.i];
  R.locked = false;
  $('#progFill').style.width = (R.i / R.qs.length * 100) + '%';
  const card = $('#card');
  card.className = 'card t-' + q.t; void card.offsetWidth; card.classList.add('in');
  setMascot('idle');
  const tag = R.kind !== 'level' ? `<span class="qtag">${esc(D.levels[q.lvl].name)}</span>` : '';
  $('#qType').innerHTML = `<span>${TYPE_LABEL[q.t]}</span>${tag}`;
  $('#qHe').textContent = q.he || '';
  const qt = $('#qText'); qt.className = 'qtext'; qt.onclick = null;
  const A = $('#answers'); A.className = 'answers t-' + q.t; A.onclick = null;
  RENDER[q.t](q, A, qt);
  $('.stage').scrollTop = 0;
  if (R.kind === 'boss') startTimer(q); else $('#timer').classList.remove('on');
}

const RENDER = {
  c(q, A, qt) {
    const [a, b = ''] = q.q.split('___');
    qt.innerHTML = `${esc(a)}<span class="blank" id="blank"></span>${esc(b)}`;
    A.innerHTML = shuffle(q.o.map((t, k) => ({ t, k }))).map((o, n) =>
      `<button class="opt" data-k="${o.k}" dir="ltr" style="--n:${n}">${o.t === '—' ? '<span class="none" dir="rtl">בלי מילה (—)</span>' : esc(o.t)}</button>`).join('');
    A.onclick = e => {
      const btn = e.target.closest('.opt'); if (!btn || R.locked) return;
      const ok = btn.dataset.k === '0';
      A.classList.add('locked');
      A.querySelectorAll('.opt').forEach(x => { if (x.dataset.k === '0') x.classList.add('right'); else if (x !== btn) x.classList.add('dim'); });
      if (!ok) btn.classList.add('wrong');
      fillBlank(q);
      judge(ok);
    };
  },
  tf(q, A, qt) {
    qt.textContent = q.q;
    A.innerHTML = `<button class="opt yes" data-v="1" style="--n:0">${ic('check')}<span>נכון</span></button><button class="opt no" data-v="0" style="--n:1">${ic('x')}<span>לא נכון</span></button>`;
    A.onclick = e => {
      const btn = e.target.closest('.opt'); if (!btn || R.locked) return;
      const ok = (btn.dataset.v === '1') === q.ok;
      A.classList.add('locked');
      A.querySelector(q.ok ? '.yes' : '.no').classList.add('right');
      if (!ok) btn.classList.add('wrong');
      if (!q.ok) qt.classList.add('struck');
      judge(ok);
    };
  },
  f(q, A, qt) {
    const toks = q.q.split(' ');
    const bad = toks.findIndex(t => tokNorm(t) === tokNorm(q.bad));
    qt.innerHTML = toks.map((t, i) => `<button class="tok" data-i="${i}">${esc(t)}</button>`).join(' ');
    A.innerHTML = `<p class="hint">בחר מילה אחת ולחץ "בדוק"</p><button class="btn primary big" id="chk" disabled>בדוק</button>`;
    let sel = -1;
    qt.onclick = e => {
      const b = e.target.closest('.tok'); if (!b || R.locked) return;
      sfx('tap'); sel = +b.dataset.i;
      qt.querySelectorAll('.tok').forEach(x => x.classList.toggle('sel', x === b));
      $('#chk').disabled = false;
    };
    $('#chk').onclick = () => {
      if (sel < 0 || R.locked) return;
      const ok = sel === bad, els = qt.querySelectorAll('.tok');
      qt.classList.add('locked-q');
      els.forEach(x => x.classList.remove('sel'));
      els[bad].classList.add('is-bad');
      if (!ok) els[sel].classList.add('picked-wrong');
      if (q.fix) els[bad].insertAdjacentHTML('afterend', `<span class="tok-fix">${esc(swapCore(toks[bad], q.fix))}</span>`);
      $('#chk').disabled = true;
      judge(ok);
    };
  },
  o(q, A, qt) {
    const words = q.a.split(' ').map(w => w.replace(/[.,!?]+$/, ''));
    if (words[0] !== 'I' && !/^I'/.test(words[0])) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
    let order = words.map((w, i) => i);
    for (let t = 0; t < 6 && order.every((v, i) => words[v] === words[i]); t++) shuffle(order);
    qt.innerHTML = `<div class="build" id="build"></div>`;
    A.innerHTML = `<div class="pool" dir="ltr">${order.map((i, n) => `<button class="chip" data-i="${i}" style="animation-delay:${n * 35}ms">${esc(words[i])}</button>`).join('')}</div>
      <div class="row2"><button class="btn" id="oClr">נקה</button><button class="btn primary" id="chk" disabled>בדוק</button></div>`;
    const build = $('#build'), pool = A.querySelector('.pool');
    const sync = () => { $('#chk').disabled = build.children.length !== words.length; };
    pool.onclick = e => {
      const c = e.target.closest('.chip'); if (!c || c.classList.contains('used') || R.locked) return;
      sfx('tap'); c.classList.add('used');
      build.insertAdjacentHTML('beforeend', `<button class="chip" data-i="${c.dataset.i}">${esc(words[c.dataset.i])}</button>`);
      sync();
    };
    build.onclick = e => {
      const c = e.target.closest('.chip'); if (!c || R.locked) return;
      sfx('tap'); pool.querySelector(`.chip[data-i="${c.dataset.i}"]`).classList.remove('used'); c.remove(); sync();
    };
    $('#oClr').onclick = () => { if (R.locked) return; build.innerHTML = ''; pool.querySelectorAll('.chip').forEach(c => c.classList.remove('used')); sync(); };
    $('#chk').onclick = () => {
      if (R.locked) return;
      const said = [...build.children].map(c => words[c.dataset.i]).join(' ');
      const ok = [q.a, ...(q.alt || [])].some(s => sentNorm(s) === sentNorm(said));
      build.classList.add(ok ? 'ok' : 'bad');
      A.classList.add('locked');
      $('#chk').disabled = true; $('#oClr').disabled = true;
      judge(ok);
    };
  }
};
function swapCore(tok, fix) {
  const m = tok.match(/^([^\w']*)(.*?)([^\w']*)$/);
  return fix ? m[1] + fix + m[3] : m[1] + m[3];
}
function fillBlank(q) {
  const b = $('#blank'); if (!b) return;
  if (q.o[0] === '—') { b.textContent = '—'; b.className = 'blank fill none'; }
  else { b.textContent = q.o[0]; b.className = 'blank fill'; }
}
/* the correct sentence as HTML (with the key part highlighted) and as plain text */
function answerOf(q) {
  if (q.t === 'c') {
    const word = q.o[0] === '—' ? '' : q.o[0];
    const [a, b = ''] = q.q.split('___');
    const txt = (a + word + b).replace(/\s+/g, ' ').replace(/\s([.,?!])/g, '$1').trim();
    return { txt, html: word ? esc(a) + `<mark>${esc(word)}</mark>` + esc(b) : esc(txt) };
  }
  if (q.t === 'tf') return { txt: q.ok ? q.q : q.fix, html: esc(q.ok ? q.q : q.fix) };
  if (q.t === 'o') return { txt: q.a, html: esc(q.a) };
  const toks = q.q.split(' ');
  const bad = toks.findIndex(t => tokNorm(t) === tokNorm(q.bad));
  const parts = toks.map((t, i) => i !== bad ? esc(t) : (q.fix ? `<mark>${esc(swapCore(t, q.fix))}</mark>` : null)).filter(x => x !== null);
  const txt = toks.map((t, i) => i !== bad ? t : (q.fix ? swapCore(t, q.fix) : null)).filter(x => x !== null).join(' ');
  return { txt, html: parts.join(' ') };
}

function judge(ok, why) {
  if (R.locked) return;
  R.locked = true;
  stopTimer();
  const q = R.q, card = $('#card');
  if (R.kind !== 'practice') { markServed(q); save(); }   // seen: next time this level brings other questions first
  if (ok) {
    R.right++; R.combo++; R.best = Math.max(R.best, R.combo);
    const mult = R.combo >= 6 ? 3 : R.combo >= 3 ? 2 : 1;
    const pts = 10 * mult + (R.kind === 'boss' && T ? Math.round(T.left * 10) : 0);
    R.score += pts;
    floatPts('+' + pts);
    if (R.kind === 'practice') { removeMistake(q.id); R.cleared++; save(); }
    if (R.combo === 3 || R.combo === 6) sfx('combo'); else sfx('ok');
    setMascot('happy');
    burstFrom(card, R.combo >= 3 ? 48 : 30);
  } else {
    R.combo = 0; R.miss++;
    if (!R.wrong.includes(q)) R.wrong.push(q);
    if (R.kind === 'practice') { if (!R.again.has(q.id)) { R.again.add(q.id); R.qs.push(q); } }
    else { R.hearts--; breakHeart(); addMistake(q.id); save(); }
    FX.clear(); sfx('bad'); buzz([70, 40, 110]); setMascot('sad');
    card.classList.remove('in'); void card.offsetWidth; card.classList.add('shake');
    const f = $('#flash'); f.classList.remove('on'); void f.offsetWidth; f.classList.add('on');
    if (q.t === 'c') fillBlank(q);
    if (why === 'time') reveal(q);
  }
  updHUD();
  showFb(ok, q, why);
}
/* when the clock runs out, show what the right answer was */
function reveal(q) {
  const A = $('#answers'), qt = $('#qText'), chk = $('#chk'), clr = $('#oClr');
  A.classList.add('locked');
  if (chk) chk.disabled = true;
  if (clr) clr.disabled = true;
  if (q.t === 'c') A.querySelectorAll('.opt').forEach(x => x.classList.add(x.dataset.k === '0' ? 'right' : 'dim'));
  else if (q.t === 'tf') { const b = A.querySelector(q.ok ? '.yes' : '.no'); if (b) b.classList.add('right'); if (!q.ok) qt.classList.add('struck'); }
  else if (q.t === 'f') {
    const toks = q.q.split(' '), bad = toks.findIndex(t => tokNorm(t) === tokNorm(q.bad)), els = qt.querySelectorAll('.tok');
    qt.classList.add('locked-q'); els.forEach(x => x.classList.remove('sel'));
    if (els[bad]) { els[bad].classList.add('is-bad'); if (q.fix) els[bad].insertAdjacentHTML('afterend', `<span class="tok-fix">${esc(swapCore(toks[bad], q.fix))}</span>`); }
  }
}
function floatPts(text) {
  const a = $('#app').getBoundingClientRect(), r = $('#card').getBoundingClientRect();
  const el = document.createElement('div');
  el.className = 'float'; el.textContent = text;
  el.style.left = (r.left - a.left + r.width / 2) + 'px'; el.style.top = (r.top - a.top + 8) + 'px';
  $('#app').appendChild(el);
  setTimeout(() => el.remove(), 1100);
}
function showFb(ok, q, why) {
  const fb = $('#fb'), ans = answerOf(q);
  fb.className = 'fb ' + (ok ? 'good' : 'bad');
  $('#fbBadge').innerHTML = ic(ok ? 'check' : why === 'time' ? 'clock' : 'x');
  $('#fbTitle').textContent = why === 'time' ? 'נגמר הזמן!' : ok ? pick(PRAISE) : pick(OOPS);
  $('#fbAns').innerHTML = `<small>${ok ? 'המשפט' : 'המשפט הנכון'}</small>${ans.html}`;
  $('#fbEx').innerHTML = heT(q.x);
  $('#fbSay').hidden = !canSay;
  preloadSay([ans.txt]);
  $('#fbSay').onclick = () => speak(ans.txt);
  $('#fbNext').textContent = R.kind !== 'practice' && R.hearts > 0 && R.i + 1 >= R.qs.length ? 'לסיום' : 'המשך';
  requestAnimationFrame(() => fb.classList.add('on'));
  setTimeout(() => $('#fbNext').focus({ preventScroll: true }), 350);
}
$('#fbNext').onclick = () => {
  if (!R || !$('#fb').classList.contains('on')) return;
  if (R.kind !== 'practice' && R.hearts <= 0) return finish(false);
  R.i++; nextQ();
};
addEventListener('keydown', e => {
  if (screen !== 'play' || !R || openModals().length) return;
  if (e.key === 'Enter' && $('#fb').classList.contains('on')) { e.preventDefault(); $('#fbNext').click(); }
  else if (!R.locked && /^[1-4]$/.test(e.key)) { const o = $('#answers').querySelectorAll('.opt')[+e.key - 1]; if (o) o.click(); }
});

/* ---------- timer (tests only) ---------- */
let T = null;
function startTimer(q, secs) {
  const dur = secs || (q.t === 'o' ? 40 : q.t === 'f' ? 30 : 22);
  const box = $('#timer'), bar = box.querySelector('i');
  box.classList.add('on'); box.classList.toggle('warn', dur <= 5);
  const full = T && secs ? T.dur : dur;
  bar.style.transition = 'none'; bar.style.transform = `scaleX(${dur / full})`; void bar.offsetWidth;
  bar.style.transition = `transform ${dur}s linear`; bar.style.transform = 'scaleX(0)';
  T = { q, dur: full, end: Date.now() + dur * 1000, left: 0,
    to: setTimeout(() => judge(false, 'time'), dur * 1000),
    warn: setTimeout(() => box.classList.add('warn'), Math.max(0, dur - 5) * 1000) };
}
function stopTimer() {
  if (!T || T.stopped) return;
  clearTimeout(T.to); clearTimeout(T.warn); T.stopped = true;
  const rem = Math.max(0, T.end - Date.now()) / 1000;
  T.left = rem / T.dur; T.rem = rem;
  const bar = $('#timer i'); bar.style.transition = 'none'; bar.style.transform = `scaleX(${T.left})`;
}
function pauseTimer() { if (R && R.kind === 'boss' && !R.locked && T && !T.stopped) { stopTimer(); T.paused = true; } }
function resumeTimer() { if (R && R.kind === 'boss' && !R.locked && T && T.paused) { const { q, rem } = T; T.paused = false; startTimer(q, Math.max(1, rem)); } }
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTimer(); else if (!openModals().length) resumeTimer(); });

/* ---------- quit / peek ---------- */
function askQuit() {
  pauseTimer();
  dialog('לצאת מהשלב?', 'ההתקדמות בשלב הזה לא תישמר. טעויות שכבר עשית נשמרות לתרגול.', 'לצאת', 'להמשיך לשחק').then(yes => { if (yes) goHome(); else resumeTimer(); });
}
$('#btnQuit').onclick = askQuit;
$('#btnPeek').onclick = () => {
  if (!R || R.kind === 'boss') return;
  const L = D.levels[R.q.lvl];
  $('#peekTitle').textContent = L.lesson.title;
  $('#peekBody').innerHTML = lessonHTML(L);
  preloadSay(L.lesson.ex.map(e => e[0]));
  openModal('peek');
};

/* ---------- end of a run ---------- */
function finish(passed) {
  $('#fb').classList.remove('on');
  stopTimer();
  const r = R, k = r.kind;
  const answered = r.right + r.miss;
  const acc = answered ? Math.round(r.right / answered * 100) : 0;
  let html = '', stars = 0, nextIdx = -1, unlockedName = '', finale = false;
  bumpStreak();
  if (k === 'practice') {
    const left = P.mistakes.length;
    html = `<div class="rs-mascot happy">${PENCIL}</div><h2>${r.cleared ? 'כל הכבוד!' : 'ממשיכים להתאמן'}</h2>
      <p class="rs-sub">ניקית ${r.cleared} ${r.cleared === 1 ? 'טעות' : 'טעויות'} מהרשימה. ${left ? `נשארו עוד ${left} לתרגול.` : 'הרשימה ריקה!'}</p>
      <div class="rs-grid"><div><b>${r.score}</b><span>נקודות</span></div><div><b>${acc}%</b><span>דיוק</span></div><div><b>${r.best}</b><span>רצף שיא</span></div></div>
      <div class="rs-btns">${left ? `<button class="btn" data-r="practice">${ic('redo')}עוד סבב</button>` : '<span></span>'}<button class="btn primary" data-r="home">למפה</button></div>`;
    save(); setTimeout(() => sfx('win'), 150);
  } else if (passed) {
    stars = Math.max(1, 3 - r.miss);
    const id = r.node.id, prev = P.done[id];
    P.done[id] = { stars: Math.max(stars, prev ? prev.stars : 0), best: Math.max(r.score, prev ? prev.best : 0) };
    nextIdx = r.idx + 1 < NODES.length ? r.idx + 1 : -1;
    if (!prev && nextIdx >= 0) unlockedName = NODES[nextIdx].name;
    finale = !prev && nextIdx === -1;
    save();
    const title = finale ? 'סיימת את כל המסע!' : k === 'boss' ? 'עברת את המבחן!' : stars === 3 ? 'מושלם!' : 'השלב הושלם!';
    const sub = stars === 3 ? 'בלי אף טעות. ככה עושים את זה.' : `${r.miss} ${r.miss === 1 ? 'טעות' : 'טעויות'}. אפשר לחזור ולנסות לשלושה כוכבים.`;
    html = `<div class="rs-stars">${[0, 1, 2].map(s => `<span class="bigstar ${s === 1 ? 'mid' : ''}">${ic('star')}${s < stars ? ic('star', 'on').replace('<svg', `<svg style="--d:${0.25 + s * 0.3}s"`) : ''}</span>`).join('')}</div>
      <h2>${title}</h2><p class="rs-sub">${sub}</p>
      <div class="rs-grid"><div><b>${r.score}</b><span>נקודות</span></div><div><b>${acc}%</b><span>דיוק</span></div><div><b>${r.best}</b><span>רצף שיא</span></div></div>
      ${unlockedName ? `<div class="rs-unlock">${ic('unlock')}נפתח: ${esc(unlockedName)}</div>` : ''}
      ${wrongList(r.wrong)}
      <div class="rs-btns"><button class="btn" data-r="again">${ic('redo')}שוב</button><button class="btn primary" data-r="${nextIdx >= 0 ? 'next' : 'home'}">${nextIdx >= 0 ? 'לשלב הבא' : 'למפה'}</button></div>`;
    sfx('win');
    for (let s = 0; s < stars; s++) setTimeout(() => sfx('star', s), 380 + s * 300);
    setTimeout(() => FX.rain(finale ? 260 : stars * 55), 200);
  } else {
    html = `<div class="stamp">נפסלת!</div><div class="rs-mascot sad">${PENCIL}</div>
      <h2>נגמרו הלבבות</h2><p class="rs-sub">טעויות הן חלק מהלמידה. עבור על ההסברים ונסה שוב:</p>
      ${wrongList(r.wrong)}
      <div class="rs-btns three"><button class="btn" data-r="home">למפה</button>${k === 'level' ? `<button class="btn" data-r="lesson">${ic('book')}לשיעור</button>` : '<button class="btn" data-r="practice">תרגול טעויות</button>'}<button class="btn bad big" data-r="again">${ic('redo')}נסה שוב</button></div>`;
    save(); sfx('stamp'); setTimeout(() => sfx('lose'), 250); buzz([120, 60, 160]);
  }
  $('#resultBody').innerHTML = html;
  $('#resultBody').onclick = e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    const act = b.dataset.r;
    closeModal('result');
    if (act === 'again') startRun(k, r.idx);
    else if (act === 'practice') startPractice();
    else if (act === 'lesson') openLesson(r.idx);
    else if (act === 'next') { goHome(); setTimeout(() => openSheet(nextIdx), 420); }
    else goHome();
  };
  openModal('result');
  $('#progFill').style.width = passed ? '100%' : $('#progFill').style.width;
}
function wrongList(list) {
  if (!list.length) return '';
  return `<h3 class="wl-h">כדאי לזכור</h3><ul class="wlist">${list.map(q => `<li><p class="w-en">${answerOf(q).html}</p><p class="w-x">${heT(q.x)}</p></li>`).join('')}</ul>`;
}
function startPractice() {
  if (!P.mistakes.length) { toast('אין טעויות לתרגול. כל הכבוד!'); return; }
  startRun('practice', null);
}
$('#btnMistakes').onclick = () => { sfx('tap'); startPractice(); };

/* ---------- settings ---------- */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; $('#btnInstall').hidden = false; });
$('#btnInstall').onclick = async () => { if (!installEvt) return; installEvt.prompt(); try { await installEvt.userChoice; } catch (e) { /* dismissed */ } installEvt = null; $('#btnInstall').hidden = true; };
$('#btnSettings').onclick = () => { $('#optSound').checked = P.sound; $('#optUnlock').checked = P.unlockAll; openModal('settings'); };
$('#optSound').onchange = e => { P.sound = e.target.checked; save(); sfx('ok'); };
$('#optUnlock').onchange = e => { P.unlockAll = e.target.checked; save(); renderMap(); layoutMap(); };
$('#btnReset').onclick = () => {
  closeModal('settings');
  dialog('לאפס הכל?', 'כל הכוכבים, השלבים שנפתחו ורשימת הטעויות יימחקו.', 'כן, לאפס', 'ביטול').then(yes => {
    if (!yes) return;
    const sound = P.sound; P = fresh(); P.sound = sound; save(); lastCur = null;
    goHome(); toast('ההתקדמות אופסה');
  });
};

/* ---------- start ---------- */
function start(hot) {
  load(hot);
  renderStats(); renderMap(); layoutMap();
  requestAnimationFrame(() => scrollToCurrent(false));
  const H = window.claude && window.claude.hot;
  if (H && H.snapshot) try { H.snapshot(() => P); } catch (e) { /* not in artifact viewer */ }
}
const HOT = window.claude && window.claude.hot;
if (HOT && HOT.ready) HOT.ready(start); else start((HOT && HOT.data) || {});

if ('serviceWorker' in navigator && location.protocol === 'https:' && !inFrame) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
}
