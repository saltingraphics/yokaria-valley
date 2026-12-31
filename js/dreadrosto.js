// Rosto e cores da Dread Knight, sem 3D, para o teste também usar
export const ROSTO = { g: 1, sk: 0, ey: 4, h: 1, hc: 8, mk: 0 };
// h 10 marca a aparência escolhida pelo jogador. Quem criou antes continua com o rosto da Kaia. O corte é sempre o dela
export const rostoDread = l => l.h === 10 ? { ...l, g: 1, h: 1, ac: 0 } : { ...l, ...ROSTO, dy: 0, ac: 0 };
