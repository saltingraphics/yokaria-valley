// Gravações reais por cima do som feito por código. Se um arquivo não chegar, o som de antes continua tocando.
import { LITE } from './device.js'; import { FITA as FITA0 } from './reaisdados.js'; import { FITA_CLASSES } from './reaisclasses.js';
const FITA = { ...FITA0, ...FITA_CLASSES, relogio_sino: [0, 1, 2, 3, 4, 5].map(i => [i + .02, .95]) };
let A = null, amb = null; const REAL = {}, pede = {}, url = n => new URL('../som/' + n.replace(/_/g, '-') + '.mp3', import.meta.url);
const busca = async n => { const r = await fetch(url(n)); if (!r.ok) throw Error(n + ' ' + r.status); return A.decodeAudioData(await r.arrayBuffer()); };
// Corta cada variação. O MP3 pode empurrar o começo alguns milissegundos: procura a batida em volta do ponto marcado
function corta(b, L, nome) { const sr = b.sampleRate, l = b.getChannelData(0), d = b.getChannelData(1); return L.map(([t, n]) => { let i = Math.max(0, (t - .03) * sr | 0); const fim = i + sr * .09; while (i < fim && Math.abs(l[i]) + Math.abs(d[i]) < .004) i++; const q = Math.min(l.length - i, n * sr | 0), o = A.createBuffer(2, Math.max(1, q), sr); o.nome = nome; for (const [c, x] of [[0, l], [1, d]]) { const y = x.slice(i, i + q), f = Math.min(200, q); for (let j = 0; j < f; j++) y[q - 1 - j] *= j / f; o.copyToChannel(y, c); } return o; }); }
export const real = k => { if (!A || !FITA[k]) return null; if (REAL[k]) return REAL[k]; if (!pede[k]) pede[k] = busca(k).then(b => { REAL[k] = corta(b, FITA[k], k); }).catch(() => { }); return null; };
export function liga(a, saida) { A = a; amb = saida; const L = ['passo_grama', 'corre_grama', 'casco_grama', 'casco_macio', 'passo_pedra', 'casco_pedra', 'espada_1', 'espada_2', 'espada_3', 'espada_leve', 'bufada']; let i = 0; const vai = () => { if (i < L.length) { real(L[i++]); setTimeout(vai, 120); } }; setTimeout(vai, 400); }
// ---------- que gravação serve para cada chão ----------
export const PISA = { grama: 'passo_grama', pedra: 'passo_pedra', madeira: 'passo_madeira', areia: 'passo_areia', cinza: 'passo_areia', neve: 'passo_neve', agua: 'passo_agua' };
export const CASCO = { grama: 'casco_grama', pedra: 'casco_pedra', madeira: 'casco_ponte', areia: 'casco_macio', cinza: 'casco_macio', neve: 'casco_neve', agua: 'casco_agua' };
// ---------- natureza: gravações longas que emendam, subindo e descendo conforme o lugar ----------
const N = {}, tem = new Set(); let dia = 0, desde = 0; const AVES = [['passaros', .7], ['mata_manha', .8], ['amanhecer', .75]];
export const natural = k => tem.has(k); // as partes sintéticas se calam quando a gravação já está tocando
function fundo(k, v, t, o) {
  let c = N[k]; if (!c) { if (!v) return 0; c = N[k] = { g: null, s: null, v: 0, fim: 0 }; busca('fundo_' + k).then(b => { c.b = b; }).catch(() => { c.erro = t; }); } if (c.erro !== undefined) { if (t - c.erro > 60) delete N[k]; return 0; } if (!c.b) return 0; const agua = k === 'riacho' || k === 'ondas';
  if (v && !c.s) { c.g = A.createGain(); c.g.gain.value = 0; c.f = A.createBiquadFilter(); c.f.type = 'lowpass'; c.f.frequency.value = agua ? 1500 : 18000; c.p = A.createStereoPanner ? A.createStereoPanner() : null; c.s = A.createBufferSource(); c.s.buffer = c.b; c.s.loop = true; c.s.loopStart = .03; c.s.loopEnd = c.b.duration - .03; c.s.connect(c.f); c.f.connect(c.g); if (c.p) { c.g.connect(c.p); c.p.connect(amb); } else c.g.connect(amb); c.s.start(0, .03 + Math.random() * (c.b.duration - 1)); }
  if (c.s) { c.g.gain.setTargetAtTime(v, A.currentTime, agua ? .5 : 1.4); if (agua && c.p) { c.p.pan.setTargetAtTime(o.lado || 0, A.currentTime, .3); c.f.frequency.setTargetAtTime(900 + 15000 * Math.pow(o.perto ?? 1, 1.5), A.currentTime, .4); } if (v) c.fim = t; else if (t - c.fim > 25) { c.s.stop(); c.s.disconnect(); c.g.disconnect(); delete N[k]; return 0; } } return v; // sem uso por 25 s, sai da memória
}
// ---------- bichos com lugar no mapa: um trecho da gravação cantando num ponto fixo; passando por ele, o canto troca de lado e fica para trás ----------
const BICHO = []; let proximo = 0;
function trecho(b, dur) { const l = b.getChannelData(0), sr = b.sampleRate; let m = [-1, 0]; for (let i = 0; i < 8; i++) { const t = Math.random() * Math.max(.1, b.duration - dur - .1), a = t * sr | 0; let s = 0; for (let j = 0; j < sr * .8; j += 7) { const d = (l[a + j + 2] || 0) - (l[a + j] || 0); s += d * d; } if (s > m[0]) m = [s, t]; } return m[1]; }
function onde(c, o, t, ja) { const dx = c.x - o.x, dz = c.z - o.z, d = Math.hypot(dx, dz), v = Math.pow(Math.max(0, 1 - d / 34), 1.5) * c.v, l = Math.max(-.85, Math.min(.85, (dx * Math.cos(o.yaw) - dz * Math.sin(o.yaw)) / 13)); if (ja) { c.g.gain.value = v; c.p.pan.value = l; } else { c.g.gain.setTargetAtTime(v, t, .12); c.p.pan.setTargetAtTime(l, t, .12); } }
function bichos(o, t) {
  if (!A.createStereoPanner || o.x === undefined) return; for (let i = BICHO.length; i--;) { const c = BICHO[i]; if (t > c.fim) { c.p.disconnect(); BICHO.splice(i, 1); } else onde(c, o, t); }
  if (t < proximo || BICHO.length >= (LITE ? 1 : 3)) return; const noite = (o.noite || 0) > (o.dia || 0), forca = Math.min(1, noite ? o.noite : o.dia || 0); proximo = t + (noite ? 1.5 : 1.2) + Math.random() * (noite ? 3 : 3.5) / Math.max(.3, forca); if (forca < .15 || noite && o.frio > .5) return;
  const L = (noite ? ['grilos'] : ['passaro_floresta', 'passaros', 'mata_manha', 'amanhecer']).map(k => N[k]?.b).filter(Boolean); if (!L.length) return; const b = L[Math.random() * L.length | 0], dur = 2.2 + Math.random() * 3, s = A.createBufferSource(), h = A.createBiquadFilter(), e = A.createGain(), a = Math.random() * 6.283, r = 6 + Math.random() * 13;
  const c = { x: o.x + Math.sin(a) * r, z: o.z + Math.cos(a) * r, v: (noite ? .9 : 1.5) * forca, g: A.createGain(), p: A.createStereoPanner(), fim: t + dur + .2 }; h.type = 'highpass'; h.frequency.value = noite ? 2200 : 1500; s.buffer = b; s.playbackRate.value = .94 + Math.random() * .14; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + .25); e.gain.setValueAtTime(1, t + dur - .7); e.gain.linearRampToValueAtTime(0, t + dur); s.connect(h); h.connect(e); e.connect(c.g); c.g.connect(c.p); c.p.connect(amb); onde(c, o, t, 1); s.start(t, trecho(b, dur + .5)); s.stop(t + dur + .05); BICHO.push(c);
}
export function natureza(o) {
  if (!A) return; const t = A.currentTime; if (t - desde > 150) { desde = t; dia = (dia + 1) % AVES.length; } const d = Math.min(1, o.dia || 0), mata = o.mata || 0, Q = {}, poe = (k, v) => { if (v > .02) Q[k] = v; };
  const [k, v] = AVES[dia]; poe('passaro_floresta', d * mata * .85); poe(k, d * (1 - mata) * v); if (!LITE) poe('pradaria', d * (1 - mata) * .5); if (!(o.frio > .5)) poe('grilos', Math.min(1, o.noite || 0) * .8); poe('riacho', Math.min(1.1, o.agua || 0) * 1.25); poe('ondas', Math.min(1.2, o.mar || 0) * 1.25);
  if (o.vem) { Q.ondas ??= 1e-4; Q.riacho ??= 1e-4; } // água chegando: já deixa a gravação pronta, ainda muda
  const toca = {}; for (const k of new Set([...Object.keys(N), ...Object.keys(Q)])) toca[k] = fundo(k, Q[k] || 0, t, o); bichos(o, t);
  tem.clear(); if (AVES.some(([k]) => toca[k]) || toca.passaro_floresta) tem.add('dia'); if (toca.grilos) tem.add('noite'); if (toca.riacho > .02) tem.add('agua'); if (toca.ondas > .02) tem.add('mar');
}
export const estadoReal = () => ({ prontos: Object.keys(REAL), fundos: Object.fromEntries(Object.entries(N).map(([k, c]) => [k, c.g ? +c.g.gain.value.toFixed(3) : null])), naturais: [...tem], bichos: BICHO.map(c => [+c.p.pan.value.toFixed(2), +c.g.gain.value.toFixed(2)]), lado: N.riacho?.p?.pan.value ?? N.ondas?.p?.pan.value });
// ---------- o relógio do Vésper (gravações do Saltin) ----------
// O tique-taque bate de um em um segundo: a volta de 8 s emenda sem ninguém notar. As pancadas saem do segundo arquivo.
let RL = null; export function relogio(v, ritmo = 1) {
  if (!A) return; if (!RL) { if (v < .01) return; RL = { g: null }; real('relogio_sino'); busca('relogio_tique').then(b => { RL.b = b; }).catch(() => { }); return; } if (!RL.b) return;
  if (v > .01 && !RL.s) { RL.g = A.createGain(); RL.g.gain.value = 0; RL.s = A.createBufferSource(); RL.s.buffer = RL.b; RL.s.loop = true; RL.s.loopStart = .6; RL.s.loopEnd = 8.6; RL.s.connect(RL.g); RL.g.connect(amb); RL.s.start(0, .6); RL.fim = 0; }
  if (RL.s) { RL.g.gain.setTargetAtTime(v * 1.1, A.currentTime, .25); RL.s.playbackRate.setTargetAtTime(ritmo, A.currentTime, .6); if (v > .01) RL.fim = A.currentTime; else if (A.currentTime - RL.fim > 6) { RL.s.stop(); RL.s.disconnect(); RL.g.disconnect(); RL.s = null; } }
}
let ult = -1; export function badalada(v = 1, tom = 1) { const L = real('relogio_sino'); if (!A || !L || v < .02) return; let i = Math.random() * L.length | 0; if (i === ult) i = (i + 1) % L.length; ult = i; const s = A.createBufferSource(), g = A.createGain(); s.buffer = L[i]; s.playbackRate.value = tom; g.gain.value = v * 1.3; s.connect(g); g.connect(amb); s.start(); s.onended = () => g.disconnect(); }
export const estadoRelogio = () => ({ tocando: !!(RL && RL.s), v: RL && RL.g ? +RL.g.gain.value.toFixed(3) : 0, sino: !!REAL.relogio_sino });
