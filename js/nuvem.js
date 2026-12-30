// Endereço do servidor do Lumiar. Vazio: o jogo funciona sem conta e as salas usam só os serviços públicos.
// No computador de quem testa dá para apontar para o servidor de mentira (nuvem/local.js); fora de localhost isso é ignorado.
import { NOSITE } from './versao.js';
const DEV = (() => { try { const u = localStorage.getItem('lumiar.nuvem') || ''; return ['localhost', '127.0.0.1'].includes(location.hostname) && /^http:\/\/127\.0\.0\.1:\d{2,5}$/.test(u) ? u : ''; } catch { return ''; } })();
const NO_AR_NUVEM = 'https://lumiar.saltingraphics.workers.dev'; // web/montar lê esta linha
export const NUVEM = DEV || NO_AR_NUVEM, TESTE = !!DEV && location.hostname === '127.0.0.1'; // em 127.0.0.1 o Google é de mentira; em localhost é o de verdade
// O Google só abre no site. No jogo instalado (localhost) o login é por código, na página SITE + 'entrar/'
const cod = (() => { try { return !!localStorage.getItem('lumiar.codigo'); } catch { return false; } })();
export const DIRETO = DEV ? !cod : NOSITE, SITE = DEV ? 'http://localhost/' : 'https://yokariavalley.online/';
// Número público do jogo no Google (Client ID). Vazio: o botão avisa que ainda não foi ligado. O mesmo número vai em GOOGLE, no servidor.
export const GOOGLE = '990202470071-gllkpfqnl5aiujv6iqsnb4brhqh42tbk.apps.googleusercontent.com';
const enc = new TextEncoder(), hex = b => Array.from(new Uint8Array(b), x => x.toString(16).padStart(2, '0')).join('');
export const chaveDe = s => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
// A senha não sai do aparelho: vai só a prova dela, cara de adivinhar e diferente para cada apelido.
export const provaDe = async (apelido, senha) => hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('lumiar-conta-v1:' + chaveDe(apelido)), iterations: 600000 }, await crypto.subtle.importKey('raw', enc.encode(String(senha).normalize('NFC')), 'PBKDF2', false, ['deriveBits']), 256));
// text/plain evita uma pergunta extra do navegador antes de cada pedido (metade dos pedidos no servidor)
export async function chama(acao, corpo, { keep, ms = 15000 } = {}) {
  let r; try { r = await fetch(NUVEM + '/v1/' + acao, { method: 'POST', credentials: 'omit', keepalive: !!keep, headers: { 'content-type': 'text/plain' }, body: JSON.stringify(corpo || {}), signal: AbortSignal.timeout(ms) }); } catch { throw Object.assign(Error('Sem conexão com o servidor.'), { s: 0 }); }
  const o = await r.json().catch(() => ({})); if (!r.ok) throw Object.assign(Error(o.erro || 'O servidor não respondeu direito. Tente de novo.'), { s: r.status, o }); return o;
}
export const portaEm = (tipo, tema, eu) => NUVEM.replace(/^http/, 'ws') + '/v1/' + tipo + '/' + tema + '?eu=' + eu;
