// Página do login por código: o jogo instalado mostra o código, a pessoa entra com o Google aqui e o jogo entra sozinho.
import { chama } from '../js/nuvem.js'; import { botaoG } from '../js/google.js';
const q = s => document.querySelector(s), diz = t => q('#erro').textContent = t; let cred = '';
async function vai() {
  diz(''); const codigo = q('#codigo').value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (codigo.length !== 6) { diz('Digite antes as 6 letras e números que aparecem no jogo.'); return q('#codigo').focus(); }
  const b = q('#criar'); b.disabled = true; try { const apelido = q('#apelido').value.trim(), o = await chama('aprovar', { cred, codigo, ...(apelido ? { apelido } : {}) });
    if (o.novo) { q('#la').hidden = b.hidden = false; q('#google').hidden = true; q('#apelido').required = true; q('#apelido').focus(); return; }
    q('#ti').textContent = 'Pronto, ' + o.apelido; for (const s of ['#f', '#google']) q(s).hidden = true; q('#av').textContent = 'Volte para o jogo: ele entra na sua conta em alguns segundos. Pode fechar esta página.';
  } catch (e) { diz(e.message); } finally { b.disabled = false; }
}
q('#f').onsubmit = e => { e.preventDefault(); if (cred) vai(); else diz('Agora toque no botão do Google.'); };
q('#codigo').oninput = e => { const s = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); e.target.value = s.length > 3 ? s.slice(0, 3) + '-' + s.slice(3) : s; };
// O jogo abre esta página com o código no fim do endereço: ele já vem escrito, e a pessoa confere com o da tela
{ const c = decodeURIComponent(location.hash.slice(1)).toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c.length === 6) { q('#codigo').value = c.slice(0, 3) + '-' + c.slice(3); q('#lc').textContent = 'Confira: é o mesmo código da tela do seu jogo?'; history.replaceState(null, '', location.pathname); } }
botaoG(q('#google'), c => { cred = c; vai(); }, diz);
