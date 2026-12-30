// Mira do modo travado: escolhe o monstro debaixo da cruz e, sem monstro, o ponto do chão. O que ela marca é onde a habilidade cai.
import * as THREE from 'three'; import { miraDe } from './miras.js';
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), dir = new THREE.Vector3(), S = Math.sin, K = Math.cos, hyp = Math.hypot, ALC = 12, COR = '#ff7a66';
export class Mira {
  constructor() { this.alvo = null; this.x = this.z = 0; this.f = 0; this.on = 0; this.px = this.py = 0; }
  // o: px/py ponto na tela, MS monstros, me, cam, proj (mundo para tela), gy (altura do chão), yaw da câmera
  tick(o) {
    const { me, proj, gy } = o; this.px = o.px; this.py = o.py; let b = null, bd = 1e9; const velho = this.alvo, c = o.cam.position; o.cam.getWorldDirection(dir); const fu = (x, y, z) => (x - c.x) * dir.x + (y - c.y) * dir.y + (z - c.z) * dir.z, perto = Math.max(1.5, o.preso ? fu(me.x, me.y + .6, me.z) - 1 : 0);
    for (const m of o.MS.values()) {
      const d = hyp(m.x - me.x, m.z - me.z) - m.s.R; if (d > ALC + 2) continue; const y = m.s.g.position.y + (m.s.y || 0) + m.s.R; // quem está atrás ou colado na câmera não conta: na tela ele ficaria do tamanho dela
      if (fu(m.x, y, m.z) < perto) continue; const q = proj(m.x, y, m.z), t = q && proj(m.x, y + m.s.R, m.z); if (!t) continue;
      const e = Math.max(0, hyp(q[0] - o.px, q[1] - o.py) - Math.min(innerHeight * .2, hyp(t[0] - q[0], t[1] - q[1]))); if (e > (m === velho ? 62 : 40)) continue; const n = e + d * 1.5 - (m === velho ? 16 : 0); if (n < bd) { bd = n; b = m; }
    }
    this.alvo = b; if (b) { this.x = b.x; this.z = b.z; return; }
    ray.setFromCamera(v2.set(o.px / innerWidth * 2 - 1, 1 - o.py / innerHeight * 2), o.cam); const P = ray.ray.origin, D = ray.ray.direction; let x = me.x - S(o.yaw) * 60, z = me.z - K(o.yaw) * 60;
    for (let t = 1, a = 0; t < 70; a = t, t += .8) if (P.y + D.y * t < gy(P.x + D.x * t, P.z + D.z * t)) { let i = a, j = t; for (let n = 0; n < 5; n++) { const c = (i + j) / 2; if (P.y + D.y * c < gy(P.x + D.x * c, P.z + D.z * c)) j = c; else i = c; } x = P.x + D.x * j; z = P.z + D.z * j; break; }
    const d = hyp(x - me.x, z - me.z), k = d > ALC ? ALC / d : 1; this.x = me.x + (x - me.x) * k; this.z = me.z + (z - me.z) * k;
  }
  // Ataque básico com a cruz no vazio: vale quem está colado na frente do herói
  perto(MS, me, yaw) { if (this.alvo) return this.alvo; let b = null, bd = 3.6; for (const m of MS.values()) { const an = Math.atan2(m.x - me.x, m.z - me.z) - yaw - Math.PI, d = hyp(m.x - me.x, m.z - me.z) - m.s.R; if (d < bd && K(an) > .55) { bd = d; b = m; } } return b; }
  desenha(ox, proj, gy, dt, T, tipo, chao) {
    const a = this.alvo; this.f += ((a ? 1 : 0) - this.f) * (1 - Math.exp(-dt * 16)); const f = this.f, R = a ? a.s.R * 1.15 + .3 : .75; ox.save(); ox.lineCap = 'round'; ox.lineJoin = 'round';
    // marca no chão, acompanha o relevo
    if (chao !== 'nunca' && (a || chao !== 'alvo')) {
      const L = []; for (let i = 0; i <= 32; i++) { const w = i / 32 * 6.2832, x = this.x + S(w) * R, z = this.z + K(w) * R; L.push(proj(x, gy(x, z) + .05, z)); } const g = Math.floor(T * 9) % 8;
      for (const [w, c] of [[6, 'rgba(16,14,34,.55)'], [3, a ? COR : 'rgba(255,255,255,.85)']]) { ox.lineWidth = w; ox.strokeStyle = c; ox.beginPath(); for (let i = 0; i < 32; i++) { if (a && (i + g) % 8 > 4) continue; const p = L[i], q = L[i + 1]; if (p && q) { ox.moveTo(p[0], p[1]); ox.lineTo(q[0], q[1]); } } ox.stroke(); }
    }
    // a mira escolhida nos Ajustes, com um contorno escuro para ler em qualquer fundo
    const m = miraDe(tipo).t(f); if (!m) return ox.restore(); ox.translate(this.px, this.py); for (const [x, c] of [[2.4, 'rgba(16,14,34,.7)'], [0, f > .5 ? COR : '#fff']]) { ox.lineWidth = m.w + x; ox.strokeStyle = ox.fillStyle = c; ox.beginPath(); for (const q of m.l || []) { ox.moveTo(q[0], q[1]); ox.lineTo(q[2], q[3]); } for (const r of m.c || []) { ox.moveTo(r, 0); ox.arc(0, 0, r, 0, 6.2832); } ox.stroke(); if (m.d) { ox.beginPath(); ox.arc(0, 0, m.d + x / 2, 0, 6.2832); ox.fill(); } }
    ox.restore();
  }
}
