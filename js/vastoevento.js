// O Torneio dos Humanos, na arena de Valdória: quatro lutas seguidas e a campeã no fim. Também diz quem aparece nos acontecimentos soltos das Terras Vastas.
import { ARENA } from './vasto.js'; import { VIVE } from './vastocampo.js';
const S = Math.sin, C = Math.cos, hyp = Math.hypot;
export const LOCALV = { xare: ['whes', 'whla'], ...Object.fromEntries(Object.entries(VIVE).map(([k, L]) => [k, L.slice(0, 3).map(q => q[0])])) };
export const PUBV = { cacada: 1.5, fenda: 1, coleta: .4, estrela: .8 };
export const EVTV = { torneio: 'Torneio dos Humanos' };
const LUTAS = [
  ['Primeira luta: Otávio, o Lanceiro', 'Uma lança e nenhuma pressa', [['whla', 'Otávio, o Lanceiro']]],
  ['Segunda luta: Inês Meia-Lua', 'Ela cumprimenta. Depois some', [['whes', 'Inês Meia-Lua']]],
  ['Terceira luta: as irmãs Falcão', 'Uma atira, a outra segura você no lugar', [['whar', 'Lia Falcão'], ['whla', 'Nara Falcão']]],
  ['Semifinal: a Guarda do Rei', 'Os três treinam juntos há dez anos', [['whes', 'Capitão Bento Real'], ['whla', 'Sargento Pedra'], ['whar', 'Olho de Vidro']]],
  ['Final: Aldara, a Invicta', 'Quarenta torneios. Nenhuma derrota', [['wcamp', '']]],
];
const dentro = p => hyp(p.x - ARENA.x, p.z - ARENA.z) < 27;
const todos = (E, f) => { for (const q of E.near(ARENA.x, ARENA.z, 60)) f(q); };
export const DEFVA = {
  torneio: {
    start(E, e) { e.x = ARENA.x; e.z = ARENA.z; e.R = 26; e.zn = 'xare'; e.w = 0; e.fora = 0; e.tx = 'Entre na arena para começar'; let l = 0; for (const p of E.near(ARENA.x, ARENA.z, 90)) l = Math.max(l, p.v.lv); e.lv = Math.max(70, Math.min(100, l)); },
    luta(E, e) { const [n, tx, L] = LUTAS[e.w]; E.stage(e, 2, n); e.nw = E.s.t + 1; todos(E, q => E.s.tell(q, 'elite', n, tx)); L.forEach(([k, nm], i) => { const a = 3.14 + (i - (L.length - 1) / 2) * .8, m = E.mob(e, k, ARENA.x + S(a) * 19, ARENA.z + C(a) * 19, { ag: 1, r: 14, hx: ARENA.x, hz: ARENA.z, lv: e.lv }); if (nm) { m.nm = nm; m.mh = m.hp = Math.round(m.hp * (L.length > 1 ? 3.2 : 4.6)); m.at *= 1.1; } }); },
    tick(E, e, dt) {
      const P = E.near(ARENA.x, ARENA.z, 27); if (e.st === 0) { if (P.length) { E.stage(e, 1, 'O público levanta. Prepare-se'); E.s.emit('grito', 0, 'torneio'); } return; }
      if (e.st === 5) { if (e.t > 5) E.end(e, { xp: 200, gold: 400, item: 3, rune: .5, pot: 4, m: ['selo', 2], tx: 'Valdória inteira grita o seu nome' }); return; }
      if (!P.length) { e.fora += dt; e.tx = 'Volte para a arena!'; if (e.fora > 9) return E.end(e, { no: 'Quem sai da arena perde a luta. Fale com a Mestra Bruna para tentar de novo.' }); return; } e.fora = 0;
      if (e.st === 1 && e.t > 3.4) return this.luta(E, e);
      if (e.st === 2) { const M = E.mobs(e); e.tx = LUTAS[e.w][0]; if (M.length) { let h = 0, t = 0; for (const m of M) { if (m.d.hum) { h += m.hp; t += m.mh; const d = hyp(m.x - ARENA.x, m.z - ARENA.z); if (d > 25.5) { m.x = ARENA.x + (m.x - ARENA.x) / d * 25; m.z = ARENA.z + (m.z - ARENA.z) / d * 25; } } } if (t) e.pg = 1 - h / t; } else if (E.s.t > e.nw) { e.pg = -1; e.w++; for (const p of P) E.s.heal(p, p.c.hp * .35); if (e.w >= LUTAS.length) { E.stage(e, 5, 'O humano mais forte'); todos(E, q => E.s.tell(q, 'msg', 'Aldara ajoelha, ri e entrega a coroa: "Até que enfim."')); for (let i = 0; i < 6; i++) E.after(e, i * .6, () => E.s.emit('fx', 'luz', Math.round(ARENA.x + S(i) * 9), Math.round(ARENA.z + C(i) * 9))); } else E.stage(e, 1, 'Respire. ' + LUTAS[e.w][0]); } }
    },
  },
};
export function abreTorneio(s, p) { if (s.E.L.some(e => e.k === 'torneio')) return s.tell(p, 'msg', 'O torneio já começou. Entre na arena!'); if (p.v.lv < 60) return s.tell(p, 'msg', 'Mestra Bruna olha você de cima a baixo: "Volte no nível 60. Eu guardo a vaga."'); s.E.start('torneio', ARENA.x, ARENA.z, {}); }
export { dentro as naArena };
