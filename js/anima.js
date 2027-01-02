// Porta do sistema de movimento: o que está ligado e o que cada módulo faz. Comece por aqui para mexer na animação do herói.
//   anima-ossos.js     nomes das juntas, limites de cada uma e a dobra da pele (cotovelo, joelho e cintura sem murchar)
//   anima-passagem.js  troca de um golpe para outro sem pular quadro
//   anima-fisica.js    correntes com peso, atraso e batida no corpo. Serve para cabelo, fita, cauda e pingente
//   anima-cabelo.js    esqueleto do cabelo: pesos calculados da própria malha, para qualquer corte
//   anima-clipes.js    criar animação nova com nomes em português e graus
//   anima-estilos.js   parado, corrida, ofício e morte de cada arma (as poses ficam em anima-estilos-dados.js)
// As poses de golpe continuam em poses.js, a corrida de cada classe em jeito.js e o passo dos pés em pele.js.
export const ANIMA = { dobra: 1, passagem: 1, cabelo: 1, tecido: 1, estilos: 1 }; // 1 ligado, 0 volta ao jeito antigo. Vale na hora, sem recarregar
export const PARTES = { dobra: 'Dobra da pele', passagem: 'Troca de golpes', cabelo: 'Física do cabelo', tecido: 'Capa de tecido', estilos: 'Estilo de cada arma' };
export const liga = (v, parte) => { for (const k in ANIMA) if (!parte || k === parte) ANIMA[k] = v ? 1 : 0; return { ...ANIMA }; };
