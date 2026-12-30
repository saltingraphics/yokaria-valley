// Santuário do Despertar: quatro provações em labirinto, com portões, enigmas, armadilhas, chefe, sala dos baús e a estátua que libera a Ascensão. Só dado e conta.
const S = Math.sin, K = Math.cos, PI = Math.PI, hyp = Math.hypot;
export const SNK = ['sant1', 'sant2', 'sant3', 'sant4'], SNX = 13000, ehSn = k => SNK.includes(k);
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const roda = (x, z, r, n, a0 = 0) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 2 * PI; return [Math.round((x + S(a) * r) * 10) / 10, Math.round((z + K(a) * r) * 10) / 10]; });
const q = (x, z, w, d) => [x, z, w, d, 0, 'r'];
// P: distância entre os cruzamentos · W: meia largura do corredor · CAM: meia largura das câmaras de canto
const P = 15, W = 3.2, CAM = 4.6, NC = 7, FOLGA = 5;
// nv: nível dos monstros · z: um trecho por portão. t: enigma · n: quantos · b: bandos daquele trecho [monstro, quantos]
// alav (alavancas espalhadas) · marcas (obeliscos na ordem dos traços) · quebra (corações de pedra) · o resto é igual ao das dungeons
export const PROVA = {
  sant1: { n: 'Primeira Provação', rom: 'I', nv: 38, c: '#7fd0ff', ch: 'guar1', bau: 3, tx: 'O labirinto que mede a coragem. Ele muda de ideia, mas nunca de lugar.', z: [
    { t: 'alav', n: 3, b: [['esq_g', 4], ['esq_a', 3]] }, { t: 'gira', n: 4, b: [['golem', 2], ['esq_g', 4]] }, { t: 'marcas', n: 4, b: [['mago', 2], ['esq_a', 4]] }] },
  sant2: { n: 'Segunda Provação', rom: 'II', nv: 48, c: '#7af0b4', ch: 'guar2', bau: 4, tx: 'O labirinto que mede a paciência. As lâminas têm toda a do mundo.', z: [
    { t: 'quebra', n: 3, b: [['espec', 4], ['cavo', 2]] }, { t: 'placa', n: 4, b: [['lobso', 4], ['mago', 2]] }, { t: 'marcas', n: 5, b: [['cavo', 3], ['espec', 3]] }, { t: 'luzes', n: 5, b: [['golem', 2], ['lobso', 4]] }] },
  sant3: { n: 'Terceira Provação', rom: 'III', nv: 78, c: '#c79bff', ch: 'guar3', bau: 5, tx: 'O labirinto que mede a memória. Ele lembra de você melhor do que você dele.', z: [
    { t: 'alav', n: 4, b: [['obsid', 3], ['mago', 3]] }, { t: 'seq', n: 5, b: [['auto', 4], ['dron', 3]] }, { t: 'leva', n: 3, b: [['magma', 4], ['golmag', 1]] }, { t: 'marcas', n: 5, b: [['cavo', 3], ['chal', 3]] }, { t: 'onda', n: 3, k: [['espec', 5], ['obsid', 4], ['cavo', 4]], b: [['espec', 5]] }] },
  sant4: { n: 'Quarta Provação', rom: 'IV', nv: 98, c: '#ffd27a', ch: 'guar4', bau: 6, tx: 'O último labirinto mede o que sobrou. Dizem que ele termina onde você começa.', z: [
    { t: 'quebra', n: 4, b: [['oni', 2], ['onryo', 3]] }, { t: 'luzes', n: 6, b: [['cavo', 4], ['espec', 3]] }, { t: 'marcas', n: 6, b: [['yukio', 3], ['mago', 3]] }, { t: 'placa', n: 5, b: [['oni', 3], ['ashi', 3]] }, { t: 'alav', n: 5, b: [['obsid', 4], ['golmag', 2]] }, { t: 'seq', n: 6, b: [['onryo', 4], ['cavo', 3]] }] },
};
const TXT = {
  alav: n => [`Ache e puxe as ${n} alavancas do labirinto`, 'Puxar a alavanca', 'alavanca'], marcas: n => [`Ache os ${n} obeliscos e toque na ordem dos traços: do que tem menos ao que tem mais`, 'Tocar o obelisco', 'obelisco'],
  quebra: n => [`Ache e destrua os ${n} corações de pedra`], gira: () => ['Vire os 4 espelhos até a luz chegar ao centro', 'Virar o espelho', 'espelho'], luzes: n => [`Acenda as ${n} chamas. Cada uma mexe com as vizinhas`, 'Tocar a chama', 'chamas'],
  placa: n => [`Pise nas ${n} pedras do sol enquanto elas brilham`, undefined, 'pedrasol'], seq: () => ['Repita a canção das estátuas na ordem em que elas brilham', 'Tocar a estátua', 'estatueta'], leva: () => ['Leve a chama viva até os 3 altares antes que apague', 'Acender o altar', 'altarc', 'Pegar a chama viva'], onda: () => ['Aguente os três ecos no salão', undefined, 'circulo'],
};
const SALAO = { gira: 1, luzes: 1, placa: 1, seq: 1, leva: 1, onda: 1 };
// Um trecho: árvore de corredores entre a entrada e a saída, com alguns atalhos. Tenta sementes até ter cantos sem saída suficientes
function trecho(sem, ce, cs, Z) {
  const H = SALAO[Z.t], NR = 3, id = (c, r) => r * NC + c, pr = SALAO[Z.t] ? 0 : Z.n;
  for (let t = 0; t < 400; t++) {
    const r = rng(sem * 131 + t * 17), L = new Map(), liga = (a, b) => { (L.get(a) || L.set(a, []).get(a)).push(b); (L.get(b) || L.set(b, []).get(b)).push(a); }, vz = i => { const c = i % NC, l = i / NC | 0, o = []; if (c) o.push(i - 1); if (c < NC - 1) o.push(i + 1); if (l) o.push(i - NC); if (l < NR - 1) o.push(i + NC); return o; };
    const e = id(ce, 0), x = id(cs, NR - 1), h = H ? id(2 + (r() * 3 | 0), 1) : -1, pilha = [e], v = new Set([e]), dist = { [e]: 0 }; while (pilha.length) { const w = r() < .35 ? r() * pilha.length | 0 : pilha.length - 1, a = pilha[w], n = vz(a).filter(b => !v.has(b)); if (!n.length) { pilha.splice(w, 1); continue; } const b = n[r() * n.length | 0]; liga(a, b); v.add(b); dist[b] = dist[a] + 1; pilha.push(b); }
    const folha = [...v].filter(i => L.get(i).length === 1 && i !== e && i !== x && i !== h); if (dist[x] < 6 || folha.length < Math.min(5, pr + 2) || (H && L.get(h).length < 2)) continue;
    folha.sort((a, b) => dist[b] - dist[a]); const seg = folha.find(i => vz(i).every(b => b !== e)) ?? folha[0], res = folha.filter(i => i !== seg), ob = res.slice(0, pr); for (const i of [...v].sort((a, b) => dist[b] - dist[a])) { if (ob.length >= pr) break; if (![e, x, h, seg, ...ob].includes(i) && !ob.some(o => vz(o).includes(i))) ob.push(i); } if (ob.length < pr) continue;
    const sinal = res.find(i => !ob.includes(i)) ?? [...v].find(i => ![e, x, h, seg, ...ob].includes(i) && L.get(i).length < 4); // dois atalhos por trecho, longe das câmaras
    for (let k = 0, m = 0; k < 60 && m < 2; k++) { const a = r() * NC * NR | 0, b = vz(a)[r() * vz(a).length | 0]; if (L.get(a).includes(b) || [a, b].some(i => [seg, sinal, h, ...ob].includes(i))) continue; liga(a, b); m++; }
    return { L, e, x, h, seg, ob, sinal, dist, r };
  }
  throw new Error('labirinto sem saída');
}
export function planta(k, i) {
  const O = PROVA[k], N = O.z.length, sem = 900 + i * 37, r0 = rng(sem), sh = [], G = [], E = [], ARM = [], cel = [], seg = { o: [], g: N + 1, bau: null }; let ce = 3; const alt = N * 3 * P + N * FOLGA + 95, z0 = alt / 2 - 20, topo = [];
  sh.push(q(0, z0 + P + 1, 8, 7), q(0, z0 + P / 2, W, P / 2 + W)); const ent = [0, z0 + P + 4];
  O.z.forEach((Z, n) => {
    let cs = n === N - 1 ? 3 : (ce + 3 + (r0() * 2 | 0)) % NC; const T = trecho(sem + n * 7, ce, cs, Z), zt = z0 - n * (3 * P + FOLGA), pos = c => [(c % NC - 3) * P, zt - (c / NC | 0) * P], H = SALAO[Z.t]; topo.push(zt);
    const usa = new Set([T.seg, T.sinal, ...T.ob]), feito = new Set(), pas = []; for (const [a, L] of T.L) { const [x, z] = pos(a); sh.push(a === T.h ? q(x, z, 9.2, 9.2) : usa.has(a) ? q(x, z, CAM, CAM) : q(x, z, W + .5, W + .5)); for (const b of L) { const kk = Math.min(a, b) * 99 + Math.max(a, b); if (feito.has(kk)) continue; feito.add(kk); const [u, w] = pos(b); sh.push(x === u ? q(x, (z + w) / 2, W, P / 2 + W) : q((x + u) / 2, z, P / 2 + W, W)); pas.push([a, b, (x + u) / 2, (z + w) / 2, x === u ? 0 : PI / 2]); } }
    // passagem para o próximo trecho, com o portão no meio
    const [xs, zs] = pos(T.x), zp = zs - P - FOLGA; sh.push(q(xs, (zs + zp) / 2, W, (P + FOLGA) / 2 + W)); G.push([xs, (zs + zp) / 2, PI, W]); ce = cs;
    // o fundo de uma câmara é o lado oposto ao corredor
    const fundo = (c, d) => { const [x, z] = pos(c), L = T.L.get(c), [u, w] = pos(L[0]), a = Math.atan2(u - x, w - z); return [Math.round((x - S(a) * d) * 10) / 10, Math.round((z - K(a) * d) * 10) / 10]; }, livre = (c, d) => { const [x, z] = pos(c), L = T.L.get(c).map(pos); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!L.some(([u, w]) => Math.sign(u - x) === a && Math.sign(w - z) === b)) return [x + a * d, z + b * d]; return [x + d, z + d]; };
    const e = { t: Z.t, g: [n], cp: [] }, [tx, ac, ob, pega] = TXT[Z.t](Z.n); e.tx = tx; if (ac) e.ac = ac; if (ob) e.ob = ob; if (pega) e.pega = pega;
    if (H) { const [x, z] = pos(T.h); e.sala = [x, z]; e.o = Z.t === 'onda' ? [[x, z]] : Z.t === 'gira' ? roda(x, z, 6.2, 4, PI / 4) : Z.t === 'leva' ? roda(x, z, 7, 3, .6) : roda(x, z, 6.4, Z.n, .3); if (Z.t === 'leva') { e.src = [x, z]; e.T = 9; } if (Z.t === 'placa') e.T = 6.5; if (Z.t === 'seq') e.n = Math.min(6, 3 + i); if (Z.t === 'onda') { e.n = 3; e.k = Z.k; } }
    else { e.o = T.ob.map(c => fundo(c, Z.t === 'quebra' ? .6 : 2.7)); e.longe = 1; if (Z.t === 'quebra') e.k = 'corped'; }
    // bandos: nos cruzamentos, longe da porta de entrada do trecho; no salão, um a mais
    const cz = [...T.L.keys()].filter(c => c !== T.e && c !== T.h && c !== T.seg && T.dist[c] > 1).sort((a, b) => T.dist[a] - T.dist[b]), NB = 4 + (i > 1); for (let j = 0; j < NB; j++) { const c = cz[Math.floor((j + .5) / NB * cz.length)], [mk, nn] = Z.b[j % Z.b.length], [x, z] = pos(c); e.cp.push([mk, x, z, 2, nn]); } if (H && Z.t !== 'onda') { const [x, z] = pos(T.h); e.cp.push([Z.b[0][0], x, z, 5, Z.b[0][1]]); }
    // armadilhas nos corredores compridos. Todas têm um tempo que se aprende olhando
    const perto = new Set([T.e]), cd = pas.filter(p => !perto.has(p[0]) && !perto.has(p[1]) && p[0] !== T.h && p[1] !== T.h).sort((a, b) => S(a[0] * 12.9 + a[1] * 78.2 + sem) - S(b[0] * 12.9 + b[1] * 78.2 + sem)), TT = ['esp', 'serra', 'fogo']; cd.slice(0, 4 + i).forEach((p, j) => ARM.push({ k: TT[(j + n) % 3], x: p[2], z: p[3], a: p[4], f: j * .37 % 1, n }));
    seg.o.length < 3 && T.sinal !== undefined && seg.o.push(livre(T.sinal, CAM - .9)); if (n === (N / 2 | 0)) { const [x, z] = pos(T.seg), [u, w] = pos(T.L.get(T.seg)[0]); seg.bau = fundo(T.seg, 1.6); seg.gt = [(x + u) / 2, (z + w) / 2, Math.atan2(x - u, z - w), W]; for (let j = ARM.length; j--;) if (hyp(ARM[j].x - seg.gt[0], ARM[j].z - seg.gt[1]) < 3) ARM.splice(j, 1); }
    E.push(e); cel.push(T);
  });
  // arena do chefe, porta do tesouro, sala dos baús e a estátua
  const zf = z0 - N * (3 * P + FOLGA) + P, R = 22, zc = zf - P - FOLGA - R + 6, zt = zc - R - 24; sh.push(q(0, (zf - P + zc) / 2, W, (zf - P - zc) / 2 + 2), [0, zc, R], q(0, zc - R - 3, W + .6, 9), q(0, zt, 19, 13)); G.push([0, zc - R - 5, PI, W + .6], seg.gt); delete seg.gt;
  const baus = [], nb = O.bau; for (let j = 0; j < nb; j++) { const s = j % 2 ? 1 : -1, l = j / 2 | 0; baus.push([s * 15.6, Math.round((zt + 8 - l * 7.6) * 10) / 10, s > 0 ? -PI / 2 : PI / 2]); }
  E.push({ t: 'chefe', tx: 'Vença o guardião da provação' });
  return { n: 'Santuário do Despertar', sub: O.n, tm: k, sn: i + 1, liso: 1, alt: 4.1, fa: 1.6 + i * .5, ent, ch: [0, zc, O.ch], tes: [0, zt], bf: [0, zt + 3], baus, est: [0, zt - 8.6], sh, G, E, seg, arm: ARM, topo };
}
// Armadilha: [perigo ligado agora, quanto apareceu de 0 a 1, posição da serra]. T vem do relógio da sala, que volta a zero a cada 80 s
export const CICLO = { esp: 4, serra: 5, fogo: 5 };
export function armadilha(o, T) { const p = CICLO[o.k], u = ((T / p + o.f) % 1 + 1) % 1; if (o.k === 'serra') return [1, 1, S(u * 2 * PI) * 2.7]; if (o.k === 'esp') return [u > .56 && u < .9 ? 1 : 0, u < .5 ? 0 : u < .56 ? .16 : u < .9 ? 1 : 1 - (u - .9) * 10, 0]; return [u > .5 && u < .92 ? 1 : 0, u < .42 ? 0 : u < .5 ? .2 : u < .92 ? 1 : 1 - (u - .92) * 12, 0]; }
// pega quem está em cima: u ao longo do corredor, v de lado
export function pisou(o, T, x, z) { const [on, , p] = armadilha(o, T); if (!on) return false; const dx = x - o.x, dz = z - o.z, u = dx * S(o.a) + dz * K(o.a), v = dx * K(o.a) - dz * S(o.a); return o.k === 'serra' ? hyp(u, v - p) < 1.15 : Math.abs(u) < (o.k === 'esp' ? 1.7 : 1.1) && Math.abs(v) < W + .4; }
// Baús da sala do tesouro: um de cada tipo, na ordem em que aparecem
export const TBAU = [['ouro', 'Baú de moedas', '#ffd23f'], ['forja', 'Baú da forja', '#ff9a4a'], ['runa', 'Baú das runas', '#b98aff'], ['mat', 'Baú de materiais', '#8fe07a'], ['peca', 'Baú do arsenal', '#7fd0ff'], ['nobre', 'Baú do rei', '#ff7ab0']];
export const PENT = { n: 'Santuário do Despertar', lv: SNK.map(k => PROVA[k].nv) };
const mv = o => ({ b: 'mv', ...o }), G0 = { sp: 2.9, boss: true, chef: 1, dr: ['cristal', 1], hp: 28500, at: 130 };
export const SMOBS = {
  sentin: mv({ n: 'Sentinela do Santuário', hp: 185, at: 18, sp: 2.7, r: .6, xp: 44, g: 24, c: '#8fb4d8', c2: '#4a5872', df: .2, gsn: 1, mv: ['corte', 'avanco', 'esmaga'], dr: ['cristal', .8], w: 'raio', d: 'Ninguém lembra quem deu a ordem. Ela continua cumprindo.' }),
  arauto: mv({ n: 'Arauto das Provações', hp: 128, at: 18, sp: 2.4, r: .55, xp: 44, g: 26, c: '#b49ae0', c2: '#4c3a72', dist: 8, gsn: 1, mv: ['sombra', 'circulo', 'passo'], dr: ['po', .5], w: 'fogo', d: 'Anuncia quem chega. Até hoje, sempre com um ponto de interrogação.' }),
  corped: { b: 'ninho', still: 1, hid: 1, n: 'Coração de Pedra', hp: 340, at: 0, sp: 0, r: .8, xp: 30, g: 10, c: '#8fd8ff', c2: '#5a6a8a', dr: ['cristal', .3], d: 'Bate uma vez por século. Faz barulho.' },
  guar1: mv({ ...G0, n: 'O Guardião Adormecido', r: 1.5, xp: 24, g: 1200, c: '#7fd0ff', c2: '#8a94a8', w: 'raio', mv: ['corte', 'esmaga', 'investida'], fases: [{ hp: .66, f: 'A pedra racha. Embaixo dela tem luz.', mv: ['onda3', 'gira'] }, { hp: .33, f: '"Você ainda está dormindo?"', mv: ['terremoto', 'laminas'], ek: 'cristal', esc: 3, dica: 'Quebre os 3 cristais que protegem o guardião!' }], d: 'Dorme de olhos abertos há oitocentos anos. Acorda de mau humor.' }),
  guar2: mv({ ...G0, n: 'O Guardião Desperto', r: 1.55, xp: 28, g: 2200, c: '#7af0b4', c2: '#8a9a90', w: 'fogo', mv: ['corte', 'laminas', 'passo_r'], fases: [{ hp: .7, f: 'O segundo olho abre.', mv: ['aneis', 'investida'], k: 'golem', n: 2 }, { hp: .36, f: '"Eu lembro do seu golpe."', mv: ['terremoto', 'gira'], ek: 'cristal', esc: 4, dica: 'Quebre os 4 cristais que protegem o guardião!' }], d: 'Aprendeu o seu jeito de lutar na provação passada. Treinou desde então.' }),
  guar3: mv({ ...G0, n: 'O Guardião Coroado', r: 1.6, xp: 30, g: 3400, c: '#c79bff', c2: '#9088a8', w: 'gelo', mv: ['tres', 'laminas', 'passo_r', 'esmaga'], fases: [{ hp: .74, f: 'A coroa acende, ponta por ponta.', mv: ['aneis', 'eclipse'], k: 'espec', n: 3 }, { hp: .45, f: '"De joelhos, ou de pé. Tanto faz."', mv: ['meteoros', 'gira'], ek: 'cristal', esc: 4, dica: 'Quebre os 4 cristais que protegem o guardião!' }, { hp: .2, f: 'O chão devolve o seu reflexo.', mv: ['terremoto'] }], d: 'A coroa não é prêmio. É o peso que faltava.' }),
  guar4: mv({ ...G0, sp: 3.2, n: 'O Guardião do Véu', r: 1.7, xp: 34, g: 5200, c: '#ffd27a', c2: '#c0b090', w: 'alma', mv: ['tres', 'laminas', 'passo_r', 'investida'], fases: [{ hp: .78, f: 'As asas abrem, e o salão fica pequeno.', mv: ['aneis', 'meteoros'], k: 'cavo', n: 2 }, { hp: .5, f: '"Quatro vezes você veio. Quatro vezes eu esperei."', mv: ['eclipse', 'gira'], ek: 'cristal', esc: 5, dica: 'Quebre os 5 cristais que protegem o guardião!' }, { hp: .24, f: '"Agora, acorde."', mv: ['terremoto', 'trovoada'] }], d: 'O último a dormir. Só ele sabe quem você era antes.' }),
};
// O que fica salvo no herói. d: provações vencidas · e: estátuas tocadas · n: vezes · t: talentos escolhidos por classe
export const limpaAsc = (o, ok) => { const r = { d: 0, e: 0, n: 0, t: {} }; if (!o || typeof o !== 'object') return r; r.d = (o.d | 0) & 15; r.e = (o.e | 0) & r.d; r.n = Math.max(0, Math.min(9999, o.n | 0)); if (o.t && typeof o.t === 'object') for (const c of Object.keys(o.t).slice(0, 20)) if (ok(c)) { const L = Array.isArray(o.t[c]) ? [...new Set(o.t[c])].filter(i => Number.isInteger(i) && i >= 0 && i < 20) : [], n = L.filter(i => i < 10 || L.includes(i - 10)).slice(0, pontosAsc(r)); if (n.length) r.t[c] = n.filter(i => i < 10 || n.includes(i - 10)); } return r; };
export const pontosAsc = a => { let n = 0; for (let e = (a && a.e) | 0; e; e &= e - 1) n += 2; return n; };
// A tabuleta que abre cada provação: sai de monstro de verdade, uma por entrada. As duas primeiras começam perto do nível; a terceira é rara e a quarta é a mais difícil do jogo
export const CONV = SNK.map((_, i) => 'conv' + (i + 1)), CONVC = [.009, .0075, .0021, .0008], CONVB = [.3, .25, .08, .03];
export const convC = (i, eu, m, top, rk = 0, casa = 0) => eu < PENT.lv[i] - (i < 2 ? 3 : 2) || m < PENT.lv[i] - (i < 2 ? 6 : 4) ? 0 : top ? CONVB[i] : CONVC[i] * [1, 3, 8][rk] * (casa ? 2.5 : 1);
export const snPode = (v, i) => v.lv >= PENT.lv[i] && (!i || !!((v.asc && v.asc.d) >> i - 1 & 1));
