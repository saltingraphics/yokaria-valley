// Preferências deste aparelho. trava: off, olhar (o herói olha para o mouse) ou camera (o mouse gira a câmera)
export const VISUAL = { glow: 1, oc: 1, reb: 1, raio: 1, onda: 1, nit: 1, foco: 1, esp: 1, ex: 1, ct: 1, sa: 1 };
export const cfg = { trava: 'off', graf: 'auto', balanco: 'suave', praca: 'on', cam: 'cima', mira: 'cruz', chao: 'sempre', ...VISUAL }; try { Object.assign(cfg, JSON.parse(localStorage.getItem('lumiar.cfg') || '{}')); } catch { }
// O que aparece no canto da tela: hist, ev e cada trilha. Sem escolha do jogador, vale o que o jogo já seguia
export const naTela = (v, k) => !!(cfg.pin?.[k] ?? (k === 'ev' ? 1 : v.track));
export const setCfg = o => { Object.assign(cfg, o); try { localStorage.setItem('lumiar.cfg', JSON.stringify(cfg)); } catch { } };
