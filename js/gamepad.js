// Controle de Xbox e de PlayStation: percebe sozinho quando alguém pega o controle, troca os rótulos da tela e navega pelos menus.
// Quem decide o que cada tecla faz continua sendo o main.js: aqui os botões só apertam a tecla certa.
const NOME = { xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu', 'L', 'R', '↑', '↓', '←', '→'], ps: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options', 'L3', 'R3', '↑', '↓', '←', '→'] };
const TIPO = { xbox: 'Xbox', ps: 'PlayStation' };
export const pad = { on: false, k: 'xbox', corre: false, n: '' };
export const ehPS = id => /054c|playstation|dualshock|dualsense|ps[345]\b|^wireless controller/i.test(id);
export const nomeB = i => NOME[pad.k][i];
// O que cada botão faz no jogo: [botão, tecla, o que é]. O gatilho direito e os analógicos ficam à parte
export const MAPA = [[0, 'KeyF', 'Interagir, falar, trabalhar'], [1, 'Space', 'Esquiva, ou investida montado'], [2, 'Digit1', 'Habilidade 1'], [3, 'Digit2', 'Habilidade 2'], [5, 'Digit3', 'Habilidade 3'], [4, 'Digit4', 'Habilidade 4'], [6, 'KeyR', 'Suprema'], [12, 'KeyQ', 'Poção'], [15, 'KeyG', 'Montar e descer'], [14, 'KeyX', 'Trocar de arma, ou saltar montado'], [13, '#heroi', 'Herói e mochila'], [8, '#mapa', 'Mapa'], [9, 'Escape', 'Menu'], [11, 'KeyC', 'Trocar a câmera']];
export const guia = () => [['Andar', 'Analógico esquerdo'], ['Girar a câmera', 'Analógico direito'], ['Atacar', nomeB(7) + ' (segure)'], ...MAPA.map(([b, , t]) => [t, nomeB(b)]), ['Correr na montaria', nomeB(10) + ', aperte o analógico esquerdo'], ['Nos menus', `Setas andam, ${nomeB(0)} escolhe, ${nomeB(1)} volta, ${nomeB(4)} e ${nomeB(5)} trocam de aba`]];
const ROT = { Q: 12, 'Espaço': 1, 1: 2, 2: 3, 3: 5, 4: 4, R: 6, F: 0 };
let X, ant = [], rep = 0, rot = 0, ur = null, pega = null; const SEL = 'button:not(:disabled),input:not(:disabled):not([type=hidden]),select,a[href],summary,[role=button]';
export function iniciaPad(x) {
  X = x; const larga = () => { if (pad.on) liga(false); };
  addEventListener('keydown', e => { if (e.isTrusted) larga(); }, true); addEventListener('pointerdown', e => { if (e.isTrusted) larga(); }, true); addEventListener('pointermove', e => { if (e.isTrusted && Math.abs(e.movementX) + Math.abs(e.movementY) > 6) larga(); }, true);
  addEventListener('gamepadconnected', e => { pad.k = ehPS(e.gamepad.id) ? 'ps' : 'xbox'; X.avisa(`Controle de ${TIPO[pad.k]} conectado`, `Aperte ${nomeB(0)} para usar`); });
  addEventListener('gamepaddisconnected', () => { if (pad.on) { liga(false); X.avisa('Controle desconectado', 'Teclado e mouse de volta'); } });
}
function liga(v, g) {
  if (v && g) { const k = ehPS(g.id) ? 'ps' : 'xbox'; if (k !== pad.k) { rotula(1); pad.k = k; } } if (pad.on === v) return; pad.on = v; document.documentElement.classList.toggle('pad', v); if (!v) { solta(); rotula(1); pad.corre = false; } else X.toque(); X.joy.pad = v ? 1 : 0;
}
const solta = () => { X.joy.on = false; X.joy.x = X.joy.y = 0; X.ataca(false); for (const [b, k] of MAPA) if (ant[b] && k[0] !== '#') tecla(k, 0); ant = []; };
const tecla = (code, v) => dispatchEvent(new KeyboardEvent(v ? 'keydown' : 'keyup', { code, key: code, bubbles: true, cancelable: true }));
// Rótulos da barra de baixo e do aviso de interagir: mostram o botão do controle enquanto ele está na mão
function rotula(volta) { for (const e of document.querySelectorAll('#hud u,#hud kbd,.l-hud u,.l-hud kbd')) { const t = e.textContent; if (e._pd && t === e._pd[1]) { if (volta) { e.textContent = e._pd[0]; e._pd = null; e.classList.remove('pd'); } } else if (!volta && t in ROT) { e._pd = [t, nomeB(ROT[t])]; e.textContent = e._pd[1]; e.classList.add('pd'); } } }
// ---------- botões ----------
function le(g) { // alguns navegadores entregam o controle de PlayStation sem a ordem padrão
  const B = g.buttons.map(b => b.value > .35 || b.pressed), A = g.axes; if (g.mapping === 'standard' || !ehPS(g.id) || A.length < 6) return { B, l: [A[0] || 0, A[1] || 0], r: [A[2] || 0, A[3] || 0] };
  const o = [1, 2, 0, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => !!B[i]), h = A[9] ?? 9, q = h > 1 ? -1 : Math.round((h + 1) * 3.5); o[12] = [7, 0, 1].includes(q); o[15] = [1, 2, 3].includes(q); o[13] = [3, 4, 5].includes(q); o[14] = [5, 6, 7].includes(q); return { B: o, l: [A[0], A[1]], r: [A[2], A[5]] };
}
const morta = ([x, y]) => { const l = Math.hypot(x, y); if (l < .2) return [0, 0]; const k = Math.min(1, (l - .2) / .75) / l; return [x * k, y * k]; };
export function passoPad(dt) {
  if (!X || !navigator.getGamepads) return; let g = null, D = null; for (const q of navigator.getGamepads()) if (q && q.connected) { const d = le(q), mexe = d.B.some(Boolean) || Math.hypot(...morta(d.l)) + Math.hypot(...morta(d.r)) > .15; if (!g || mexe) { g = q; D = d; if (mexe) { if (!pad.on || (ehPS(q.id) ? 'ps' : 'xbox') !== pad.k) { const novo = !pad.on; liga(true, q); if (novo) ant = d.B.slice(); } break; } } }
  if (!pad.on) return; if (!g) return liga(false); const { B } = D, L = morta(D.l), R = morta(D.r), desce = i => B[i] && !ant[i], menu = X.menu(), J = X.joy;
  if ((rot -= dt) <= 0) { rot = .2; rotula(0); }
  if (menu) {
    if (J.on) { J.on = false; J.x = J.y = 0; } X.ataca(false); for (const [b, k] of MAPA) if (pega === 0 && ant[b] && k[0] !== '#') tecla(k, 0); pega = 1;
    const dx = B[15] || L[0] > .6 ? 1 : B[14] || L[0] < -.6 ? -1 : 0, dy = B[13] || L[1] > .6 ? 1 : B[12] || L[1] < -.6 ? -1 : 0; if (dx || dy) { rep -= dt; if (rep <= 0) { rep = ur ? .13 : .34; ur = 1; anda(dx, dy); } } else { rep = 0; ur = null; }
    if (Math.abs(R[1]) > .1) rola(R[1] * 1100 * dt); if (desce(0)) { const f = foco(); if (f && f.matches('input:not([type=range]):not([type=checkbox]),select')) f.focus(); else if (f && noTopo(f)) { const r = f.getBoundingClientRect(); ult = [r.x + r.width / 2, r.y + r.height / 2]; (f.click ? f.click() : f.dispatchEvent(new MouseEvent("click", { bubbles: true }))); setTimeout(volta, 60); } else if (X.fala()) tecla('KeyF', 1), tecla('KeyF', 0); else if (!anda(0, 1)) tecla('Space', 1), tecla('Space', 0); }
    if (desce(1) || desce(9)) { X.fala() ? (tecla('KeyF', 1), tecla('KeyF', 0)) : (tecla('Escape', 1), tecla('Escape', 0)); } if (desce(5)) aba(1); if (desce(4)) aba(-1);
  } else {
    if (pega) { pega = 0; if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); ant = B.slice(); } J.on = Math.hypot(...L) > .04; J.x = L[0]; J.y = L[1]; const c = v => v * Math.abs(v); if (R[0] || R[1]) X.gira(c(R[0]) * 3.1 * dt, c(R[1]) * 1.7 * dt); X.ataca(!!B[7]); if (desce(10)) pad.corre = !pad.corre; if (!J.on) pad.corre = false;
    for (const [b, k] of MAPA) { if (desce(b)) k[0] === '#' ? X.abre(k.slice(1)) : tecla(k, 1); else if (!B[b] && ant[b] && k[0] !== '#') tecla(k, 0); }
  }
  ant = B.slice();
}
// ---------- andar nos menus ----------
let ult = null; const foco = () => { const f = document.activeElement; return f && f !== document.body && f.matches(SEL) ? f : null; };
const noTopo = e => { const r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return false; const x = r.x + r.width / 2, y = r.y + r.height / 2; if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const t = document.elementFromPoint(x, y); return !!t && (e === t || e.contains(t) || (t.closest('label') && t.closest('label').contains(e))); };
const rolavel = e => { for (e = e?.parentElement; e; e = e.parentElement) { const o = getComputedStyle(e).overflowY; if ((o === 'auto' || o === 'scroll') && e.scrollHeight > e.clientHeight + 4) return e; } return null; };
function anda(dx, dy) {
  const f = foco(); if (f && f.type === 'range' && dx) { f.value = +f.value + dx * ((+f.max || 100) - (+f.min || 0)) / 20; f.dispatchEvent(new Event('input', { bubbles: true })); f.dispatchEvent(new Event('change', { bubbles: true })); return true; }
  const sc = f && rolavel(f), L = [...document.querySelectorAll(SEL)].filter(e => e !== f && (noTopo(e) || (sc && sc.contains(e) && e.offsetParent && e.getBoundingClientRect().height > 4))); if (!L.length) return false;
  if (!f && !ult) { const e = L.find(e => e.matches('[aria-selected=true],.on')) || L[0]; vai(e); return true; }
  const r = f ? f.getBoundingClientRect() : { x: ult[0], y: ult[1], width: 0, height: 0 }, cx = r.x + r.width / 2, cy = r.y + r.height / 2; let b = null, m = 1e9; for (const e of L) { const q = e.getBoundingClientRect(), gx = Math.max(q.x - r.x - r.width, r.x - q.x - q.width, 0), gy = Math.max(q.y - r.y - r.height, r.y - q.y - q.height, 0), ax = q.x + q.width / 2 - cx, ay = q.y + q.height / 2 - cy; if (dx ? ax * dx < 4 || (gx <= 0 && gy > 0) : ay * dy < 4 || (gy <= 0 && gx > 0)) continue; const d = dx ? gx + gy * 3 + Math.abs(ay) * .3 : gy + gx * 3 + Math.abs(ax) * .3; if (d < m) { m = d; b = e; } } if (b) vai(b); else if (!f) vai(L[0]); return true;
}
const vai = e => { e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(); ult = [r.x + r.width / 2, r.y + r.height / 2]; };
// A tela redesenha depois de um clique: o foco volta para o que ficou no mesmo lugar
function volta() { if (!pad.on || !X.menu() || (foco() && noTopo(foco())) || !ult) return; let b = null, m = 1e9; for (const e of document.querySelectorAll(SEL)) { if (!noTopo(e)) continue; const r = e.getBoundingClientRect(), d = Math.hypot(r.x + r.width / 2 - ult[0], r.y + r.height / 2 - ult[1]); if (d < m) { m = d; b = e; } } if (b) vai(b); }
const rola = d => { const f = foco(); let e = f && rolavel(f); if (!e) { let m = 0; for (const q of document.querySelectorAll('.l-jn *')) if (q.scrollHeight > q.clientHeight + 4 && q.clientHeight * q.clientWidth > m && /auto|scroll/.test(getComputedStyle(q).overflowY)) { m = q.clientHeight * q.clientWidth; e = q; } } if (e) e.scrollTop += d; };
function aba(d) { const V = s => [...document.querySelectorAll(s)].find(n => n.offsetParent && n.querySelectorAll('button').length > 1), N = V('.l-jn nav') || V('.l-jn .k-tp'); if (!N) return; const L = [...N.querySelectorAll('button:not(:disabled)')], i = L.findIndex(e => e.matches('.on,[aria-selected=true],[aria-current],[aria-pressed=true]')), e = L[(i + d + L.length) % L.length]; const r = e.getBoundingClientRect(); ult = [r.x + r.width / 2, r.y + r.height / 2]; e.click(); setTimeout(volta, 60); }
