// Qual placa de vídeo está desenhando o jogo, e se é a forte do computador.
export function lePlaca(t) {
  t = String(t || ''); const m = t.match(/^ANGLE \([^,]*, (.*?)(?: \(0x[0-9a-f]+\))?(?: Direct3D| OpenGL|, )/i), n = (m ? m[1] : t).replace(/^ANGLE Metal Renderer: /, '').replace(/\((R|TM)\)/gi, '').replace(/\/PCIe.*|\/SSE2/g, '').replace(/\s+/g, ' ').trim();
  if (/swiftshader|basic render|llvmpipe|software/i.test(t)) return { n: 'Nenhuma', k: 'sem' };
  if (/nvidia|geforce|quadro|\b[rg]tx\b|radeon (rx|pro|hd)|\barc [ab]\d{3}/i.test(n) && !/vega \d+ graphics/i.test(n)) return { n, k: 'forte' };
  if (/intel|iris|uhd|radeon.*graphics|vega \d+/i.test(n)) return { n, k: 'junto' };
  return { n, k: '' };
}
export const DIZ = { forte: 'Dedicada: o jogo está usando a força do seu computador.', junto: 'Integrada ao processador. Se o seu PC também tem uma placa dedicada, abra no Windows Configurações, Tela, Elementos gráficos, e marque Alto desempenho para o navegador que abre o jogo (Edge ou Chrome).', sem: 'O jogo está sem placa de vídeo e vai travar. Atualize o driver de vídeo e ligue a aceleração gráfica do navegador.', '': '' };
let p = null; export function placaDe(gl) { try { const e = gl.getExtension('WEBGL_debug_renderer_info'); p = lePlaca(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch { p = null; } return p; }
export const placa = () => p;
