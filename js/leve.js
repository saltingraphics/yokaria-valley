// Herói enxuto: a forma que viaja pela sala e fica na conta. Cada peça vira uma lista curta e o que se recalcula não vai junto.
// A classe leva a marca "4:". As antigas ainda são lidas: "2:" (0.16, com encaixes nas peças) e "3:" (0.17, sem luvas nem lados). Um jogo antigo não a conhece e deixa o herói quieto, em vez de abrir e apagar o que não entende.
import { soma } from './itens.js'; import { skNome } from './colecao.js'; import { UNICOS } from './unicos.js'; import { BN, WT } from './data.js';
const SL = ['arma', 'elmo', 'peito', 'botas', 'amuleto', 'luvas'], FT = ['', 'placa', 'couro', 'manto'], MARCA = '4:', LIDAS = /^[234]:/;
// A lista de uma peça vira um texto com barras, sem aspas nem zeros. Se algo nela não couber nesse molde, viaja como lista mesmo
const NUM = new Set([1, 2, 3, 7, 12, 13]), desata = s => s.split('|').map((x, i) => x === '' ? 0 : NUM.has(i) || i === 8 && x === '1' || i === 15 && /^\d+$/.test(x) ? +x : x), ata = q => { const s = q.map(x => x === 0 ? '' : x).join('|'); return JSON.stringify(desata(s)) === JSON.stringify(q) ? s : q; };
// Atributos num texto só: nome, valor e uma letra maiúscula que junta faixa (0 a 5) e origem (0 a 3). "crit8.1E" é crítico 8,1
const txt = L => L.map(([k, v, t, o]) => k + v + String.fromCharCode(65 + t * 4 + o)).join(''), lin = s => typeof s === 'string' ? [...s.slice(0, 400).matchAll(/([a-z]+)([\d.]+)([A-X])/g)].map(m => { const c = m[3].charCodeAt(0) - 65; return [m[1], +m[2], c >> 2, c & 3]; }) : [];
// Nome que o jogo sabe refazer não viaja
const nomeDe = (uq, sk, sl, c, r) => (typeof uq === 'string' && Object.hasOwn(UNICOS, uq) ? UNICOS[uq].n : '') || (sk ? skNome(sk, sl, c, r) : '') || '';
// Começo do nome que a peça já diz ("Par de botas", "Cajado de Guerra") vira um til
const base = (sl, w) => (sl === 'arma' ? WT[w] && WT[w].n : BN[sl]) || '';
const curto = i => { const b = base(i.sl, i.w); return b && typeof i.n === 'string' && i.n.startsWith(b) ? '~' + i.n.slice(b.length) : i.n; }, longo = (n, sl, w) => typeof n === 'string' && n[0] === '~' ? base(sl, w) + n.slice(1) : n;
const fecha = cls => i => { if (!i || Array.isArray(i) || !i.ax || !SL.includes(i.sl)) return i; const q = [i.id, SL.indexOf(i.sl), i.r, i.lv, i.n === nomeDe(i.uq, i.sk, i.sl, i.c || '', i.r) ? 0 : curto(i), i.ru[0] || 0, txt(i.ax), i.up || 0, i.c === cls ? 1 : i.c || 0, i.tm || 0, i.sk || 0, i.w || 0, 0, (i.ab ? 1 : 0) + (i.x ? 2 : 0) + (i.g ? 4 : 0) + 8 * Math.max(0, FT.indexOf(i.bt || '')), i.uq || 0, i.fr || 0, i.ve ? txt(i.ve) : 0, i.bs || 0, i.set || 0]; while (q.at(-1) === 0) q.pop(); return ata(q); };
const abre = cls => q => { if (typeof q === 'string') q = desata(q.slice(0, 900)); if (!Array.isArray(q)) return q; const [id, sl, r, lv, n, nt, ax, up, c0, tm, sk, w, ru, m, uq, fr, ve, bs, set] = q, c = c0 === 1 ? cls : c0, i = { id, sl: SL[sl], r, lv, up: up || 0, c: c || '', n: longo(n, SL[sl], w) || nomeDe(uq, sk, SL[sl], c || '', r), st: {}, ru: Array.isArray(ru) ? ru : typeof nt === 'string' ? [nt] : [], ax: lin(ax) }; if (w) i.w = w; if (tm) i.tm = tm; if (sk) i.sk = sk; if (uq) i.uq = uq; if (m & 1) i.ab = 1; if (m & 2) i.x = 1; if (m & 4) i.g = 1; if (m >> 3 & 3) i.bt = FT[m >> 3 & 3]; if (fr) i.fr = fr; if (ve) i.ve = lin(ve); if (bs) i.bs = bs; if (set) i.set = set; return i; };
const troca = (p, f) => ({ ...p, bag: (p.bag || []).map(f), bau: (p.bau || []).map(f), eq: Object.fromEntries(Object.entries(p.eq || {}).map(([k, i]) => [k, f(i)])) });
const nova = p => typeof p?.cls === 'string' && LIDAS.test(p.cls) && Array.isArray(p.bag) && Array.isArray(p.bau);
export const leva = p => !p || nova(p) ? p : { ...troca(p, fecha(p.cls)), cls: MARCA + p.cls };
// Sem os números somados: quem chama é o clean, que confere tudo e soma de novo
// Classe 1 numa peça quer dizer "a mesma do herói"
export const traz = p => { if (!nova(p)) return p; const cls = p.cls.replace(LIDAS, ''); return { ...troca(p, abre(cls)), cls }; };
// Para a tela do convidado: já com os números
export const mostra = p => { if (!nova(p)) return p; const v = traz(p); for (const i of [...v.bag, ...v.bau, ...Object.values(v.eq)]) if (i && i.sl) soma(i); return v; };
