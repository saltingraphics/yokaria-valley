// Recursos das profissões: dez minérios, dez madeiras e dez peixes, as receitas das ferramentas e a Pedra da Alma.
// Só conta e texto, sem mapa nem tela. Tabelas do João (29/12/2026)
// [chave, nome, cor, cor clara, valor de venda, nível para tirar, ferramenta mínima (0 a 3), peso no sorteio, dureza, xp, frase, zonas onde é mais comum]
const L = (k, n, c, l, vl, nv, fe, w, du, xp, d, z = []) => ({ k, n, c, l, vl, nv, fe, w, du, xp, d, z });
export const RARN = ['Comum', 'Intermediário', 'Raro', 'Épico', 'Mítico', 'Secreto'], RARR = [0, 0, 1, 1, 1, 2, 2, 3, 4, 5];
const VULC = ['cinzas', 'brasas', 'kvul', 'kjig'], FRIO = ['neve', 'kyuk'], SECO = ['dunas', 'arena', 'costa'], VEU = ['veu', 'sonho', 'kmar'], UMIDO = ['pantano', 'brejo'];
export const MINERIOS = [
  L('mi1', 'Ferrita Bruta', '#5d6068', '#aeb2ba', 5, 0, 0, 34, 0, 1, 'Ferro cinza-escuro de veios opacos. Bom para ferramentas básicas.'),
  L('mi2', 'Cobre-fogo', '#e2702a', '#ffc27a', 6, 5, 0, 28, 0, 1.1, 'Alaranjado, com um brilho quente por dentro. Bom para ligas leves.', VULC),
  L('mi3', 'Galena Prata', '#7f90a8', '#dbe6f4', 11, 12, 0, 15, 0, 1.35, 'Cinza-azulado e metálica. Vai bem em munição, pesos e joias.'),
  L('mi4', 'Cobalto-V', '#2360e8', '#9ad4ff', 18, 25, 1, 13, 1, 1.7, 'Azul elétrico de reflexo frio. Armas de energia e blindagem.', FRIO),
  L('mi5', 'Pirita Solar', '#d8a828', '#fff0a0', 3, 32, 1, 12, 1, 1.8, 'Dourada e chamativa, mas não é ouro. O comprador percebe; a forja aproveita.', SECO),
  L('mi6', 'Ametista-Óssea', '#7d5a9c', '#e6dcec', 34, 40, 1, 8, 1, 2.2, 'Roxo fosco com casca de osso. Encantos e relíquias.', VEU),
  L('mi7', 'Magnesita Negra', '#24242c', '#8a8a9c', 44, 50, 2, 7, 2, 2.7, 'Preto fosco. As lascas flutuam, empurradas pela pedra. Motores e ímãs.', UMIDO),
  L('mi8', 'Cinábrio Vivo', '#cf1f2c', '#ff8a7a', 85, 65, 2, 3, 3, 4, 'Escarlate, e parece pulsar. Catalisador de liga alquímica.', VULC),
  L('mi9', 'Aetherita', '#22c8dc', '#d8ffff', 180, 80, 3, 1, 4, 6.5, 'Ciano translúcido cheio de partículas. Coisa de fim de jogo.', VEU),
  L('mi10', 'Núcleo-Abismo', '#0d0a16', '#a45cff', 450, 0, 9, 0, 0, 0, 'Preto profundo de borda violeta. Não nasce em veio: só os chefes das dungeons e do Abismo guardam um.'),
];
export const MADEIRAS = [
  L('ma1', 'Pinho-Seco', '#dcb880', '#fff0c8', 5, 0, 0, 34, 0, 1, 'Claro e leve. Queima rápido e quebra fácil em cabo.'),
  L('ma2', 'Carvalho-Cinza', '#7d6f64', '#c2b4a4', 6, 5, 0, 28, 0, 1.1, 'Marrom acinzentado e denso. O padrão para estruturas e ferramentas.'),
  L('ma3', 'Cedro-Rubro', '#a8452e', '#f0a07a', 11, 12, 0, 15, 0, 1.35, 'Avermelhado, solta faísca morna. Aguenta fogo.', VULC),
  L('ma4', 'Freixo-Férreo', '#8c9096', '#dfe6ea', 17, 25, 1, 13, 1, 1.7, 'Fibra reta, dura quase como metal. Cabos de picareta e lanças.'),
  L('ma5', 'Bétula-Pálida', '#e8e4da', '#ffffff', 18, 32, 1, 12, 1, 1.8, 'Casca branca de veios pretos. Aparece de longe no escuro.', FRIO),
  L('ma6', 'Ébano-Fundo', '#26201f', '#75645c', 36, 40, 1, 8, 1, 2.2, 'Preto fosco e pesado. Aguenta a forja sem virar cinza.', VEU),
  L('ma7', 'Salgueiro-Bruma', '#66785a', '#c6dcb4', 44, 50, 2, 7, 2, 2.7, 'Verde-musgo, cercado de névoa. Flexível: arcos e itens mágicos.', UMIDO),
  L('ma8', 'Pau-Brasa', '#2c1c1a', '#ff8a30', 90, 65, 2, 3, 3, 4, 'Casca carbonizada com rachaduras acesas. O melhor combustível.', VULC),
  L('ma9', 'Madeira-Fóssil', '#a08a70', '#e6d8bc', 190, 80, 3, 1, 4, 6.5, 'Virou pedra e guardou os anéis. Metade madeira, metade minério.', SECO),
  L('ma10', 'Raiz-Abissal', '#3a2150', '#b070ff', 450, 0, 9, 0, 0, 0, 'Retorcida e roxo-escura. Não nasce em árvore: só os chefes das dungeons e do Abismo guardam uma.'),
];
// Peixes: du = quantos puxões. jan = segundos para puxar. Regras: noite, forte (pede vara), some (escapa e estraga a isca), choque, card (só em cardume)
const P = (o, x) => ({ ...o, ...x });
export const PESCADO = [
  P(L('px1', 'Lambari-Prata', '#a8bccc', '#ffffff', 7, 0, 0, 58, 1, 1, 'Pequeno, rápido e fácil de fisgar. Isca ou venda rápida.'), { jan: 1.25, tam: .8 }),
  P(L('px2', 'Bagre-Lama', '#5a4634', '#b89a74', 10, 5, 0, 32, 2, 1.5, 'Largo e pesado. Puxa forte, mas não foge depressa.'), { jan: 1.5, tam: 1.3 }),
  P(L('px3', 'Truta-Brasa', '#e0561e', '#ffc46a', 19, 15, 0, 14, 2, 2.1, 'Escamas laranja de metal. Gosta de água quente, perto de vulcão.', VULC), { jan: 1.15, tam: 1.1 }),
  P(L('px4', 'Piranha-Serra', '#5c7480', '#e4eef2', 24, 25, 1, 13, 2, 2.4, 'Mandíbula de metal. Se você demorar, ela corta a isca.', UMIDO), { jan: .9, tam: .95, some: 1 }),
  P(L('px5', 'Carpa-Dourada', '#f0b41e', '#fff4a8', 70, 32, 1, 8, 3, 2.8, 'Brilho amarelo intenso. Vale muito na loja e não entra em receita.'), { jan: 1.15, tam: 1.3 }),
  P(L('px6', 'Enguia-Voltaica', '#1c58e0', '#a6f0ff', 48, 40, 1, 7, 3, 3.4, 'Azul-elétrica. Puxou fora do tempo, leva choque.'), { jan: 1.1, tam: 1.3, choque: 1 }),
  P(L('px7', 'Peixe-Vidro', '#a8dce4', '#f4ffff', 60, 50, 2, 6, 3, 3.8, 'Quase transparente, com a espinha à mostra. Avisa pouco antes de morder.'), { jan: .8, tam: 1, vidro: 1 }),
  P(L('px8', 'Garoupa-Couraça', '#6a5a4c', '#e2d2b4', 120, 65, 2, 3, 4, 5.4, 'Placas de osso nas costas. Só vara de Latão ou melhor segura.'), { jan: 1.1, tam: 1.9 }),
  P(L('px9', 'Arraia-Nebulosa', '#6a34a8', '#ffb8f4', 260, 80, 2, 2.4, 5, 8, 'Asas roxas com manchas de estrela. Só aparece à noite.', VEU), { jan: 1.05, tam: 1.9, noite: 1 }),
  P(L('px10', 'Leviatã-Cego', '#dcdce4', '#ffffff', 1200, 92, 3, .35, 7, 18, 'Branco-pálido, de barbatanas rasgadas. Só nos cardumes com uma sombra enorme embaixo.'), { jan: 1, tam: 3.2, card: 1 }),
];
export const REC = Object.fromEntries([...MINERIOS, ...MADEIRAS, ...PESCADO].map((o, i) => [o.k, Object.assign(o, { t: i < 10 ? 'min' : i < 20 ? 'mad' : 'pes', ra: RARR[i % 10] })]));
const ONDE = { min: 'Mineração', mad: 'Lenha', pes: 'Pesca' }, TIER = ['Cobre', 'Prata', 'Latão', 'Ouro'];
export const ALMA = 'alma', RMATS = { ...Object.fromEntries(Object.values(REC).map(o => [o.k, { n: o.n, c: o.l === '#ffffff' ? o.c : o.l, vl: o.vl, rc: 1, o: `${RARN[o.ra]}. ${o.d}${o.fe < 9 ? ` ${ONDE[o.t]} nível ${o.nv}${o.fe ? `, com ferramenta de ${TIER[o.fe]}` : ''}.` : ''}` }])), alma: { n: 'Pedra da Alma', c: '#8dffe0', vl: 2500, o: 'Na melhoria de +8 a +15, uma pedra impede a falha. Quase nunca cai: chefes de dungeon e do Abismo. Também sai da forja, para quem juntar tudo.' } };
// O que nasce em cada pedra e árvore: sorteio próprio de cada uma, sempre o mesmo. Longe do reino e na zona certa aparecem os raros
const h01 = n => { let t = Math.imul(n + 0x6D2B79F5 ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export function especie(tipo, i, longe, zona) {
  const T = tipo === 'min' ? MINERIOS : MADEIRAS, q = Math.max(0, Math.min(1, longe)), W = T.map((o, n) => o.w * (n < 2 ? 1.5 - q : n > 4 ? .25 + 1.5 * q : .7 + .6 * q) * (o.z.includes(zona) ? 3.2 : 1)); let r = h01(Math.imul(i + 11, 2654435761) | 0) * W.reduce((a, b) => a + b, 0); for (let n = 0; n < T.length; n++) if ((r -= W[n]) < 0) return T[n].k; return T[0].k;
}
export const podeTirar = (o, l, fe) => fe < 0 ? 'sem' : fe < o.fe ? 'fe' : l < o.nv ? 'nv' : '';
export const FER = { min: ['Picareta de Galeria', 'Picareta do Engenho', 'Picareta de Safira', 'Picareta Estelar'], mad: ['Machado do Bosque', 'Machado de Cobre', 'Machado da Geada', 'Machado do Sol Partido'], pes: ['Vara de Bambu', 'Vara do Porto', 'Vara da Maré', 'Vara do Dragão Lunar'] }, FNOME = { min: 'picareta', mad: 'machado', pes: 'vara de pesca' };
export const peixeSai = (l, fe, { card, fundo, noite, zona } = {}, rnd = Math.random) => { const L = PESCADO.filter(o => l >= o.nv && fe >= o.fe && (!o.noite || noite) && (!o.card || fundo)), W = L.map((o, n) => o.w * (card && n ? 1.8 : 1) * (o.z.length ? o.z.includes(zona) ? 4 : o.k === 'px3' ? .25 : 1 : 1)); let r = rnd() * W.reduce((a, b) => a + b, 0); for (let n = 0; n < L.length; n++) if ((r -= W[n]) < 0) return L[n]; return L[0]; };
// ---------- receitas ----------
// A primeira ferramenta vem do Brom, na história; quem perder compra outra barata. As outras pedem nível na própria profissão e material das vizinhas
const F = (nv, gold, m) => ({ nv, gold, m });
export const RFER = {
  min: [F(0, 50, {}), F(25, 800, { mi1: 30, mi2: 20, mi3: 12, ma2: 16 }), F(50, 4000, { mi4: 26, mi5: 18, mi6: 12, ma4: 18, pedf: 4 }), F(75, 15000, { mi7: 26, mi8: 10, ma6: 18, ma8: 5, cristal: 40, pedf: 12 })],
  mad: [F(0, 50, {}), F(25, 700, { ma1: 30, ma2: 20, mi1: 16, mi2: 10 }), F(50, 3600, { ma4: 24, ma5: 16, ma6: 8, mi4: 14, pedf: 3 }), F(75, 14000, { ma7: 26, ma8: 9, mi7: 14, mi8: 4, fibra: 40, pedf: 10 })],
  pes: [F(0, 50, {}), F(25, 600, { ma1: 20, ma3: 10, fibra: 12, px1: 10 }), F(50, 3200, { ma5: 16, ma4: 10, mi3: 18, px4: 8, fibra: 30 }), F(75, 13000, { ma7: 18, mi6: 14, px6: 8, px7: 6, tinta: 12, pedf: 8 })],
};
export const RALMA = F(60, 60000, { mi8: 14, mi9: 8, mi10: 2, ma8: 12, ma9: 8, ma10: 2, px6: 10, px8: 4, px9: 3, cristal: 80, selo: 10, olhov: 3, pedf: 40 });
export const limpaFer = (p, of) => { const o = {}; for (const k of ['min', 'mad', 'pes']) { const n = p && Number.isInteger(p[k]) ? p[k] : p ? -1 : Math.min(3, Math.floor((of?.[k]?.[0] || 0) / 25)); o[k] = Math.max(-1, Math.min(3, n)); } return o; };
