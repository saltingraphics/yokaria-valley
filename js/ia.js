// Cabeça dos monstros novos: escolhe o golpe, avisa no chão, bate, recupera. Também cuida de raridade, fases dos chefes e veneno.
import { MOBS } from './data.js';
import { MV } from './golpes.js';
import { solve, borda } from './terrain.js'; import { noVasto } from './vasto.js'; import { rumo, foge, le, procura } from './tatica.js';
const S = Math.sin, K = Math.cos, hyp = Math.hypot, r2 = n => Math.round(n * 100) / 100, dif = (a, b) => Math.abs(Math.atan2(S(a - b), K(a - b))), R = Math.random;
// ---------- raridade ----------
export const MODS = { veloz: { n: 'Veloz', c: '#7fe6ff' }, blindado: { n: 'Blindado', c: '#c9cfdc' }, flamejante: { n: 'Flamejante', c: '#ff9a4a' }, gelido: { n: 'Gélido', c: '#a9dcff' }, vampirico: { n: 'Vampírico', c: '#ff6a8a' }, explosivo: { n: 'Explosivo', c: '#ffd04a' }, tempestade: { n: 'Tempestuoso', c: '#ffe96a' }, invocador: { n: 'Invocador', c: '#c79bff' } };
const N1 = ['Garra', 'Uivo', 'Cinza', 'Presa', 'Sombra', 'Trovão', 'Musgo', 'Espinho', 'Gelo', 'Brasa', 'Fúria', 'Casca'], N2 = ['Faminto', 'Sem Sono', 'do Primeiro Inverno', 'que Não Pisca', 'das Mil Noites', 'Coração Vazio', 'Quebra-Escudo', 'da Lua Torta', 'Três Vezes Morto', 'Devora-Luz'];
export function raro(E, m, rk) {
  const d = m.d, K0 = Object.keys(MODS), md = []; while (md.length < rk) { const k = K0[R() * K0.length | 0]; if (!md.includes(k)) md.push(k); } m.rk = rk; m.md = md; m.nm = rk > 1 ? N1[R() * N1.length | 0] + ', ' + (N2[R() * N2.length | 0]) : d.n + ' ' + MODS[md[0]].n; m.mh = m.hp = Math.round(m.hp * (rk > 1 ? 6 : 2.6)); m.at *= rk > 1 ? 1.5 : 1.3; m.d = { ...d, r: d.r * (rk > 1 ? 1.35 : 1.15), df: Math.max(d.df || 0, md.includes('blindado') ? .45 : 0), sp: d.sp * (md.includes('veloz') ? 1.45 : 1) }; m.auT = E.t + 3; return m;
}
export function aura(E, m) { // efeitos que os modificadores soltam de tempos em tempos
  const T = E.t; if (T < m.auT || m.st === 0) return; m.auT = T + 1.2; const has = k => m.md.includes(k);
  if (has('flamejante') && m.st > 0) { E.ar.push({ foe: 1, x: m.x, z: m.z, r: 1.5, e: T + 3, n: T + .5, dt: .6, fg: 1, dmg: m.at * .35 }); E.emit('area', 'fogo', r2(m.x), r2(m.z), 1.5, 3); }
  if (has('gelido') && T > (m.gT || 0)) { m.gT = T + 5; E.tele(m.x, m.z, 3.6, .9); const x = m.x, z = m.z; E.at(.9, () => { E.emit('fx', 'nova', r2(x), r2(z), 'gelo'); ataca(E, m, x, z, 3.6, m.at * 1.1, { gelo: 1 }); }); }
  if (has('tempestade') && T > (m.gT2 || 0)) { m.gT2 = T + 3.4; const p = E.quem(m.tg); if (p) raio(E, m, p.x, p.z, .9, 1.7, .9); }
  if (has('invocador') && T > (m.gT3 || 0) && !MOBS[m.k].elite) { m.gT3 = T + 11; chama(E, m, m.k, 2, 3); }
}
const raio = (E, m, x, z, tm, r, d, M = {}) => { E.tele(x, z, r, tm); E.at(tm, () => { E.emit('fx', M.raiz ? 'raiz' : 'raio', r2(x), r2(z), M.raiz ? r : 'raio'); ataca(E, m, x, z, r, m.at * d, M.ven ? { ven: 1 } : undefined); }); };
export function morre(E, m) { if (m.rk && m.md.includes('explosivo')) { const x = m.x, z = m.z; E.tele(x, z, 3.4, 1); E.at(1, () => { E.emit('fx', 'boom', r2(x), r2(z)); ataca(E, m, x, z, 3.4, m.at * 1.6); }); } if (m.d.fases) for (const b of [...E.mb.values()]) if (b.dono === m.i) { E.mb.delete(b.i); E.emit('die', b.i, b.k, r2(b.x), r2(b.z)); } }
// ---------- dano em herói ----------
export function fere(E, p, n, m, o = {}, x, z) { if (p.srv) return E.sofre(p, n), 1; const h0 = p.hp, sh = p.sh, inv = E.t < p.inv; if (!inv && m.lug && R() < .18 && E.modsM(m).includes('critm')) { n *= 1.6; E.emit('fx', 'critm', r2(p.x), r2(p.z)); } E.hurt(p, n, x ?? m.x, z ?? m.z, o.fogo ? 'fogo' : ''); if (inv || (p.hp === h0 && p.sh === sh)) return 0; const MD = E.modsM(m); if (MD.length) { if (MD.includes('brasa')) { p.vnT = E.t + 2; p.vn = m.at * .14; E.emit('est', p.i, 'fogo', 2); } if (MD.includes('geada') && E.t > (p.gdT || 0)) { p.gdT = E.t + 3; E.tell(p, 'est', p.i, 'gelo', 1.2); } if (MD.includes('sede')) m.hp = Math.min(m.mh, m.hp + (h0 - p.hp)); } const dx = p.x - (x ?? m.x), dz = p.z - (z ?? m.z), l = hyp(dx, dz) || 1; if(o.seda && !p.down && !(p.imuneSeda>E.t)){
    p.sedaT=E.t+o.seda;p.imuneSeda=p.sedaT+2;
    E.tell(p,'est',p.i,'seda',o.seda,p.x,p.z);
  }
  if (o.kb) E.tell(p, 'emp', r2(dx / l), r2(dz / l), o.kb); if (o.puxa) E.tell(p, 'emp', r2(-dx / l), r2(-dz / l), o.puxa); if (o.dot || o.ven) { p.vnT = E.t + 4; p.vn = m.at * .16; E.emit('est', p.i, 'veneno', 4); } if (o.fogo) { p.vnT = E.t + 2.5; p.vn = m.at * .18; E.emit('est', p.i, 'fogo', 2.5); } if (o.gelo) E.tell(p, 'est', p.i, 'gelo', 1.6); if (o.dreno || (m.md && m.md.includes('vampirico'))) { m.hp = Math.min(m.mh, m.hp + m.mh * .05 + (h0 - p.hp)); E.emit('fx', 'suga', r2(m.x), r2(m.z), r2(p.x), r2(p.z)); } return 1; }
export const ataca = (E, m, x, z, r, dmg, o) => { for (const p of E.alvos()) if (!p.down && hyp(p.x - x, p.z - z) < r + .3) fere(E, p, dmg, m, o, x, z); };
const cone = (E, m, L, an, dmg, o, S0) => { for (const p of E.alvos()) if (!p.down && !(S0 && S0.has(p.i))) { const D = hyp(p.x - m.x, p.z - m.z); if (D < L + .35 && (D < m.d.r + .5 || dif(Math.atan2(p.x - m.x, p.z - m.z), m.a) < an)) { if (S0) S0.add(p.i); fere(E, p, dmg, m, o); } } };
const chama = (E, m, k, n, mx) => { let c = 0; for (const b of E.mb.values()) if (b.dono === m.i) c++; for (let i = 0; i < n && c < mx; i++, c++) { const a = R() * 6.28, b = E.spawn({ k, x: m.x, z: m.z, r: 1, lv: m.lv, cria: 1 }, -1, m.x + S(a) * 2.6, m.z + K(a) * 2.6); b.dono = m.i; b.tg = m.tg; b.ag = E.t; b.st = 1; b.minion = 1; E.emit('fx', 'invoca', r2(b.x), r2(b.z), 'sombra'); } };
export const veneno = (E, dt) => { for (const p of Object.values(E.pl)) if (p.vnT > E.t && !p.down && E.t > (p.vnN || 0)) { p.vnN = E.t + .5; const n = Math.max(1, Math.round(p.vn * 40 / (40 + p.c.def * .5))); p.hp = Math.max(1, p.hp - n); E.emit('hurt', p.i, n, r2(p.x), r2(p.z), 1); } };
// Nuvem de esporos: fica no chão e envenena quem insiste em ficar
const nuvem = (E, m, x, z, r) => { E.ar.push({ foe: 1, x, z, r, e: E.t + 3.4, n: E.t + .5, dt: .7, vn: 1, dmg: m.at * .3 }); E.emit('area', 'esporo', r2(x), r2(z), r, 3.4); };
const dentro = (x, z) => x < 700 || borda(x, z) > .8;
// ---------- golpes ----------
export function prepara(E, m, k, p, D, A, go) {
  const M = MV[k], T = E.t, vel = (m.fu ? .82 : 1) * (m.rk ? .92 : 1), w = M.w * vel; m.mn = k; m.wd = w; m.a = A; m.tx = p.x; m.tz = p.z; m.hS = new Set(); m.nT = 0; m.cds[k] = T + M.cd * (m.fu ? .75 : 1) * (.85 + R() * .3); go(2); const rr = m.d.r, x = r2(m.x), z = r2(m.z), a = r2(A);
  if (M.t === 'cone') E.emit('cone', x, z, a, M.R + rr * .6, M.an, w, m.i); else if (M.t === 'sopro') E.emit('cone', x, z, a, M.L + rr * .6, M.an, w, m.i); else if (M.t === 'circ') E.tele(m.x + S(A) * M.off, m.z + K(A) * M.off, M.ar + rr * .4, w); else if (M.t === 'gira') E.tele(m.x, m.z, M.ar + rr * .4, w);
  else if (M.t === 'bote' && M.L > 3) E.emit('telel', x, z, a, M.L + rr, rr + .35, w); else if (M.t === 'carga') E.emit('telel', x, z, a, M.L, M.W, w); else if (M.t === 'linha') for (let i = 0; i < M.n; i++) E.emit('telel', x, z, r2(A + (i - (M.n - 1) / 2) * (M.an || 0)), M.L, M.W, w);
  else if (M.t === 'salto') { const l = Math.min(D, M.R + 1) / (D || 1); m.tx = m.x + (p.x - m.x) * l; m.tz = m.z + (p.z - m.z) * l; E.tele(m.tx, m.tz, M.ar + rr * .4, w + M.s); }
  else if (M.t === 'aneis') for (let i = 0; i < M.n; i++) E.emit('anel', x, z, i * 3.8, i * 3.8 + 3.6, r2(w + i * .6));
  else if (M.t === 'eclipse') { const n = 3, L = []; for (let i = 0; i < 40 && L.length < n; i++) { const q = R() * 6.28, d = 3 + R() * 9, X = m.hx + S(q) * d, Z = m.hz + K(q) * d; if (dentro(X, Z) && L.every(([a, b]) => hyp(a - X, b - Z) > 5)) L.push([r2(X), r2(Z)]); } m.luz = L; E.emit('eclipse', L, 2.3, r2(w + M.s - .3)); }
  if (M.p && (m.d.boss || m.d.elite)) E.emit('voz', m.i, m.k, 'prep');
}
function golpeia(E, m, go) {
  const M = MV[m.mn], T = E.t, rr = m.d.r, d = m.at * M.d, o = M, at = (t, f) => E.at(t, () => { if (E.mb.has(m.i)) f(); }); go(3); m.sx = m.x; m.sz = m.z; E.emit('golpe', m.i, m.mn);
  const p = E.quem(m.tg);
  switch (M.t) {
    case 'cone':
      if(M.volta){
        m.retorno=T+M.volta;
        E.emit('cone',r2(m.x),r2(m.z),r2(m.a),M.R+rr*.6,M.an,M.volta,m.i);
      }
      cone(E, m, M.R + rr * .6, M.an, d, o); break;
    case 'circ': { const x = m.x + S(m.a) * M.off, z = m.z + K(m.a) * M.off; E.emit('fx', 'soco', r2(x), r2(z), M.ar + rr * .4); ataca(E, m, x, z, M.ar + rr * .4, d, o); if (M.nuv) nuvem(E, m, x, z, M.ar); break; }
    case 'tiro': case 'leque': for (let i = 0; i < M.n; i++) { const q = E.spit(m, m.a + (i - (M.n - 1) / 2) * (M.an || 0), M.sp, M.t === 'leque' ? 1.7 : 1.5, M.pr, d, M.t === 'leque' ? .6 : .4); if (q) { if (M.pr === 'veneno') q.dot = 1; if (M.poca) q.poca = 1; q.mo = m; } } break;
    case 'alvo': for (const q of Object.values(E.pl)) if (!q.down && hyp(q.x - m.x, q.z - m.z) < M.R + 2) { const x = q.x, z = q.z; E.tele(x, z, M.ar, M.tm); at(M.tm, () => { E.emit('fx', 'pilar', r2(x), r2(z), M.el); ataca(E, m, x, z, M.ar, d, o); }); } break;
    case 'arco': if (p) { const x = p.x, z = p.z; E.tele(x, z, M.ar, M.tm); E.emit('arco', r2(m.x), r2(m.z), r2(x), r2(z), M.tm, M.pr, rr); at(M.tm, () => { E.emit('fx', 'pedra', r2(x), r2(z), M.ar); ataca(E, m, x, z, M.ar, d, { kb: 1 }); }); } break;
    case 'chuva': for (let i = 0; i < M.n + Object.keys(E.pl).length; i++) { const L = Object.values(E.pl).filter(q => !q.down && hyp(q.x - m.x, q.z - m.z) < 26), q = i < 3 ? L[i % (L.length || 1)] : null, a = R() * 6.28, e = 2 + R() * 9, x = (q ? q.x : m.x) + (q && i < 2 ? 0 : S(a) * e), z = (q ? q.z : m.z) + (q && i < 2 ? 0 : K(a) * e); if (!dentro(x, z)) continue; const t = M.tm + i * .13; at(i * .13, () => { E.tele(x, z, M.ar, M.tm); E.emit('arco', r2(x + 5), r2(z - 7), r2(x), r2(z), M.tm, M.pr, 9); }); at(t, () => { E.emit('fx', M.pr === 'fogo' ? 'boom' : M.pr === 'veneno' ? 'esporos' : 'pedra', r2(x), r2(z), M.ar); ataca(E, m, x, z, M.ar, d, { kb: 1, fogo: M.pr === 'fogo', ven: M.pr === 'veneno' }); if (M.pr === 'veneno') nuvem(E, m, x, z, 1.6); if (M.pr === 'fogo') { E.ar.push({ foe: 1, x, z, r: 1.5, e: E.t + 4, n: E.t + .5, dt: .6, fg: 1, dmg: m.at * .3 }); E.emit('area', 'fogo', r2(x), r2(z), 1.5, 4); } }); } break;
    case 'raios': for (let i = 0; i < M.n; i++) at(i * .24, () => { const L = Object.values(E.pl).filter(q => !q.down && hyp(q.x - m.x, q.z - m.z) < 26), q = L[i % (L.length || 1)]; if (q) raio(E, m, q.x + (R() - .5) * 2, q.z + (R() - .5) * 2, M.tm, M.ar, M.d, M); }); break;
    case 'linha': for (let i = 0; i < M.n; i++) { const a = m.a + (i - (M.n - 1) / 2) * (M.an || 0), x = m.x, z = m.z, H = new Set(); E.emit('onda', r2(x), r2(z), r2(a), M.L, M.W, M.fogo ? 'fogo' : M.raiz ? 'raiz' : 'pedra'); for (let j = 1; j <= 6; j++) at(j * .07, () => { const D = M.L * j / 6, X = x + S(a) * D, Z = z + K(a) * D; for (const q of E.alvos()) if (!q.down && !H.has(q.i) && hyp(q.x - X, q.z - Z) < M.L / 12 + M.W * .75) { H.add(q.i); fere(E, q, d, m, { kb: M.puxa ? 0 : 1, fogo: M.fogo, ven: M.ven, puxa: M.puxa }, M.puxa ? x : X, M.puxa ? z : Z); } }); } break;
    case 'aneis': for (let i = 0; i < M.n; i++) at(i * .6, () => { const a = i * 3.8, b = a + 3.6; E.emit('fx', 'anelao', r2(m.sx), r2(m.sz), b); for (const q of E.alvos()) { const D = hyp(q.x - m.sx, q.z - m.sz); if (!q.down && D > a - .2 && D < b + .2) fere(E, q, d, m, { kb: 1, ven: M.ven }); } }); break;
    case 'invoca': chama(E, m, M.k, M.n, M.mx); break;
    case 'grito': if (m.mn === 'uivo') { for (const b of E.mb.values()) if (b.k === m.k && hyp(b.x - m.x, b.z - m.z) < 14) { b.fuT = T + 7; if (b.st === 0 && p) { b.tg = p.i; b.ag = T; } } } E.emit('grito', m.i, m.k); break;
    case 'sopro': E.emit('sopro', m.i, M.el, M.L + rr * .6, M.an, M.s); break;
    case 'tele': { const a = R() * 6.28, x = (p || m).x + S(a) * 7, z = (p || m).z + K(a) * 7; if (!dentro(x, z)) break; E.emit('fx', 'some', r2(m.x), r2(m.z), 'sombra'); m.x = x; m.z = z; solve(m, rr * .7); m.pulou = 1; E.emit('fx', 'some', r2(m.x), r2(m.z), 'sombra'); break; }
    case 'telebote': if (p) { E.emit('fx', 'some', r2(m.x), r2(m.z), 'luz'); const a = p.a + Math.PI; let x = p.x + S(a) * 3, z = p.z + K(a) * 3; if (!dentro(x, z)) { x = p.x; z = p.z + 2; } m.x = x; m.z = z; solve(m, rr * .5); m.a = Math.atan2(p.x - m.x, p.z - m.z); E.emit('fx', 'some', r2(m.x), r2(m.z), 'luz'); E.emit('cone', r2(m.x), r2(m.z), r2(m.a), 3.6 + rr * .6, 1.2, .32, m.i); at(.32, () => { E.emit('golpe', m.i, 'corte'); cone(E, m, 3.6 + rr * .6, 1.2, d, { kb: 1 }); }); } break;
    case 'eclipse': break;
  }
}
function durante(E, m, dt, s, go) {
  const M = MV[m.mn], T = E.t, rr = m.d.r, d = m.at * M.d, k = s / M.s;
  if(M.volta && T>=m.retorno){
    m.retorno=Infinity;
    cone(E,m,M.R+rr*.6,M.an,d,M);
    E.emit('golpe',m.i,m.mn);
  }
  if (M.t === 'bote') { const v = M.L / M.s, x = m.x, z = m.z; m.x += S(m.a) * v * dt; m.z += K(m.a) * v * dt; if (dentro(m.x, m.z)) solve(m, rr * .7); else { m.x = x; m.z = z; } cone(E, m, rr + 1, 1, d, M, m.hS); }
  else if (M.t === 'salto') { const q = Math.min(1, k), e = q * q * (3 - 2 * q); m.x = m.sx + (m.tx - m.sx) * e; m.z = m.sz + (m.tz - m.sz) * e; if (s > M.s) { solve(m, rr * .7); E.emit('fx', 'soco', r2(m.x), r2(m.z), M.ar + rr * .4); if(m.k==='joro'||m.k==='jorog'){
      const r=M.ar+rr*.4;
      E.emit('fx','seda',r2(m.x),r2(m.z),r);
      ataca(E,m,m.x,m.z,r,d,{seda:.9});
    }else ataca(E,m,m.x,m.z,M.ar+rr*.4,d,{kb:1}); } }
  else if (M.t === 'sopro') { const p = E.quem(m.tg); if (p) { const a = Math.atan2(p.x - m.x, p.z - m.z), q = Math.atan2(S(a - m.a), K(a - m.a)); m.a += Math.max(-.55 * dt, Math.min(.55 * dt, q)); } if (T > m.nT) { m.nT = T + .26; cone(E, m, M.L + rr * .6, M.an, d, M.el === 'fogo' ? { fogo: 1 } : M.el === 'veneno' ? { ven: 1 } : { gelo: 1 }); } }
  else if (M.t === 'gira') { const p = E.quem(m.tg); if (p) { const a = Math.atan2(p.x - m.x, p.z - m.z); m.x += S(a) * M.v * dt; m.z += K(a) * M.v * dt; solve(m, rr * .7); } if (T > m.nT) { m.nT = T + .32; ataca(E, m, m.x, m.z, M.ar + rr * .4, d, { kb: 1, ven: M.ven }); } }
  else if (M.t === 'carga') { const x = m.x, z = m.z; m.x += S(m.a) * M.v * dt; m.z += K(m.a) * M.v * dt; const nx = m.x, nz = m.z; solve(m, rr * .7); for (const p of E.alvos()) if (!p.down && !m.hS.has(p.i) && hyp(p.x - m.x, p.z - m.z) < M.W + .5) { m.hS.add(p.i); fere(E, p, d, m, { kb: 2, ven: M.ven }); } if (s > .12 && hyp(m.x - x, m.z - z) < M.v * dt * .45) { m.stunT = T + 2.6; E.emit('fx', 'tonto', r2(m.x), r2(m.z)); E.emit('tremor', r2(m.x), r2(m.z), 1); return go(4); } }
  else if (M.t === 'eclipse' && s > M.s - .3 && !m.ecl) { m.ecl = 1; E.emit('fx', 'eclipse', r2(m.hx), r2(m.hz)); for (const p of Object.values(E.pl)) if (!p.down && hyp(p.x - m.hx, p.z - m.hz) < 40 && !m.luz.some(([x, z]) => hyp(p.x - x, p.z - z) < 2.5)) fere(E, p, p.c.hp * .62 * (1 + p.c.def / 40), m, { kb: 1 }); }
  if (s > M.s) { m.ecl = 0; if (M.cb && (m.cb = (m.cb || 0) + 1) < M.cb) { const p = E.quem(m.tg); if (p && hyp(p.x - m.x, p.z - m.z) < 7) { const a = Math.atan2(p.x - m.x, p.z - m.z); m.a = a; m.x += S(a) * Math.min(1.3, hyp(p.x - m.x, p.z - m.z) - rr); m.z += K(a) * 1.1; solve(m, rr * .6); m.wd = .3; E.emit('cone', r2(m.x), r2(m.z), r2(a), M.R + rr * .6, M.an, .3, m.i); return go(2); } } m.cb = 0; go(4); }
}
// ---------- esperteza ----------
// Nem todo monstro é igual: de um a dois em cada três são espertos (sai do golpe, arrodeia, mira onde o herói vai estar) e um em cada cinco é 5% mais forte.
// Quem está preparando, batendo ou recuperando não esquiva: essa é a hora de punir. Atordoado, preso ou lento também não.
// Nas Terras Vastas todos são mestres (mt): leem o ritmo dos golpes, miram onde você vai estar, saem de lado e devolvem na hora. O chefe também sai, só que menos
export function cabeca(m) { const d = m.d; if (noVasto(m.x) && !d.still && !d.calm) { m.es = m.mt = 1; if (!d.boss) { m.mh = m.hp = Math.round(m.hp * 4); m.at *= 1.3; } return; } if (d.boss || d.still || d.calm || m.lv < 3) return; m.es = d.chef || d.elite || m.rk ? 1 : R() < (m.lv < 8 ? .34 : .6) ? 1 : 0; if (R() < .2) { m.fo = 1; m.mh = m.hp = Math.round(m.hp * 1.05); m.at *= 1.05; } }
const sai = (E, m, a, v, t) => { const X = m.x + S(a) * 1.8, Z = m.z + K(a) * 1.8; if (!dentro(X, Z)) return 0; m.dsA = a; m.dsV = v; m.dsT = E.t + t; m.esT = E.t + (m.mt ? m.d.boss ? 5 : 1.9 : m.es ? 3.4 : 6) + R() * (m.mt ? 1.6 : 2.5); if (m.mt) m.cd = Math.min(m.cd, E.t + t + .12); E.emit('esq', m.i, r2(m.x), r2(m.z), r2(a)); return 1; };
export function esquiva(E, m, dt, p, D, A, slow) {
  const T = E.t, d = m.d; if (d.boss && !m.mt || d.still || d.calm || m.prey || m.imune || m.lv < 3 || m.es === undefined) return 0;
  if (m.dsT > T) { const a = m.a; m.a = m.dsA; E.step(m, m.dsV * dt); m.a = a; return 1; }
  m.vx = (m.vx || 0) * .8 + (m.ox === undefined ? 0 : (p.x - m.ox) / Math.max(dt, .01)) * .2; m.vz = (m.vz || 0) * .8 + (m.oz === undefined ? 0 : (p.z - m.oz) / Math.max(dt, .01)) * .2; m.ox = p.x; m.oz = p.z; if (hyp(m.vx, m.vz) > 14) m.vx = m.vz = 0;
  if (slow < 1 || T < (m.esT || 0)) return 0; const ch = m.mt ? d.boss ? .34 : .66 : m.es ? .5 : .14, lado = R() < .5 ? 1 : -1;
  // mestre: aprende de quanto em quanto tempo você bate e sai um instante antes do próximo
  if (m.mt && p.aT && !p.srv) { if (p.aT !== m.rT) { const q = p.aT - (m.rT || -9); if (q > .18 && q < 1.6) { m.rq = m.rq ? m.rq * .6 + q * .4 : q; m.rn = (m.rn || 0) + 1; } else m.rn = 0; m.rT = p.aT; m.pv = 0; } if (m.rn > 2 && !m.pv && m.rq > .3 && T - p.aT > m.rq - .16 && T - p.aT < m.rq && D < 4.4 + d.r && dif(A + Math.PI, p.aA) < .9) { m.pv = 1; if (R() < ch * .5) return sai(E, m, A + Math.PI + lado * (.9 + R() * .6), 10.5, .24); } }
  // golpe de perto: vê o herói levantar a arma e sai de lado ou para trás
  if (p.aT > (m.avT || 0) && T - p.aT > .05) { m.avT = p.aT; if (T - p.aT < .4 && D < 5.5 + d.r && dif(A + Math.PI, p.aA) < .9 && R() < ch) return sai(E, m, A + Math.PI + lado * (.5 + R() * .7), 10.5, .24); }
  // tiro vindo: só vê o que passaria nele
  for (const q of E.pr) if (!q.foe && q.i !== m.prT) { const dx = m.x - q.x, dz = m.z - q.z, f = dx * S(q.a) + dz * K(q.a); if (f < .5 || f > 6.5) continue; const l = dx * K(q.a) - dz * S(q.a); if (Math.abs(l) > d.r + .7) continue; m.prT = q.i; if (R() < ch) return sai(E, m, q.a + (l >= 0 ? 1 : -1) * Math.PI / 2, 10, .24); }
  // quase caindo: dá uns passos para trás uma vez e volta
  if (m.es && !m.rec && !d.chef && !d.elite && m.hp < m.mh * .28 && D < 5) { m.rec = 1; if (R() < .5) return sai(E, m, A + Math.PI + lado * .3, d.sp * 1.5, .75); }
  return 0;
}
export function pensa(E, m, dt, s, slow, go, p, D, A) {
  const T = E.t, d = m.d; m.cds = m.cds || {}; m.fu = m.fuT > T || (m.fz || 0) > 1; const vel = d.sp * slow * (m.fu ? 1.3 : 1);
  if (d.regen && T > (m.fogoT || 0) && m.hp < m.mh && m.st > 0) { m.hp = Math.min(m.mh, m.hp + m.mh * d.regen * dt); if (!m.rgA) { m.rgA = 1; } } // troll cicatriza até levar fogo
  if (m.imune) { let n = 0; for (const b of E.mb.values()) if (b.dono === m.i && b.d.still) n++; if (!n) { m.imune = 0; m.stunT = T + 3; E.emit('msg', d.n + ' perdeu a proteção!'); E.emit('fx', 'tonto', r2(m.x), r2(m.z)); } }
  if (d.fases) { const f = d.fases[m.fz || 0]; if (f && m.hp < m.mh * f.hp && m.st !== 3) { m.fz = (m.fz || 0) + 1; m.hp = Math.max(m.hp, Math.round(m.mh * (f.hp - .04))); if (p) prepara(E, m, 'urro', p, D, A, go); E.emit('fase', m.i, m.fz, f.f || ''); if (f.k) chama(E, m, f.k, f.n, 9); if (f.esc) { m.imune = 1; for (let i = 0; i < f.esc; i++) { const a = i / f.esc * 6.283 + .5; const b = E.spawn({ k: f.ek, x: m.hx, z: m.hz, r: 1, lv: m.lv, cria: 1 }, -1, m.hx + S(a) * 8, m.hz + K(a) * 8); b.dono = m.i; b.minion = 1; } E.emit('msg', f.dica || 'Quebre os cristais para ferir ' + d.n + '!'); } return; } }
  if (m.st === 1) {
    if (!p) return; m.a += Math.atan2(S(A - m.a), K(A - m.a)) * Math.min(1, dt * (d.gir || 7)); const far = d.dist || 0;
    if (T > m.cd && !d.boss && !m.chefe) { let n = 0; for (const b of E.mb.values()) if (b !== m && b.tg === m.tg && (b.st === 2 || b.st === 3) && b.d.mv) n++; if (n > (m.mt ? 2 : 1)) m.cd = T + .35 + R() * .4; }
    const lq = d.boss || m.chefe ? null : le(E, m, p); if (lq) { if (lq.ja && m.cd > T && m.cd - T < .45) m.cd = T; if (lq.espera && T > m.cd && T > (m.fiT || 0)) { m.fiT = T + 4; m.cd = T + .3 + R() * .45; } } // acabou de esquivar: bate; esquiva demais: finge e espera // no máximo dois batem juntos no mesmo herói
    if (T > m.cd) { const L = [...d.mv, ...(d.fases ? d.fases.slice(0, m.fz || 0).flatMap(f => f.mv || []) : [])].filter(k => { const M = MV[k]; return T > (m.cds[k] || 0) && D < M.R + d.r * .7 && D > (M.mn || 0); }); if (L.length) { const pr = L.filter(k => MV[k].cd > 4), pu = lq && lq.longe && D > 4 ? L.filter(k => ['bote', 'carga', 'salto'].includes(MV[k].t)) : [], k = pu.length ? pu[R() * pu.length | 0] : pr.length && R() < .7 ? pr[R() * pr.length | 0] : L[R() * L.length | 0]; if (m.mt && hyp(m.vx || 0, m.vz || 0) > 1.5) { const t = MV[k].w * (.35 + R() * .4), q = { x: p.x + m.vx * t, z: p.z + m.vz * t }; return prepara(E, m, k, q, hyp(q.x - m.x, q.z - m.z), Math.atan2(q.x - m.x, q.z - m.z), go); } return prepara(E, m, k, p, D, A, go); } }
    const fg = foge(E, m); if (fg !== null) { const a = m.a; m.a = fg; E.step(m, vel * 1.1 * dt); m.a = a; return; } const B = rumo(E, m, p, D, A);
    if (far && m.vis === false) { m.a = B; E.step(m, vel * dt); }
    else if (far) { if (D < far * (lq && !lq.longe && m.es ? .7 : .55)) { const a = m.a; m.a = A + Math.PI + S(T + m.i) * .5; E.step(m, vel * .8 * dt); m.a = a; } else if (D > far) { const a = m.a; m.a = A; E.step(m, vel * dt); m.a = a; } else { const a = m.a; m.a = A + Math.PI / 2 * (m.i % 2 ? 1 : -1); E.step(m, vel * .35 * dt); m.a = a; } }
    else if (m.es && T < m.cd && D < 4.2 + d.r && D > d.r + .5) { const a = m.a, l = m.i % 2 ? 1 : -1; m.a = A + l * (1.571 + Math.max(-.7, Math.min(.7, (2.4 + d.r - D) * .6))); E.step(m, vel * .62 * dt); m.a = a; }
    else if (D > d.r + .75) { const a = m.a; m.a = B + (D > 3.5 && m.vis !== false ? S(T * (lq && lq.longe ? 1.9 : .7) + m.i * 2) * (lq && lq.longe ? .5 : .3) : 0); E.step(m, vel * (lq && lq.longe && D > 5 ? 1.18 : 1) * dt); m.a = a; } return;
  }
  if (m.st === 2) { const M = MV[m.mn]; if (p && !['circ', 'linha', 'carga', 'bote', 'aneis'].includes(M.t) && M.t !== 'cone' && M.t !== 'sopro') { let B = A; if (m.es && (M.t === 'tiro' || M.t === 'leque') && M.sp) { const t = Math.min(.8, D / M.sp) * .8; B = Math.atan2(p.x + (m.vx || 0) * t - m.x, p.z + (m.vz || 0) * t - m.z); } m.a += Math.atan2(S(B - m.a), K(B - m.a)) * Math.min(1, dt * 6); } if (s > m.wd) golpeia(E, m, go); return; }
  if (m.st === 3) return durante(E, m, dt, s, go);
  if (m.st === 4) { const M = MV[m.mn]; if (s > M.r * (m.fu ? .75 : 1)) { m.cd = T + (d.boss || d.elite ? .25 : .5 + R() * .6) * (m.fu ? .7 : 1); m.mn = 0; go(1); } }
}
