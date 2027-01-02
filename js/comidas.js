// As comidas: ingredientes, bônus e duração. Só dados, sem importar nada. (Claude 1, 02/01/2027)
// g é o preço do prato no nível 1. st usa os mesmos nomes da conta do herói (calc). s_brota em ing quer dizer qualquer broto daquele monstro
const C = (n, c, vl, g, s, st, tx, ing, d) => ({ n, c, vl, g, s, st, tx, ing, d });
export const COMIDAS = {
  cm1: C('Espetinho de Javali', '#ff8f6b', 10, 300, 120, { dmg: 12 }, '+12% de dano', { presa: 4, erva: 2 }, 'Carne na brasa com erva-lume. Simples e forte.'),
  cm2: C('Salada do Vento', '#9be86a', 10, 300, 120, { vel: 15 }, '+15% de velocidade', { s_brota: 1, erva: 3, fibra: 2 }, 'Folhas de brotinho, crocantes e leves.'),
  cm3: C('Caldo do Viajante', '#ffd45e', 20, 600, 300, { xpb: 20 }, '+20% de XP dos monstros', { px1: 4, erva: 4, gelV: 4 }, 'Lambari e gel verde em fogo baixo. Abre a cabeça.'),
  cm4: C('Gelatina de Slime', '#74d86b', 16, 400, 180, { hpp: 12 }, '+12% de vida máxima', { gelV: 6, gelA: 3 }, 'Ainda treme no prato. É normal.'),
  cm5: C('Ensopado de Bagre', '#c4955a', 20, 600, 180, { red: 10 }, '10% menos dano recebido', { px2: 3, presa: 3, erva: 3 }, 'Grosso, quente e pesado. Segura qualquer pancada.'),
  cm6: C('Cogumelo Salteado', '#d58cf0', 16, 450, 180, { reg: 1.5 }, 'Regenera 1,5% da vida por segundo', { esporo: 5, s_espora: 1, gelV: 3 }, 'O brilho some depois da primeira mordida.'),
  cm7: C('Truta Apimentada', '#ff6a3c', 24, 650, 120, { crit: 10 }, '+10% de chance de crítico', { px3: 2, ambar: 2, erva: 3 }, 'Arde tanto que você enxerga melhor.'),
  cm8: C('Tempurá de Alga', '#7df0b4', 18, 600, 120, { vatk: 12 }, '+12% de velocidade de ataque', { alga: 4, px1: 3, gelA: 3 }, 'Sequinho por fora. Acaba num instante.'),
  cm9: C('Chá de Erva-lume', '#a8d4ff', 20, 600, 180, { cd: 10 }, 'Habilidades voltam 10% mais rápido', { erva: 6, fibra: 4, gelA: 2 }, 'Calma por dentro, magia por fora.'),
  cm10: C('Picadinho de Piranha', '#ff5a6e', 28, 800, 120, { leech: 3 }, 'Cura 3% do dano que você causa', { px4: 2, presa: 3, s_cipoal: 1 }, 'Coma antes que ela coma você.'),
  cm11: C('Torta Dourada', '#ffc83a', 18, 900, 300, { ouro: 30 }, '+30% de ouro dos monstros', { fibra: 5, s_brota: 1, gelV: 4 }, 'Casca de fibra dourada. Os bolsos sentem o cheiro.'),
  cm12: C('Enguia Grelhada', '#4a90ff', 36, 1100, 180, { boss: 15 }, '+15% de dano em chefes', { px6: 1, presa: 4, ambar: 3 }, 'Solta faísca no dente. Chefe nenhum gosta.'),
  cm13: C('Peixe-Vidro no Vapor', '#c8f4ff', 40, 1000, 120, { eva: 8 }, '8% de chance de não levar o golpe', { px7: 1, gelA: 4, erva: 4 }, 'Quase não dá para ver no prato. Nem quem come.'),
  cm14: C('Garoupa ao Forno', '#e2b27a', 60, 1500, 300, { sorte: 20, drop: 15 }, '+20% de sorte e +15% de itens', { px8: 1, erva: 6, esporo: 4 }, 'Prato de festa. Coisa boa aparece no caminho.'),
  cm15: C('Banquete da Nebulosa', '#c88cff', 130, 2400, 300, { dmg: 8, vel: 8, xpb: 10 }, '+8% de dano, +8% de velocidade e +10% de XP', { px9: 1, esporo: 6, s_espora: 2, fibra: 6 }, 'A arraia das estrelas inteira. Três bônus de uma vez.'),
};
// O preço sobe com o nível do herói na mesma conta do ouro dos monstros: continua caro para todo mundo
export const precoC = (v, k) => Math.round(COMIDAS[k].g * (1 + (Math.max(1, v.lv || 1) - 1) * .12) / 10) * 10;
const own = (o, k) => typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k);
export const ehComida = k => own(COMIDAS, k);
export const CMATS = Object.fromEntries(Object.entries(COMIDAS).map(([k, c]) => [k, { n: c.n, c: c.c, vl: c.vl, o: c.d }]));
// O que está na barriga: [comida, segundos que faltam]. Vai no herói salvo, então sair e voltar não perde
export const limpaCm = q => Array.isArray(q) && ehComida(q[0]) && q[1] > 0 ? [q[0], Math.min(COMIDAS[q[0]].s, +q[1])] : null;
export const tempoC = s => { s = Math.ceil(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
