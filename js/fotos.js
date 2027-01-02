// Fotos dos menus (monstros, montarias, peças). As prontas vêm de retratos.js. As que faltam nascem uma por vez,
// só as que estão na tela: fazer todas de uma vez parava o jogo por até 30 s ao abrir o bestiário.
const FILA = new Map(), VAZIA = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22256%22 height=%22256%22/%3E#foto', JA = new Map(); let PRONTAS = {}, faz = null, num = 0, liga = 0;
export const tarda = k => /^(mob|mount|npc|fora|peca|mat|ferr|item|bcasa|bnav|benf)$/.test(k);
export const usaFotos = f => { faz = f; };
export const trazFotos = () => import('./retratos.js').then(m => { PRONTAS = m.RETRATOS; }).catch(() => { });
const chave = (k, id) => k + ',' + id;
export function foto(k, id, cls = '') {
  const c = k === 'heroi' ? chave(k, cls) : chave(k, id) + (k === 'item' ? ',' + cls : ''), p = JA.get(c) || PRONTAS[c]; if (p) return p;
  let f = FILA.get(c); if (!f) FILA.set(c, f = { k, id, u: VAZIA + ++num + '_' }); if (!liga) liga = setTimeout(anda, 30); return f.u;
}
const alvos = u => document.querySelectorAll(`img[src="${u}"],image[href="${u}"]`);
function anda() {
  liga = 0; const t = performance.now(); let fez = 0, resta = 0;
  for (const [c, f] of FILA) {
    const L = [...alvos(f.u)]; if (!L.length) { FILA.delete(c); continue; }
    if (fez && performance.now() - t > 10 || !L.some(e => { const r = e.getBoundingClientRect(); return r.bottom > -60 && r.top < innerHeight + 60 && r.width > 0; })) { resta++; continue; }
    let s = PRONTAS[c]; if (!s) { fez = 1; try { s = faz(f.k, f.id); } catch (e) { console.error('foto', c, e); s = ''; } } JA.set(c, s); FILA.delete(c); for (const e of L) e.setAttribute(e.tagName === 'IMG' ? 'src' : 'href', s);
  }
  if (resta) liga = setTimeout(anda, fez ? 24 : 160);
}
