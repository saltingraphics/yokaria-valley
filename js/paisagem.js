// O que se ouve em volta do herói: mistura as regiões vizinhas e procura a água de verdade no terreno, com lado e distância
import { H, WATER, zoneAt } from './terrain.js'; import { noKaze } from './kaze.js'; import { ambDe } from './reage.js';
const VOLTA = Array.from({ length: 16 }, (_, i) => [Math.sin(i * Math.PI / 8), Math.cos(i * Math.PI / 8)]), RAIO = [1.5, 4, 7, 11, 16, 22, 29, 37, 46], MATA = /^(wgig|wsel|wfad|bosque|cerejal|vale|kbam|ksak|kalde)$/;
const molha = (x, z) => H(x, z) < WATER + .05; let quando = -9, ar = {};
// yaw: giro da câmera, para saber o que é esquerda e direita na tela; vel: velocidade do herói
export function paisagem(t, x, z, yaw, noite, chuva, vel) {
  if (t - quando < .25 && t >= quando) return ar; quando = t; const fora = x < 700 || noKaze(x), A = {}; let mata = 0, peso = 0;
  for (const [dx, dz, p] of fora ? [[0, 0, 3], [13, 0, 1], [-13, 0, 1], [0, 13, 1], [0, -13, 1]] : [[0, 0, 1]]) { const k = zoneAt(x + dx, z + dz); if (!k) continue; const a = ambDe(k, noite, chuva); peso += p; if (MATA.test(k)) mata += p; for (const c in a) A[c] = (A[c] || 0) + p * +(a[c] || 0); }
  for (const c in A) A[c] /= peso || 1; A.mata = mata / (peso || 1);
  if (fora) { let vem = 0, perto = 0, soma = 0, lx = 0, lz = 0, largo = 0; for (const [sx, sz] of VOLTA) { const r = RAIO.find(d => molha(x + sx * d, z + sz * d)); if (r === undefined) continue; const p = Math.pow(Math.max(0, 1 - r / 42), 1.6); vem = 1; perto = Math.max(perto, p); soma += p; lx += sx * p; lz += sz * p; if (molha(x + sx * (r + 14), z + sz * (r + 14)) && molha(x + sx * (r + 26), z + sz * (r + 26))) largo++; }
    const forca = perto * (.7 + .3 * Math.min(1, soma / 5)), mar = Math.max(0, Math.min(1, (largo - 2) / 4)); A.agua = Math.max((A.agua || 0) * .3, forca * (1 - mar)); A.mar = Math.max((A.mar || 0) * .3, forca * mar); A.perto = perto; A.vem = vem; A.lado = soma ? Math.max(-.75, Math.min(.75, (lx * Math.cos(yaw) - lz * Math.sin(yaw)) / soma * 1.1)) : 0; }
  A.rapido = Math.min(1, Math.max(0, vel - .6) / 1.6); A.x = x; A.z = z; A.yaw = yaw; return ar = A;
}
