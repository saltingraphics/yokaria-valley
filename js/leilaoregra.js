// Números da casa de leilões, iguais no jogo e no servidor
export const TAXA = 5, PMAXL = 9999999, LOTES = 12, HORAS = 48, SLOTL = ['arma', 'elmo', 'peito', 'luvas', 'botas', 'amuleto'];
export const recebe = pr => Math.max(1, pr - Math.floor(pr * TAXA / 100));
