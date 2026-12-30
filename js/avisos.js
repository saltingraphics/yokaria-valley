// Conta ao servidor as vitórias que aparecem no canal do mundo no Discord. Só fala quem abriu a sala, para não repetir.
import { mundo } from './praca.js';
import { DAREAS, DIF } from './masmorra.js';
import { SNK, PROVA } from './santuario.js';
const nomes = net => Object.values(net.s.pl).map(p => p.n);
export function conta(e, net) {
  if (!net || !net.host) return; const [k, ...a] = e;
  if (k === 'wb' && a[0] === 'vence') mundo({ k: a[1] === 'vesper' ? 'vesper' : 'grum', g: a[4] }); else if (k === 'wb' && a[0] === 'vem' && a[1] === 'vesper') mundo({ k: 'vespervem', g: nomes(net) });
  else if (k === 'dgfim' && (PROVA[a[0]] || DAREAS[a[0]])) mundo(SNK.includes(a[0]) ? { k: 'provacao', g: nomes(net), n: PROVA[a[0]].n, s: a[2] } : { k: 'dungeon', g: nomes(net), n: DAREAS[a[0]].n, d: Math.min(DIF.length - 1, a[1] | 0), s: a[2] });
}
