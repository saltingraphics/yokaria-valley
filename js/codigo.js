// Login com Google no jogo instalado: a janela dele não abre o Google, então a pessoa entra pelo site e digita um código.
import { SITE } from './nuvem.js'; import { ic } from './icons.js'; import * as C from './conta.js';
const URLE = SITE + 'entrar/', espera = ms => new Promise(r => setTimeout(r, ms));
// Abre a página no navegador da pessoa. O programa instalado novo faz isso pelo sistema; nos antigos, abre uma janela do próprio navegador do jogo
async function abre(codigo) { try { const r = await fetch('/api/entrar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ codigo }) }); if (r.ok) return true; } catch { } try { return !!open(URLE + '#' + codigo, '_blank'); } catch { return false; } }
export const soSite = e => { e.innerHTML = `<p>No jogo instalado, isso é feito pelo site: <a href="${SITE}" target="_blank" rel="noopener">${SITE.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></p>`; };
export function botaoC(e, pronto, diz) {
  e.innerHTML = `<button type="button" class="i-b2 i-g1">${ic('google')}<span>Entrar com Google</span></button>`; e.firstChild.onclick = async ev => {
    ev.currentTarget.disabled = true; diz(''); let o; try { o = await C.pedirCodigo(); } catch (x) { diz(x.message); return e.isConnected && botaoC(e, pronto, diz); } if (!e.isConnected) return;
    e.innerHTML = `<div class="i-cg"><p>Termine no navegador. Confira se lá aparece este código:</p><b class="cod">${o.codigo}</b><button type="button" class="i-b2">Abrir o navegador de novo</button><p><small>Quando você entrar lá, o jogo entra sozinho. O código vale 10 minutos.</small></p></div>`; e.querySelector('button').onclick = () => abre(o.codigo); abre(o.codigo);
    for (let ruim = 0; e.isConnected;) { await espera(3000); if (!e.isConnected) return; try { if (await C.porCodigo(o.seg)) return pronto(); ruim = 0; } catch (x) { if (/venceu/.test(x.message) || ++ruim > 5) { diz(x.message); return botaoC(e, pronto, diz); } } }
  };
}
