// Passivas: o mapa com seis caminhos, igual para todas as classes. Só dado e conta; a tela fica em passivasui.js.
// O herói guarda os números dos nós em v.ps. A ORDEM em que os nós nascem aqui embaixo é o que vai salvo: nó novo entra sempre no fim.
const L4 = (n, k) => Object.fromEntries(k.map(q => [q, n]));
// ramo: chave, tronco [nome, ícone, efeito], 6 rodas [talento, ícone, efeito do grande, efeito dos pequenos], 2 pedras-chave [nome, ícone, texto, efeito]
export const RAMO = [
  ['a', ['Força', 'arma', { atkp: 3 }], [['Olho Clínico', 'olho', { crit: 5, critd: 10 }, { crit: 2 }], ['Golpe Brutal', 'rBum', { critd: 20 }, { critd: 5 }], ['Caçador de Monstros', 'cranio', { boss: 12 }, { boss: 4 }], ['Pulso de Guerra', 'rPulso', { vatk: 6, atkp: 3 }, { vatk: 2 }], ['Primeiro Sangue', 'rUm', { cheio: 18 }, { cheio: 5 }], ['Misericórdia', 'ceifa', { exec: 18 }, { exec: 5 }]],
    [['Vidro e Trovão', 'rVidro', 'Você causa 30% mais dano e recebe 25% mais dano', { dmg: 30, vul: 25 }], ['Fúria Cega', 'fire', 'Ataca 25% mais rápido, com 30% menos defesa', { vatk: 25, defp: -30 }]]],
  ['c', ['Mente', 'mente', { mpp: 6 }], [['Fluxo', 'rRelogio', { cd: 6 }, { cd: 1.5 }], ['Passo Leve', 'botas', { vel: 6 }, { vel: 1.5 }], ['Pés de Pluma', 'rAsa', { dash: 14 }, { dash: 4 }], ['Estrela Faminta', 'estrela', { ult: 18 }, { ult: 5 }], ['Poço Fundo', 'rMare', { mreg: 30 }, { mreg: 8 }], ['Economia', 'gota', { mpc: -9 }, { mpc: -2 }]],
    [['Relógio Quebrado', 'rRelogio', 'Recarga 18% menor, além do limite. Habilidades gastam 40% mais mana', { cdx: 18, mpc: 40 }], ['Mente Vazia', 'estrela', 'A suprema carrega 40% mais rápido. As outras habilidades recarregam 10% mais devagar', { ult: 40, cd: -10 }]]],
  ['d', ['Elementos', 'rPrisma', { efogo: 2, egelo: 2, eraio: 2 }], [['Pavio', 'fire', { efogo: 14 }, { efogo: 4 }], ['Orvalho Eterno', 'ice', { egelo: 14 }, { egelo: 4 }], ['Nuvem Carregada', 'bolt', { eraio: 14 }, { eraio: 4 }], ['Luz e Sombra', 'rMeia', L4(12, ['eluz', 'evento', 'ealma', 'eveneno']), L4(3, ['eluz', 'evento', 'ealma', 'eveneno'])], ['Lenha Seca', 'rTicao', { dqueima: 15 }, { dqueima: 4 }], ['Presa no Gelo', 'rOrvalho', { dfrio: 15 }, { dfrio: 4 }]],
    [['Um Só Coração', 'coracao', 'Todo dano elemental aumenta 22%. Seu dano físico cai 30%', { ...L4(22, ['efogo', 'egelo', 'eraio', 'evento', 'eluz', 'ealma', 'eveneno']), efis: -30 }], ['Pele de Papel', 'rPrisma', '25% mais dano em quem queima ou está lento. Você tem 10% menos vida', { dqueima: 25, dfrio: 25, hpp: -10 }]]],
  ['e', ['Maestria', 'book', { skd: 2 }], [['Primeira Técnica', 'S0', { s0d: 14, s0c: 4 }, { s0d: 4 }], ['Segunda Técnica', 'S1', { s1d: 14, s1c: 4 }, { s1d: 4 }], ['Terceira Técnica', 'S2', { s2d: 14, s2c: 4 }, { s2d: 4 }], ['Quarta Técnica', 'S3', { s3d: 14, s3c: 4 }, { s3d: 4 }], ['Mãos que Lembram', 'book', { skd: 7, cd: 3 }, { skd: 2 }], ['Suprema Afiada', 'S4', { ultd: 18 }, { ultd: 5 }]],
    [['Tudo num Golpe', 'estrela', 'A suprema causa 40% mais dano. As outras habilidades causam 10% menos', { ultd: 55, skd: -10 }], ['Estudo sem Fim', 'book', 'Habilidades causam 15% mais dano. O ataque básico causa 25% menos', { skd: 15, basd: -25 }]]],
  ['f', ['Caçada', 'rIma', { sorte: 3 }], [['Peso do Aço', 'rMarreta', { efis: 14 }, { efis: 4 }], ['Braço Firme', 'rVeloz', { proj: 12 }, { proj: 3 }], ['Mãos Largas', 'rArea', { area: 10 }, { area: 3 }], ['Bolso Fundo', 'moeda', { sorte: 14 }, { sorte: 4 }], ['Corpo a Corpo', 'arma', { perto: 14 }, { perto: 4 }], ['Distância Certa', 'rLonge', { longe: 14 }, { longe: 4 }]],
    [['Fome de Ouro', 'rAvareza', '35% mais sorte. Você tem 12% menos vida', { sorte: 35, hpp: -12 }], ['Dono do Terreno', 'rArea', 'Área 25% maior. Você ataca 12% mais devagar', { area: 25, vatk: -12 }]]],
  ['b', ['Vida', 'coracao', { hpp: 3 }], [['Guarda Firme', 'shield', { def: 7 }, { def: 2 }], ['Segundo Fôlego', 'folha', { reg: .6 }, { reg: .2 }], ['Seiva Roubada', 'gota', { leech: 2.5 }, { leech: .6 }], ['Casca Dupla', 'rMuro', { red: 4 }, { red: 1 }], ['Mãos que Curam', 'erva', { cura: 18 }, { cura: 5 }], ['Colher o Fôlego', 'ceifa', { mata: 2 }, { mata: .5 }]],
    [['Corpo de Pedra', 'rGigante', '30% mais vida e 25% mais defesa. Você anda 12% mais devagar e ataca 10% mais devagar', { hpp: 30, defp: 25, vel: -12, vatk: -10 }], ['Muralha Calma', 'shield', 'Recebe 15% menos dano. Você causa 15% menos dano', { red: 15, dmg: -15 }]]]];
export const COR = { a: '#ff8f6b', b: '#8fe07a', c: '#7fc0ff', d: '#c79bff', e: '#ffd45e', f: '#ffb06a' };
// Quem tem exército ou máquinas troca a roda "Distância Certa"
const TR = { necro: ['Carne Costurada', 'cranio', { svd: 14, svh: 10 }, { svd: 5 }], eng: ['Peças Reforçadas', 'chave', { mqd: 14 }, { mqd: 4 }], weld: ['Blindagem de Aurora', 'bastiao', { mqd: 14 }, { mqd: 4 }] };
// nó: x, y, t (0 pequeno, 1 grande, 2 pedra-chave, 3 portal), b ramo, n nome, i ícone, e efeito, d texto da pedra
export const NO = [], LI = [];
const pol = (r, g) => [+(Math.cos(g * Math.PI / 180) * r).toFixed(1), +(Math.sin(g * Math.PI / 180) * r).toFixed(1)], lig = (a, b) => LI.push([a, b]);
const add = (p, t, b, n, i, e, d) => NO.push({ x: p[0], y: p[1], t, b, n, i, e, d }) - 1;
{
  const H2 = [];
  RAMO.forEach(([k, [tn, ti, te], C, Q], bi) => {
    const g = -90 + bi * 60, tr = r => add(pol(r, g), 0, k, tn, ti, te), dob = Object.fromEntries(Object.entries(te).map(([a, v]) => [a, v * 2])), port = r => add(pol(r, g), 3, k, 'Portal: ' + tn, ti, dob);
    const t1 = tr(128), t2 = tr(190), h1 = port(258); lig(-1, t1); lig(t1, t2); lig(t2, h1); const t3 = tr(330), t4 = tr(402), h2 = port(478); lig(h1, t3); lig(t3, t4); lig(t4, h2); const t5 = tr(560), t6 = tr(640), h3 = port(720); lig(h2, t5); lig(t5, t6); lig(t6, h3); const t7 = tr(806); lig(h3, t7); H2.push(h2);
    [[h1, 372, 17, 258], [h2, 602, 16.5, 478], [h3, 842, 15.5, 720]].forEach(([h, r, an, rh], z) => [-1, 1].forEach((s, q) => {
      const c = C[z * 2 + q], ce = pol(r, g + s * an), pp = pol(rh, g), dx = ce[0] - pp[0], dy = ce[1] - pp[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, w = 50, pt = (a, b) => [+(ce[0] + ux * a - uy * b).toFixed(1), +(ce[1] + uy * a + ux * b).toFixed(1)];
      const e = add(pt(-w, 0), 0, k, c[0], c[1], c[3]), a = add(pt(0, -w), 0, k, c[0], c[1], c[3]), b = add(pt(0, w), 0, k, c[0], c[1], c[3]), n = add(pt(w, 0), 1, k, c[0], c[1], c[2]); lig(h, e); lig(e, a); lig(e, b); lig(a, n); lig(b, n);
    }));
    Q.forEach((q, j) => lig(t7, add(pol(902, g + (j ? 5.6 : -5.6)), 2, k, q[0], q[1], q[3], q[2])));
  });
  // ponte entre um caminho e o vizinho
  RAMO.forEach((b, i) => { const n = RAMO[(i + 1) % 6], g = -90 + i * 60; let p = H2[i]; [13, 30, 47].forEach((d, j) => { const w = j < 1 ? b : j > 1 ? n : null, x = add(pol(478, g + d), 0, j > 1 ? n[0] : b[0], w ? w[1][0] : 'Encruzilhada', w ? w[1][1] : 'map', w ? w[1][2] : { hpp: 2, atkp: 2 }); lig(p, x); p = x; }); lig(p, H2[(i + 1) % 6]); });
}
export const viz = NO.map(() => []), raiz = new Set();
for (const [a, b] of LI) if (a < 0) raiz.add(b); else { viz[a].push(b); viz[b].push(a); }
const CACHE = {};
// O nó com a cara da classe. Nas técnicas, i fica "S0" a "S4": quem desenha troca pelo ícone da habilidade
export const noDe = (i, cls) => { const L = CACHE[cls] ||= NO.map(n => { const q = TR[cls]; return q && n.n === 'Distância Certa' ? { ...n, n: q[0], i: q[1], e: n.t === 1 ? q[2] : q[3] } : n; }); return L[i]; };
// Menor caminho do que já é seu até o nó
export function caminho(ps, al) {
  const s = new Set(ps); if (!NO[al] || s.has(al)) return []; const de = new Map(), F = [], ini = new Set(raiz); for (const k of s) for (const v of viz[k]) ini.add(v); for (const k of ini) if (!s.has(k)) { de.set(k, -1); F.push(k); }
  for (let i = 0; i < F.length; i++) { const k = F[i]; if (k === al) { const L = []; let x = k; while (x !== -1) { L.push(x); x = de.get(x); } return L.reverse(); } for (const v of viz[k]) if (!s.has(v) && !de.has(v)) { de.set(v, k); F.push(v); } } return [];
}
// Só fica o que continua ligado ao centro, do mais perto para o mais longe
export function poda(ps) { const s = new Set(ps), F = [...raiz].filter(k => s.has(k)), ok = new Set(F); for (let i = 0; i < F.length; i++) for (const v of viz[F[i]]) if (s.has(v) && !ok.has(v)) { ok.add(v); F.push(v); } return F; }
export const solta = (ps, i) => poda(ps.filter(k => k !== i));
export const limpaPs = (L, max) => poda([...new Set(Array.isArray(L) ? L.slice(0, 400) : [])].filter(i => Number.isInteger(i) && NO[i])).slice(0, Math.max(0, max));
export function somaPs(p, soma) { for (const i of p.ps || []) { const n = noDe(i, p.cls); if (n) soma(n.e); } }
// Devolver um nó custa um pouco por ponto; nunca mais que redistribuir tudo
export const custoTudo = lv => 50 + lv * 10, custoUm = (lv, n) => Math.min(custoTudo(lv), (5 + lv) * n);
// ---------- pontos de missão: 12, espalhados pela história ----------
export const NMIS = 12, misPts = (qi, total) => Math.min(NMIS, Math.floor(Math.max(0, qi | 0) * NMIS / total));
// ---------- poderes de classe: chegam sozinhos com o nível. Os das classes com Artes das Armas (artes.js) moram lá e custam ponto ----------
export const PODER = {
  dread: [['Florada', 'O quarto golpe da katana deixa os inimigos sangrando', 'k_florada', 'katana'], ['Sangue Real', 'O Pacto de Sangue dura 40% mais', 'k_sreal', 'pactoS'], ['Trono Vermelho', 'As estacas da suprema alcançam 1 metro a mais e sangram mais', 'k_trono', 'demonioU']],
  malog: [['Placas Partidas', 'Cada golpe no chão abre três fissuras em vez de uma', 'k_placa', 'estacas'], ['Rocha Derretida', 'A Couraça de Lava é 50% mais forte', 'k_lava', 'couraca'], ['Vulcão Acordado', 'O Anel do Vulcão dura mais 4 segundos', 'k_anel', 'anelF']],
  reaper: [['Fome da Foice', 'O terceiro golpe do combo colhe duas almas a mais', 'k_fome', 'ceifa'], ['Manto de Almas', 'Cada alma gasta cura 1,2% da sua vida', 'k_manto', 'alma'], ['Asas de Carniça', 'O Golem Carniceiro fica mais 3 segundos', 'k_abutre', 'golemC']],
  weld: [['Solda Reforçada', 'O escudo de Reagrupar a Frota é 60% mais forte e dura mais 3 segundos', 'k_solda', 'reagrupa'], ['Manômetro no Vermelho', 'A Pressão Máxima dá o dobro: +20% de velocidade e dano nos Bastiões', 'k_mano', 'pressao']],
};
const NVP = [10, 20, 30];
export const poderes = cls => (PODER[cls] || []).map((q, i) => ({ n: q[0], d: q[1], k: q[2], ic: q[3], lv: NVP[i] }));
export const somaPd = (p, soma) => { for (const q of poderes(p.cls)) if (p.lv >= q.lv) soma({ [q.k]: 1 }); };
// ---------- o exército do Necromante também cresce com o nível ----------
export const NVV = [15, 30, 45], NVF = [0, 10, 20, 35], vagasLv = lv => 2 + NVV.filter(n => lv >= n).length, famLv = lv => NVF.filter(n => lv >= n).length - 1;
