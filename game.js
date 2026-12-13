// Dino Math Battle: ten bosses, three problems each. Problems, lessons, battle scene and screens.
(function () {
'use strict';
const $ = id => document.getElementById(id), rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pick = l => l[rnd(0, l.length - 1)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

// ---------- Things to count ----------
const K = 'stroke="#1b1410" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const ITEMS = {
  egg: { one: 'egg', many: 'eggs', svg: `<path d="M20 3C11 3 6 15 6 23a14 14 0 0 0 28 0C34 15 29 3 20 3z" fill="#fffaf0" ${K}/><g fill="#4fae7a"><circle cx="15" cy="14" r="2.6"/><circle cx="25" cy="18" r="3.4"/><circle cx="14" cy="25" r="3.2"/><circle cx="24" cy="29" r="2.4"/></g>` },
  leaf: { one: 'leaf', many: 'leaves', svg: `<path d="M5 35C2 14 16 3 36 4c1 20-9 33-28 28" fill="#58b548" ${K}/><path d="M5 35Q14 20 28 12M13 24l-1-9M19 18l0-8M16 21l10 1M22 16l9 0" fill="none" stroke="#1f5a22" stroke-width="2.2" stroke-linecap="round"/>` },
  meat: { one: 'piece of meat', many: 'pieces of meat', svg: `<path d="M24 24l7 7" stroke="#1b1410" stroke-width="9" stroke-linecap="round"/><g fill="#fff8e6" ${K}><circle cx="34" cy="30" r="3.6"/><circle cx="30" cy="34" r="3.6"/></g><path d="M24 24l7 7" stroke="#fff8e6" stroke-width="5"/><ellipse cx="16" cy="16" rx="14" ry="12" transform="rotate(45 16 16)" fill="#c8452f" ${K}/><path d="M8 14q2-6 8-7" fill="none" stroke="#ffb09a" stroke-width="3.4" stroke-linecap="round"/>` },
  fossil: { one: 'fossil', many: 'fossils', svg: `<circle cx="20" cy="20" r="16.5" fill="#d9a766" ${K}/><path d="M36 22a14 14 0 0 1-27-2 11 11 0 0 1 21-3 8 8 0 0 1-15 4 5 5 0 0 1 9-2" fill="none" stroke="#6b4218" stroke-width="2.6" stroke-linecap="round"/>` },
  bone: { one: 'bone', many: 'bones', svg: `<g transform="rotate(45 20 20)"><g fill="#fff8e6" ${K}><circle cx="5" cy="15.5" r="5"/><circle cx="5" cy="24.5" r="5"/><circle cx="35" cy="15.5" r="5"/><circle cx="35" cy="24.5" r="5"/><path d="M7 15.5h26v9H7z"/></g><path d="M4 17h32v6H4z" fill="#fff8e6"/></g>` },
  fish: { one: 'fish', many: 'fish', svg: `<path d="M27 20l10-9v18z" fill="#ff8a3c" ${K}/><path d="M3 20Q15 5 30 20 15 35 3 20z" fill="#ffb347" ${K}/><path d="M17 14q5 6 0 12" fill="none" stroke="#c4601c" stroke-width="2.4"/><circle cx="10" cy="18" r="2.4" fill="#1b1410"/>` },
  tooth: { one: 'tooth', many: 'teeth', svg: `<path d="M8 8h22c3 14-4 24-18 29 4-9 2-17-4-29z" fill="#fffaf0" ${K}/><path d="M7 3h24v10q-11 4-24 0z" fill="#b98a55" ${K}/>` },
};
const some = (n, k) => n + ' ' + (n === 1 ? ITEMS[k].one : ITEMS[k].many);

// ---------- Problems ----------
const add = (lo, hi, min) => { const t = rnd(lo, hi), m = min || 1, a = rnd(Math.max(m, t - 10), Math.min(10, t - m)); return { type: 'add', a, b: t - a, ans: t }; };
const take = (lo, hi, min) => { const a = rnd(lo, hi), m = min || 1, b = rnd(Math.max(m, a - 10), Math.min(9, a - 1)); return { type: 'sub', a, b, ans: a - b }; };
const miss = (lo, hi) => { const t = rnd(lo, hi), a = rnd(Math.max(1, t - 6), t - 1); return { type: 'miss', a, t, ans: t - a }; };
const trio = base => { const a = rnd(1, base - 1), c = rnd(1, base === 10 ? 7 : 5); return { type: 'tri', a, b: base - a, c, ans: base + c }; };
const LEVELS = [
  { sp: 'compy', name: 'Compsognathus', nick: 'Compy', item: 'egg', arena: 'jungle', skill: 'Adding to 5', fact: 'Compsognathus was tiny! It was only about as big as a chicken.', make: () => add(2, 5) },
  { sp: 'pachy', name: 'Pachycephalosaurus', nick: 'Pachy', item: 'leaf', arena: 'desert', skill: 'Adding to 10', fact: 'The bone on top of its head was about 9 inches thick. What a helmet!', make: () => add(6, 10) },
  { sp: 'veloci', name: 'Velociraptor', nick: 'Raptor', item: 'meat', arena: 'night', skill: 'Taking away from 6', fact: 'Velociraptor had feathers, and it was about as big as a turkey.', make: () => take(3, 6) },
  { sp: 'dilo', name: 'Dilophosaurus', nick: 'Dilo', item: 'fossil', arena: 'swamp', skill: 'Taking away from 10', fact: 'Its name means two-crested lizard, because it had two crests on its head.', make: () => take(6, 10) },
  { sp: 'carno', name: 'Carnotaurus', nick: 'Carno', item: 'bone', arena: 'volcano', skill: 'Add or take away', fact: 'Carnotaurus means meat-eating bull. It had a horn above each eye!', make: i => [add(6, 10, 2), take(6, 10, 2), pick([add, take])(7, 10, 2)][i] },
  { sp: 'bary', name: 'Baryonyx', nick: 'Bary', item: 'fish', arena: 'jungle', skill: 'Find the missing number', fact: 'Baryonyx means heavy claw. Scientists found fish scales in its belly!', make: i => i ? miss(10, 10) : miss(5, 8) },
  { sp: 'allo', name: 'Allosaurus', nick: 'Allo', item: 'tooth', arena: 'desert', skill: 'Bigger adding', fact: 'When Allosaurus lost a tooth, a new one grew in. That happened its whole life!', make: (i, cap) => cap > 10 ? add(11, 16, 2) : add(7, 10, 2) },
  { sp: 'giga', name: 'Giganotosaurus', nick: 'Giga', item: 'meat', arena: 'volcano', skill: 'Bigger taking away', fact: 'Giganotosaurus lived in South America. It was one of the biggest meat eaters ever.', make: (i, cap) => cap > 10 ? take(11, 16, 2) : take(7, 10, 2) },
  { sp: 'spino', name: 'Spinosaurus', nick: 'Spino', item: 'fish', arena: 'swamp', skill: 'Adding three numbers', fact: 'The tallest bones in its sail were over 5 feet tall, and it loved to eat fish.', make: (i, cap) => i < 2 ? trio(cap > 10 ? 10 : 5) : cap > 10 ? take(11, 18, 3) : take(8, 10, 3) },
  { sp: 'rex', name: 'Tyrannosaurus Rex', nick: 'T. rex', item: ['egg', 'bone', 'meat'], arena: 'night', skill: 'The final boss!', fact: 'Tyrannosaurus rex means tyrant lizard king. Its biggest teeth were as long as a banana!', make: (i, cap) => cap > 10 ? [add(13, 19, 4), miss(10, 10), take(13, 18, 4)][i] : [add(8, 10, 2), miss(8, 10), take(8, 10, 3)][i] },
];
const BUDS = [['finn', 'Finn'], ['zip', 'Zip'], ['hook', 'Hook'], ['chomp', 'Chomp']], isBud = sp => BUDS.some(b => b[0] === sp);

// ---------- Saved progress ----------
let save = { won: 0, bud: 'finn', cap: 20, snd: true };
try { save = Object.assign(save, JSON.parse(localStorage.getItem('dino-math') || '{}')); } catch (e) {}
if (!isBud(save.bud)) save.bud = 'finn';
save.won = Math.max(0, Math.min(10, save.won | 0));
const keep = () => { try { localStorage.setItem('dino-math', JSON.stringify(save)); } catch (e) {} };
const buddy = () => BUDS.find(b => b[0] === save.bud)[1];

// ---------- Voice ----------
const SAY = [[/T\. rex/g, 'Tee Rex'], [/\bPachy\b/g, 'Packy'], [/\bBary\b/g, 'Barry'], [/\bDilo\b/g, 'Dye-low'], [/\bGiga\b/g, 'Gigga'], [/\bSpino\b/g, 'Spy-no']];
const synth = window.speechSynthesis;
let voice = null, live = null;                   // live keeps the utterance from being garbage collected
function findVoice() { const l = synth ? synth.getVoices().filter(v => /^en[-_]US/i.test(v.lang)) : []; voice = l.find(v => /Samantha|Aria|Jenny|Google US/i.test(v.name)) || l[0] || null; }
if (synth) { findVoice(); if (synth.addEventListener) synth.addEventListener('voiceschanged', findVoice); }
function hush() { live = null; if (synth) synth.cancel(); }
// Reads text aloud. Resolves when done, or after a fair reading time if there is no voice.
function say(text, quick) {
  const least = quick ? 560 : 900 + text.length * 50;
  if (!save.snd || !synth) return new Promise(r => setTimeout(r, least));
  hush();
  return new Promise(done => {
    const t0 = performance.now(), limit = setTimeout(() => end(), quick ? 1200 : 2500 + text.length * 95);
    const end = () => { clearTimeout(limit); done(); }, after = ms => setTimeout(end, Math.max(0, ms - (performance.now() - t0)));
    const u = new SpeechSynthesisUtterance(SAY.reduce((s, [a, b]) => s.replace(a, b), text));
    u.lang = 'en-US'; if (voice) u.voice = voice; u.rate = quick ? 1.05 : .92; u.pitch = 1.1;
    u.onend = () => after(560); u.onerror = () => after(least);
    live = u; synth.speak(u);
  });
}
function sound() { SND.mute(!save.snd); if (!save.snd) hush(); document.querySelectorAll('.snd').forEach(b => { b.textContent = save.snd ? 'Sound on' : 'Sound off'; }); }

// ---------- Drawing ----------
function fit(cv) { const d = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight, W = Math.round(w * d), H = Math.round(h * d); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); return [c, w, h]; }
function portrait(cv, sp, dark) {
  cv.width = 390; cv.height = 270; const c = cv.getContext('2d'), p = ART.rest(), k = isBud(sp) ? 1.2 : 1, s = k * 390 / 640 / ART.DINOS[sp].scale; p.jaw = .5;
  c.save(); c.translate(390 * (k > 1 ? .46 : .52), 252); c.scale(s, s); ART.dino(c, sp, p, .6, 1, {}); c.restore();
  if (dark) { c.globalCompositeOperation = 'source-in'; c.fillStyle = '#274a40'; c.fillRect(0, 0, 390, 270); }
}
const actor = (sp, id) => ({ sp, id, act: '', at: 0, dur: 0, vx: 0, vz: 0, pose: ART.rest(), ph: 0, off: 0 });
let boss = null, bud = null, arena = 'jungle', bits = [], shake = 0, last = 0, clock = 0;
function act(f, a, dur) { f.act = a; f.at = 0; f.dur = dur; }
function step(f, dt) {
  f.at += dt; if (f.at >= f.dur && f.act !== 'ko') { f.act = ''; f.dur = 0; }
  const q = ART.target(f, clock), e = 1 - Math.exp(-(q.k || 9) * dt); for (const n in f.pose) f.pose[n] += (q[n] - f.pose[n]) * e;
  f.ph += f.pose.amp * dt * 10;
}
function burst(n) { for (let i = 0; i < (calm ? 6 : n); i++) { const g = Math.random() * 7, v = 120 + Math.random() * 320; bits.push({ x: -430, y: -150, vx: Math.cos(g) * v, vy: Math.sin(g) * v - 200, t: .9, r: 5 + Math.random() * 8, c: pick(['#ffcf33', '#fff3d9', '#ff7a1c', '#62d13b', '#39b7c9']) }); } }
let demoL = actor('finn', 1), demoR = actor('rex', 2), width = 800, strike = null;
function paint() {
  const [c, w, h] = fit($('cv')); if (!w || !h) return;
  const s = Math.min(h / 350, w / 800), gy = h - 34 * s; width = w / s;
  ART.backdrop(c, arena, { x: 850, zoom: Math.max(.45, s), gy: gy - 10 * s }, w, h);
  c.save(); if (shake > 0 && !calm) c.translate((Math.random() - .5) * shake * 14, (Math.random() - .5) * shake * 10);
  c.translate(0, gy); c.scale(s, s);
  for (const [f, x, d] of [[boss, width - 265 + boss.off, -1], [bud, 165 + bud.off, 1]]) { c.save(); c.translate(x, 0); c.fillStyle = 'rgba(0,0,0,.28)'; c.beginPath(); c.ellipse(0, 2, 150 * ART.DINOS[f.sp].scale, 13, 0, 0, 7); c.fill(); c.scale(d, 1); ART.dino(c, f.sp, f.pose, f.ph, clock + f.id, {}); c.restore(); }
  for (const b of bits) { c.globalAlpha = Math.min(1, b.t * 2); c.fillStyle = b.c; c.beginPath(); c.arc(width + b.x, b.y, b.r, 0, 7); c.fill(); }
  c.restore();
}
function frame(now) {
  requestAnimationFrame(frame);
  const real = Math.min(.5, Math.max(0, (now - last) / 1000)), dt = Math.min(.05, real); last = now; clock += dt; shake = Math.max(0, shake - dt * 2);
  bits = bits.filter(b => { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 700 * dt; return b.t > 0; });
  if (!$('title').hidden) {
    demoL.sp = save.bud; if (!demoR.act && Math.random() < dt * .3) act(demoR, 'roar', 1.6); if (!demoL.act && Math.random() < dt * .3) act(demoL, 'taunt', 1.4);
    step(demoL, dt); step(demoR, dt);
    const [c, w, h] = fit($('scene')), gy = document.querySelector('.dock').offsetTop - 8, room = gy - $('title').querySelector('h1').offsetTop - $('title').querySelector('h1').offsetHeight, s = Math.max(.2, Math.min(w / 900, (room + 40) / 330));
    ART.backdrop(c, 'jungle', { x: 850, zoom: Math.max(.6, s), gy: gy - 30 * s }, w, h);
    for (const [f, x, d, k] of [[demoR, w / 2 + 210 * s, -1, 1.05], [demoL, w / 2 - 270 * s, 1, 1.2]]) { c.save(); c.translate(x, gy + 6); c.scale(d * s * k, s * k); ART.dino(c, f.sp, f.pose, f.ph, clock, {}); c.restore(); }
  } else if (!$('battle').hidden && boss) {
    if (boss.vx) { boss.off = Math.max(0, boss.off - real * 520); if (!boss.off) boss.vx = 0; }
    if (strike) {                                 // the buddy runs in, hits, and runs home
      strike.t += real; const u = strike.t / 1.15, far = Math.max(60, width - 690);
      bud.off = far * (u < .4 ? u / .4 : u < .6 ? 1 : Math.max(0, (1 - u) / .4)); bud.vx = u < .4 || u > .6 ? 220 : 0;
      if (!strike.hit && u > .42) { strike.hit = true; act(boss, strike.ko ? 'ko' : 'hurt', strike.ko ? 3 : .7); SND.hit(strike.kind); SND.yelp(boss.sp); if (strike.ko) SND.boom(); shake = .6; burst(strike.ko ? 50 : 22); }
      if (u >= 1) { strike = null; bud.off = 0; bud.vx = 0; }
    }
    step(boss, dt); step(bud, dt); paint();
  }
}

// ---------- Battle ----------
let lv = 0, num = 0, prob = null, cells = [], misses = 0, busy = true, lesson = 0, taught = false, run = 0, seen = [], did = { n: 0, gone: 0 };
const level = () => LEVELS[lv], wait = ms => new Promise(r => setTimeout(r, ms));
function show(id) { for (const s of ['title', 'map', 'battle', 'win']) $(s).hidden = s !== id && !(id === 'win' && s === 'battle'); SND.music(id === 'title' || id === 'map'); $(id).scrollTop = 0; }
function big(t, ms) { $('big').textContent = t; clearTimeout(big.t); big.t = setTimeout(() => { $('big').textContent = ''; }, ms); }

async function fight(i) {
  stopLesson(); const me = ++run; lv = i; num = 0; seen = []; strike = null; bits = []; busy = true; prob = null; cells = [];
  arena = level().arena; boss = actor(level().sp, 3); bud = actor(save.bud, 1); if (!calm) { boss.off = 560; boss.vx = 200; }
  $('fname').textContent = level().name; health(); tell(''); for (const k of ['eq', 'tray', 'tip', 'ans']) $(k).textContent = ''; $('aid').style.visibility = 'hidden';
  show('battle'); big(level().name + '!', 2400);
  await wait(calm ? 300 : 1100); if (me !== run) return;
  act(boss, 'roar', 1.5); SND.roar(boss.sp); shake = .5; bud.scared = 1;
  await wait(1600); if (me !== run) return; bud.scared = 0; next();
}
function health() { $('hp').innerHTML = [0, 1, 2].map(i => `<i class="${i >= 3 - num ? 'x' : ''}"></i>`).join(''); $('hp').setAttribute('aria-label', (3 - num) + ' hits left'); }

function story(p) {
  const n = level().nick, m = ITEMS[p.item].many, y = buddy(), food = /egg|leaf|meat|fish/.test(p.item);
  if (p.type === 'add') return pick([`${n} has ${some(p.a, p.item)}. It finds ${p.b} more. How many ${m} now?`, `You find ${some(p.a, p.item)}. ${y} finds ${p.b} more. How many ${m} in all?`]);
  if (p.type === 'sub') return food ? pick([`There are ${some(p.a, p.item)}. ${n} eats ${p.b}. How many are left?`, `${n} has ${some(p.a, p.item)}. ${y} gobbles up ${p.b}. How many are left?`]) : `${n} has ${some(p.a, p.item)}. ${y} takes away ${p.b}. How many are left?`;
  if (p.type === 'miss') return `${n} wants ${some(p.t, p.item)}. It has ${p.a}. How many more does it need?`;
  return `You find ${some(p.a, p.item)}, then ${p.b}, then ${p.c} more. How many ${m} in all?`;
}
function equation(p, v) { const q = v === undefined ? '<em>?</em>' : `<em class="ok">${v}</em>`; return p.type === 'add' ? `${p.a} + ${p.b} = ${q}` : p.type === 'sub' ? `${p.a} − ${p.b} = ${q}` : p.type === 'miss' ? `${p.a} + ${q} = ${p.t}` : `${p.a} + ${p.b} + ${p.c} = ${q}`; }
function choices(p) {
  const s = new Set([p.ans]), near = [1, -1, 2, -2, 3, -3].map(d => [p.ans + d, Math.abs(d) + Math.random() * 1.6]).filter(n => n[0] >= 0).sort((a, b) => a[1] - b[1]);
  for (const [n] of near) if (s.size < 4) s.add(n); return [...s].sort((a, b) => a - b);
}
function next() {
  const it = level().item; let p, tries = 0;
  do { p = level().make(num, save.cap); p.key = equation(p); } while (seen.includes(p.key) && ++tries < 30);
  seen.push(p.key); p.item = Array.isArray(it) ? it[num] : it; p.text = story(p); prob = p; misses = 0; busy = false;
  $('aid').style.visibility = ''; $('eq').innerHTML = equation(p);
  $('ans').className = ''; $('ans').innerHTML = choices(p).map(n => `<button data-n="${n}">${n}</button>`).join('');
  things(); tell(p.text); say(p.text);
}
function tell(t) { $('story').textContent = t; }

// ---------- The tray of things to tap ----------
// Each frame is a list of cells: g = colour group, st = on | gone | hole | pad, n = its counting label.
const many = (n, g, st) => Array.from({ length: n }, () => ({ g, st: st || 'on' }));
function things() {
  const p = prob; did = { n: 0, gone: 0 }; taught = false;
  if (p.type === 'add') cells = [many(p.a, 'a'), many(p.b, 'b')];
  else if (p.type === 'tri') cells = [many(p.a, 'a'), many(p.b, 'b'), many(p.c, 'c')];
  else if (p.type === 'sub') cells = (p.a > 10 ? [10, p.a - 10] : [p.a]).map(n => many(n, 'a'));
  else cells = [many(p.a, 'a').concat(many(p.ans, 'b', 'hole'))];
  drawTray(); tip();
}
function tipButton(text, go) { const b = document.createElement('button'); b.textContent = text; b.onclick = go; $('tip').append(b); }
function tip() {
  const p = prob, m = ITEMS[p.item].many; let t;
  if (p.type === 'sub') t = did.gone < p.b ? (did.gone ? `${did.gone} gone. Take away ${p.b - did.gone} more.` : `Tap ${p.b} to take away.`) : did.n ? `You counted ${did.n}.` : 'Now count what is left.';
  else if (p.type === 'miss') t = did.n ? `You added ${did.n}.` : `Tap the empty spots to add ${m}.`;
  else t = did.n ? `You counted ${did.n}.` : `Tap the ${m} to count them.`;
  $('tip').textContent = t; if (did.n || did.gone) tipButton('Start over', things);
}
function drawTray(hit) {
  const tray = $('tray'), W = tray.clientWidth - 8, H = tray.clientHeight - 2, svg = ITEMS[prob.item].svg, plus = prob.type === 'add' || prob.type === 'tri';
  const cols = cells.map(f => Math.min(5, f.length)), rows = cells.map(f => Math.ceil(f.length / 5)), sum = l => l.reduce((a, b) => a + b, 0), R = Math.max(...rows);
  const side = Math.min((W - (cells.length - 1) * (plus ? 42 : 12) - sum(cols) * 4 - cells.length * 14) / sum(cols), (H - 14 - 4 * R) / R);
  const pile = Math.min((W - 34) / Math.max(...cols), (H - cells.length * 18 - sum(rows) * 4) / sum(rows)), col = pile > side && !plus;
  const s = Math.floor(Math.max(16, Math.min(76, col ? pile : side)));
  tray.className = col ? 'col' : ''; tray.style.setProperty('--s', s + 'px');
  tray.innerHTML = cells.map((f, i) => (i && plus ? '<b>+</b>' : '') + `<div class="fr" style="grid-template-columns:repeat(${cols[i]},${s}px)">` + f.map((c, j) => `<button class="it ${c.g} ${c.st}${hit === c ? ' pop' : ''}" data-i="${i}" data-j="${j}" aria-label="${c.st === 'on' ? ITEMS[prob.item].one : c.st === 'gone' ? 'taken away' : 'empty spot'}${c.n ? ', number ' + c.n : ''}"${c.st === 'pad' ? ' disabled' : ''}>${c.st === 'on' || c.st === 'gone' ? `<svg viewBox="0 0 40 40" aria-hidden="true">${svg}</svg>` : ''}${c.n ? `<b>${c.n}</b>` : ''}</button>`).join('') + '</div>').join('');
}
function tap(c) {
  if (busy || lesson || taught) return; const p = prob;
  if (p.type === 'sub' && did.gone < p.b) { if (c.st !== 'on') return; c.st = 'gone'; SND.swing(); say(String(++did.gone), true); }
  else { if (c.n || c.st !== (p.type === 'miss' ? 'hole' : 'on')) return; c.st = 'on'; c.n = ++did.n; SND.pop(c.n); say(String(c.n), true); }
  drawTray(c); tip();
}

// ---------- Clue: a number line to hop along ----------
function clue() {
  stopLesson(); const p = prob; let from, hops, dir = 1, text;
  if (p.type === 'add') { from = Math.max(p.a, p.b); hops = Math.min(p.a, p.b); text = `Start at the bigger number, ${from}. Hop ahead ${hops}. Where do you land?`; if (p.a === p.b) text = text.replace('the bigger number, ', ''); }
  else if (p.type === 'sub') { from = p.a; hops = p.b; dir = -1; text = `Start at ${from}. Hop back ${hops}. Where do you land?`; }
  else if (p.type === 'miss') { from = p.a; hops = p.ans; text = `Start at ${from}. Count the hops to get to ${p.t}.`; }
  else { from = p.a + p.b; hops = p.c; text = `${p.a} and ${p.b} make ${from}. Start at ${from} and hop ahead ${hops}.`; }
  const to = from + dir * hops, lo = Math.max(0, Math.min(from, to) - 1), hi = Math.max(from, to) + 1, gap = Math.min(86, ($('tray').clientWidth - 50) / (hi - lo)), x = v => 25 + (v - lo) * gap;
  let s = `<line x1="${x(lo)}" x2="${x(hi)}" y1="84" y2="84" stroke="#fff3d9" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < hops; i++) { const a = x(from + dir * i), b = x(from + dir * (i + 1)); s += `<path d="M${a} 72Q${(a + b) / 2} 18 ${b} 72" fill="none" stroke="#ffcf33" stroke-width="4.5" stroke-linecap="round"/>`; }
  // Numbers past the start stay hidden on the landing spot, so the hopping still has to be done.
  for (let v = lo; v <= hi; v++) { const on = v === from || v === to, q = v === to && p.type !== 'miss'; s += `<circle cx="${x(v)}" cy="84" r="${on ? 11 : 6}" fill="${on ? '#ffcf33' : '#fff3d9'}" stroke="#1b1410" stroke-width="2.5"/><text x="${x(v)}" y="118"${on ? ' style="fill:#ffcf33;font-size:26px"' : ''}>${q ? '?' : v}</text>`; }
  $('tray').className = ''; $('tray').innerHTML = `<svg id="line" viewBox="0 14 ${gap * (hi - lo) + 50} 112" role="img" aria-label="Number line">${s}</svg>`;
  $('tip').textContent = ''; tipButton('Back to counting', () => { things(); tell(p.text); });
  tell(text); say(text);
}

// ---------- Teach me: a step by step lesson using the things in the tray ----------
let ticket = 0;
function stopLesson() { lesson = 0; $('bteach').querySelector('span').textContent = 'Teach me'; hush(); }
async function teach(intro) {
  stopLesson(); const p = prob, me = ++ticket, halt = {}; things(); lesson = me; taught = true; $('tip').textContent = ''; $('ans').className = ''; $('bteach').querySelector('span').textContent = 'Stop';
  const ok = () => { if (lesson !== me) throw halt; };
  const talk = async t => { tell(t); await say(t); ok(); };
  const count = async (list, from, gone) => { let n = from; for (const c of list) { n++; if (gone) { c.st = 'gone'; SND.swing(); } else { c.st = 'on'; c.n = n; SND.pop(n); } drawTray(c); await say(String(n), true); ok(); } };
  try {
    if (intro) await talk(intro);
    if (p.type === 'add' && p.ans <= 10) {
      await talk(`Adding means putting groups together. Here ${p.a === 1 ? 'is' : 'are'} ${p.a}, and here ${p.b === 1 ? 'is' : 'are'} ${p.b} more.`);
      await talk('Count them all with me!'); await count(cells[0].concat(cells[1]), 0);
      await talk('The last number we said tells how many in all.');
    } else if (p.type === 'add') {
      const hi = Math.max(p.a, p.b), lo = Math.min(p.a, p.b), need = 10 - hi; cells = [many(hi, 'a').concat(many(need, 'b', 'pad')), many(lo, 'b')]; drawTray();
      if (need) {
        await talk(`Here is a trick. Let's make a 10! This box has ${hi}. It needs ${need} more to be full.`);
        for (let i = 0; i < need; i++) { cells[1].pop(); const c = cells[0][hi + i]; c.st = 'on'; SND.pop(hi + i); drawTray(c); await say(String(i + 1), true); ok(); }
      }
      await talk(`The box is full. That is 10! There ${cells[1].length === 1 ? 'is' : 'are'} ${cells[1].length} more.`);
      await talk('Start at 10 and keep counting.'); await count(cells[1], 10);
    } else if (p.type === 'tri') {
      const base = p.a + p.b; await talk(`Three numbers! Let's put ${p.a} and ${p.b} together first.`);
      cells = [many(p.a, 'a').concat(many(p.b, 'b')), many(p.c, 'c')]; SND.pop(8); drawTray();
      await talk(`Look! ${p.a} and ${p.b} make ${base}.`); await talk(`Start at ${base} and count the rest.`); await count(cells[1], base);
    } else if (p.type === 'sub') {
      const all = cells.flat(), ones = p.a - 10; await talk(`Taking away means some are gone. We start with ${some(p.a, p.item)}.`);
      if (ones > 0 && p.b > ones) { await talk(`First take away ${ones}. That gets us down to 10.`); await count(all.slice(10).reverse(), 0, true); await talk(`We need to take away ${p.b} in all, so take ${p.b - ones} more.`); await count(all.slice(p.ans, 10).reverse(), ones, true); }
      else { await talk(`Take away ${p.b}.`); await count(all.slice(p.ans).reverse(), 0, true); }
      await talk('Now count what is left.'); await count(all.slice(0, p.ans), 0);
    } else {
      await talk(`It has ${p.a}, but it wants ${p.t}. The empty spots show what is missing.`); await talk('Fill the spots and count each new one.');
      await count(cells[0].slice(p.a), 0); await talk(`Now there are ${p.t}! How many new ones did we add?`);
    }
    $('ans').className = 'ask'; await talk('Now you tap the answer!');
    stopLesson(); tipButton('Start over', () => { things(); tell(p.text); });
  } catch (e) { if (e !== halt) throw e; }
}

const YAY = ['You got it!', 'Roar-some!', 'Dino-mite!', 'Great counting!', 'Chomp! Correct!', 'Super smart!'];
async function answer(btn) {
  if (busy) return; const me = run, p = prob; stopLesson();
  if (+btn.dataset.n !== p.ans) {
    btn.disabled = true; misses++; $('ans').className = ''; SND.oops(); act(boss, 'taunt', 1.4); SND.growl(boss.sp); bud.scared = 1; big('Good try!', 1300);
    setTimeout(() => { if (me === run) bud.scared = 0; }, 1300);
    busy = true; await wait(900); if (me !== run) return; busy = false;
    if (misses === 1) clue(); else teach("That's okay! Let's figure it out together.");
    return;
  }
  busy = true; num++; $('ans').className = ''; btn.classList.add('ok'); $('eq').innerHTML = equation(p, p.ans); $('aid').style.visibility = 'hidden'; $('tip').textContent = '';
  const y = pick(YAY), ko = num === 3; SND.right(); big(y, 1500); tell($('eq').textContent); say(y);
  strike = { t: 0, kind: ['claw', 'bite', 'tail'][num - 1], ko }; act(bud, strike.kind, 1);
  await wait(650); if (me !== run) return; health();
  await wait(1250); if (me !== run) return; if (!ko) { next(); return; }
  act(bud, 'win', 1.6); SND.roar(bud.sp); await wait(1500); if (me === run) victory();
}

function victory() {
  const L = level(), end = lv === 9, me = run; if (save.won < lv + 1) { save.won = lv + 1; keep(); } SND.fanfare();
  $('whead').textContent = end ? 'You are the Dino Math Champion!' : `You beat ${L.name}!`; $('wfact').textContent = L.fact;
  portrait($('wpic'), end ? save.bud : L.sp); $('wall').hidden = !end; $('wall').textContent = '';
  if (end) for (const l of LEVELS) { const c = document.createElement('canvas'); $('wall').append(c); portrait(c, l.sp); }
  $('wnext').textContent = end ? 'Play again' : `Next: ${LEVELS[lv + 1].name}`; show('win'); $('wnext').focus({ preventScroll: true });
  wait(1500).then(() => { if (me === run && !$('win').hidden) say($('whead').textContent + ' ' + L.fact); });
}

// ---------- Menus ----------
function map() {
  run++; stopLesson(); show('map'); $('mhead').textContent = save.won === 10 ? 'You beat them all! Pick any dino.' : 'Pick a dino to battle';
  $('cards').innerHTML = LEVELS.map((l, i) => `<button class="card ${i < save.won ? 'won' : i === save.won ? 'next' : ''}" data-l="${i}"${i <= save.won ? '' : ' disabled'}><canvas></canvas><u>${i < save.won ? '&#10003;' : i + 1}</u><b>${l.name}</b><i>${i <= save.won ? l.skill : 'Locked'}</i></button>`).join('');
  document.querySelectorAll('#cards canvas').forEach((c, i) => portrait(c, LEVELS[i].sp, i > save.won));
}
function menu() {
  document.querySelectorAll('#buds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === save.bud));
  document.querySelectorAll('[data-cap]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.cap === save.cap));
}
$('buds').innerHTML = BUDS.map(([id, n]) => `<button data-b="${id}"><canvas></canvas>${n}</button>`).join('');
document.querySelectorAll('#buds canvas').forEach((c, i) => portrait(c, BUDS[i][0]));
document.addEventListener('pointerdown', SND.unlock); document.addEventListener('click', SND.unlock);
$('buds').onclick = e => { const b = e.target.closest('button'); if (b) { save.bud = b.dataset.b; keep(); menu(); SND.yelp(save.bud); } };
document.querySelectorAll('[data-cap]').forEach(b => { b.onclick = () => { save.cap = +b.dataset.cap; keep(); menu(); SND.ui(); }; });
document.querySelectorAll('.snd').forEach(b => { b.onclick = () => { save.snd = !save.snd; keep(); sound(); }; });
$('play').onclick = () => { SND.ui(); map(); };
$('mback').onclick = () => show('title');
$('cards').onclick = e => { const b = e.target.closest('.card'); if (b && !b.disabled) fight(+b.dataset.l); };
$('bquit').onclick = $('wmap').onclick = map;
$('wnext').onclick = () => { if (lv === 9) map(); else fight(lv + 1); };
$('bsay').onclick = () => { if (prob && !busy && !lesson) say($('story').textContent); };
$('bclue').onclick = () => { if (!busy) clue(); };
$('bteach').onclick = () => { if (busy) return; if (lesson) { stopLesson(); things(); tell(prob.text); } else teach(); };
$('ans').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) answer(b); };
$('tray').onclick = e => { const b = e.target.closest('.it'), f = b && cells[+b.dataset.i]; if (f && f[+b.dataset.j]) tap(f[+b.dataset.j]); };
new ResizeObserver(() => { if (prob && !$('battle').hidden && $('tray').querySelector('.it')) drawTray(); }).observe($('panel'));
document.addEventListener('visibilitychange', () => { if (document.hidden && lesson) { stopLesson(); things(); tell(prob.text); } });
sound(); menu(); SND.music(true); requestAnimationFrame(frame);
window.DINO = { LEVELS, choices, get prob() { return prob; } };   // for testing
})();
