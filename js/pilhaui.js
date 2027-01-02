// O que a mochila mostra das pilhas: desenho de cada material, ficha e botões. E o menu dos marcos.
import { MATS, LVM, QILHA, QUESTS } from './data.js'; import { ilhaB, hortaB } from './missoes.js'; import { AMIGOS } from './vale.js';
import { SEMT, PMOD, semDe, brotoDe, origem, premioB } from './abismo.js';
import { matI, pilhas, espacos, valeM, PILHA, MOCHILA } from './pilha.js';
import { ARCA_ON } from './mapas.js'; import { WAYS } from './terrain.js';
// Uma forma por família. c: corpo, s: sombra, l: luz
const FORMAS = {
  rocha: '<path class="c" d="M14 24 30 10l18 8 8 20-10 14H18L8 40z"/><path class="s" d="M48 18l8 20-10 14H34l8-16z"/><path class="l" d="M14 24 30 10l6 14-12 8z"/>',
  tora: '<path class="c" d="M10 34 40 14c8-3 16 9 10 16L20 50z"/><path class="s" d="M14 44 52 22c1 4 0 7-2 8L20 50z"/><ellipse class="l" cx="15" cy="42" rx="8" ry="10" transform="rotate(-30 15 42)"/><ellipse class="s" cx="15" cy="42" rx="3.500" ry="5" transform="rotate(-30 15 42)"/>',
  peixe: '<path class="c" d="M6 18c6 1 10 5 13 9 5-7 12-11 20-11 11 0 17 9 20 16-3 7-9 16-20 16-8 0-15-4-20-11-3 4-7 8-13 9 3-5 4-9 4-14s-1-9-4-14z"/><path class="s" d="M59 32c-3 7-9 16-20 16-8 0-15-4-20-11 14 5 28 3 40-5z"/><circle class="l" cx="46" cy="27" r="4"/>',
  gema: '<path class="c" d="M32 6 50 24 32 58 14 24z"/><path class="s" d="M32 6 50 24 32 58z"/><path class="l" d="M32 6 41 24H23zM14 24h9l9 34z"/>',
  gel: '<path class="c" d="M8 46c0-20 9-32 24-32s24 12 24 32c0 9-48 9-48 0z"/><path class="s" d="M44 17c8 5 12 15 12 29 0 5-12 7-24 7 14-4 18-18 12-36z"/><ellipse class="l" cx="22" cy="28" rx="5" ry="8"/>',
  gota: '<path class="c" d="M32 5c11 16 18 24 18 35a18 18 0 0 1-36 0C14 29 21 21 32 5z"/><path class="s" d="M32 5c11 16 18 24 18 35 0 9-7 18-18 18 12-8 12-30 0-53z"/><path class="l" d="M22 36c0 8 4 12 8 14-9 0-13-8-8-14z"/>',
  folha: '<path class="c" d="M12 52C8 26 24 8 54 8c2 30-14 46-42 44z"/><path class="s" d="M12 52C28 34 40 22 54 8c2 30-14 46-42 44z"/><path class="n" d="M8 58C20 40 34 26 46 16"/>',
  cogu: '<path class="l" d="M25 34h14l3 20c-4 4-16 4-20 0z"/><path class="c" d="M6 34C8 16 20 8 32 8s24 8 26 26c-10 6-42 6-52 0z"/><path class="s" d="M44 11c8 4 13 12 14 23-6 3-14 5-22 5 8-7 12-16 8-28z"/><circle class="l" cx="22" cy="22" r="4"/><circle class="l" cx="37" cy="18" r="3"/>',
  presa: '<path class="c" d="M16 8c22 4 34 22 32 50C36 52 14 38 16 8z"/><path class="s" d="M16 8c22 4 34 22 32 50C46 36 36 20 16 8z"/><path class="l" d="M20 18c2 12 8 21 14 26-10-4-15-14-14-26z"/>',
  barra: '<path class="c" d="M12 26h32l10 22H4z"/><path class="l" d="M12 26l6-8h32l-6 8z"/><path class="s" d="M44 26l6-8 10 22-6 8z"/>',
  coroa: '<path class="c" d="M8 50 6 18l14 12L32 10l12 20 14-12-2 32z"/><path class="s" d="M32 10l12 20 14-12-2 32H32z"/><circle class="l" cx="32" cy="40" r="5"/>',
  neve: '<path class="n g" d="M32 6v52M10 19l44 26M54 19 10 45"/><path class="n" d="M25 11l7 6 7-6M25 53l7-6 7 6M11 28l9-3-2-9M53 36l-9 3 2 9M53 28l-9-3 2-9M11 36l9 3-2 9"/>',
  fogo: '<path class="c" d="M32 4c3 12 18 20 18 36a18 18 0 0 1-36 0c0-9 6-12 7-20 5 2 6 5 7 9 4-7 5-15 4-25z"/><path class="l" d="M32 32c2 6 8 9 8 16a8 8 0 0 1-16 0c0-6 5-9 8-16z"/>',
  fibra: '<path class="n g" d="M20 58C22 38 12 26 16 8M32 58c0-22 0-34 0-52M44 58c-2-20 8-32 4-50"/><path class="s" d="M14 36h36v9H14z"/>',
  po: '<path class="c" d="M4 52c10-4 14-22 28-22s18 18 28 22c-8 6-48 6-56 0z"/><path class="s" d="M32 30c14 0 18 18 28 22-4 3-16 4-28 4 8-6 8-18 0-26z"/><path class="l" d="M20 10l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM44 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>',
  frasco: '<path class="l" d="M24 6h16v8H24z"/><path class="c" d="M26 14h12v10c10 4 14 12 14 20 0 10-8 14-20 14s-20-4-20-14c0-8 4-16 14-20z"/><path class="s" d="M38 24c10 4 14 12 14 20 0 10-8 14-20 14 12-6 14-22 6-34z"/>',
  tabul: '<path class="c" d="M14 12q18-8 36 0l3 36q-21 10-42 0z"/><path class="s" d="M32 8q10 0 18 4l3 36q-10 5-21 5z"/><path class="l" d="M32 17l3.4 8.6L44 29l-8.600 3.400L32 41l-3.400-8.600L20 29l8.600-3.400zM21 45h22v2.600H21z"/><circle class="l" cx="20" cy="16" r="2"/><circle class="l" cx="44" cy="16" r="2"/>',
  selo: '<circle class="c" cx="32" cy="32" r="25"/><path class="s" d="M32 7a25 25 0 0 1 0 50c12-8 14-36 0-50z"/><path class="l" d="M32 16l4 11 12 1-9 7 3 12-10-7-10 7 3-12-9-7 12-1z"/>',
  olho: '<path class="l" d="M4 32C14 16 50 16 60 32 50 48 14 48 4 32z"/><circle class="c" cx="32" cy="32" r="13"/><circle class="s" cx="32" cy="32" r="6"/>',
  cora: '<path class="c" d="M32 56C10 42 6 30 8 20c3-12 18-13 24-2 6-11 21-10 24 2 2 10-2 22-24 36z"/><path class="s" d="M32 18c6-11 21-10 24 2 2 10-2 22-24 36 14-14 14-28 0-38z"/><path class="n" d="M32 18C30 8 36 6 40 4M20 44c8-4 6-12 12-14"/>',
  muda: '<path class="n g" d="M32 58V30"/><path class="c" d="M32 34C30 16 18 10 6 12c0 16 10 24 26 22z"/><path class="s" d="M32 34c2-18 14-24 26-22 0 16-10 24-26 22z"/><path class="l" d="M22 58h20l-4-6H26z"/>',
  saco: '<path class="c" d="M20 18C8 28 6 40 9 52c2 8 44 8 46 0 3-12 1-24-11-34z"/><path class="s" d="M44 18c12 10 14 22 11 34-1 4-12 6-23 6 14-8 18-24 12-40z"/><path class="l" d="M18 6c4 4 6 4 9 1 3 4 7 4 10 0 3 3 5 3 9-1l-3 12H21z"/><path class="n" d="M19 18h26"/><path class="l" d="M32 48V36M32 40c-6 0-9-3-9-7 6 0 9 3 9 7zM32 38c0-5 3-8 9-8 0 5-3 8-9 8z"/>',
  orbe: '<circle class="c" cx="32" cy="32" r="24"/><path class="s" d="M44 11a24 24 0 1 1-33 33c18 6 36-8 33-33z"/><ellipse class="l" cx="23" cy="21" rx="7" ry="5" transform="rotate(-35 23 21)"/><path class="n" d="M18 38c8 6 20 4 26-6"/>',
  talis: '<path class="n" d="M32 2v10"/><path class="c" d="M32 10 52 22v20L32 60 12 42V22z"/><path class="s" d="M32 10 52 22v20L32 60z"/><path class="l" d="M32 22l9 10-9 12-9-12z"/>',
  forja: '<path class="c" d="M14 24 28 8l20 6 8 20-10 20-24 4L8 44z"/><path class="s" d="M48 14l8 20-10 20-24 4 16-18z"/><path class="l" d="M28 8l20 6-14 10-20 0z"/><path class="n g" d="M20 34l10 6-4 10M34 24l4 14 10 2"/>',
  fossil: '<path class="c" d="M10 40C6 20 20 8 36 10c16 2 22 16 18 28-4 14-18 20-30 16-6-2-12-6-14-14z"/><path d="M34 34c4-4-2-10-8-6-8 5-4 18 6 18 14 0 18-16 10-24" style="fill:none;stroke:#1d1430;stroke-width:5;stroke-linecap:round"/>',
};
const DE = { pedraB: 'rocha', lenha: 'tora', peL: 'peixe', peC: 'peixe', peT: 'peixe', peB: 'peixe', peD: 'peixe', gelV: 'gel', gelA: 'gel', nucleo: 'fogo', esporo: 'cogu', erva: 'folha', alga: 'folha', coroa: 'coroa', presa: 'presa', fibra: 'fibra', ferro: 'barra', gelo: 'neve', po: 'po', tinta: 'frasco', selo: 'selo', conv1: 'tabul', conv2: 'tabul', conv3: 'tabul', conv4: 'tabul', olhov: 'olho', pedf: 'forja', luzv: 'gota', corv: 'cora', seRub: 'gota', seDou: 'gota', seVio: 'gota', mini: 'muda' };
export const grupoM = k => k.startsWith('s_') ? 'broto' : MATS[k]?.orb || /^[tf][A-Z]/.test(k) ? 'orbe' : 'mat';
// O ícone é uma foto do modelo 3D (matmodel.js). O desenho plano só aparece se a foto não puder ser tirada
let foto = null; export const poeFoto = (f, tem) => { foto = k => tem(k) ? f('mat', k) : ''; };
export const icoM = (k, th) => { if (k.startsWith('s_')) return `<img alt="" src="${th('mob', brotoDe(k.slice(2)))}">`; const I = foto && foto(k); if (I) return `<img class="mi3" alt="" src="${I}">`; const f = DE[k] || (/^f[A-Z]/.test(k) ? 'fossil' : MATS[k]?.orb ? 'orbe' : /^t[A-Z]/.test(k) ? 'talis' : /^ad[A-Z]/.test(k) ? 'saco' : 'gema'); return `<svg class="mi" viewBox="0 0 64 64" aria-hidden="true">${FORMAS[f]}</svg>`; };
const ORD = { broto: 0, orbe: 1, mat: 2 }, fixa = Object.keys(MATS);
export const ordemM = m => ord(m);
const ord = m => pilhas(m).sort(([a, x], [b, y]) => ORD[grupoM(a)] - ORD[grupoM(b)] || (grupoM(a) === 'broto' ? origem(b.slice(2)).t - origem(a.slice(2)).t || semDe(b.slice(2)).t - semDe(a.slice(2)).t : fixa.indexOf(a) - fixa.indexOf(b)) || (a < b ? -1 : a > b ? 1 : y - x));
// Célula de pilha: a mesma na mochila, no baú e no comprador
const cel = (q, [k, n], on, f) => { const I = matI(k); return `<button class="cel mc g-${grupoM(k)}${on ? ' on' : ''}" style="--r:${I.c}" title="${I.n}, ${n}" aria-label="${I.n}, ${n}" ${q.A(f)}>${icoM(k, q.thumb)}<em>${n}</em>${I.ti ? `<u class="or">${I.ti}</u>` : ''}</button>`; };
export const celulas = (q, v, sel, poe, g = '') => ord(v.mats).filter(([k]) => !g || grupoM(k) === g).map(p => cel(q, p, sel === p[0], () => poe(p[0])));
const uso = k => /^ad[A-Z]/.test(k) ? 'Use num canteiro da fazenda, ao plantar ou antes de colher.' : k.startsWith('s_') ? 'Plante na fazenda da Vó Benta.' : { luzv: 'Acende as lâmpadas do Pântano da Raiz-Mãe.', corv: 'Abre o Trono de Raízes, no Pântano da Raiz-Mãe.' }[k] || (/^t[A-Z]/.test(k) ? '' : /^se|^mini/.test(k) ? 'Gasta na Mesa da Seiva, na fazenda.' : /^enc\d/.test(k) ? 'Use na tela de Runas (U).' : MATS[k]?.orb ? 'Use na Arca.' : 'As forjas usam em receitas e melhorias.');
export const modsB = o => o.m.length ? `<ul class="mods">${o.m.map(m => `<li class="${PMOD[m].bom ? 'bom' : 'mau'}">${PMOD[m].n[0].toUpperCase() + PMOD[m].n.slice(1)}</li>`).join('')}</ul>` : '';
let fora = '';
export function fichaM(q, v, k, bt = '') {
  const I = matI(k), n = v.mats[k] || 0, o = I.or, s = k.startsWith('s_') && semDe(k.slice(2)), np = Math.ceil(n / PILHA);
  return `<div class="fi" style="--r:${I.c}"><header><b>${I.n}</b><small>${s ? `Semente ${SEMT[s.t].n}` : grupoM(k) === 'orbe' ? 'Encaixe ou talismã' : 'Material'}</small></header><div class="mgr">${icoM(k, q.thumb)}</div><p>${s && o ? `Veio de ${o.t ? `um mapa T${o.t}` : `um lugar de nível ${o.lv}`}. Nasce no nível ${o.t ? LVM(o.t) : o.lv}.` : MATS[k]?.o || ''} ${uso(k)}</p>${s && o ? modsB(o) + (premioB(o) ? `<p class="up">Prêmio da colheita: +${premioB(o)}%</p>` : '') : ''}<div class="enc">Você tem ${n}, em ${np} ${np === 1 ? 'pilha' : 'pilhas'}</div>${bt || `<p class="dm">Um comprador paga ${valeM(k)} ${valeM(k) === 1 ? 'moeda' : 'moedas'} por unidade.</p><div class="bs">${fora === k ? `<button class="bt" ${q.A(() => { fora = ''; q.net().act({ t: 'mfora', id: k }); })}>Jogar fora mesmo</button><button class="bt b" ${q.A(() => { fora = ''; q.render(); })}>Manter</button>` : `<button class="bt b" ${q.A(() => { fora = k; q.render(); })}>Jogar fora ${n % PILHA || PILHA}</button>`}</div>`}</div>`;
}
// Baú: clicar numa pilha muda de lado
export const bauM = (q, v, dir) => { const m = dir ? v.mats : v.bam, L = ord(m); return `<h3>${dir ? 'Pilhas' : 'Pilhas guardadas'} (${L.length})</h3><div class="gra gb">${L.map(p => cel(q, p, 0, () => q.net().act({ t: dir ? 'mg' : 'mt1', id: p[0] }))).join('') || '<p class="dm">Nada aqui.</p>'}</div>`; };
// Comprador: escolhe a pilha, vê o preço, vende
let vsel = ''; export const vendeM = (q, v) => { const L = ord(v.mats); if (!L.length) return ''; if (!(v.mats[vsel] > 0)) vsel = ''; const n = vsel ? Math.min(PILHA, v.mats[vsel]) : 0; return `<h3>Materiais</h3><div class="gra gb">${L.map(p => cel(q, p, vsel === p[0], () => { vsel = p[0]; q.render(); })).join('')}</div>${vsel ? `<button class="bt" ${q.A({ t: 'mvd', id: vsel })}>Vender ${n} de ${matI(vsel).n} por ${n * valeM(vsel)} moedas</button>` : '<p class="dm">Toque numa pilha para ver o preço.</p>'}`; };
// ---------- menu do marco ----------
let mw = 0; export const poeMarco = i => { mw = i; };
export function marco(q, close, show) {
  const v = q.net().pv.v, w = WAYS[mw] || WAYS[0], mi = ilhaB(v), ho = hortaB(v), Q = QUESTS[v.qi], hist = !!Q && (Q.lugar === 'ilha' || AMIGOS[Q.npc]?.esc || Q.pr === 'xicara'), arca = v.qi >= QILHA && (hist || v.qi >= QUESTS.length), go = (t, cl, h, s, ok, f) => `<button class="mdest ${cl}" ${q.A(f, !ok)}><i></i><span><b>${h}</b><small>${s}</small></span></button>`;
  return `<h2>${w.n}</h2><p class="dm">O marco responde ao seu toque. Para onde?</p><div class="mdests">${go('', 'esc', 'Minha ilha', mi ? 'Direto para a Ilha da Bruma' : 'Abre na missão da Capitã Íris, em Porto Latão', mi, () => { q.net().act({ t: 'mviaja', k: 'bruma' }); close(); })}${go('', 'faz', 'Plantação', ho ? 'Direto para a horta da Vó Benta' : 'Abre quando a horta for liberada na história', ho, () => { q.net().act({ t: 'mviaja', k: 'horta' }); close(); })}${arca ? go('', 'esc', 'Ilha do Véu', hist ? 'A sua missão espera lá' : ARCA_ON ? 'Arca dos mapas, Hibana e Tanu' : 'Forja da Hibana e barraca do Tanu', true, () => { q.net().act({ t: 'ilha' }); close(); }) : ''}${go('', 'via', 'Outro marco', `${v.ways.length} ${v.ways.length === 1 ? 'aceso' : 'acesos'} no mapa`, v.ways.length > 1, () => show('mapa'))}</div>`;
}
export { espacos, MOCHILA };
