// Botão do Google. O script dele só é buscado quando a pessoa abre a tela da conta.
import { GOOGLE, NUVEM, TESTE } from './nuvem.js'; import { ic } from './icons.js';
let carga = null, ouve = null; const pega = () => carga ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = () => { google.accounts.id.initialize({ client_id: GOOGLE, callback: r => ouve?.(r.credential) }); ok(); }; s.onerror = () => { carga = null; s.remove(); no(); }; document.head.append(s); });
const F = new WeakMap(); let vez = 0;
export function botaoG(e, f, diz) {
  F.set(e, f); const meu = async (t, g) => { e.innerHTML = `<button type="button" class="i-b2 i-g1">${ic('google')}<span>${t}</span></button>`; e.firstChild.onclick = g; };
  if (TESTE) return meu('Entrar com Google (teste)', async () => { try { f(await (await fetch(NUVEM + '/teste/google')).text()); } catch { diz('O servidor de teste não respondeu.'); } });
  if (!GOOGLE) return meu('Entrar com Google', () => diz('O login com Google ainda não foi ligado.'));
  const n = ++vez; e.innerHTML = '<small>Carregando o Google...</small>'; pega().then(() => { if (!e.isConnected) return; e.innerHTML = ''; google.accounts.id.renderButton(e, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'pt-BR', width: Math.min(380, Math.round(e.clientWidth) || 300), click_listener: () => { ouve = c => F.get(e)?.(c); } }); if (n === vez) ouve = f; }).catch(() => meu('Entrar com Google', () => diz('O Google não abriu aqui. Use apelido e senha.')));
}
