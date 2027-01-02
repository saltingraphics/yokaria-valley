// A janela de entrada em grupo: quem chamou vê a resposta de cada um; quem foi chamado confirma ou não.
import { AR } from './areas.js'; import { DIF, DPREMIO, dgNivel } from './masmorra.js'; import { ehSn, PROVA, CONV, SNK } from './santuario.js'; import { CLS, MATS } from './data.js'; import { ic } from './icons.js'; import { jan } from './telas.js';
const CERTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l5 5L19.500 7.500" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ST = [['Longe da entrada', 'map'], ['Pensando', 'rRelogio'], ['Vai entrar', ''], ['Não vai', 'x'], ['', 'lock']];
export function gdgT(q) {
  const G = q.net().pv.gd; if (!G) return ''; const sn = ehSn(G.k), n = sn ? PROVA[G.k].n : AR[G.k].n, c = (DPREMIO[G.k] || {}).c || '#ffe27a', lv = sn ? null : dgNivel(G.k, G.d), longe = G.L.filter(l => l[3] === 0), vao = G.L.filter(l => l[3] === 2).length, resp = v => q.A({ t: 'gdr', v });
  const cab = `<header class="gd-t" style="--c:${c}"><i>${ic('jaula')}</i><div><h2>${n}</h2><p>${sn ? `Cada um usa a própria ${MATS[CONV[SNK.indexOf(G.k)]].n}` : `${DIF[G.d].n}. Monstros do nível ${lv[0]}, chefe no ${lv[1]}`}</p></div></header>`;
  const lista = `<ul class="gd-l">${G.L.map(([nm, cl, l, s, pq]) => `<li class="s${s}"><i>${s === 2 ? CERTO : ic(ST[s][1])}</i><div><b>${nm}</b><small>${CLS[cl].n}, nível ${l}</small></div><span>${pq || ST[s][0]}</span></li>`).join('')}</ul>`;
  const pe = G.dono ? `${longe.length ? `<p class="gd-a" role="status">${longe.map(l => l[0]).join(', ')} ${longe.length > 1 ? 'não estão' : 'não está'} perto. Peça para chegar a até 2 metros de você.</p>` : ''}<footer><button class="bt b" ${resp(0)}>Cancelar</button><button class="k-bt bt" ${resp(1)}>${vao ? 'Entrar com quem aceitou' : 'Entrar sem o grupo'}</button></footer>`
    : G.eu === 2 ? `<p class="gd-e" role="status">Você vai entrar. Esperando o resto do grupo.</p><footer><button class="bt b" ${resp(0)}>Desistir</button></footer>` : `<footer><button class="bt b" ${resp(0)}>Agora não</button><button class="k-bt bt" ${resp(1)}>Participar</button></footer>`;
  return jan(q, { ti: G.dono ? 'Chamando o grupo' : 'Convite de dungeon', sub: G.dono ? 'A entrada abre quando todos responderem' : `${G.de} quer entrar com você`, icone: ic('party'), cl: 'k-cvd', corpo: cab + lista + pe });
}
