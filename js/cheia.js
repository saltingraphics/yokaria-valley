// Tela cheia no computador. No app quem troca é a própria janela (F11); no site, o navegador.
import { toast } from './ui.js';
export const naCheia = () => !!document.fullscreenElement || matchMedia('(display-mode: fullscreen)').matches || Math.abs(innerHeight - screen.height) < 2 && Math.abs(innerWidth - screen.width) < 2;
export async function poeCheia(on) {
  try { localStorage.setItem('lumiar.tela', on ? 'cheia' : 'janela'); } catch { }
  if (on === naCheia()) return; if (window.LUMIAR_TELA) { const r = await window.LUMIAR_TELA().catch(() => null); if (!r?.ok) toast('Aperte F11 para trocar'); return; }
  try { if (document.fullscreenElement) await document.exitFullscreen(); else if (on) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); else toast('Aperte F11 para sair da tela cheia'); } catch { toast('Aperte F11 para trocar'); }
}
