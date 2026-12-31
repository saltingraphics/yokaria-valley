// O ar de cada pedaço das Terras Vastas: névoa, som ambiente, chão e música. Sem tela.
import { WP } from './vasto.js';
//             cor da névoa, força, perto, longe, [cor do que voa r g b, sobe]
export const WAR = {
  wdes: ['#ffdca0', .45, 90, 330, [1.1, .85, .5, 0]], wsav: ['#ffeebf', .3, 90, 330, [1, .95, .6, 0]], wpla: ['#dff0ff', .2, 100, 330, [1, 1, .8, .2]], wgig: ['#c9e4b8', .4, 60, 250, [.8, 1.1, .5, .3]],
  wsel: ['#8fb596', .6, 30, 170, [.75, 1.35, .6, .3]], wvul: ['#b0503c', .6, 45, 230, [2, .7, .2, -1.1]], wfer: ['#d8b48a', .45, 70, 280, [1.2, .85, .5, .2]], wcan: ['#ffc09a', .4, 90, 330, [1.1, .75, .5, 0]], wsal: ['#f2f0ff', .45, 90, 330, [1.1, 1.1, 1.25, .4]], wfad: ['#d8c4ff', .5, 45, 220, [1.4, .9, 1.6, .7]],
};
const DO = { hum: 'wpla', ped: 'wsav', des: 'wdes', vap: 'wfer', sel: 'wsel', vul: 'wvul', fad: 'wfad' }, SOM = { hum: 'reino', ped: 'vila', des: 'dunas', vap: 'porto', sel: 'bosque', vul: 'cinzas', fad: 'veu' };
export const WTM = { wdes: 'dunas', wsav: 'prado', wpla: 'prado', wgig: 'bosque', wsel: 'bosque', wvul: 'cinzas', wfer: 'engenho', wcan: 'dunas', wsal: 'dunas', wfad: 'veu' }, WCH = { wdes: 'areia', wcan: 'areia', wsal: 'areia', wvul: 'cinza', wfer: 'areia' };
for (const k in WP) { const p = WP[k]; WAR[k] = p.e === 'sel' || p.e === 'vul' ? [WAR[DO[p.e]][0], .4, 60, 280, WAR[DO[p.e]][4]] : WAR[DO[p.e]]; WTM[k] = SOM[p.e]; WCH[k] = p.e === 'des' ? 'areia' : p.e === 'sel' || p.al && p.e !== 'vap' ? 'grama' : 'pedra'; }
WAR.xare = WAR.xhum; WTM.xare = 'arena'; WCH.xare = 'areia';
export const WAMB = (n, d) => {
  const A = { wdes: { vento: 1.4, fundo: .2 }, wsav: { vento: 1, dia: d * .6, noite: n * .8, folha: .3 }, wpla: { folha: .7, vento: .7, dia: d, noite: n }, wgig: { folha: 1.4, vento: .5, dia: d, noite: n }, wsel: { folha: 1.4, noite: .5 + n * .7, gota: .5, sussurro: .4, sapo: n > .5 }, wvul: { fogo: 1.1, fundo: 1.2, vento: .5 }, wfer: { vento: .9, fundo: .8, fogo: .3 }, wcan: { vento: 1.3, fundo: .4 }, wsal: { vento: 1.1, frio: .4, sussurro: .3 }, wfad: { folha: .8, sinoK: .7, sussurro: .5, noite: .4 + n * .6, furin: .5 } };
  for (const k in WP) { const p = WP[k], q = A[DO[p.e]]; A[k] = { ...q, vento: (q.vento || 0) * .4, dia: (q.dia || 0) * .7, fogo: (q.fogo || 0) + .2 }; } A.xare = A.xhum; return A;
};
