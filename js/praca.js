// Mundo vivo: todo mundo que entrou na conta se vê andando por Lumiar e Kazemori, conversa e se chama para o grupo.
// Só presença e conversa passam por aqui. A aventura continua rodando no aparelho de quem joga; se a praça cair, o jogo segue.
import { NUVEM } from './nuvem.js';
import { LITE } from './device.js';
export const praca = { on: 0, eu: '', gente: new Map(), aviso: '', busca: 0 }; const G = praca.gente, mudo = new Set();
let chefeId = 0, ws = null, X = null, t0 = 0, tent = 0, volta = 0, ping = 0, ult = '', ultV = '', tV = 0, est = '', ux = 0, uz = 0, um = 0, novo = 0, so = 0, ultQ = '', atoQ = '', tQ = 0, tQ1 = 0; let pedi = {}; const vistos = new Set();
const agora = () => performance.now(), manda = (...m) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); }, limpo = (s, n) => String(s ?? '').replace(/[<>&"'`]/g, '').slice(0, n), num = (v, d = 0) => Number.isFinite(v) ? v : d;
const visual = v => ({ n: limpo(v.n, 14) || 'Herói', c: String(v.c), l: num(v.l, 1) | 0, k: v.k || {}, o: String(v.o || 'base'), e: String(v.e || ''), w: num(v.w) | 0, r: String(v.r2 || v.r || '') }), meu = () => { const v = X.eu(); return v.r === 'corcel' ? { ...v, r: 'javali', r2: v.r } : v; }; // quem ainda está numa versão sem o corcel vê um javali
// Sem conta (so = 1) a ligação serve só para o painel do dono contar quem joga: nada aparece na tela de ninguém
// o: { faz() devolve o que a pessoa está fazendo, só para o painel do dono, passe() devolve a sessão da conta, fala(id, nome, texto), convite(pessoa, código), pedido(pessoa), recusa(pessoa), gesto(id, tipo), muda() }
export function liga(o) { desliga(); X = o; tent = 0; abre(); ping = setInterval(() => { if (ws && ws.readyState === 1) ws.send('p'); }, 25000); }
export function desliga() { X = null; clearTimeout(volta); clearInterval(ping); const w = ws; ws = null; if (w) try { w.close(1000); } catch { } apaga(); }
function apaga() { praca.on = 0; praca.eu = ''; G.clear(); vistos.clear(); est = ultV = ult = ultQ = ''; so = 0; }
function abre() {
  const passe = X && X.passe(); if (!NUVEM || !passe) praca.aviso = 'conta'; if (!NUVEM || !passe && !(X && X.faz && !X.menu)) return; let w; try { w = new WebSocket(NUVEM.replace(/^http/, 'ws') + '/v1/praca'); } catch { return depois(); } ws = w; if (passe) praca.aviso = 'abrindo';
  w.onopen = () => { w.send(JSON.stringify(passe ? ['o', passe, meu()] : ['j', meu()])); }; w.onmessage = e => { if (w === ws && e.data !== 'r') { let m; try { m = JSON.parse(e.data); } catch { return; } if (Array.isArray(m)) try { chega(m); } catch (x) { console.error('praça', x); } } };
  w.onclose = e => { if (w !== ws) return; ws = null; apaga(); if (!passe) return depois(1); if (X) X.muda(); if (e.code === 4001) praca.aviso = 'outro'; else if (e.code === 4003) praca.aviso = 'conta'; else { if (e.code === 4029) { praca.aviso = 'cheia'; tent = 5; } depois(); } };
}
function depois(sem) { if (!X) return; if (sem) tent = Math.max(tent, 3); else if (praca.aviso !== 'cheia') praca.aviso = 'fora'; clearTimeout(volta); volta = setTimeout(abre, Math.min(90000, 3000 * 2 ** tent++) * (.8 + Math.random() * .4)); }
const poe = ([id, ap, v, x, z, a, m, s, n, b]) => { G.set(id, { id, ap: limpo(ap, 16), v: visual(v), x: num(x), z: num(z), a: num(a), m: m ? 1 : 0, s: s === 'c' ? 'c' : 'a', n: num(n, 1), b: b ? 1 : 0, ax: num(x), az: num(z), t: 0 }); };
function chega([k, ...a]) {
  if (k === 'eu' && !X.passe()) { so = 1; tent = 0; } else if (k === 'eu') { praca.on = 1; praca.eu = a[0]; praca.aviso = ''; tent = 0; G.clear(); for (const p of a[1]) poe(p); X.muda(); conta(agora()); }
  else if (k === 'B') { if (a[2] !== chefeId && Number.isInteger(a[0]) && Number.isFinite(a[1])) { chefeId = a[2]; X.chefe?.(a[0], a[1]); } } // chefe mundial chamado pelo painel do dono
  else if (k === '+') { poe(a[0]); X.muda(); } else if (k === '-') { G.delete(a[0]); vistos.delete(a[0]); X.muda(); }
  else if (k === 'P') { const t = agora(); for (const [id, x, z, an, m] of a[0]) { const p = G.get(id); if (!p || id === praca.eu) continue; const [px, pz] = onde(p, t), longe = Math.hypot(x - px, z - pz) > 12; p.ax = longe ? x : px; p.az = longe ? z : pz; p.x = x; p.z = z; p.a = an; p.m = m; p.t = t; } }
  else if (k === 's') { const p = G.get(a[0]); if (p) { p.s = a[1] === 'c' ? 'c' : 'a'; p.n = num(a[2], 1); p.b = a[3] ? 1 : 0; if (p.s !== 'c') vistos.delete(p.id); X.muda(); } } else if (k === 'v') { const p = G.get(a[0]); if (p) p.v = visual(a[1]); }
  else if (k === 'f') { const p = G.get(a[0]); if (p && !mudo.has(p.ap)) X.fala('~' + p.id, p.v.n, limpo(a[1], 120)); } else if (k === 'c') { const p = G.get(a[0]); if (p && !mudo.has(p.ap) && /^[A-Z]{6}$/.test(a[1])) X.convite(p, a[1]); } else if (k === 'g') X.gesto('~' + a[0], a[1] ? 1 : 0); else if (k === 'e') { const p = G.get(a[0]); if (p && !mudo.has(p.ap)) X.pedido(p); } else if (k === 'n') { const p = G.get(a[0]); if (p) X.recusa(p); }
}
// Entre um aviso e outro (4 por segundo) o passo é completado aqui, para ninguém andar aos trancos
const onde = (p, t) => { const u = Math.min(1, (t - p.t) / 290); return [p.ax + (p.x - p.ax) * u, p.az + (p.z - p.az) * u]; };
export const mundo = d => { if (praca.on) manda('w', d); }, fala = m => manda('f', m), gesto = e => manda('g', e ? 1 : 0), pede = id => { pedi = { id, t: agora() }; manda('e', id); }, pedido = id => { const s = pedi.id === id && agora() - pedi.t < 90000; if (s) pedi = {}; return s; }, recusa = id => manda('n', id), procura = v => { praca.busca = v ? 1 : 0; }, chama = (id, cod) => manda('c', id, cod), calado = ap => mudo.has(ap), cala = ap => { mudo.has(ap) ? mudo.delete(ap) : mudo.add(ap); };
// Amigos: marcados com a estrela, guardados neste aparelho. Quem é amigo entra na minha sala sem esperar resposta
let AM = []; try { AM = JSON.parse(localStorage.getItem('lumiar.amigos') || '[]').filter(a => typeof a === 'string').slice(0, 200); } catch { }
export const amigo = ap => AM.includes(ap), marca = ap => { AM = amigo(ap) ? AM.filter(a => a !== ap) : [...AM, ap]; try { localStorage.setItem('lumiar.amigos', JSON.stringify(AM)); } catch { } return amigo(ap); };
// Tem alguém a menos de 100 m? Só então vale mandar 4 passos por segundo; sozinho basta um a cada 1,2 s
const acomp = me => { for (const p of G.values()) if (p.id !== praca.eu && p.s === 'c' && Math.hypot(p.x - me.x, p.z - me.z) < 100) return true; return false; };
// A cada quadro: conta onde estou (só no mundo aberto, só andando) e o que mudou no meu visual
export function tique(me, naCidade, grupo) {
  if (!praca.on && !so) return; const t = agora(); conta(t); if (so) return resto(t); const b = praca.busca && grupo < 5 ? 1 : 0, s = (naCidade ? 'c' : 'a') + grupo + b; if (s !== est) { est = s; manda('s', s[0], grupo, b); ult = ''; }
  if (naCidade && t - t0 > 250) { const m = me.v > .15 ? 1 : 0; if (ult && m && um && t - t0 < 1200 && !acomp(me)) return resto(t); if (!ult || Math.hypot(me.x - ux, me.z - uz) > .15 || m !== um) { t0 = t; ux = me.x; uz = me.z; um = m; ult = 1; manda('p', +me.x.toFixed(1), +me.z.toFixed(1), +me.a.toFixed(2), m); } }
  resto(t);
}
// O que estou fazendo: no máximo a cada 1,5 s quando muda a ação, e a cada 6 s quando muda só um detalhe
function conta(t, fora) {
  if (!X || !X.faz || !fora && t - tQ1 < 500) return; tQ1 = t; const q = X.faz(so); if (fora) q.t = 'fora'; const s = JSON.stringify(q), ato = q.t + q.z; if (s === ultQ || !fora && t - tQ < (ato !== atoQ ? 1500 : 6000)) return; tQ = t; ultQ = s; atoQ = ato; manda('q', q);
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.hidden && (praca.on || so)) conta(agora(), 1); });
function resto(t) {
  if (t - tV > 3000) { tV = t; const v = meu(), q = JSON.stringify(v); if (ultV && q !== ultV) manda('v', v); ultV = q; }
}
// Quem aparece na tela: os mais perto, chegando um por vez para não travar. No mesmo formato dos heróis do grupo
export function vista(me, naCidade, grupo) {
  if (!praca.on || !naCidade) { vistos.clear(); return []; } const t = agora(), meus = new Set(Object.values(grupo).map(p => p.n + p.c)), L = []; for (const p of G.values()) if (p.id !== praca.eu && p.s === 'c' && !meus.has(p.v.n + p.v.c)) { const [x, z] = onde(p, t), d = Math.hypot(x - me.x, z - me.z); if (d < 55) L.push([d, p, x, z]); } L.sort((a, b) => a[0] - b[0]); L.length = Math.min(L.length, LITE ? 8 : 24);
  const fica = new Set(L.map(q => q[1].id)); for (const i of vistos) if (!fica.has(i)) vistos.delete(i); for (const [, p] of L) if (!vistos.has(p.id) && t - novo > 180) { novo = t; vistos.add(p.id); }
  return L.filter(q => vistos.has(q[1].id)).map(([, p, x, z]) => ({ i: '~' + p.id, n: p.v.n, c: p.v.c, k: p.v.k, o: p.v.o, e: p.v.e, w: p.v.w, r: p.v.r, lv: p.v.l, ti: 'Nível ' + p.v.l, x, z, a: p.a, m: p.m, hp: 1, mh: 1, sh: 0, d: 0, rv: 0 }));
}
