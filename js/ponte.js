// Ponte das Mil Lanternas: liga a Costa das Conchas a Hanamori. As duas terras têm o mesmo pedaço de ponte; no portão do meio o herói passa de uma para a outra sem carregar nada.
export const PNT = { x: 300, z: 68, kx: 5900, kz: 1036, L: 96, w: 3, n: 'Ponte das Mil Lanternas' };
export const PDX = PNT.kx - PNT.x, PDZ = PNT.kz - PNT.z;
const ss = (a, b, v) => { v = Math.max(0, Math.min(1, (v - a) / (b - a))); return v * v * (3 - 2 * v); };
// Altura do piso: quatro arcos baixos, com uma rampa curta saindo da praia
export const yP = s => 1.15 + .9 * (.5 - .5 * Math.cos(s * Math.PI / 24)) * (s < -96 ? 0 : 1) - .85 * ss(-96, -103, s);
// Distância até o portão do meio, do lado de Lumiar para o de Kazemori; nulo quando não está na ponte
export function naPonte(x, z, m = PNT.w) { if (x > 190 && x < 460) { if (Math.abs(z - PNT.z) > m) return null; const s = x - PNT.x; return s > -103 && s < 48 ? s : null; } if (x > PNT.kx - 60 && x < PNT.kx + 97) { if (Math.abs(z - PNT.kz) > m) return null; const s = x - PNT.kx; return s > -48 && s < 97 ? s : null; } return null; }
export const pisoP = (x, z) => { const s = naPonte(x, z); return s === null ? null : yP(s); };
// Se já passou do portão, devolve quanto somar para continuar do outro lado. A folga evita ficar indo e voltando
export function outroLado(x, z) { const s = naPonte(x, z, 14); if (s === null) return null; return x < 1000 ? s > 1.5 ? [PDX, PDZ] : null : s < -1.5 ? [-PDX, -PDZ] : null; }
