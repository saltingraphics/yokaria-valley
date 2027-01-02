// Conquistas que são da conta e não de um herói: quem entrega é o servidor (linha no livro, item = it). Valem em todos os heróis dela.
// O servidor lê este mesmo arquivo. cor = cor do título em cima do nome; sem cor, fica o dourado de sempre
export const SELOS = {
  bugs: { it: 'tibugs', ti: 'Caça-Bugs', cor: '#ffee00' },
  genesis: { it: 'tigenesis', ti: 'Genesis' },
};
export const SELO_IT = Object.fromEntries(Object.entries(SELOS).map(([k, s]) => [s.it, k]));
const COR = Object.fromEntries(Object.values(SELOS).filter(s => s.cor).map(s => [s.ti, s.cor]));
export const corTi = (t, padrao = '#ffd97a') => Object.hasOwn(COR, t) ? COR[t] : padrao;
// Acerta o herói com o que a conta tem: põe o que falta, tira o que não é dela. Devolve o que entrou agora
export function poeSelos(p, tenho) {
  const novos = []; if (!p || typeof p !== 'object') return novos; const A = Array.isArray(p.ach) ? p.ach : [];
  for (const [k, s] of Object.entries(SELOS)) {
    const sim = !!tenho(s.it), tinha = A.includes(k); if (sim && !tinha) { A.push(k); novos.push(k); } if (!sim && tinha) A.splice(A.indexOf(k), 1);
    if (Array.isArray(p.titles)) { const i = p.titles.indexOf(s.ti); if (sim && i < 0) p.titles.push(s.ti); if (!sim && i >= 0) p.titles.splice(i, 1); }
    if (!sim && p.title === s.ti) p.title = p.titles?.[0] || 'Recém-chegado';
  }
  if (A.length || p.ach) p.ach = A; return novos;
}
// O herói leva algum título da conta? Só nesse caso o servidor precisa conferir
export const temSelo = p => Object.entries(SELOS).some(([k, s]) => p.title === s.ti || Array.isArray(p.ach) && p.ach.includes(k));
