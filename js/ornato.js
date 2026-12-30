// Acabamento das janelas: palco do herói, partículas, cenário da temporada e deslize entre páginas. Só monta HTML; o desenho fica no fim do style.css.
// Dourado claro continua querendo dizer "pode tocar". Enfeite é bronze (--brz), para ninguém confundir com botão.
import { LITE } from './device.js';
const agora = () => performance.now(), menos = () => matchMedia('(prefers-reduced-motion: reduce)').matches, sorte = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
// As telas são refeitas a cada mudança; este relógio faz as animações que não param continuarem de onde estavam
import { ic } from './icons.js';
export const relogio = () => `--t:${(-agora() / 1000).toFixed(2)}s`;
export const SETA = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15.500 4 7.500 12l8 8' : 'M8.500 4l8 8-8 8'}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
// Partículas que sobem devagar. tipo: 'es' esporos, 'br' brasas, 'po' poeira de luz
export const motes = (n, tipo = 'po') => `<span class="o-mt ${tipo}" aria-hidden="true">${Array.from({ length: LITE ? Math.ceil(n / 2) : n }, (_, i) => `<i style="--x:${(sorte(i) * 100).toFixed(1)}%;--d:${(6 + sorte(i + 40) * 8).toFixed(1)}s;--a:${(-sorte(i + 80) * 14).toFixed(1)}s;--k:${(.4 + sorte(i + 120)).toFixed(2)};--v:${((sorte(i + 160) - .5) * 60).toFixed(0)}px"></i>`).join('')}</span>`;
// Deslize com direção: guarda a página de cada tela e devolve a classe só enquanto o movimento dura
const ONDE = new Map(), DURA = 460;
export function desliza(tela, pagina, ordem) {
  const a = ONDE.get(tela), t = agora(); let o = a; if (!a || t - a.v > 1e4 && a.p !== pagina) o = { p: pagina, n: ordem, t: -1e9, c: '' }; else if (a.p !== pagina) o = { p: pagina, n: ordem, t, c: ordem >= a.n ? 'o-d' : 'o-e' }; o.v = t; ONDE.set(tela, o);
  const ja = t - o.t; return ja < DURA ? { c: o.c, s: `--at:${-Math.round(ja)}ms` } : { c: '', s: '' };
}
export const zeraDeslize = tela => ONDE.delete(tela);
// Palco: raios, pedestal e quem está em cima. pe: altura do pé no quadro; setas: [voltar, avançar] já com o atributo do q.A
export const palco = (dentro, { c = '#8fb0ff', pe = 88, base = 1, setas, d = { c: '', s: '' }, tipo = 'po' } = {}) => `<figure class="o-pa" style="--r:${c};--pe:${pe}%;${relogio()}"><span class="o-ra" aria-hidden="true"></span>${motes(12, tipo)}<div class="o-ds ${d.c}" style="${d.s}">${base ? '<span class="o-bs" aria-hidden="true"></span>' : ''}${dentro}</div>${setas ? `<button class="o-st e" data-o="e" aria-label="Anterior" ${setas[0]}>${SETA(-1)}</button><button class="o-st d" data-o="d" aria-label="Próximo" ${setas[1]}>${SETA(1)}</button>` : ''}</figure>`;
// Rola de lado com freio suave. Procura o elemento a cada quadro porque a tela pode ser refeita no meio
let vez = 0; export function rola(sel, alvo, ms = 620) {
  const e = document.querySelector(sel); if (!e) return; const fim = Math.max(0, Math.min(alvo, e.scrollWidth - e.clientWidth)); if (menos()) { e.scrollLeft = fim; return; } const de = e.scrollLeft, t0 = agora(), eu = ++vez;
  const f = () => { const x = document.querySelector(sel); if (!x || eu !== vez) return; const p = Math.min(1, (agora() - t0) / ms); x.scrollLeft = de + (fim - de) * (1 - Math.pow(1 - p, 4)); if (p < 1) requestAnimationFrame(f); }; f();
}
export const paraRola = () => { vez++; };
// Setas do teclado passam para o lado em qualquer tela que tenha as setas do palco
if (typeof document !== 'undefined') document.addEventListener('keydown', e => { const k = e.key === 'ArrowLeft' ? 'e' : e.key === 'ArrowRight' ? 'd' : ''; if (!k || e.repeat || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.closest?.('[role=radiogroup]')) return; const b = document.querySelector(`#panel [data-o="${k}"]`); if (b && !b.disabled) { b.click(); e.preventDefault(); } });
// ---------- cenário do passe: a caverna dos cogumelos, em três planos ----------
function plano(seed, n, W, H, alt, larg, corpo, brilho) {
  let h = ''; for (let i = 0; i < n; i++) { const r = k => sorte(seed + i * 7 + k), x = (i + .2 + r(0) * .6) * W / n, a = alt * (.5 + r(1) * .7), w = larg * (.6 + r(2) * .7), y = H - a, q = (r(3) - .5) * w * .5, t = w * .13;
    h += `<path d="M${x - t} ${H}Q${x - t + q} ${y + a * .5} ${x + q - t * .6} ${y}h${t * 1.2}Q${x + t + q} ${y + a * .5} ${x + t} ${H}z" fill="${corpo}"/><path d="M${x + q - w / 2} ${y + 4}Q${x + q - w * .46} ${y - w * .5} ${x + q} ${y - w * .54}Q${x + q + w * .46} ${y - w * .5} ${x + q + w / 2} ${y + 4}Q${x + q} ${y + w * .13} ${x + q - w / 2} ${y + 4}z" fill="${corpo}"/>`;
    if (brilho) h += `<path d="M${x + q - w * .43} ${y + 5}Q${x + q} ${y + w * .11} ${x + q + w * .43} ${y + 5}" fill="none" stroke="${brilho}" stroke-width="${w * .035}" stroke-linecap="round" opacity=".32"/>${[[-.24, -.2, .055], [.05, -.36, .07], [.26, -.17, .045]].map(([a, b, c]) => `<ellipse cx="${x + q + a * w}" cy="${y + b * w}" rx="${c * w}" ry="${c * w * .75}" fill="${brilho}" opacity=".22"/>`).join('')}`; }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${h}<path d="M0 ${H}V${H - 26}Q${W * .2} ${H - 52} ${W * .42} ${H - 24}T${W * .8} ${H - 34}T${W} ${H - 22}V${H}z" fill="${corpo}"/></svg>`;
}
let feito = ''; export const cenario = px => { feito ||= `<i class="p1">${plano(3, 17, 1900, 800, 430, 120, '#2b2c66', '')}</i><i class="p2">${plano(31, 13, 1900, 700, 330, 150, '#23265a', '#8f7be8')}</i><i class="p3">${plano(77, 11, 1900, 560, 300, 130, '#171b45', '#6fd6f0')}</i>`; return `<div class="o-ce" style="--px:${px.toFixed(3)};${relogio()}" aria-hidden="true">${feito}${motes(26, 'es')}</div>`; };
// Quadro de quando não há nada: medalhão, título, explicação e, se houver, o que fazer.
export const vazio = (i, t, s, x = '') => `<div class="rp-vz"><span>${ic(i)}</span><b>${t}</b><small>${s}</small>${x}</div>`;
