// Forasteiros na tela: anda, para, conversa em dupla, vira para você e carrega lampião de noite. Também abre a conversa com escolhas e o caderno de segredos.
import * as THREE from 'three';
import { Kit, TM, OL, mesh } from './mats.js'; import { memo } from './rig.js'; import { H, solve } from './terrain.js'; import { LITE } from './device.js';
import { FORA, FORAK, DUPLAS, SEGREDO, SEGK, segN, onde, rota, ruaF, noiteF, fraseF, passoF, feito, feitos, pontosF, horaF, visita, agoraF } from './forasteiros.js'; import { BX, BZ, noBruma } from './bruma.js'; import { MATS } from './data.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, VE = 62, SOME = 84, MAX = LITE ? 5 : 12, P = new Map(), O = {};
let X = {}, sc = null, espera = 0, papoT = 4, dup = {}, luzP = 0;
export const liga = o => { X = o; sc = o.sc; }; export const limpa = () => { for (const k of [...P.keys()]) tira(k); };
const lampiao = () => memo('folamp', () => { const k = new Kit(); k.cyl(.02, .02, .3, '#5a4a3a', [0, .1, 0], undefined, 6); k.cyl(.09, .11, .05, '#6a563c', [0, -.06, 0], undefined, 8); k.cyl(.07, .07, .18, ['#ffb84a', '#ffe9a0'], [0, -.17, 0], undefined, 8); k.cyl(.1, .09, .05, '#6a563c', [0, -.28, 0], undefined, 8); return k.geo(); });
function tira(k) { const p = P.get(k); if (!p) return; sc.remove(p.o); p.h.dispose?.(); P.delete(k); }
// Onde ele aparece para mim: na estrada ou, se já virou amigo, passeando na minha ilha
function lugar(k, me, v, dia, chove, o) {
  if (noBruma(me.z)) { const q = visita(v, k); if (!q) return null; const t = agoraF() * .16 + k.length * 7, r = 3.2, f = S(t * .37 + k.length) > .3; o.x = BX + q[0] + S(f ? Math.floor(t) : t) * r; o.z = BZ + q[1] + K(f ? Math.floor(t) : t) * r; o.a = t + Math.PI / 2; o.v = f ? 0 : .5; o.papo = -1; }
  else { if (!ruaF(k, dia, chove)) return null; onde(k, undefined, o); }
  if (hyp(o.x - me.x, o.z - me.z) < SOME) solve(o, .35); return o;
}
export function tick(dt, me, net, Hero, fx, snd, bolhas) {
  const v = net.pv.v, dia = net.s.day, chove = net.s.wx, falando = X.UI.quemFala(); espera -= dt; luzP += dt;
  for (const k of FORAK) {
    const o = lugar(k, me, v, dia, chove, O), d = o ? hyp(o.x - me.x, o.z - me.z) : 1e9; let p = P.get(k);
    if (!p) { if (d > VE || espera > 0 || P.size >= MAX) continue; espera = .18; const F = FORA[k], h = new Hero(...F.c, 0, 'povo'), g = new THREE.Group(); g.add(h.g); sc.add(g); if (F.esc) h.g.scale.multiplyScalar(F.esc); p = { k, h, o: g, x: o.x, z: o.z, a: o.a, f: 0, frase: 5 + Math.random() * 8 }; p.luz = mesh(lampiao(), TM.glow || TM.base, OL.a, [.42, .72, .3]); g.add(p.luz); P.set(k, p); }
    if (d > SOME) { tira(k); continue; }
    // Perto de você ele para e olha; depois alcança o passo que devia ter dado
    const meu = falando === '@' + k, X0 = p.x, Z0 = p.z; const junto = hyp(p.x - me.x, p.z - me.z) < 3.4; p.par = junto ? (p.par || 0) + dt : Math.max(0, (p.par || 0) - dt * .4); const espia = junto && p.par < 9; if (!meu && !espia) { const s = Math.min(1, dt * (hyp(o.x - p.x, o.z - p.z) > 6 ? 9 : 5)); p.x += (o.x - p.x) * s; p.z += (o.z - p.z) * s; }
    const vel = meu || espia ? 0 : Math.min(3.2, hyp(p.x - X0, p.z - Z0) / Math.max(.001, dt)), olha = meu || espia || !o.v && o.papo < 0 && hyp(p.x - me.x, p.z - me.z) < 5, a = olha ? Math.atan2(me.x - p.x, me.z - p.z) : o.a; p.a += Math.atan2(S(a - p.a), K(a - p.a)) * Math.min(1, dt * 6);
    p.o.position.set(p.x, H(p.x, p.z), p.z); p.o.rotation.y = p.a; p.o.visible = true; p.luz.visible = noiteF(dia); if (p.luz.visible) { p.luz.rotation.x = S(luzP * 3 + p.x) * .16; if (Math.random() < dt * 1.5) fx.part(p.x + S(p.a) * .3, p.o.position.y + .7, p.z + K(p.a) * .3, 0, .3, 0, '#ffd27a', .16, .8, 1, 0, 0); }
    p.d = hyp(p.x - me.x, p.z - me.z); if (p.d < 45) p.h.tick(dt, { v: vel > .25 ? Math.max(.7, vel) : 0 }); p.papo = o.papo;
  }
  // Duplas conversando e gente falando sozinha
  for (const D of DUPLAS) { const p = P.get(D.a), q = P.get(D.b); if (!p || !q || p.papo < 0 || Math.min(p.d, q.d) > 17) continue; const f = fraseF(D), c = f ? D.a + f[0] : ''; if (c && dup[D.a] !== c) { dup[D.a] = c; const w = P.get(f[1]); if (w) { bolhas.push({ o: w, t: f[2], l: 0, d: 5.1 }); w.h.gesto?.(f[0] % 2 ? 'sim' : 'fala'); snd.play('talk', 120); } } }
  if ((papoT -= dt) < 0 && !X.UI.ui.open) { papoT = 6 + Math.random() * 6; const L = [...P.values()].filter(p => p.papo < 0 && p.d < 11 && !bolhas.some(b => b.o === p)); if (L.length) { const p = L[Math.random() * L.length | 0], s = SEGREDO[p.k], F = FORA[p.k].fala; bolhas.push({ o: p, t: s && !v.fo?.s[p.k] && Math.random() < .55 ? 'Psiu... ei, você.' : F[Math.random() * F.length | 0], l: 0, d: 4.6 }); } }
  // Lugar de um segredo: um brilho discreto que só quem procura vê
  if (Math.random() < dt * 5) for (const [s, q] of pontosF(v)) if (hyp(q.x - me.x, q.z - me.z) < 34 && horaF(q.ora, dia, chove)) { const a = Math.random() * 6.28, r = Math.random() * .9; fx.part(q.x + S(a) * r, H(q.x, q.z) + .1, q.z + K(a) * r, 0, 1.1, 0, SEGREDO[s].c, .22, 1.5, 1.5, -.3, .1); }
}
export function perto(me, net, f, ato) { for (const p of P.values()) if (p.o.visible) f('fora', p.k, p.x, p.z, 'Falar com ' + FORA[p.k].n); const v = net.pv.v; for (const [s, q] of pontosF(v)) if (horaF(q.ora, net.s.day, net.s.wx)) ato({ t: 'fver', s }, q.x, q.z, q.ac, .6); else ato({ t: 'fver', s }, q.x, q.z, q.ora.includes('chuva') ? 'Volte de noite ou na chuva' : 'Volte de noite', .6); }
export function nomes(proj, txt, FT) { for (const p of P.values()) { if (p.d > 20) continue; const q = proj(p.x, p.o.position.y + 1.9 * (FORA[p.k].esc || 1), p.z); if (!q) continue; txt(FORA[p.k].n, q[0], q[1], `700 14px ${FT}`, '#d8ecff'); txt(FORA[p.k].o, q[0], q[1] + 15, `600 11px ${FT}`, '#a9bcd8', 3); } }
// ---------- conversa ----------
const falta = (v, m) => Object.keys(m).filter(k => (v.mats[k] || 0) < m[k]).map(k => `${m[k] - (v.mats[k] || 0)} ${MATS[k].n}`).join(', '), GOSTA = ['Desconhecido', 'De vista', 'Conhecido', 'Colega', 'Amigo', 'Amigo de verdade'];
export function fala(k) {
  const net = X.net(), v = net.pv.v, F = FORA[k], fo = v.fo || { s: {}, a: {}, d: {} }, U = X.UI, sub = `${F.o}. ${GOSTA[fo.a[k] || 0]}`, diz = (L, ops, fim) => U.prosa('@' + k, F.n, sub, L, ops, fim), act = o => net.act(o), adeus = ['Até logo', null]; act({ t: 'foi', k });
  // Primeiro o que ele espera de você, depois o convite, e por fim a conversa solta
  const S1 = SEGK.find(s => { const q = passoF(v, s); return q && q.k === k && (q.t === 'fala' || q.t === 'mat'); });
  if (S1) { const q = passoF(v, S1), n = fo.s[S1][0], ult = n + 1 === segN(S1), fecha = r => act({ t: 'fpas', s: S1, r }), fimL = ult ? [SEGREDO[S1].fim] : [];
    if (q.t === 'mat' && falta(v, q.m)) return diz([`Ainda falta: ${falta(v, q.m)}.`], [adeus]);
    if (!q.op) return diz([...q.dl, ...fimL], [[q.t === 'mat' ? 'Entregar' : 'Certo', () => fecha(0)]]);
    const per = () => diz([q.dl.at(-1)], q.op.map(([t, ok, r], i) => [t, () => ok ? diz([r, ...fimL], [['Certo', () => fecha(i)]]) : diz([r], [['Pensar de novo', per], adeus])])); return q.dl.length > 1 ? diz(q.dl.slice(0, -1), [['Responder', per]]) : per(); }
  const s = SEGREDO[k], anda = s && passoF(v, k), F2 = F.fala[(Math.floor(Date.now() / 60000) + k.length) % F.fala.length], ops = [];
  if (s && !fo.s[k]) return diz([F2, s.chama], [['Pode contar comigo', () => { act({ t: 'fseg', k }); diz(['Então presta atenção: ' + s.q[0].tx[0].toLowerCase() + s.q[0].tx.slice(1) + '.'], [['Combinado', null]]); }], ['O que eu ganho?', () => diz(['Uma história boa. E alguma coisa no bolso, vai.'], [['Aceitar', () => act({ t: 'fseg', k })], ['Agora não', null]])], ['Agora não', null]]);
  if (anda) ops.push(['E o segredo?', () => diz([anda.tx + '.'], [adeus])]);
  act({ t: 'fpapo', k }); if (F.fala.length > 1) ops.push(['Conta mais', () => fala2(k, diz, adeus)]); const b = boato(v, k); if (b) ops.push(['Ouviu algum boato?', () => diz([b], [adeus])]); ops.push(adeus); diz([feito(v, k) && noBruma(X.me.z) ? 'Bonita, a sua ilha. Posso ficar mais um pouco?' : F2], ops);
}
const vez = {}; function fala2(k, diz, adeus) { const L = FORA[k].fala, i = vez[k] = ((vez[k] ?? -1) + 1) % L.length; diz([L[i]], [['Conta mais', () => fala2(k, diz, adeus)], adeus]); }
const ONDE = { 0: 'a estrada da vila', 1: 'o caminho do lago', 2: 'as ruínas', 3: 'o bosque', 4: 'as brasas', 5: 'o vale das presas', 7: 'a Estrada Real', 8: 'a estrada das cerejeiras', 9: 'a estrada da costa', 10: 'os Campos Dourados', 12: 'a estrada do brejo', 13: 'o brejo', 14: 'as dunas', 15: 'a costa', 16: 'a subida das cinzas', 17: 'a beira das dunas', 18: 'a subida da neve', 19: 'os Picos Brancos', 20: 'a Fenda do Véu', 21: 'a estrada de Porto Latão', 22: 'a estrada leste de Porto Latão', 23: 'a volta do oeste', 24: 'a volta do leste', 25: 'a volta do leste', 26: 'a volta do vulcão', 27: 'atrás da fenda', 28: 'o alto da neve', 29: 'a volta do oeste', 30: 'o fundo do brejo' };
// O boato aponta para quem ainda guarda um segredo que você não ouviu
function boato(v, k) { const L = SEGK.filter(s => s !== k && !v.fo?.s[s]); if (!L.length) return ''; const s = L[(Math.floor(Date.now() / 3.6e6) + FORAK.indexOf(k)) % L.length], F = FORA[s]; return `Dizem que ${F.n} guarda alguma coisa. Anda por ${ONDE[F.r[0]] || 'aí'}${F.q === 'noite' ? ', mas só de noite' : F.q === 'dia' ? ', enquanto é dia' : ''}.`.replace('por o ', 'pelo ').replace('por a ', 'pela ').replace('por os ', 'pelos ').replace('por as ', 'pelas '); }
// ---------- avisos e caderno ----------
export function evento(e, a) {
  if (e === 'fpa') { X.toast(`<b>${FORA[a[0]].n}: ${GOSTA[a[1]].toLowerCase()}</b><br>+${a[2]} moedas`); return true; } if (e !== 'fse') return false; const [s, q, n] = a, Q = SEGREDO[s], v = X.net().pv.v;
  if (q === 'novo') { X.toast(`<b>Segredo: ${Q.n}</b><br>${Q.q[0].tx}`); X.snd.play('quest'); } else if (q === 'passo') X.toast(`<b>${Q.n}</b><br>${Q.q[n].tx}`); else if (q === 'achou') { X.toast(Q.q[n].av); X.snd.play('bau'); }
  else if (q === 'segue') { const T = passoF(v, s)?.s; if (T) X.toast(`Seguindo: ${n} de ${T} s`); } else if (q === 'fim') { const i = SEGK.indexOf(s); X.toast(`<b>Segredo resolvido: ${Q.n}</b><br>${feitos(v) || 1} de ${SEGK.length}. +${n} moedas${v.br?.f > 1 ? `<br>${FORA[s].n} agora visita a sua ilha` : ''}`); X.snd.play('lider'); if (i >= 0) X.fx?.ring?.(X.me.x, H(X.me.x, X.me.z) + .1, X.me.z, Q.c, 5); } return true;
}
export const conta = (v, s) => { const q = passoF(v, s), n = v.fo.s[s][1]; return q ? q.tx + (q.n > 1 ? ` (${n}/${q.n})` : '') : ''; };
export function caderno(v, A, ic) {
  const F = v.fo, L = F ? SEGK.filter(s => F.s[s]) : [], n = F ? feitos(v) : 0, am = F ? FORAK.filter(k => F.a[k]).length : 0; if (!L.length && !am) return '<h2>Forasteiros</h2><div class="it">' + ic('quest') + `<div>Gente de estrada<small>${FORAK.length} pessoas andam por Lumiar. Fale com elas: algumas guardam segredos</small></div></div>`;
  return `<h2>Forasteiros</h2><div class="it" style="--r:#7fd6ff">${ic('quest')}<div>${n} de ${SEGK.length} segredos resolvidos<small>Você conhece ${am} de ${FORAK.length} forasteiros. Peça um boato para achar quem falta</small></div></div>` + L.sort((a, b) => feito(v, a) - feito(v, b)).map(s => { const f = feito(v, s); return `<div class="it${f ? '' : ' now'}" style="--r:${SEGREDO[s].c}">${ic(f ? 'estrela' : 'runa')}<div>${SEGREDO[s].n}<small>${FORA[s].n}${f ? '. Resolvido' : `. Passo ${F.s[s][0] + 1} de ${segN(s)}`}</small>${f ? '' : `<small>${conta(v, s)}</small>`}</div>${f ? '' : `<button class="bt${F.x === s ? '' : ' b'}" ${A(() => X.net().act({ t: 'fx', s }))}>${F.x === s ? 'Seguindo' : 'Seguir'}</button>`}</div>`; }).join('');
}
export const segredos = v => `${v.fo ? feitos(v) : 0} de ${SEGK.length} segredos`;
// A página da janela nova: segredos em cima, e embaixo os retratos de quem você já conhece
export function cadernoS(q, v, ic, bt, CERTO) {
  const F = v.fo || { s: {}, a: {}, x: '' }, L = SEGK.filter(s => F.s[s]).sort((a, b) => feito(v, a) - feito(v, b)), con = k => F.a[k] || F.s[k], n = FORAK.filter(con).length, foto = k => `<img alt="" src="${q.thumb('fora', k)}">`;
  return `<div class="rp-ca f-ca" data-s="fora"><p>${L.length ? 'Peça um boato a qualquer forasteiro para achar quem ainda guarda um segredo.' : `${FORAK.length} pessoas andam por Lumiar, cada uma com a sua hora. Fale com elas: dezesseis guardam um segredo.`}</p>${L.length ? `<div class="f-sg">${L.map(s => { const f = feito(v, s), i = F.s[s][0]; return `<article style="--r:${SEGREDO[s].c}" class="${f ? 'ok' : ''}"><i>${foto(s)}</i><div><h2>${SEGREDO[s].n}</h2><p>${f ? SEGREDO[s].fim : conta(v, s)}</p><small>${FORA[s].n}. ${f ? 'Resolvido' : `Passo ${i + 1} de ${segN(s)}`}</small></div>${f ? `<em class="ok">${CERTO}</em>` : bt(q, F.x === s ? 'Seguindo' : 'Seguir', { t: 'fx', s }, 0, F.x === s ? '' : 'k-nn')}</article>`; }).join('')}</div>` : ''}<h3>Conhecidos (${n} de ${FORAK.length})</h3><div class="f-gt">${FORAK.map(k => con(k) ? `<figure>${foto(k)}<b>${FORA[k].n}</b><small>${GOSTA[F.a[k] || 0]}</small></figure>` : `<figure class="f-nd"><i>?</i><b>Alguém</b><small>${ONDE[FORA[k].r[0]]}</small></figure>`).join('')}</div></div>`;
}
