// Passagem entre movimentos: quando um golpe corta o outro no meio, a sobra do primeiro se desfaz em poucos quadros em vez de sumir de uma vez.
import { ANIMA } from './anima.js';
// Canais que vão direto para o corpo, sem mola: eram eles que pulavam. Número: pressa para se desfazer
const SECO = { ry: 17, py: 15, sx: 22, sy: 22, sz: 22 }, CAMBALHOTA = /^(dashA|valsa|dashP)$/, PERNA = /^[lst][RL][xz]$/, ALVO = 36, VOLTA = Math.PI * 2;
const curto = x => x - VOLTA * Math.round(x / VOLTA);
// P: pose deste quadro · A: golpe · soltas: as pernas seguem o passo, não o golpe
export function passagem(h, P, A, dt, soltas) {
  const s = h.pas || (h.pas = { A, d: {}, v: {}, sai: {}, vel: {}, hx: 0 }), direta = A && CAMBALHOTA.test(A.k); let corta = A !== s.A && s.pronto; s.A = A;
  if (!ANIMA.passagem) { s.pronto = 0; return; }
  const poe = (n, alvo, pressa, gira, antes, vel) => {
    if (corta) { let d = antes - alvo; if (gira) d = curto(d); s.d[n] = Math.abs(d) < 1e-3 ? 0 : d; s.v[n] = s.d[n] ? vel : 0; }
    let d = s.d[n] || 0; if (d) { let v = s.v[n]; const e = Math.exp(-pressa * dt), c = (v + pressa * d) * dt; s.v[n] = (v - pressa * c) * e; d = (d + c) * e; if (Math.abs(d) < 1e-4) d = 0; s.d[n] = d; } return alvo + d;
  };
  for (const n in P) {
    if (typeof P[n] !== 'number') continue; const seco = SECO[n], giro = n === 'ry' || n === 'hx' && direta;
    if (!seco && (n === 'wr' || soltas && PERNA.test(n))) { s.d[n] = 0; s.sai[n] = P[n]; continue; } // a arma tem a mola dela
    const antes = n === 'hx' && direta ? h.J.hip.rotation.x : s.sai[n] ?? P[n], w = seco || ALVO, v = corta && s.pronto ? (s.vel[n] || 0) * (seco ? .35 : .2) : 0, novo = poe(n, P[n], w, giro, antes, v);
    s.vel[n] = giro ? curto(novo - (s.sai[n] ?? novo)) / dt : (novo - (s.sai[n] ?? novo)) / dt; if (Math.abs(s.vel[n]) > 30) s.vel[n] = 30 * Math.sign(s.vel[n]); s.sai[n] = novo; P[n] = novo;
  }
  s.pronto = 1;
}
