// Versão do jogo. Suba V a cada publicação: é por ela que os apps percebem que há jogo novo.
// APP só sobe quando o jogo passa a precisar de um app novo (instalador), não só de arquivos novos.
export const V = '0.39.0', APP = 2;
// Endereços públicos do jogo. O de cima é o domínio do Saltin; o do GitHub continua no ar porque os launchers instalados se atualizam por ele e recusam redirecionamento
export const SITES = ['yokariavalley.online', 'www.yokariavalley.online', 'saltingraphics.github.io'], NOSITE = typeof location === 'object' && SITES.includes(location.hostname);
