// O jeito de cada classe se mexer: corrida, balanço, passada e as poses próprias de dash seguido de golpe.
const S = Math.sin, K = Math.cos;
// cad cadência · pas passada · sobe quanto o joelho sobe · incl inclinação do peito · quad do quadril · pulo altura do quique · gira torção dos ombros · rebola · aber abertura dos pés · baixo agacha
export const JEITO = {
  espada: { cad: 1, pas: 1, sobe: .15, incl: .27, quad: .06, pulo: .075, gira: .36, rebola: .05, aber: 0, baixo: .0, cab: 0 },
  arco: { cad: 1.08, pas: 1.04, sobe: .19, incl: .33, quad: .1, pulo: .1, gira: .24, rebola: .04, aber: -.02, baixo: .0, cab: -.04 },
  mago: { cad: 1.02, pas: .88, sobe: .1, incl: .12, quad: .02, pulo: .055, gira: .18, rebola: .07, aber: -.02, baixo: -.01, cab: .05 },
  necro: { cad: .9, pas: .98, sobe: .08, incl: .46, quad: .08, pulo: .035, gira: .16, rebola: .03, aber: -.01, baixo: .035, cab: .16 },
  pist: { cad: 1, pas: 1, sobe: .13, incl: .16, quad: .02, pulo: .07, gira: .3, rebola: .1, aber: .01, baixo: .0, cab: 0 },
  eng: { cad: .94, pas: .95, sobe: .17, incl: .24, quad: .04, pulo: .09, gira: .32, rebola: .09, aber: .03, baixo: .015, cab: .02 },
  weld: { cad: .92, pas: .97, sobe: .17, incl: .22, quad: .04, pulo: .08, gira: .26, rebola: .1, aber: .035, baixo: .02, cab: .02 },
  bardo: { cad: .92, pas: .95, sobe: .21, incl: .05, quad: -.02, pulo: .15, gira: .26, rebola: .09, aber: -.01, baixo: -.015, cab: -.05 },
  malog: { cad: .84, pas: 1.1, sobe: .15, incl: .4, quad: .1, pulo: .085, gira: .3, rebola: .12, aber: .055, baixo: .045, cab: .05 },
  reaper: { cad: .8, pas: .5, sobe: .05, incl: .34, quad: .2, pulo: .03, gira: .1, rebola: .03, aber: -.03, baixo: 0, cab: .02 }
};
// Braços, peito e cabeça na corrida. Cada classe carrega a arma e usa o corpo de um jeito. w: 0 parado, 1 correndo
export function corrida(h, P, w, sn, cs, F, t) {
  const c = h.cls, j = JEITO[c], g = h.look.g, x = (n, v, k = 1) => { P[n] += (v - P[n]) * w * k; }, soma = (n, v) => { P[n] += v * w; }, b2 = K(2 * h.ph - 1.9);
  if (!j) return; const atras = F < 0 ? -1 : 1;
  x('cx', j.incl * F + h.ac * .2 + b2 * .035); x('hx', j.quad * F); x('hz', cs * j.rebola * (g ? 1.35 : .8)); soma('cz', -cs * j.rebola * .8); x('headX', -j.incl * .72 * F + j.cab - b2 * .045); soma('hipX', cs * .012);
  if (c === 'espada') { // lâmina baixa para trás, braço livre corta o ar
    x('aLx', -sn * 1.15 * atras - .05); x('fLx', -1.35 + sn * .4); x('aLz', .2 + .12 * Math.max(0, sn)); soma('aRx', sn * .16); soma('cy', .1);
  } else if (c === 'arco') { // corrida leve de batedor: tronco baixo, mão da corda rema curto junto da aljava
    x('aRx', sn * .95 + .25); x('fRx', -1.55 - sn * .3); x('aRz', -.22); x('aLx', -.1 - sn * .22); x('fLx', -.5); x('aLz', .52); soma('cy', -.12);
  } else if (c === 'mago') { // cajado à frente, mão livre segura o chapéu
    x('aRx', -.55 + sn * .12); x('fRx', -1.05); x('aRz', -.42); x('aLx', -2.35 + sn * .06); x('fLx', -1.05 + b2 * .05); x('aLz', .62); soma('headX', .05);
  } else if (c === 'necro') { // quase desliza, curvo, braço livre largado para trás
    x('aRx', -.3 + sn * .08); x('fRx', -1.15); x('aLx', .95 + sn * .1); x('fLx', -.28); x('aLz', .34 + b2 * .04);
  } else if (c === 'pist' && !(h.mov && h.mov.duas)) { // ginga: ombro solto, armas apontadas para o chão
    x('aRx', sn * .62 + .1); x('fRx', -.95 + sn * .25); x('aRz', -.38); x('aLx', -sn * .62 + .1); x('fLx', -.95 - sn * .25); x('aLz', .38); soma('headY', -cs * .05);
  } else if (c === 'eng') { // passo pesado, punho socando para a frente
    x('aLx', -sn * 1.2 + .05); x('fLx', -1.5 + sn * .3); x('aLz', .3); soma('cx', .04 * b2);
  } else if (c === 'bardo') { // saltita com a lira no braço e a outra mão aberta
    x('aRx', -.12 + sn * .14); x('fRx', -1.0); x('aRz', -.5); x('aLx', -.35 - sn * .75); x('fLx', -.45 - Math.max(0, sn) * .4); x('aLz', .62 + b2 * .16); soma('headZ', sn * .1); soma('cy', sn * .08);
  } else if (c === 'reaper') { // flutua com o corpo estendido
    x('aLx', .75 + S(t * 2.2) * .12); x('fLx', -.22); x('aLz', .42);
  }
  if (g && c !== 'malog') { soma('aLz', .06); }
}
// ---------- dash + golpe: começa ainda deslizando e gasta a velocidade do dash dentro do golpe ----------
const TAU = 6.2832, avL = { lLx: -1.15, sLx: 1.0, lRx: .85, sRx: .55 }, avR = { lRx: -1.15, sRx: 1.0, lLx: .85, sLx: .55 };
export const DH = { espada: 'dhE', arco: 'dhA', mago: 'dhM', necro: 'dhN', pist: 'dhP', eng: 'dhG', weld: 'wsalto', bardo: 'dhB', malog: 'mlH', reaper: 'dhR', dread: 'dhE' };
export const KFD = {
  // corte de saque: entra agachado, gira o corpo inteiro e termina com a lâmina aberta
  dhE: { d: .66, k: [[.1, { cx: .55, cy: -1.25, hy: -.55, hipY: .29, aRx: -.9, aRz: -1.5, fRx: -1.0, wr: 2.6, aLx: -1.2, aLz: .35, fLx: -.9, headY: .75, headX: -.35, ...avL, sy: .93, sz: 1.1 }, 'o'], [.27, { ry: .0, cx: .5, cy: 1.1, hy: .45, hipY: .265, aRx: -1.45, aRz: .85, fRx: 0, wr: 3.1, aLx: 1.1, aLz: 1.0, fLx: -.2, headY: -.5, headX: -.3, ...avL, sx: 1.06, sz: 1.08 }, 'i'], [.5, { cx: .34, cy: 1.35, hy: .52, hipY: .29, aRx: -1.25, aRz: 1.45, fRx: -.15, wr: 3.0, aLx: 1.0, aLz: 1.15, headY: -.7, headX: -.2, lLx: -1.05, sLx: .95, lRx: .8, sRx: .5 }, 'o'], [.76, { cx: .2, cy: .9, hipY: .36, aRx: -.7, aRz: .5, fRx: -.7, wr: 2.6, aLx: .3, aLz: .6, headY: -.35, lLx: -.55, sLx: .5, lRx: .45, sRx: .4 }, 's']] },
  // escorrega de joelho e solta a corda no meio do caminho
  dhA: { d: .62, k: [[.12, { cy: -1.15, headY: 1.05, aLx: -1.5, aLz: 1.18, fLx: -.02, cx: -.2, hx: -.18, hipY: .24, aRx: -1.5, aRz: -.75, fRx: -2.25, lLx: -1.45, sLx: .75, lRx: .15, sRx: 2.0, wz: .16, sy: .95 }, 'o'], [.23, { cy: -1.3, headY: 1.1, aLx: -1.52, aLz: 1.2, fLx: -.02, cx: -.34, hx: -.25, hipY: .23, aRx: -1.3, aRz: -1.55, fRx: -.5, lLx: -1.5, sLx: .65, lRx: .2, sRx: 2.05, wz: .4, sz: 1.06 }, 'o'], [.55, { cy: -1.2, headY: 1, aLx: -1.45, aLz: 1.15, cx: -.18, hx: -.12, hipY: .25, aRx: -1.05, aRz: -1.6, fRx: -.4, lLx: -1.35, sLx: .85, lRx: .15, sRx: 1.9, wz: .2 }, 's'], [.8, { cy: -.6, headY: .5, aLx: -.9, aLz: .8, fLx: -.3, cx: .22, hipY: .35, aRx: -.4, aRz: -.6, fRx: -.9, lLx: -.8, sLx: .95, lRx: .2, sRx: 1 }, 's']] },
  // o cajado vem de trás num giro e descarrega de frente
  dhM: { d: .66, k: [[.12, { ry: 0, cy: -1.0, cx: .1, py: .12, hipY: .42, aRx: -.4, aRz: -1.4, fRx: -.6, wr: 1.6, aLx: -1.3, aLz: .5, fLx: -.4, lLx: -.6, sLx: .9, lRx: .5, sRx: .8 }, 'o'], [.29, { ry: TAU, cy: .75, cx: .42, py: .1, hipY: .36, aRx: -1.6, aRz: .2, fRx: 0, wr: 2.75, aLx: .9, aLz: 1.1, fLx: -.1, headX: -.3, ...avL, sz: 1.08 }, 'i'], [.6, { ry: TAU, cy: .95, cx: .28, py: .04, hipY: .37, aRx: -1.55, aRz: .4, wr: 2.5, aLx: .8, aLz: 1.2, headX: -.2, lLx: -.95, sLx: .85, lRx: .75, sRx: .45 }, 'o'], [1, { ry: TAU }, 's']] },
  // emerge da sombra de baixo para cima
  dhN: { d: .66, k: [[.12, { cx: .95, cy: .5, hipY: .27, aRx: .3, aRz: -.9, fRx: -.5, wr: 2.7, aLx: .8, aLz: .5, headX: -.6, ...avR, sy: .9 }, 'o'], [.29, { cx: -.18, cy: -.5, hipY: .5, py: .14, aRx: -2.15, aRz: -.15, fRx: 0, wr: 2.6, aLx: -1.5, aLz: .7, fLx: -.2, headX: .02, lRx: -.6, sRx: .8, lLx: .35, sLx: .3, sy: 1.08 }, 'i'], [.6, { cx: -.25, cy: -.62, hipY: .47, py: .05, aRx: -2.3, aRz: -.3, fRx: -.1, wr: 2.4, aLx: -1.4, aLz: .95, headX: .05, lRx: -.45, sRx: .5, lLx: .3, sLx: .2 }, 'o']] },
  // escorrega de lado com as duas pistolas esticadas
  dhP: { d: .6, k: [[.12, { cy: -.55, cx: -.1, hx: -.22, hz: -.12, hipY: .26, aRx: -1.2, aRz: -.1, fRx: -.9, aLx: -1.2, aLz: .1, fLx: -.9, headY: .4, lLx: -1.35, sLx: .35, lRx: .1, sRx: 1.75, wr: 2.4 }, 'o'], [.24, { cy: -.32, cx: -.28, hx: -.28, hz: -.14, hipY: .25, aRx: -1.72, aRz: .16, fRx: -.02, aLx: -1.72, aLz: -.16, fLx: -.02, headY: .25, headX: .12, lLx: -1.42, sLx: .25, lRx: .15, sRx: 1.8, wr: 3.22 }, 'i'], [.55, { cy: -.4, cx: -.12, hx: -.2, hz: -.1, hipY: .27, aRx: -1.5, aRz: .12, fRx: -.15, aLx: -1.5, aLz: -.12, fLx: -.15, headY: .3, lLx: -1.25, sLx: .45, lRx: .1, sRx: 1.65, wr: 3.0 }, 'o'], [.8, { cy: -.2, cx: .15, hipY: .37, aRx: -.9, aRz: -.1, fRx: -.7, aLx: -.9, aLz: .1, fLx: -.7, lLx: -.7, sLx: .8, lRx: .15, sRx: .8, wr: 2.3 }, 's']] },
  // chave subindo do chão num gancho, com os pés saindo do chão
  dhG: { d: .7, k: [[.13, { cy: -1.2, hy: -.5, cx: .6, hipY: .27, aRx: .5, aRz: -1.0, fRx: -.5, wr: 2.6, aLx: -1.2, aLz: .4, fLx: -.8, headY: .6, headX: -.3, ...avL, sy: .9 }, 'o'], [.28, { cy: .7, hy: .35, cx: -.12, hipY: .5, py: .24, aRx: -2.2, aRz: .1, fRx: 0, wr: 3.0, aLx: .9, aLz: .9, headY: -.3, headX: -.1, lLx: -.9, sLx: 1.3, lRx: .35, sRx: .3, sy: 1.1 }, 'i'], [.48, { cy: .95, hy: .35, cx: -.3, hipY: .48, py: .2, aRx: -2.9, aRz: .3, fRx: -.4, wr: 2.6, aLx: .9, aLz: 1, headY: -.45, lLx: -.7, sLx: 1.1, lRx: .3, sRx: .6 }, 'o'], [.68, { cy: .6, cx: .35, hipY: .31, py: 0, aRx: -1.6, aRz: .1, fRx: -.8, wr: 2.2, aLx: .2, aLz: .7, lLx: -.7, sLx: 1.1, lRx: .25, sRx: .95, sy: .93 }, 'i']] },
  // pirueta e a mão varre todas as cordas
  dhB: { d: .66, k: [[.12, { cy: .5, cx: .1, hipY: .38, aRx: -.9, aRz: .1, fRx: -1.4, wr: 1.75, aLx: -1.5, aLz: -.6, fLx: -1.3, headY: -.3, lLx: -.5, sLx: .9, lRx: .25, sRx: .5 }, 'o'], [.29, { ry: TAU, cy: -.3, cx: -.05, hipY: .5, py: .2, aRx: -1.2, aRz: .15, fRx: -1.0, wr: 1.85, aLx: -1.5, aLz: 1.15, fLx: -.1, headY: .2, headX: -.15, lLx: -1.0, sLx: 1.5, lRx: .15, sRx: .1, sy: 1.06 }, 'i'], [.6, { ry: TAU, cy: -.4, cx: -.15, hipY: .46, py: .05, aRx: -1.1, aRz: .1, fRx: -1.1, wr: 1.8, aLx: -1.7, aLz: 1.5, fLx: -.1, headX: -.2, headY: .3, lLx: .35, sLx: .7, lRx: -.1, sRx: .05 }, 'o'], [1, { ry: TAU }, 's']] },
  // investida de ombro que vira martelada de cima
  mlH: { d: .86, k: [[.14, { cx: .75, cy: .8, hipY: .27, aRx: -1.0, fRx: -1.2, wr: 1.0, headX: -.5, headY: -.4, ...avL, sy: .9, sz: 1.1 }, 'o'], [.29, { cx: -.35, cy: .25, hipY: .54, py: .42, aRx: -3.0, fRx: -.7, wr: .7, headX: .05, lLx: -.9, sLx: 1.5, lRx: .3, sRx: 1.3, sy: 1.08 }, 'o'], [.42, { cx: .95, cy: -.2, hipY: .24, py: 0, aRx: -1.2, fRx: 0, wr: 3.0, headX: -.55, ...avL, sy: .82, sx: 1.12 }, 'i'], [.7, { cx: .85, cy: -.15, hipY: .26, aRx: -1.15, fRx: 0, wr: 2.9, headX: -.5, lLx: -1.1, sLx: 1.05, lRx: .8, sRx: .65 }, 'o']] },
  // a foice dá a volta inteira junto com o corpo
  dhR: { d: .66, k: [[.12, { ry: -.6, cy: -1.1, cx: .5, py: .1, aRx: -1.2, aRz: -1.5, fRx: -.4, wr: 2.8, aLx: -1, aLz: .4, headY: .5, headX: -.3 }, 'o'], [.32, { ry: TAU * .82, cy: .7, cx: .45, py: .28, aRx: -1.5, aRz: .3, fRx: 0, wr: 3.5, aLx: .6, aLz: 1.2, headY: -.3, sx: 1.05 }, 'i'], [.62, { ry: TAU, cy: 1.25, cx: .3, py: .2, aRx: -1.4, aRz: 1.1, wr: 3.4, aLx: .8, aLz: 1.1, headY: -.5 }, 'o'], [1, { ry: TAU }, 's']] }
};
export const SWD = { dhE: [.12, .5], dhG: [.14, .5], dhR: [.1, .62], mlH: [.27, .48] };
