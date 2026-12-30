// Trilha gravada: escolhe a faixa pelo clima, pelo lugar e pelo perigo, e troca uma pela outra sem corte. Sem arquivo, volta a música feita por código (audio.js).
// Cada faixa toca em duas fitas que se revezam: a segunda entra por cima do fim da primeira, e a volta não se ouve.
export const FAIXAS = {
  vila: 'Vila', prado: 'Campos', bosque: 'Bosque', reino: 'Reino', mar: 'Mar e porto', neve: 'Neve', hana: 'Hana', calma: 'Refúgio',
  amanhecer: 'Sol nascendo', noite: 'Noite', chuva: 'Chuva', tempestade: 'Tempestade', nevasca: 'Nevasca', deserto: 'Deserto', areia: 'Tempestade de areia', assombro: 'Neblina e assombro', cinzas: 'Terras de cinza',
  combate: 'Combate', perigo: 'Perigo', chefe: 'Chefe',
};
// O que toca em cada região quando o céu está calmo (nome do tema em audio.js -> faixa)
export const LUGAR = { vila: 'vila', prado: 'prado', engenho: 'cinzas', porto: 'mar', bosque: 'bosque', reino: 'reino', brejo: 'assombro', dunas: 'deserto', neve: 'neve', cinzas: 'cinzas', veu: 'assombro', hana: 'hana', jigo: 'assombro', yuki: 'neve', ilha: 'mar' };
const FORTE = new Set(['tempestade', 'nevasca', 'areia', 'combate', 'perigo', 'chefe']), CIDADE = new Set(['vila', 'reino', 'hana']);
// o: { tema, chefe, luta (segundos seguidos), temp, neva, areia, chuva, neb, noite, dia, fora }
export function escolhe(o) {
  const lugar = LUGAR[o.tema] || 'prado'; if (o.chefe) return 'chefe';
  if (o.fora) { if (o.neva > .35) return 'nevasca'; if (o.areia > .45) return 'areia'; if (o.temp > .3) return 'tempestade'; }
  if (o.tela) return 'amanhecer'; if (o.luta > 4) return lugar === 'cinzas' || lugar === 'assombro' ? 'perigo' : 'combate';
  if (o.fora) { if (o.chuva > .35) return 'chuva'; if (o.neb > .4 && lugar !== 'assombro') return 'amanhecer'; }
  if (lugar === 'assombro' || lugar === 'cinzas' || !o.fora) return lugar;
  if (o.noite > .6 && !(CIDADE.has(lugar) && o.noite < .8)) return 'noite'; if (o.dia > .225 && o.dia < .315 && lugar !== 'deserto' && lugar !== 'neve') return 'amanhecer'; return lugar;
}
// Estas foram gravadas com os 4 s do começo repetidos no fim: as duas fitas andam juntas na emenda
const CASADA = new Set(['amanhecer', 'noite', 'chuva', 'tempestade', 'nevasca', 'deserto', 'areia', 'assombro', 'cinzas']);
const VOLTA = 3.6, FITAS = new Map(), ERRO = new Map(), CASA = new Map(); let A = null, saida = null, atual = '', cand = '', desde = 0, trocou = -99, forca = '';
// O arquivo vem inteiro antes de tocar: assim a volta ao começo funciona em qualquer servidor e a troca nunca engasga
function pronta(n) { const u = CASA.get(n); if (u !== undefined) return !!u; CASA.set(n, ''); fetch(new URL('../som/musica-' + n + '.mp3', import.meta.url)).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(b => CASA.set(n, URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })))).catch(() => { ERRO.set(n, performance.now()); setTimeout(() => CASA.delete(n), 30000); }); return false; }
export function liga(a, d) { A = a; saida = d; }
function fita(n, i) {
  const F = FITAS.get(n) || FITAS.set(n, { d: [], i: 0, fim: 0 }).get(n); if (F.d[i]) return F.d[i]; const e = new Audio(); e.preload = 'auto'; e.src = CASA.get(n); const g = A.createGain(); g.gain.value = 0; A.createMediaElementSource(e).connect(g); g.connect(saida);
  e.addEventListener('error', () => { ERRO.set(n, performance.now()); if (atual === n) atual = ''; larga(n); }); return F.d[i] = { e, g };
}
function larga(n) { const F = FITAS.get(n); if (!F) return; for (const q of F.d) if (q) { q.e.pause(); q.g.disconnect(); q.e.removeAttribute('src'); q.e.load(); } FITAS.delete(n); }
const rampa = (g, v, s) => { const t = A.currentTime, p = g.gain; const x = p.value; p.cancelScheduledValues(t); p.setValueAtTime(x, t); if (s <= 0) p.setValueAtTime(v, t); else { const n = 24, c = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const k = i / n; c[i] = v > x ? x + (v - x) * Math.sin(k * Math.PI / 2) : v + (x - v) * Math.cos(k * Math.PI / 2); } p.setValueCurveAtTime(c, t, s); } };
const toca = (n, i) => { const q = fita(n, i); q.e.play().catch(e => { if (e.name === 'NotAllowedError' && atual === n) { atual = ''; } }); return q; };
function troca(n) {
  const t = A.currentTime, rapido = n === 'chefe' ? .9 : FORTE.has(n) ? 1.8 : 4.2; if (atual) { const F = FITAS.get(atual); if (F) { for (const q of F.d) if (q) rampa(q.g, 0, rapido); F.fim = t + rapido + .2; } }
  atual = n; trocou = t; const F = FITAS.get(n), i = F ? F.i : 0, q = toca(n, i); FITAS.get(n).fim = 0; FITAS.get(n).i = i; if (FORTE.has(n) && q.e.currentTime > 1 && q.g.gain.value < .02) q.e.currentTime = 0; rampa(q.g, 1, rapido * (FORTE.has(n) ? .45 : 1));
}
// Chamado a cada 90 ms. Devolve true quando a gravação está cuidando da música
export function tique(o) {
  if (!A || A.state !== 'running') return false; const t = A.currentTime, n = forca || escolhe(o); if (n !== cand) { cand = n; desde = t; } const tem = pronta(n);
  // só troca quando o clima firma: perigo entra logo, calma demora mais
  const espera = !atual || forca ? 0 : n === 'chefe' ? .3 : FORTE.has(n) ? 1.2 : FORTE.has(atual) ? 6 : 3; if (tem && cand !== atual && t - desde >= espera && (t - trocou > 2.5 || n === 'chefe' || forca) && !(ERRO.has(n) && performance.now() - ERRO.get(n) < 30000)) troca(n);
  for (const [k, F] of FITAS) { // fitas paradas esperam onde estavam; as três últimas ficam guardadas
    if (k !== atual) { if (F.fim && t > F.fim) { for (const q of F.d) if (q && !q.e.paused) q.e.pause(); if (FITAS.size > 4 && t > F.fim + 90) larga(k); } continue; }
    const q = F.d[F.i], D = q?.e.duration; const par = CASADA.has(k), V = par ? 3.8 : VOLTA; if (D > 10 && q.e.currentTime > D - V) { const j = 1 - F.i, w = fita(k, j); w.e.currentTime = par ? Math.max(0, q.e.currentTime - D + 4) : 0; toca(k, j); if (par) { rampa(w.g, 1, 2.2); rampa(q.g, 0, 3.2); } else { rampa(w.g, 1, V * .8); rampa(q.g, 0, V * .92); } F.i = j; }
    const z = F.d[1 - F.i]; if (z && !z.e.paused && z.g.gain.value < .001) z.e.pause();
  }
  const q = atual && FITAS.get(atual)?.d[FITAS.get(atual).i]; return !!q && q.e.readyState > 2;
}
export const pausa = v => { for (const F of FITAS.values()) for (const q of F.d) if (q && v) q.e.pause(); if (!v && atual) toca(atual, FITAS.get(atual)?.i || 0); };
export const fixa = n => { forca = FAIXAS[n] ? n : ''; }; // o Estúdio ouve uma faixa escolhida
export const estadoTrilha = () => ({ atual, cand, fitas: Object.fromEntries([...FITAS].map(([k, F]) => [k, F.d.map(q => q && [+q.e.currentTime.toFixed(1), +q.g.gain.value.toFixed(2), q.e.paused])])) });
