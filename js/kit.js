// shared pieces used by every scene
import { C, $, app, size, S, clamp, mix, soft, sleep, until, tween, to, upd, post, tick, run, show, image, plate, stick, view, button, play, unlock, fx, duck, voice, stopVoice, LEAD } from './film.js';
export const P = n => n.includes('/') ? n : 's1/' + n;
export const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, live = f => { upd.add(f); return () => upd.delete(f); }, hit = (m = .5) => { S.flash = m; to({ flash: 0 }, .5); };
export const gold = (e, t) => { e.textContent = ''; t.split(/(Hetvi)/).forEach(p => e.append(p === 'Hetvi' ? el('i', 'h', p) : p)); }, js = {}, json = async n => js[n + app.asp] ||= await fetch(`s1/n${n}_${app.asp}.json`).then(r => r.json());
export const L = (shot, ...ls) => ls.map(l => l && `n${shot}_${l}_${shot === 'alex' ? 'l' : app.asp}`), reset = () => Object.assign(S, { cx: .5, cy: .5, z: 1.03, ex: 1, lamp: .1, twinkle: 0, dust: .6, leak: 0, burn: 0, shake: 0, flash: 0, drift: .5, add: 0 });
export const box = $('scr'), cv = box.querySelector('canvas'), g = cv.getContext('2d'), no = box.querySelector('.no'), cap = box.querySelector('.cap'), inp = $('pw'), sub = $('sub');
export const place = () => { if (K.quad) stick(box, K.quad); };

// ── Alexandra: mouth follows the voice file, or the words if there is no voice yet ──
export const A = { on: false, m: 0, blink: 0, img: null }; let next = 2;
export const alex = async () => A.img ||= await Promise.all(['m0', 'm0.5', 'm1', 'm0blink'].map(l => image(`s1/nalex_${l}_l.webp`).then(b => createImageBitmap(b))));
export const weights = () => { const m = clamp(A.m), b = A.blink; return m < .5 ? [(1 - m * 2) * (1 - b), m * 2 * (1 - b), 0, b] : [0, (2 - m * 2) * (1 - b), (m * 2 - 1) * (1 - b), b]; };
live((dt, t) => { if (t > next) { next = t + 2.2 + Math.random() * 3; tween(.17, k => A.blink = Math.sin(k * Math.PI), k => k); } });
export const paint = () => { if (!A.img) return; const w = weights(), z = 1.05 + Math.sin(app.t * .5) * .012, W = 960 * z, H = 540 * z, x = (960 - W) / 2 + Math.sin(app.t * .7) * 5, y = (540 - H) * .4; let s = 0; for (let i = 0; i < 4; i++) if (w[i] > .01) { s += w[i]; g.globalAlpha = w[i] / s; g.drawImage(A.img[i], x, y, W, H); } g.globalAlpha = 1; };
export async function speak(line, put) { // put(text) shows it, put('') hides it
  put(line.t); const a = await voice(line.v); let end = false; if (a) a.done.then(() => end = true); const s = app.t, T = 1.0 + line.t.length * .058, syl = line.t.replace(/[^aeiouy ,.?]/gi, '').length; const stop = live((dt) => { let v = 0; if (a) v = a.level() * 2.6; else { const k = (app.t - s) / (T - .6), i = Math.floor(k * line.t.length), ch = line.t[i] || '.'; v = k < 1 && !/[,.?]/.test(ch) ? .28 + .55 * Math.abs(Math.sin(app.t * 11 + Math.sin(app.t * 5) * 2)) : 0; } A.m += (clamp(v) - A.m) * Math.min(1, dt * 18); });
  if (a) await until(() => end); else await sleep(T); await sleep(.45); stop(); A.m = 0; put(''); duck(.8); await sleep(.4); }
export async function speakTake(url, ls, put) { // one recording for the whole moment; the words change when she reaches them
  const a = await voice(url); if (!a) { for (const l of ls) await speak({ t: l.t }, put); return; } let end = false, i = -1; a.done.then(() => end = true); const s = app.t + LEAD; const stop = live(dt => { const t = app.t - s; while (i + 1 < ls.length && t >= ls[i + 1].at - .12) { put(ls[++i].t); } A.m += (clamp(a.level() * 2.6) - A.m) * Math.min(1, dt * 18); }); await until(() => end); await sleep(.35); stop(); A.m = 0; put(''); duck(.8); await sleep(.4); }
export const under = t => { if (t) gold(sub, t); sub.classList.toggle('on', !!t); };

// ── shots ───────────────────────────────────────────────────
export const K = { stop: () => {} }; export const cut = async (names, w, set = {}) => { await Promise.all(names.filter(Boolean).map(n => image(`${P(n)}.webp`))); K.stop(); await show(names.map(n => n && P(n)), w); reset(); Object.assign(S, set); };
export const screenLight = (i, lv, warm = 0) => { K.stop = live((dt, t) => { S.w[i] = lv * (1 + Math.sin(t * 31) * .02 + Math.sin(t * 7.3) * .035 + Math.sin(t * 2.1) * .04); }); const f = K.stop; K.stop = () => upd.delete(f) || f(); };
