// Conta do jogador. Sem servidor (ou sem querer entrar), o jogo continua salvando só neste aparelho.
import { NOSITE } from './versao.js'; import { clean } from './data.js'; import { leva } from './leve.js';
import { heroes, saveHero, dropHero, useStore, setRev } from './net.js';
import { NUVEM, chama, provaDe, chaveDe } from './nuvem.js'; import { limpaCos } from './vitrine.js'; import { poeSelos } from './selos.js';
export const WEB = NOSITE, TEM = !!NUVEM;
export let loja = null, conta = null, online = false, velho = false; const Q = new Map(); let busy = false, onConf = () => { };
const SES = 'lumiar.sessao', ler = () => { try { const o = JSON.parse(localStorage.getItem(SES)); return o && typeof o.t === 'string' && o.conta && typeof o.conta.id === 'string' ? o : null; } catch { return null; } }, guardar = o => { try { o ? localStorage.setItem(SES, JSON.stringify(o)) : localStorage.removeItem(SES); } catch { } }, tk = () => ler()?.t;
const deLoja = l => { loja = l && Number.isFinite(l.saldo) && Array.isArray(l.tem) ? { saldo: l.saldo, tem: l.tem.map(String), real: l.real === undefined ? !!loja?.real : !!l.real } : null; const o = ler(); if (o) guardar({ ...o, loja }); };
const esquecer = () => { conta = null; loja = null; pas = null; Q.clear(); guardar(null); useStore(''); };
// Junta o que está no servidor com o que ainda não tinha subido deste aparelho
function enter(o, t) {
  conta = { id: String(o.conta.id), apelido: String(o.conta.apelido), google: !!o.conta.google, senha: o.conta.senha !== false, dono: !!o.conta.dono, falta: !!o.conta.falta }; online = true; guardar({ t: t || tk(), conta }); deLoja(o.loja); useStore(conta.id); const L = new Map(heroes().map(h => [h.id, h]));
  for (const h of o.herois) { const l = L.get(h.id), p = clean(h.p); L.delete(h.id); if (!p) continue; if (l && l.d && l.rev === h.rev) Q.set(h.id, l.p); else saveHero(h.id, p, h.rev, 0); } for (const h of L.values()) if (h.rev) dropHero(h.id); else Q.set(h.id, h.p); flush(); return conta;
}
// Contas antigas valiam só neste computador: os heróis delas viram heróis deste aparelho, prontos para a conta nova
function mudanca() { try { if (localStorage.getItem('lumiar.mudou')) return; useStore(''); const tem = new Set(heroes('').map(h => h.id)); for (const k of Object.keys(localStorage)) { const m = k.match(/^lumiar\.herois\.(LUM-.+)$/); if (m) for (const h of heroes(m[1])) if (!tem.has(h.id)) { tem.add(h.id); saveHero(h.id, h.p, 0, 1); } } localStorage.setItem('lumiar.mudou', '1'); } catch { } }
export const init = async f => {
  onConf = f; if (!WEB) fetch('/api/app').then(r => r.ok ? r.json() : {}).then(o => { velho = !!o.velho; if (velho) f(null); }).catch(() => { }); if (!TEM) return; mudanca(); const s = ler(); if (!s) { online = true; return; } conta = s.conta; loja = s.loja || null; useStore(conta.id); f(null); // já mostra os heróis guardados aqui, mesmo sem internet
  await religar();
};
async function religar() { const t = tk(); if (!t || !conta) return; try { const o = await chama('eu', { t }); if (tk() === t && !jogando) enter(o); else online = true; } catch (e) { if (e.s === 401 && tk() === t) { esquecer(); online = true; onConf('', e.message); } else online = false; } }
let jogando = false; export const passe = () => conta ? tk() || '' : ''; // sessão, para entrar na praça
export const emJogo = v => { jogando = v; if (!v && conta && !online) religar().then(() => onConf(null)); };
const senhaOk = s => { if (s.length < 8 || s.length > 200) throw Error('A senha precisa ter 8 letras ou mais.'); if (/^(.)\1*$/.test(s) || ['12345678', '123456789', '1234567890', 'password', 'senha123', 'qwertyui', 'lumiar123'].includes(s.toLowerCase())) throw Error('Essa senha é muito fácil de adivinhar.'); return s; };
const nomeOk = s => { if (chaveDe(s).length < 3) throw Error('Use de 3 a 16 letras ou números no apelido.'); return s; };
export const criar = async (apelido, senha) => { nomeOk(apelido); if (chaveDe(senha) === chaveDe(apelido)) throw Error('A senha não pode ser o apelido.'); const o = await chama('criar', { apelido, d: await provaDe(apelido, senhaOk(senha)) }); enter(o, o.t); return o.codigo; };
export const entrar = async (apelido, senha) => { const o = await chama('entrar', { apelido, d: await provaDe(apelido, senha) }); return enter(o, o.t); };
// Google: devolve "novo" quando é a primeira vez e falta escolher o apelido
export const google = async (cred, apelido) => { if (apelido !== undefined) nomeOk(apelido); const o = await chama('google', { cred, apelido }); if (o.novo) return 'novo'; enter(o, o.t); return ''; };
// Jogo instalado: devolve true quando a pessoa terminou no site
export const pedirCodigo = () => chama('pedir', {}), porCodigo = async seg => { const o = await chama('buscar', { seg }); if (o.espera) return false; enter(o, o.t); return true; };
export const ligar = async (cred, senha) => { const o = await chama('ligar', { t: tk(), cred, d: await provaDe(conta.apelido, senha) }); conta = { ...conta, google: !!o.conta.google }; guardar({ ...ler(), conta }); };
// Loja: quem decide preço, saldo e posse é o servidor. Aqui só fica a última resposta dele
export const comprar = async (item, pr) => { deLoja(await chama('comprar', { t: tk(), item, pr })); return loja; }, pagar = async (item, rs) => { const r = await chama('pagar', { t: tk(), item, rs }); if (r.loja) deLoja(r.loja); return r; }, recibo = async (id, ver) => { const r = await chama('recibo', { t: tk(), id, ver: ver ? 1 : 0 }); deLoja(r.loja); return r; }, verLoja = async () => { deLoja(await chama('loja', { t: tk() })); return loja; }, creditar = async (para, n, ref) => { const r = await chama('creditar', { t: tk(), para, n, ref }); await verLoja(); return r; };
// Passe de batalha: a resposta do servidor já traz a loja junto
export let pas = null; const deP = o => { pas = o; deLoja(o.loja); return o; };
export const verPasse = async () => deP(await chama('passe', { t: tk() })), pontosPasse = async (n, m) => deP(await chama('pontos', { t: tk(), n, m })), comprarPasse = async pr => deP(await chama('passar', { t: tk(), pr })), pegarPasse = async q => deP(await chama('pegar', { t: tk(), q }));
export const tenho = k => !!loja && loja.tem.includes(k), veste = p => { p.cos = limpaCos(p.cos, tenho); return poeSelos(p, tenho); };
export const recuperar = async (apelido, codigo, senha) => { const o = await chama('recuperar', { apelido, codigo, d: await provaDe(apelido, senhaOk(senha)) }); enter(o, o.t); return o.codigo; };
export const trocar = async (atual, nova) => chama('senha', { t: tk(), atual: await provaDe(conta.apelido, atual), nova: await provaDe(conta.apelido, senhaOk(nova)) });
// Beta fechado: conta nova só joga depois de usar o código que chegou por e-mail
export const resgatar = async cod => enter(await chama('resgatar', { t: tk(), cod }));
export const sair = async () => { await flush(); const t = tk(); if (!Q.size) wipe(); esquecer(); chama('sair', { t }).catch(() => { }); };
export const apagar = async (senha, cred) => { await chama('apagar', cred ? { t: tk(), cred } : { t: tk(), d: await provaDe(conta.apelido, senha) }); wipe(); esquecer(); };
const wipe = () => { for (const h of heroes()) dropHero(h.id); };
// ---------- heróis ----------
const deu = new Map(); // último salvamento de cada herói: true guardado, false recusado
export function salvar(id, p) { saveHero(id, p, undefined, 1); if (conta) Q.set(id, p); }
export async function flush(keep) {
  const t = tk(); if (!conta || conta.falta || !t || busy) return; busy = true; try {
    for (const [id, p] of [...Q]) {
      const h = heroes().find(h => h.id === id); if (!h) { Q.delete(id); continue; }
      const corpo = { t, id, p: leva(p), rev: h.rev || 0 }; try { const r = await chama('heroi', corpo, { keep: keep && JSON.stringify(corpo).length < 60000 }); online = true; if (tk() !== t) return; deu.set(id, true); if (Q.get(id) === p) Q.delete(id); setRev(id, r.rev); if (Q.has(id)) saveHero(id, Q.get(id), r.rev, 1); }
      catch (e) { if (tk() !== t) return; if (e.o?.convite) { conta = { ...conta, falta: true }; guardar({ ...ler(), conta }); deu.set(id, false); onConf(id, e.message); return; } if (e.s >= 400 && e.s < 500 && e.s !== 429) deu.set(id, false); if (e.s === 409) { Q.delete(id); const q = e.o.p && clean(e.o.p); if (q) saveHero(id, q, e.o.rev, 0); else dropHero(id); onConf(id, e.message); } else if (e.s === 401) { esquecer(); onConf(id, e.message); return; } else if (e.s === 400 || e.s === 413) Q.delete(id); else { online = e.s > 0; return; } }
    }
  } finally { busy = false; }
}
// Só volta quando o herói está mesmo salvo na conta. A casa de leilões não anda sem isso
export async function firme(id, p) { for (let i = 0; i < 40; i++) { if (!busy) { deu.delete(id); salvar(id, p); await flush(); if (deu.get(id)) return; if (deu.has(id)) throw Error('Este herói foi salvo em outro aparelho. Volte ao título e entre de novo.'); if (!online || !conta) break; } await new Promise(r => setTimeout(r, 200)); } throw Error('Sem conexão com a sua conta. Tente de novo daqui a pouco.'); }
export async function remover(id) { Q.delete(id); if (conta) await chama('remover', { t: tk(), id }); dropHero(id); }
export const avulsos = () => conta ? heroes('') : []; // heróis salvos antes de ter conta
export async function trazer() { for (const h of avulsos()) { if (heroes().length >= 6) break; saveHero(h.id, h.p, 0, 1); Q.set(h.id, h.p); dropHero(h.id, ''); } await flush(); }
setInterval(() => Q.size && flush(), 60000); // e também ao esconder, sair ou fechar
