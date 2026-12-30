// Login com Google no jogo instalado: a janela dele não abre o Google, então a pessoa entra pelo site e digita um código.
import { SITE } from './nuvem.js'; import { ic } from './icons.js'; import * as C from './conta.js';
const URLE = SITE + 'entrar/';
// O app de Mac atende por aqui: { entrar: código } abre o Chrome, { volta: 1 } traz a janela do jogo para a frente
const mac = o => { try { return globalThis.webkit?.messageHandlers?.yokaria?.postMessage(o); } catch { } };
// Abre a página no navegador da pessoa. O programa instalado novo faz isso pelo sistema; nos antigos, abre uma janela do próprio navegador do jogo.
// Devolve false quando nada abriu (app de Mac antigo): aí a tela mostra o endereço para a pessoa abrir
async function abre(codigo) { try { if (await mac({ entrar: codigo })) return true; } catch { } try { const r = await fetch('/api/entrar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ codigo }) }); if (r.ok) return true; } catch { } try { return !!open(URLE + '#' + codigo, '_blank'); } catch { return false; } }
export const soSite = e => { e.innerHTML = `<p>No jogo instalado, isso é feito pelo site: <a href="${SITE}" target="_blank" rel="noopener">${SITE.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a></p>`; };
export function botaoC(e, pronto, diz) {
  e.innerHTML = `<button type="button" class="i-b2 i-g1">${ic('google')}<span>Entrar com Google</span></button>`; e.firstChild.onclick = async ev => {
    ev.currentTarget.disabled = true; diz(''); let o; try { o = await C.pedirCodigo(); } catch (x) { diz(x.message); return e.isConnected && botaoC(e, pronto, diz); } if (!e.isConnected) return;
    e.innerHTML = `<div class="i-cg"><p>Termine no navegador. Confira se lá aparece este código:</p><b class="cod">${o.codigo}</b><button type="button" class="i-b2">Abrir o navegador de novo</button><p class="cg-m" role="status" hidden>O navegador não abriu sozinho. Abra o Chrome e digite <b>${URLE.replace(/^https?:\/\/|\/$/g, '')}</b></p><button type="button" class="i-b2 cg-m" hidden>Copiar o endereço</button><p><small>Quando você entrar lá, o jogo entra sozinho. O código vale 10 minutos.</small></p></div>`; const [b, cp] = e.querySelectorAll('button'), vai = async () => { const ok = await abre(o.codigo); for (const x of e.querySelectorAll('.cg-m')) x.hidden = ok; }; b.onclick = vai; cp.onclick = () => navigator.clipboard?.writeText(URLE + '#' + o.codigo).then(() => cp.textContent = 'Copiado. Cole no Chrome', () => { }); vai();
    // yokariaConfere: o app de Mac chama enquanto o Chrome está por cima, porque ali o relógio da página dorme
    for (let ruim = 0; e.isConnected;) { await new Promise(r => { const t = setTimeout(r, 3000); globalThis.yokariaConfere = () => { clearTimeout(t); r(); }; }); globalThis.yokariaConfere = null; if (!e.isConnected) return; try { if (await C.porCodigo(o.seg)) { pronto(); mac({ volta: 1 })?.catch?.(() => { }); return; } ruim = 0; } catch (x) { if (/venceu/.test(x.message) || ++ruim > 5) { diz(x.message); return botaoC(e, pronto, diz); } } }
  };
}
