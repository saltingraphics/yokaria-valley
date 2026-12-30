// Antes de abrir o jogo: procura atualização, baixa só o que mudou e só então monta o reino.
// No aplicativo a tela do launcher já abriu antes, então aqui só a lanterna acompanha. No navegador a mesma tela do launcher aparece aqui (portal.js).
import { V, NOSITE } from './versao.js'; import { confere as barra, solta } from './carrega.js'; import { abre } from './portal.js';
const $ = q => document.querySelector(q), espera = ms => new Promise(r => setTimeout(r, ms)), mb = n => n < 1e5 ? Math.ceil(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB', GUARDA = 'lumiar.arquivos', VOLTOU = 'lumiar.voltou';
export const maior = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
// Só o que o jogo precisa para abrir. Fotos e sons chegam sozinhos quando são usados
export const precisa = (m, tem) => Object.entries(m.arquivos).filter(([f, a]) => /^(js|vendor)\/[\w./-]+\.js$|^style\.css$/.test(f) && !f.includes('..') && tem[f] !== a[0].slice(0, 12)).map(([f, a]) => [f, a[0].slice(0, 12), a[1]]);
export const valida = m => !!m && /^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(m.v) && !!m.arquivos && Array.isArray(m.arquivos['js/main.js']);
const ler = (g, k) => { try { return g.getItem(k); } catch { return null; } }, por = (g, k, v) => { try { g.setItem(k, v); } catch { } };
let pulou = false, T = null; const confere = (n, t, solto) => { if (!T) return barra(n, t); T.diz(t); T.anda(solto ? null : n); }; function botao(sim) { if (T) return T.pular(sim ? () => { pulou = true; } : null); let b = $('#load .pul'); if (!sim) { b?.remove(); return; } if (b || !$('#load .ca')) return; b = document.createElement('button'); b.className = 'pul'; b.textContent = 'Entrar sem esperar'; b.onclick = () => { pulou = true; }; $('#load .ca').append(b); }
const busca = (u, ms, o) => fetch(u, { ...o, signal: AbortSignal.timeout(ms) });
// Volta a abrir a página quando a versão baixada não é a que está rodando. Uma vez só por versão, para nunca ficar dando voltas
function reabre(v) { if (ler(sessionStorage, VOLTOU) === v) return false; por(sessionStorage, VOLTOU, v); location.reload(); return true; }
async function noApp(e) {
  const t0 = performance.now(); for (; !pulou; e = await busca('/api/lancador', 4000).then(r => r.json())) {
    if (e.pronto && e.fase === 'pronto') break; if (e.fase === 'baixando') confere(e.total ? e.feito / e.total : 0, `Baixando a versão ${e.nova}: ${mb(e.feito)} de ${mb(e.total)}`); else confere(.12, 'Procurando atualização'); if (performance.now() - t0 > 6000) botao(1); await espera(350);
  }
  if (pulou) return 'Abrindo a versão que você já tem'; if (e.v && maior(e.v, V) && reabre(e.v)) return new Promise(() => { }); return e.velho ? 'Há um launcher novo no site. Você ainda pode jogar' : e.erro ? 'Sem conexão. Abrindo a versão que você já tem' : e.trocou ? `Atualizado para a versão ${V}` : `Tudo atualizado. Versão ${V}`;
}
async function noSite() {
  const r = await busca('versao.json?' + Date.now(), 5000, { cache: 'no-store' }), m = r.ok ? await r.json() : null; if (!valida(m)) throw Error('lista'); let tem = {}; try { tem = JSON.parse(ler(localStorage, GUARDA)) || {}; } catch { }
  const L = precisa(m, tem), nova = Object.keys(tem).length > 0, total = L.reduce((s, q) => s + q[2], 0); let feito = 0, falhou = 0; if (!L.length) { if (maior(m.v, V) && reabre(m.v)) return new Promise(() => { }); return ler(sessionStorage, VOLTOU) === V ? `Atualizado para a versão ${V}` : 'O jogo está atualizado'; }
  const t0 = performance.now(), diz = () => confere(feito / total, `${nova ? `Baixando a versão ${m.v}` : 'Baixando o jogo'}: ${mb(Math.min(feito, total))} de ${mb(total)}`); diz(); const vez = setInterval(() => { if (performance.now() - t0 > 8000) botao(1); }, 500), fim = new AbortController();
  const anda = Promise.all(Array.from({ length: 6 }, async () => { for (let q; !pulou && (q = L.shift());) try { const x = await fetch(q[0], { cache: 'reload', signal: fim.signal }); if (!x.ok) throw Error(x.status); await x.arrayBuffer(); tem[q[0]] = q[1]; feito += q[2]; if (!pulou) diz(); } catch { falhou++; } }));
  await Promise.race([anda, (async () => { while (!pulou) await espera(120); })()]); clearInterval(vez); if (pulou) fim.abort(); for (const f in tem) if (!m.arquivos[f]) delete tem[f]; por(localStorage, GUARDA, JSON.stringify(tem));
  if (pulou) return 'Abrindo a versão que você já tem'; if (falhou) return 'A conexão falhou no meio. Abrindo assim mesmo'; if (m.v !== V && reabre(m.v)) return new Promise(() => { }); return nova ? `Atualizado para a versão ${m.v}` : 'Tudo pronto';
}
async function procura() {
  const t0 = performance.now(), site = NOSITE || /[?&]confere\b/.test(location.search); let t, e = null; confere(.08, 'Procurando atualização');
  if (!site) { const r = await busca('/api/lancador', 4000).catch(() => null); e = r?.ok && /json/.test(r.headers.get('content-type') || '') ? await r.json().catch(() => null) : null; }
  if (e?.fase) { try { t = await noApp(e); } catch { t = 'Sem conexão. Abrindo a versão que você já tem'; } botao(0); await espera(Math.max(0, 700 - (performance.now() - t0))); confere(1, t); await espera(900); return solta(); }
  if (globalThis.LUMIAR_ESTUDIO || /[?&]direto\b/.test(location.search)) return solta(); try { T = await abre({ web: site }); } catch { }
  T?.versao(V); if (T) busca(site ? 'novidades.json' : 'lancador/novidades.json', 6000, { cache: 'no-store' }).then(r => r.json()).then(o => T.novas(o.lista)).catch(() => T.semNovas());
  for (let vez = 0; ; vez++) {
    pulou = false; confere(0, vez ? 'Baixando tudo de novo' : 'Procurando atualização', 1); if (vez) try { localStorage.removeItem(GUARDA); } catch { }
    try { t = site ? await noSite() : 'O jogo está atualizado'; } catch { t = 'Sem conexão. Você joga a versão que já tem'; } botao(0); await espera(Math.max(0, 900 - (performance.now() - t0))); if (!T) { barra(1, t); await espera(900); break; } if (vez && /pronto|Atualizado/.test(t)) t = 'Tudo conferido. Seus heróis não foram mexidos';
    T.diz(t); T.versao(V); import('./nuvem.js').then(n => n.NUVEM && fetch(n.NUVEM + '/', { mode: 'no-cors', signal: AbortSignal.timeout(6000) })).then(() => T.rede(true), () => T.rede(false)); if (await T.pronta() === 'jogar') break;
  }
  solta(); T?.fecha();
}
if (globalThis.document && $('#load')) { await procura(); await import('./main.js'); }
