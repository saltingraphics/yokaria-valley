// A coleção do estúdio: 50 elmos, 50 couraças e 48 armas desenhados à parte, mais o conjunto do Miconídeo.
// Só nomes e regras de sorteio. O desenho mora em elmos50.js, couracas50.js, forjaveu.js e micotraje.js
export const NE = ["Carrasco do Abismo","Rei dos Mortos","Crânio de Sangue","Coveiro de Obsidiana","O Último Berrante","Mandíbula de Ferro","Demônio da Geada","Devorador de Sóis","Ossada do Tirano","Arauto da Peste","Máscara do Oni","Fúria da Montanha","O Sorriso Vazio","General das Cinzas","Guardião da Caldeira","Paladino do Alvorecer","Bastião Azul","Sentinela de Prata","Soberano de Ébano","Chama da Guarda","Bico de Aço","Corvo Imperial","Águia de Guerra","Olho do Falcão","Vigia do Poente","Raposa de Marfim","Lobo do Inverno","Gato da Meia-Noite","Caçador das Brumas","Dente de Sabre","Vapor de Cobre","Olho de Ciclope","Piloto do Relâmpago","Engrenagem Real","Forno de Cerco","Coroa da Serpente","Dragão Carmesim","Hidra Ancestral","Leviatã","Ruína do Céu","Andorinha Celeste","Rosa de Cristal","Oráculo da Lua","Cervo de Jade","Dama da Aurora","Samurai do Vento","Guerreiro do Sol","Ronin das Sombras","Comandante de Jade","Shogun do Fim"];
export const NC = ["Voto do Grifo","Muralha Rubra","Orquídea de Jade","Manto do Eclipse","Vanguarda de Cobre","Casca de Âmbar","Guarda da Vigília","Rosa dos Ventos","Colosso de Ónix","Véu da Garça","Lince Carmesim","Brigantina do Corsário","Coroa de Espinhos","Sol de Porcelana","Escamas de Safira","Trovão Partido","Couraça do Astrônomo","Pacto do Gladiador","Ferro de Cerco","Coração Mecânico","Falcão de Marfim","Cota do Alquimista","Armadura do Abade","Dália de Aço","Mandíbula de Bronze","Gelo Negro","Regente das Marés","Farda da Sentinela","Dorso de Dragão","Ombro do Duelista","Carrilhão de Prata","Guardião de Basalto","Traje da Raposa","Lótus de Quartzo","Juba do Campeão","Sombra do Carrasco","Asas de Mercúrio","Dínamo de Latão","Couro da Patrulha","Carapaça Perolada","Vestígio da Fênix","Bastião do Rei","Flor da Meia-Noite","Lâminas do Silêncio","Forja Ambulante","Escamas do Basilisco","Relicário Solar","Presa do Titã","Capa da Andorinha","Juramento Púrpura"];
import { nomeN, ehNova, slN } from './novos.js';
const TMS = ['bosque', 'tempestade', 'ruinas', 'brasas', 'eclipse'];
const NA={
 espada:['Sabre de Espinho','Florete do Trovão','Gládio do Obelisco','Talho de Caldeira','Gume Bifurcado','Amanhecer, a que Não Se Apaga','auberon'],
 dread:['Katana do Espinheiro','Trovão Embainhado','Lâmina do Obelisco','Fio de Brasa','Gume do Eclipse','Higanbana, a Última Flor','auberon'],
 arco:['Gavinha Real','Asas da Chuva','Compasso de Pedra','Costelas de Brasa','Maré Negra','Vento Sem Nome','geada'],
 mago:['Botão de Íris','Para-raios','Oráculo Suspenso','Pira de Vidro','Astrolábio','Cajado das Três Luas','auberon'],
 necro:['Raiz Fúnebre','Corvo da Chuva','Sino da Cripta','Incensário','Olho do Abismo','A Última Vela','auberon'],
 pist:['Beija-flor','Faísca','Bastião','Salamandra','Meia-Noite','Adeus, Xerife','forja'],
 malog:['Tronco de Ferro','Martelo Alado','Pilar Caído','Forno de Cerco','Martelo da Maré','Coração de Malog Hul','forja'],
 reaper:['Ceifa de Hera','Garra do Céu','Foice de Basalto','Lua de Escória','Dente da Noite','A Última Colheita','auberon'],
 eng:['Chave de Poda','Garra de Raio','Morsa Antiga','Tenaz da Forja','Chave Orbital','Chave do Meka Zero','forja']
};
export const MICO = { elmo: 'Coroa do Micélio', peito: 'Relicário de Esporos', botas: 'Passos do Réquiem' };
const tem = (o, k) => Object.prototype.hasOwnProperty.call(o, k), num = (s, L) => { const n = +String(s).slice(1); return Number.isInteger(n) && n >= 1 && n <= L.length ? n : 0; };
// Oficina da Aurora: parafusadeiras (b1 a b15, as cinco últimas só nos únicos) e relíquias (a + lugar + x + número)
export const NB = ['Faísca de Bolso', 'Chave de Convés', 'Rebitadora de Mina', 'Agulha de Precisão', 'Tambor de Latão', 'Vespa da Oficina', 'Prensa de Cerco', 'Biela a Vapor', 'Rosa de Catraca', 'Condutor de Trilhos'];
export const NR = [['Baluarte do Carneiro', 'Seda da Lua Afogada', 'Sentinela do Estreito', 'Jardim das Mariposas', 'Dorso do Basilisco', 'Oráculo da Ampulheta', 'Pacto da Fornalha', 'Vestes da Geada Eterna', 'Couraça do Escaravelho', 'Sobrepeliz das Nove Chamas', 'Muralha do Urso Cinzento', 'Relicário do Fim do Dia', 'Cota do Javali de Ferro', 'Dália do Pântano', 'General da Tempestade'], ['Chapéu do Astrólogo', 'Mandíbula de Kharon', 'Diadema de Lírio', 'Visor da Vigília', 'Capuz do Sol Negro', 'Máscara de Ferro Rubro', 'Tiara dos Cristais', 'Elmo do Besouro-Rei', 'Máscara da Raposa de Sal', 'Carrasco da Caldeira', 'Véu do Bicho-da-Seda', 'Coroa da Serpente Viva', 'Bruxa da Maré', 'Focinho do Inverno', 'Máscara do Trovão'], ['Passos de Cerco', 'Botinas da Astrônoma', 'Pisada Vulcânica', 'Sapatilhas de Orvalho', 'Grevas do Rinoceronte', 'Voo da Borboleta', 'Marcha de Bronze', 'Neve Silenciosa', 'Galope do Carneiro', 'Viajante do Eclipse'], ['Luvas do Arcanista', 'Punhos do Colosso', 'Garras de Madrepérola', 'Manoplas da Fera', 'Pacto de Gelo', 'Escamas de Azinhavre', 'Luvas da Lua Minguante', 'Guarda do Relâmpago', 'Fios da Tecelã', 'Quebra-Muralhas']];
export const LR = ['peito', 'elmo', 'botas', 'luvas'], UR = [[1, 2, 7, 12], [1, 2, 7, 12], [3, 6], [2, 5]]; // UR: as que só existem como item único
// Metade das relíquias é de magia (manto), metade de corpo a corpo (placa)
export const feitoR = sk => { const m = /^a([0-3])x(\d+)$/.exec(sk || ''); return m ? (+m[1] + +m[2] - 1) % 2 ? 'manto' : 'placa' : ''; };
const skR = (sk, sl) => { const m = /^a([0-3])x(\d+)$/.exec(sk); if (!m || LR[m[1]] !== sl || UR[m[1]].includes(+m[2])) return ''; return NR[m[1]][m[2] - 1] || ''; }, livresR = n => NR[n].map((_, i) => i + 1).filter(i => !UR[n].includes(i));
// Yoka Studio: 10 conjuntos (t0 a t9, em quatro peças) e 10 katanas (k0 a k9; as duas últimas só existem como item único). O número é a ordem de lá
export const NT = ['do Leão de Aço', 'da Torre Astral', 'da Estrela do Oeste', 'da Alma Penada', 'do Pinheiro Negro', 'do Comando Escarlate', 'da Forja Partida', 'da Rosa Silvestre', 'do Clã do Marfim', 'da Sacerdotisa do Sol'], NTP = { elmo: 'Elmo', peito: 'Peitoral', botas: 'Par de botas', luvas: 'Par de luvas' };
export const NK = ['Junco de Prata', 'Grou da Geada', 'Rosa do Poente', 'Dente da Caldeira', 'Crescente de Jade', 'Trilho de Cobre', 'Chuva de Penas', 'Maré de Safira'], NKM = ['Ferrão do Deserto', 'Vento da Estepe', 'Promessa de Trigo', 'Costela de Gigante', 'Víbora Esmeralda', 'Veia de Magma', 'Serra do Ferro-Velho', 'Eco do Cânion', 'Espelho de Sal', 'Asa de Libélula'],
  // As katanas do mundo aberto (k10 a k19) e as terras onde cada uma cai: a de nível alto nas Terras Vastas e as parecidas com ela em Lumiar e em Kazemori
  KATZONA = { wdes: 0, dunas: 0, wsav: 1, campos: 1, wpla: 2, campina: 2, wgig: 3, bosque: 3, wsel: 4, brejo: 4, pantano: 4, wvul: 5, brasas: 5, cinzas: 5, wfer: 6, ruinas: 6, wcan: 7, wsal: 8, neve: 8, costa: 8, wfad: 9, cerejal: 9, veu: 9, karr: 2, kbam: 1, ktor: 7, kvul: 5, kjig: 3, kyuk: 8, klag: 8, ksak: 9, kmar: 4 }, usaKat = cls => cls === 'dread'; // decisão do João em 31/12/2026: katana é só da Dread Knight
// Nome do modelo, ou '' quando ele não serve naquele lugar
export function skNome(sk, sl, cls, r) {
  if (typeof sk !== 'string') return '';
  if (ehNova(sk)) return nomeN(sk, sl, cls, r);
  if (sk === 'mico') return tem(MICO, sl) ? MICO[sl] : '';
  if (/^t\d$/.test(sk)) return tem(NTP, sl) ? NTP[sl] + ' ' + NT[sk[1]] : '';
  if (sl === 'arma' && /^k\d$/.test(sk)) return usaKat(cls) && NK[sk[1]] || '';
  if (sl === 'arma' && /^k1\d$/.test(sk)) return usaKat(cls) && NKM[sk[2]] || '';
  if (sl === 'elmo' && sk[0] === 'e' && 'e' + num(sk, NE) === sk) return NE[num(sk, NE) - 1];
  if (sl === 'peito' && sk[0] === 'c' && 'c' + num(sk, NC) === sk) return NC[num(sk, NC) - 1];
  if (sk[0] === 'a' && sk[2] === 'x') return skR(sk, sl);
  if (sl === 'arma' && cls === 'weld') { const n = +sk.slice(1); return sk[0] === 'b' && NB[n - 1] && 'b' + n === sk ? NB[n - 1] : ''; }
  if (sl === 'arma' && tem(NA, cls)) { if (sk === 'estrela') return r === 4 ? NA[cls][5] : ''; const i = TMS.indexOf(sk); return i < 0 ? '' : NA[cls][i]; }
  return '';
}
export const temaEstrela = cls => tem(NA, cls) ? NA[cls][6] : '';
export const skSorteia = (sl, cls, r, rnd) => { const n = LR.indexOf(sl); if (n > 1 || n >= 0 && rnd() < .3) { const L = livresR(n); return 'a' + n + 'x' + L[rnd() * L.length | 0]; } if (sl === 'arma' && r < 4 && usaKat(cls) && rnd() < .6) return 'k' + (rnd() * NK.length | 0); if (sl === 'arma' && cls === 'weld') return 'b' + (1 + (rnd() * NB.length | 0)); return skS0(sl, cls, r, rnd); };
const skS0 = (sl, cls, r, rnd) => sl === 'elmo' ? 'e' + (1 + (rnd() * NE.length | 0)) : sl === 'peito' ? 'c' + (1 + (rnd() * NC.length | 0)) : sl === 'arma' && tem(NA, cls) ? r === 4 && cls !== 'dread' /* a Higanbana é só única: a lendária comum repetia nome e desenho */ && rnd() < .5 ? 'estrela' : TMS[rnd() * TMS.length | 0] : '';
// Peças que combinam com quem carrega: além do sorteio comum, estes monstros têm as deles
const e = n => 'e' + (NE.indexOf(n) + 1), c = n => 'c' + (NC.indexOf(n) + 1), G = [
  [['fogo', 'magma', 'obsid', 'golmag', 'cinzal', 'wanyu', 'zenki', 'colosso'], ['brasas', e('Guardião da Caldeira'), e('Chama da Guarda'), e('Forno de Cerco'), e('Devorador de Sóis'), c('Forja Ambulante'), c('Vestígio da Fênix'), c('Guardião de Basalto')]],
  [['floco', 'javneve', 'trolg', 'lobo', 'yukio', 'yukih', 'skarn'], [e('Demônio da Geada'), e('Lobo do Inverno'), c('Gelo Negro'), c('Véu da Garça')]],
  [['raio', 'nue'], ['tempestade', e('Piloto do Relâmpago'), c('Trovão Partido')]],
  [['auto', 'dron', 'chal', 'valv', 'titan', 'rodao'], [e('Vapor de Cobre'), e('Engrenagem Real'), e('Olho de Ciclope'), c('Coração Mecânico'), c('Dínamo de Latão'), c('Vanguarda de Cobre')]],
  [['oni', 'ashi', 'shuten', 'gasha', 'goki', 'nuri'], [e('Máscara do Oni'), e('General das Cinzas'), e('Samurai do Vento'), e('Ronin das Sombras'), e('Comandante de Jade'), e('Shogun do Fim'), c('Muralha Rubra')]],
  [['kitsu'], [e('Raposa de Marfim'), c('Traje da Raposa')]], [['bake', 'mitsu'], [e('Gato da Meia-Noite'), c('Lince Carmesim')]],
  [['tengu', 'sojo', 'kamai'], [e('Bico de Aço'), e('Corvo Imperial'), e('Águia de Guerra'), c('Falcão de Marfim'), c('Rosa dos Ventos')]],
  [['cobra', 'naja', 'orochi', 'mukade'], [e('Coroa da Serpente'), e('Hidra Ancestral'), c('Escamas do Basilisco')]],
  [['esq_g', 'esq_a', 'espec', 'cavo', 'onryo'], [e('Rei dos Mortos'), e('Coveiro de Obsidiana'), e('Crânio de Sangue'), c('Sombra do Carrasco')]],
  [['azul', 'concha', 'kappa'], [e('Leviatã'), c('Escamas de Safira'), c('Regente das Marés')]], [['pedra', 'golem'], ['ruinas', e('Fúria da Montanha'), c('Colosso de Ónix')]],
  [['javali', 'presa', 'quim', 'quimam'], [e('Dente de Sabre'), c('Casca de Âmbar'), c('Presa do Titã')]], [['areia', 'duna'], [e('Guerreiro do Sol'), c('Relicário Solar')]],
  [['sombra', 'eco', 'lobso', 'noturna', 'auberon'], ['eclipse', e('Soberano de Ébano'), e('Oráculo da Lua'), c('Manto do Eclipse'), c('Flor da Meia-Noite')]], [['rei', 'mae'], [e('Paladino do Alvorecer'), c('Bastião do Rei')]],
  [['brota', 'cipoal', 'espora', 'cuspe', 'ourico', 'casca', 'jardi', 'dion', 'raff', 'trepa', 'driade', 'carv', 'raizg', 'hidra', 'urso'], ['bosque', e('Arauto da Peste'), e('Rosa de Cristal'), c('Coroa de Espinhos'), c('Orquídea de Jade'), c('Dália de Aço'), c('Lótus de Quartzo')]],
  [['cervo'], [e('Cervo de Jade')]], [['lobot'], [e('Caçador das Brumas')]], [['ossot', 'espan'], [e('Carrasco do Abismo'), c('Pacto do Gladiador')]], [['micon'], ['mico']],
];
export const DONO = Object.fromEntries(G.flatMap(([m, L]) => m.map(k => [k, L])));
export const skLugar = sk => sk === 'mico' ? '' : ehNova(sk) ? slN(sk) : /^e\d/.test(sk) ? 'elmo' : /^c\d/.test(sk) ? 'peito' : 'arma';
