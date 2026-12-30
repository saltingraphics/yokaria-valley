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
// O maestro: quem manda é o lugar. A faixa do lugar fica até a pessoa mudar de região; a batalha entra por cima e, quando acaba, a do lugar volta de onde parou.
// Hora do dia e chuva só escolhem a versão ao chegar num lugar, ou depois de 4 min nele. Tempestade forte pode entrar no meio
const BRAVO = new Set(['tempestade', 'nevasca', 'areia']);
export class Maestro {
  constructor() { this.lug = ''; this.calma = ''; this.tC = 0; this.novo = ''; this.tN = 0; this.var = ''; this.tV = 0; this.bat = ''; this.tB = -99; this.saiu = -99; this.tChefe = 0; }
  passo(o, t) {
    const L = (LUGAR[o.tema] || 'prado') + (o.fora || o.tela ? '' : '+'), v = escolhe({ ...o, luta: 0, chefe: 0 }), poe = () => { this.lug = L; this.calma = v; this.tC = t; this.novo = this.var = ''; };
    if (o.tela || !this.calma) { this.bat = ''; if (this.calma !== v || this.lug !== L) poe(); return v; }
    if (L !== this.lug) { if (this.novo !== L) { this.novo = L; this.tN = t; } const porta = L.endsWith('+') !== this.lug.endsWith('+'); if (t - this.tN > (porta ? 2 : 8) && (porta || t - this.tC > 30)) { if (v === this.calma) { this.lug = L; this.novo = ''; } else poe(); } }
    else { this.novo = ''; if (v === this.calma) this.var = ''; else { if (this.var !== v) { this.var = v; this.tV = t; } const b = BRAVO.has(v) || BRAVO.has(this.calma); if (t - this.tV > (b ? 12 : 20) && t - this.tC > (b ? 60 : 240)) poe(); } }
    // batalha: precisa ser luta mesmo para entrar, e sossego de verdade para sair
    if (o.chefe) { if (!this.tChefe) this.tChefe = t; if (t - this.tChefe > .3) { this.bat = 'chefe'; this.tB = t; } } else { this.tChefe = 0; if (o.luta > 0 && this.bat && this.bat !== 'chefe') this.tB = t; else if (!this.bat && o.luta > (t - this.saiu < 45 ? 12 : 4)) { const q = this.lug.replace('+', ''); this.bat = q === 'cinzas' || q === 'assombro' ? 'perigo' : 'combate'; this.tB = t; } }
    if (this.bat && t - this.tB > (this.bat === 'chefe' ? 6 : 18)) { this.bat = ''; this.saiu = t; } // lutas seguidas viram uma batalha só: sai depois de uns 23 s sem golpe
    return this.bat || this.calma;
  }
}
const maestro = new Maestro();
// Estas foram gravadas com os 4 s do começo repetidos no fim: as duas fitas andam juntas na emenda
const CASADA = new Set(['amanhecer', 'noite', 'chuva', 'tempestade', 'nevasca', 'deserto', 'areia', 'assombro', 'cinzas']);
const VOLTA = 3.6, FITAS = new Map(), ERRO = new Map(), CASA = new Map(); let A = null, saida = null, atual = '', cand = '', trocou = -99, forca = '', memoria = 0, pediu = 0;
// Os apps instalados não deixam o tocador normal abrir o arquivo já baixado. Neles a música é aberta na memória e tocada por aqui, com os mesmos comandos
class Direta {
  constructor(b) { this.b = b; this.duration = b.duration; this.readyState = 4; this.p = 0; this.t = 0; this.s = null; } get paused() { return !this.s; } get currentTime() { return this.s ? Math.min(this.duration, this.p + A.currentTime - this.t) : this.p; } set currentTime(v) { const s = this.s; if (s) this.pause(); this.p = v; if (s) this.play(); }
  connect(g) { this.g = g; return this; } play() { if (this.s) return Promise.resolve(); if (this.p >= this.duration - .05) this.p = 0; const s = A.createBufferSource(); s.buffer = this.b; s.connect(this.g); s.onended = () => { if (this.s === s) { this.s = null; this.p = this.duration; } }; this.t = A.currentTime; s.start(0, this.p); this.s = s; return Promise.resolve(); }
  pause() { const s = this.s; if (!s) return; this.p = this.currentTime; this.s = null; s.onended = null; s.stop(); s.disconnect(); } removeAttribute() { this.b = null; } load() { }
}
const abre = async r => memoria ? new OfflineAudioContext(2, 1, 32000).decodeAudioData(await r.arrayBuffer()) : URL.createObjectURL(new Blob([await r.blob()], { type: 'audio/mpeg' }));
function vaiMemoria() { if (memoria) return; memoria = 1; for (const k of [...FITAS.keys()]) larga(k); CASA.clear(); atual = ''; }
// O arquivo vem inteiro antes de tocar: assim a volta ao começo funciona em qualquer servidor e a troca nunca engasga
function pronta(n) { const u = CASA.get(n); if (u !== undefined) return !!u; CASA.set(n, ''); fetch(new URL('../som/musica-' + n + '.mp3', import.meta.url)).then(r => { if (!r.ok) throw r.status; const m = memoria; return abre(r).then(b => { if (m === memoria) CASA.set(n, b); }); }).catch(() => { ERRO.set(n, performance.now()); setTimeout(() => CASA.delete(n), 30000); }); return false; }
export function liga(a, d) { A = a; saida = d; }
function fita(n, i) {
  const F = FITAS.get(n) || FITAS.set(n, { d: [], i: 0, fim: 0 }).get(n); if (F.d[i]) return F.d[i]; const g = A.createGain(); g.gain.value = 0; g.connect(saida); if (memoria) return F.d[i] = { e: new Direta(CASA.get(n)).connect(g), g }; const e = new Audio(); e.preload = 'auto'; e.src = CASA.get(n); A.createMediaElementSource(e).connect(g);
  e.addEventListener('error', () => { if (!FITAS.get(n)?.d.some(q => q && q.e === e)) return; if (!(e.duration > 0)) return vaiMemoria(); ERRO.set(n, performance.now()); if (atual === n) atual = ''; larga(n); }); return F.d[i] = { e, g };
}
function larga(n) { const F = FITAS.get(n); if (!F) return; for (const q of F.d) if (q) { q.e.pause(); q.g.disconnect(); q.e.removeAttribute('src'); q.e.load(); } FITAS.delete(n); if (memoria) CASA.delete(n); }
const rampa = (g, v, s) => { const t = A.currentTime, p = g.gain; const x = p.value; p.cancelScheduledValues(t); p.setValueAtTime(x, t); if (s <= 0) p.setValueAtTime(v, t); else { const n = 24, c = new Float32Array(n + 1); for (let i = 0; i <= n; i++) { const k = i / n; c[i] = v > x ? x + (v - x) * Math.sin(k * Math.PI / 2) : v + (x - v) * Math.cos(k * Math.PI / 2); } p.setValueCurveAtTime(c, t, s); } };
const toca = (n, i) => { const q = fita(n, i); q.e.play().catch(e => { if (e.name === 'NotAllowedError' && atual === n) { atual = ''; } }); return q; };
function troca(n) {
  const t = A.currentTime, rapido = n === 'chefe' ? .9 : FORTE.has(n) ? 1.8 : 4.2; if (atual) { const F = FITAS.get(atual); if (F) { for (const q of F.d) if (q) rampa(q.g, 0, rapido); F.fim = t + rapido + .2; } }
  atual = n; trocou = t; const F = FITAS.get(n), i = F ? F.i : 0, q = toca(n, i); FITAS.get(n).fim = 0; FITAS.get(n).i = i; if (FORTE.has(n) && q.e.currentTime > 1 && q.g.gain.value < .02) q.e.currentTime = 0; rampa(q.g, 1, rapido * (FORTE.has(n) ? .45 : 1));
}
// Chamado a cada 90 ms. Devolve true quando a gravação está cuidando da música
export function tique(o) {
  if (!A || A.state !== 'running') return false; const t = A.currentTime, n = forca || maestro.passo(o, t); if (n !== cand) { cand = n; pediu = t; } const tem = pronta(n); if (tem && n !== atual && (t - trocou > 2.5 || n === 'chefe' || forca) && !(ERRO.has(n) && performance.now() - ERRO.get(n) < 30000)) troca(n);
  for (const [k, F] of FITAS) { // fitas paradas esperam onde estavam; as três últimas ficam guardadas
    if (k !== atual) { if (F.fim && t > F.fim) { for (const q of F.d) if (q && !q.e.paused) q.e.pause(); if (memoria ? FITAS.size > 2 && k !== maestro.calma : FITAS.size > 4 && t > F.fim + 90) larga(k); } continue; }
    const q = F.d[F.i], D = q?.e.duration; const par = CASADA.has(k), V = par ? 3.8 : VOLTA; if (D > 10 && q.e.currentTime > D - V) { const j = 1 - F.i, w = fita(k, j); w.e.currentTime = par ? Math.max(0, q.e.currentTime - D + 4) : 0; toca(k, j); if (par) { rampa(w.g, 1, 2.2); rampa(q.g, 0, 3.2); } else { rampa(w.g, 1, V * .8); rampa(q.g, 0, V * .92); } F.i = j; }
    const z = F.d[1 - F.i]; if (z && !z.e.paused && z.g.gain.value < .001) z.e.pause();
  }
  const q = atual && FITAS.get(atual)?.d[FITAS.get(atual).i]; return q ? q.e.readyState > 2 : !ERRO.has(n) && t - pediu < 15; // enquanto a gravação chega, silêncio em vez da música antiga
}
export const pausa = v => { for (const F of FITAS.values()) for (const q of F.d) if (q && v) q.e.pause(); if (!v && atual) toca(atual, FITAS.get(atual)?.i || 0); };
export const fixa = n => { forca = FAIXAS[n] ? n : ''; }; // o Estúdio ouve uma faixa escolhida
export const fitas = FITAS; // para os testes
export const estadoTrilha = () => ({ atual, cand, memoria, fitas: Object.fromEntries([...FITAS].map(([k, F]) => [k, F.d.map(q => q && [+q.e.currentTime.toFixed(1), +q.g.gain.value.toFixed(2), q.e.paused])])) });
