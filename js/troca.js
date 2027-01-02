// Troca entre dois jogadores: o que cabe na mesa e quanto custa a taxa. Só regra: a simulação cobra e a tela mostra com a mesma conta.
import { RAR } from './data.js'; import { matI, valeM, nPilhas, MOCHILA } from './pilha.js';
export const MESA = 12; // quantas coisas diferentes cada um põe na mesa
// Taxa de uma peça, pela raridade: Normal, Mágico, Raro, Épico e Lendário. Conjunto e Único têm a própria
export const TXR = [10, 40, 150, 500, 1500], TXSET = 2500, TXUQ = 4000;
export const taxaI = i => i.uq ? TXUQ : i.set ? TXSET : TXR[i.r] || TXR[0];
// Material não tem raridade escrita: quanto mais raro, mais o comprador paga por ele. A taxa é 5% disso, no mínimo 1 moeda por unidade
export const taxaM = k => Math.max(1, Math.round(valeM(k) * .05));
// As linhas da conta, para a tela: [nome, quantos, taxa de cada, cor]
export function contaT(its, m) {
  const L = new Map(), soma = (k, n, q, t, c) => { const e = L.get(k); if (e) e[1] += q; else L.set(k, [n, q, t, c]); };
  for (const i of [...its].sort((a, b) => taxaI(b) - taxaI(a))) soma('i' + taxaI(i), i.uq ? 'Único' : i.set ? 'Conjunto' : RAR[i.r].n, 1, taxaI(i), i.uq || i.set ? '' : RAR[i.r].c);
  for (const k in m) if (m[k] > 0) soma('m' + k, matI(k).n, m[k], taxaM(k), matI(k).c); return [...L.values()];
}
export const taxaT = (its, m) => contaT(its, m).reduce((a, [, q, t]) => a + q * t, 0);
export const naMesa = o => o.it.length + Object.keys(o.m).filter(k => o.m[k] > 0).length;
// Cada um paga a taxa do que entrega. Pode sair das moedas que está recebendo na mesma troca
export const pagaT = (ouro, da, recebe, taxa) => ouro >= da && ouro - da + recebe >= taxa;
// Cabe na mochila depois de sair o que sai e entrar o que entra?
export function cabeT(v, sai, entra, nEntra) { const m = { ...v.mats }; for (const k in sai.m) m[k] = (m[k] || 0) - sai.m[k]; for (const k in entra.m) m[k] = (m[k] || 0) + entra.m[k]; return v.bag.length - sai.it.length + nEntra + nPilhas(m) + nPilhas(v.runas) <= MOCHILA; }
