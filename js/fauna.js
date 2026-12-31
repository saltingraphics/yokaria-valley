// Copiado do Yoka Studio por ferramentas/traz-fauna.mjs. Não editar aqui.
// Alturas de vitrine em metros. Os dois últimos campos de cada ação são parâmetros de coreografia.
export const regioes={inferno:'Vulcão',fadas:'Fadas',coroa:'Humanos',feras:'Selvagens',dunas:'Deserto'}
const fichas=`fagulha|Morcego da Caldeira|.74|asa diabo morcego rabo|521936 ff5533 ffd649|Grito de brasa|sopro cone 3|Vira-fumaça|tonel -65 54
escoria|Caranguejo de Escória|.94|caranguejo inseto pinça pedra|842721 e56a27 ffd05b|Tenaz incandescente|pinça cruz 2|Siri de cinza|rasante 92 8
pavio|Diabrete do Pavio|1.15|duende diabo bomba fogo|972043 253047 ffab28|Barril fumegante|atira bomba 1|Pavio curto|salto 55 40
lacraia|Lacraia de Vidro Negro|1.35|verme inseto mandíbula cristal|271436 973054 ff5649|Serra obsidiana|cauda corte 4|Fenda de vidro|mergulho -81 12
cauterio|Carrasco do Cautério|2.12|soldado caveira cutelo corrente|75253b 292336 ffab44|Marca do condenado|corta corte 1|Joelho de ferro|recuo 28 6
fornalha|Mastim de Fornalha|1.66|fera lobo mandíbula fogo|362032 bb3519 ffb735|Garganta de carvão|morde cone 5|Salto da matilha|salto -47 32
freira|Oráculo da Caldeira|2.54|espectro mascara cetro sol|51143b a31137 ff9033|Órbita da caldeira|evoca orbe 5|Cortina escarlate|espiral 67 24
ariete|Áries de Basalto|2.87|touro bode chifre pedra|3a2c41 813333 ff7525|Aríete de basalto|chifre falha 3|Recuo de escarpa|recuo -51 21
fundidor|Fundidor de Almas|3.67|bruto diabo martelo chaminé|8c261a 2c1d35 ffa42f|Bigorna em fusão|esmaga abalo 4|Guarda da bigorna|pivo 59 4
vesuvia|Vesúvia, a Asa Rubra|4.35|dragao dragao morcego cristal|721a33 d43b2d ffa548|Chuva de escórias|voa chuva 6|Loop das brasas|tonel 81 71
cratera|Colosso da Cratera|7.7|golem ciclope punho vulcão|392339 6b3831 ff6816|Ruptura tectônica|bate falha 7|Afundar na lava|mergulho 48 7
abaddon|Malgron, o Rei da Cinza|9.1|tita diabo tridente morcego|571535 b62222 ffd061|Trono das erupções|ergue chuva 9|Eclipse de enxofre|espiral -72 49
semente|Semente Travessa|.53|duende fada folha broto|51b671 eeba3b d2ff7c|Pipoco de pólen|salta bomba 3|Pirueta de broto|giro -68 36
libelula|Libélula de Luar|.82|asa inseto libélula antena|236d80 7ed6de 98fffa|Agulhas de orvalho|voa lança 3|Oito de luar|zig 84 28
agarico|Agarico Sonâmbulo|1.03|duende mascara cogumelo cogumelo|8e3265 c14250 ffe193|Esporos de sono|bate orbe 6|Sumir no micélio|mergulho 66 8
vespa|Vespa da Rosa Negra|1.38|vespa inseto aguilhão rosa|361957 a8225b ffc037|Ferrão de veludo|estoca lança 1|Zumbido falso|zig -76 41
sino|Fada dos Sinos|1.57|fadinha fada sino borboleta|392879 aa5dd8 ffef88|Repique encantado|entoar pulso 3|Valsa dos sinos|espiral 72 38
capuz|Ladino de Amora|1.69|soldado raposa adagas capuz|483068 8c336f ffa4ca|Gêmeas de espinho|duplo cruz 2|Roubo de sombra|giro 62 12
raiz|Tece-Raízes|1.85|aranha mascara pinça galhos|274340 68aa52 bbff55|Trama de raízes|pinça espinho 6|Toca de raiz|rasante -86 5
musgo|Lince de Musgo|2.23|fera gato mandíbula broto|106963 759943 9ffff2|Bote de samambaia|morde folha 3|Passo no musgo|salto 64 25
orquidea|Orquídea Predadora|3.35|serpente dragao mandíbula rosa|1a5763 c3327d ffe679|Boca das pétalas|sopro folha 7|Flor fechada|pivo -57 14
cervo|Cervo da Nascente|3.92|cervo cervo chifre galhos|2f4b70 28b597 92f7ea|Fontes lunares|chifre chuva 5|Travessia do lago|salto -84 45
salice|Sálix, o Carvalho Errante|6.84|golem arvore punho copa|633e3b 3a8e4d c3fa49|Bosque instantâneo|ergue espinho 9|Raiz profunda|recuo -33 8
mariposa|Rainha do Crepúsculo|7.33|espectro fada leque borboleta|302150 cc548f 69fae9|Sonho de mil asas|evoca folha 11|Véu de crisálida|tonel -77 61
batedor|Batedor da Muralha|1.54|leve humano besta capuz|395071 2c897c 91fdec|Virolas em leque|atira lança 3|Cambalhota da muralha|rola 57 24
pugil|Punho de Bronze|1.77|brigao humano manopla lenço|792921 b66027 ffc038|Direto do campeão|soco cruz 1|Pêndulo baixo|pivo -46 1
rapina|Duelista do Brasão|1.81|leve elmo florete pluma|40396a a82758 ffeaa6|Ponta de honra|estoca raio 1|Cortesia do duelo|recuo 53 3
pique|Pique da Alvorada|1.98|soldado elmo lança bandeira|224777 4db6c8 85eaff|Pique de cavalaria|estoca lança 2|Meia-volta da pique|giro -43 7
viuva|Viúva das Sete Facas|1.73|leve mascara adagas lenço|332649 a13046 f482a4|Leque de sete facas|duplo lança 7|Passo de veludo|zig 77 10
escudo|Escudo de Aramar|2.05|soldado elmo escudo torre|233585 4387ae 88eaff|Muralha em marcha|chifre abalo 2|Trincheira móvel|rasante -55 3
juiza|Juíza do Vitral|2.14|mago humano livro sol|492266 5367ab fff689|Sentença do vitral|evoca raio 4|Selo de indulto|espiral -47 23
artifice|Artilheiro da Ponte|2.26|brigao humano canhão chaminé|343a51 b9631a ff9d3f|Salva da fortaleza|atira bomba 4|Coice da pólvora|salto -24 22
gralha|Capitão das Gralhas|2.38|soldado ave foice penas|1c2846 475176 9fc5ff|Foice do alvorecer|gira corte 3|Muda de penas|giro 72 19
coroa|Paladino do Leão|2.64|bruto elmo espada juba|243474 c99a39 ffe993|Juramento real|corta raio 3|Passo do regente|pivo 68 9
sinoaco|Colosso do Campanário|5.76|golem elmo sino torre|343b59 a88048 6be7ff|Toque de recolher|entoar abalo 5|Balanço do sino|recuo -65 11
estandarte|Atlas, Último Bastião|7.22|tita elmo martelo bandeira|14285c a62944 ffdf68|Martelo do império|esmaga falha 6|Marcha de flanco|rasante 68 6
doninha|Doninha de Ossos|.91|duende doninha adagas osso|804d37 583039 90ffab|Navalha de costela|duplo corte 3|Fuga de toca|rola -81 19
feneco|Raposa dos Cipós|1.29|leve raposa funda broto|b14225 27604a a5ff48|Funda de cipó|atira folha 2|Finta da raposa|zig -64 17
lebre|Lebre das Encostas|1.61|leve lebre manopla lenço|776186 cb4352 ffbd7e|Calcanhar da lua|chuta cruz 2|Salto de penhasco|salto 73 59
coruja|Coruja do Totem|1.84|mago coruja cetro penas|533639 218185 75f7ea|Olho do totem|evoca orbe 3|Asa de silêncio|tonel 55 34
lobo|Lobo da Meia-Lua|1.95|soldado lobo machado peles|273747 677598 9ddcff|Machado crescente|corta corte 2|Desvio de matilha|pivo -73 11
puma|Puma da Cicatriz|2.08|leve gato garra osso|99602b 8f3026 ffcd53|Trinca de âmbar|salta cruz 3|Mola do puma|salto -62 47
javali|Javali da Presa Rota|2.36|brigao javali cutelo pedra|633639 96353d ff9136|Quebra-costelas|gira falha 2|Rolagem de barro|rola 43 26
iguana|Iguana do Brejo|2.49|soldado dragao tridente cristal|1c5c53 63ab43 c7ff4c|Tridente do mangue|estoca espinho 3|Chicote de escama|giro -63 14
alce|Alce do Inverno|3.46|mago cervo cajado galhos|364768 7fa4bb 93efff|Geada dos ancestrais|ergue espinho 5|Vento do norte|espiral 45 27
urso|Urso do Penhasco|3.88|bruto urso punho peles|50312e 965028 ff9a4d|Abraço da montanha|pinça abalo 3|Ombro de pedra|rasante -74 10
bufalo|Búfalo do Trovão|5.24|tita bode machado corrente|282640 456691 55eaff|Trovão dos cascos|chifre raio 5|Arrasto de cascos|recuo 44 14
mamute|Ancião de Marfim|7.86|golem mamute totem osso|5d3338 266976 ffd979|Pilar dos ancestrais|bate chuva 8|Passo do vale|pivo 42 5
escaravelho|Escaravelho do Meio-Dia|.66|besouro inseto mandíbula sol|123a59 17a5ac ffea63|Disco de calor|gira orbe 2|Cúpula solar|rola -59 15
rato|Gerbo da Caravana|.87|duende doninha bomba capuz|af6c37 9c3e32 ffe17a|Pote de areia|atira cone 4|Salto de duna|salto 38 53
escorpiao|Ferrão de Ametista|1.26|escorpiao inseto pinça veneno|47244a a14995 ea9bff|Agulha de veneno|cauda lança 3|Passo de tesoura|rasante 78 4
urubu|Abutre dos Perdidos|1.74|asa ave penas osso|593339 b17538 ff6e41|Queda da carniça|voa cruz 2|Termal ascendente|espiral -85 57
naja|Naja de Faiança|2.21|serpente cobra mandíbula capelo|146578 1f4ca0 ffe151|Veneno de vidro|morde lança 4|Espiral de areia|mergulho 52 18
caravaneiro|Saqueador das Salinas|1.91|soldado humano sabre turbante|893840 176374 ffe18c|Sabre de sal|gira corte 2|Passo de miragem|zig 48 7
chacal|Chacal da Necrópole|2.48|soldado chacal cajado sol|202137 246899 ffd95e|Balança dos mortos|entoar raio 2|Porta da cripta|pivo -69 22
genio|Gênio do Siroco|3.07|espectro ciclope leque turbante|253579 3cb5b2 a3feff|Olho do siroco|sopro pulso 4|Redemoinho azul|espiral 89 48
dromedario|Dromedário de Guerra|3.63|cervo camelo chifre carga|a95232 973541 ffc55c|Coice da caravana|chuta cone 6|Curva do oásis|recuo -76 17
basilisco|Basilisco da Salina|4.19|dragao dragao mandíbula capelo|80542f 2e987f c3ff3f|Olhar de sal|sopro raio 3|Muda de pele|zig -38 13
verme|Devorador das Dunas|6.94|verme verme mandíbula osso|8b3c29 d89448 ffa137|Poço sem fundo|morde abalo 7|Túnel das dunas|mergulho -72 3
obelisco|Guardião dos Obeliscos|9.65|golem chacal cetro torre|214468 c08844 4dfbea|Sol dos três túmulos|ergue chuva 3|Travessia do portal|giro 49 13`
export const bestiario=fichas.split('\n').map((linha,i)=>{
 const [id,n,h,forma,tinta,ataque,tecnica,esquiva,passo]=linha.split('|')
 const [corpo,rosto,arma,manto]=forma.split(' '), [gesto,efeito,quant]=tecnica.split(' '),[evasao,lado,alto]=passo.split(' ')
 const c=Object.keys(regioes)[Math.floor(i/12)]
 return {c,k:'fauna-'+id,id,n,h:+h,corpo,rosto,arma,manto,cores:tinta.split(' ').map(x=>'#'+x),
  ataque,gesto,efeito,quant:+quant,esquiva,evasao,lado:+lado/100,alto:+alto/100,
  porte:h<1.4?'Pequeno':h<2.6?'Médio':h<5?'Grande':'Gigante'}
})
