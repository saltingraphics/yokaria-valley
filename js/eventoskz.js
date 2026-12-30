// Acontecimentos que só existem em Kazemori: os da trilha principal, os dos segredos e os que a ilha inventa sozinha.
import { H, WATER, solve } from './terrain.js';
import { KX } from './kaze.js';
const S = Math.sin, C = Math.cos, hyp = Math.hypot, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], r2 = v => Math.round(v * 100) / 100;
export const EVTK = { armario: 'Cem anos no armário', sumo: 'O campeão da curva do rio', mestre: 'A terceira aula', barris: 'Brinde à serpente', casamento: 'Chuva com sol', salto: 'O salto da carpa', cemvelas: 'Quem veio ouvir', desfile: 'Hyakki Yagyō, o desfile da noite', kappa: 'Desafio de sumô', matsuri: 'Noite de festival', chaleira: 'Pega essa chaleira!', irmaos: 'Os três ventos', ponte: 'Um pedido na névoa' };
export const LOCALK = { ksak: ['karakasa', 'chochin', 'kitsu'], karr: ['kappa', 'karakasa', 'kamai'], kbam: ['kitsu', 'joro', 'kamai'], klag: ['kappa', 'chochin', 'onryo'], ktor: ['tengu', 'kitsu', 'oni'], kvul: ['wanyu', 'oni', 'kamai'], kjig: ['ashi', 'onryo', 'wanyu'], kyuk: ['yukio', 'tengu', 'oni'], kmar: ['kappa', 'oni', 'joro'] };
export const PUBK = { desfile: 2, matsuri: 1.2, kappa: 1, chaleira: 1, irmaos: 1.1, ponte: .8, cacada: .7, fenda: .4 };
const avisa = (E, e, r = 45) => { for (const q of E.near(e.x, e.z, r)) E.s.tell(q, 'evt', e.k, EVTK[e.k], e.tx); };
const olha = (a, p) => { a.a = Math.atan2(p.x - a.x, p.z - a.z); };
const fx = (E, k, a) => E.s.emit('fx', k, r2(a.x), r2(a.z));
const local = (E, e) => LOCALK[e.zn] || LOCALK.ksak;
// luta de sumô: o kappa cumprimenta quem cumprimenta. Sem água na cabeça, ele vale um terço
const SUMO = {
  start(E, e) { e.R = 7; e.a = E.actor(e, 'y_kappa', e.x, e.z, { u: 'Encarar o kappa' }); e.tx = 'O kappa desenhou um ringue no chão'; e.w = 0; },
  tick(E, e) { const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0) { olha(e.a, p); if (d < 16 && !e.c) { e.c = 1; if (e.story) avisa(E, e); E.say(e.a, 'Alto lá! Este rio tem dono, e o dono quer LUTAR!', 4.5); } } if (e.st === 2 && e.m) { e.x = e.m.x; e.z = e.m.z; e.pg = 1 - e.m.hp / e.m.mh; } if (e.st === 3 && e.t > 4.5) { const b = e.w; E.end(e, { xp: 90, gold: 80, item: b ? 3 : 2, rune: .15, m: ['alga', 4], tx: b ? 'O kappa abriu o rio e pediu revanche para o ano que vem' : 'O rio voltou a correr' }); } },
  use(E, e, p) {
    if (e.st) return; const luta = (f, tx) => { E.drop(e, e.a); e.m = E.mob(e, 'kappa', e.x, e.z, { ag: 1, big: 1, r: 12, lv: e.lv + 1 }); e.m.nm = e.story ? 'Kawataro, o Campeão' : 'Kappa Campeão'; e.m.hp = Math.round(e.m.hp * f); E.stage(e, 2, tx); for (const q of E.near(e.x, e.z, 40)) E.s.tell(q, 'elite', e.m.nm, tx); };
    E.choice(e, p, e.story ? 'Kawataro, o Campeão' : 'Kappa Campeão', 'Trezentas vitórias! Nenhuma derrota! Ninguém mais aceita lutar comigo. Por que será? Vamos! No ringue!', [
      ['Fazer uma reverência bem funda', () => { if (e.st) return; e.w = 1; E.stage(e, 1, 'Ele está devolvendo a reverência'); e.a.u = ''; E.say(e.a, 'Oh! Que modos! Eu também... opa. OPA. A minha água!', 4); fx(E, 'agua', e.a); E.after(e, 3.6, () => luta(.34, 'Sem água na cabeça, ele perdeu a força')); }],
      ['Oferecer um pepino em vez de lutar', () => { if (e.st) return; e.w = 1; e.a.u = ''; fx(E, 'amor', e.a); if (Math.random() < .55 || !e.story) { E.stage(e, 3, 'Ninguém resiste a um pepino'); E.say(e.a, 'Pepino? PEPINO?! ...Você venceu. Isso é golpe baixo. Tem mais?', 5); } else { E.stage(e, 1, 'Ele comeu tudo em um segundo'); E.say(e.a, 'Delicioso. Agora, com energia: LUTAR!', 3); E.after(e, 3, () => luta(.7, 'De barriga cheia ele fica lento')); } }],
      ['Entrar no ringue de verdade', () => { if (e.st) return; e.a.u = ''; e.w = 1; E.say(e.a, 'FINALMENTE!', 2); E.stage(e, 1, 'Prepare-se'); E.after(e, 1.4, () => luta(1, 'Força contra força, como ele sempre quis')); }]]);
  },
  died(E, e, m) { if (m !== e.m) return; e.pg = -1; e.a = E.actor(e, 'y_kappa', m.x, m.z, { a: m.a }); E.stage(e, 3, 'Ele está sorrindo no chão'); E.say(e.a, 'Trezentas vitórias e UMA derrota. Que dia lindo. Pode ficar com o rio.', 4.5); },
};
export const DEFK = {
  sumo: SUMO, kappa: SUMO,
  armario: {
    start(E, e) { e.lv = 21; e.R = 9; e.tx = 'Alguém ri muito alto entre as cerejeiras'; e.a = E.actor(e, 'y_karakasa', e.x, e.z); e.v = 0; },
    tick(E, e) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.a && e.st < 4) olha(e.a, p);
      if (e.st === 0 && d < 15) { E.stage(e, 1, 'Eles querem brincar. Do jeito deles'); avisa(E, e); E.say(e.a, 'GENTE! Tem GENTE! Cem anos no armário e enfim GENTE!', 4); }
      if (e.st === 1 && e.t > 3.2) { E.stage(e, 2, 'Aguente a brincadeira dos objetos esquecidos'); E.ring(e, 'karakasa', 4, 7, { ag: 1 }); }
      if (e.st === 2 && e.n <= 0 && e.t > 1) { if (!e.v) { e.v = 1; E.stage(e, 2, 'As lanternas também querem brincar'); E.say(e.a, 'De novo! De novo! Agora com LUZ!', 3); E.ring(e, ['chochin', 'chochin', 'karakasa'], 5, 8, { ag: 1 }); } else E.stage(e, 3, 'Ele cansou. Chegue perto'); }
      if (e.st === 3 && d < 4.5) { E.stage(e, 4, 'Ele só queria ser usado'); e.t = 0; E.say(e.a, 'A Ume me levava na escola. Um dia parou de chover e ela... me guardou. Só isso. Me guardou.', 5.5); }
      if (e.st === 4 && e.t > 6 && !e.f) { e.f = 1; fx(E, 'amor', e.a); E.say(e.a, 'Ela contou uma história NOVA? Sobre MIM? Eu vou para casa!', 4); e.a.sp = 6; e.a.go = [e.x - 30, e.z + 40]; }
      if (e.st === 4 && e.t > 11) E.end(e, { xp: 90, gold: 80, item: 2, rune: .2, tx: 'O guarda-chuva voltou para a Vó Ume. Amanhã a previsão é de chuva' });
    },
  },
  mestre: {
    start(E, e) { e.lv = 46; e.R = 8; e.tx = 'Um velho de nariz comprido varre a escada'; e.a = E.actor(e, 'y_sojo', e.x, e.z, { u: 'Pedir o treino' }); },
    tick(E, e) { const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st !== 2 && e.a) olha(e.a, p); if (d < 18 && !e.c) { e.c = 1; avisa(E, e); E.say(e.a, 'Você pisa como quem pede desculpa ao chão. Bom. Dá para consertar.', 4.5); } if (e.st === 2 && e.m) { if (!E.s.mb.has(e.m.i)) return; e.x = e.m.x; e.z = e.m.z; e.pg = Math.min(1, (1 - e.m.hp / e.m.mh) / .7); if (e.m.hp < e.m.mh * .3) { const m = e.m; e.m = null; m.ev = null; E.s.mb.delete(m.i); fx(E, 'pop', m); e.a = E.actor(e, 'y_sojo', m.x, m.z, { a: m.a }); e.pg = -1; E.stage(e, 3, 'O treino acabou'); E.say(e.a, 'Chega! Chega. ...Primeira aula, espada. Segunda, vento. Terceira: saber a hora de parar.', 5); } } if (e.st === 3 && e.t > 6 && !e.k2) { e.k2 = 1; E.say(e.a, 'Tem uma fera cantando no meu telhado há três luas. Eu ensino. Você caça.', 4.5); } if (e.st === 3 && e.t > 11) E.end(e, { xp: 120, gold: 120, item: 3, rune: .3, tx: 'Sōjō deixou você subir' }); },
    use(E, e, p) { if (e.st) return; e.a.u = ''; E.stage(e, 1, 'Aguente o treino'); E.say(e.a, 'Aula um. Desvie.', 1.6); E.after(e, 1.8, () => { E.drop(e, e.a); e.m = E.mob(e, 'sojo', e.a.x, e.a.z, { ag: 1, r: 14, lv: e.lv }); E.stage(e, 2, 'Mostre a Sōjō que você aprende'); for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'elite', 'Sōjō, o Mestre dos Tengu', 'Ele não luta para matar. Luta para ver'); }); },
    died(E, e, m) { if (m === e.m) { e.m = null; e.a = E.actor(e, 'y_sojo', m.x, m.z, { a: m.a }); e.pg = -1; E.stage(e, 3, 'O treino acabou'); E.say(e.a, 'Ora. Fazia trezentos anos que eu não caía sentado.', 5); } },
  },
  barris: {
    start(E, e) { e.lv = 90; e.R = 15; e.tx = 'Abra os oito barris de saquê'; e.pg = 0; e.ct = 0; e.B = []; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, q = solve({ x: e.x + S(a) * 11, z: e.z + C(a) * 11 }, 1); e.B.push(E.actor(e, 'barril', q.x, q.z, { u: 'Abrir o barril', a })); } },
    tick(E, e) { const [p, d] = E.close(e.x, e.z); if (!p) return; if (d < 26 && !e.c) { e.c = 1; avisa(E, e, 50); } if (e.ct && E.s.t > (e.nw || 0) && e.n < 5 && e.ct < 8) { e.nw = E.s.t + 9; const a = rnd(0, 6); for (let i = 0; i < 2; i++) E.mob(e, pick(['oni', 'kappa']), e.x + S(a + i) * 14, e.z + C(a + i) * 14, { ag: 1, lv: 88 }); } if (e.st === 1 && e.t > 4) E.end(e, { xp: 150, gold: 150, item: 3, pot: 3, tx: 'Oito cabeças sentiram o cheiro. O mar está subindo' }); },
    use(E, e, p, a) { if (e.st || !a.u) return; a.u = ''; a.f = 1; e.ct++; e.pg = e.ct / 8; e.tx = `Barris abertos: ${e.ct} de 8`; fx(E, 'luz', a); if (e.ct === 1) for (const q of E.near(e.x, e.z, 40)) E.s.tell(q, 'msg', 'Os oni também sentiram o cheiro. Claro que sentiram.'); if (e.ct >= 8) { E.stage(e, 1, 'O chão está tremendo'); E.s.emit('tremor', 2.4); } },
  },
  casamento: {
    start(E, e) { e.lv = 40; e.R = 7; e.tx = 'O cortejo espera por você'; e.pub = 0; const L = ['y_kitsu', 'noivo', 'noiva', 'y_kitsu', 'lantk']; e.A = L.map((k, i) => E.actor(e, k, e.x - i * 2.1, e.z + (i % 2 ? .6 : -.6), { sp: 2.1, a: 1.2 })); e.no = e.A[2]; e.no.hp = e.no.mh = 100; e.w = 0; e.d = 0; e.alvo = [KX + 684, 604]; e.x0 = e.x; e.z0 = e.z; E.wx = 1; E.wt = 120; E.s.emit('chuva', 1); },
    tick(E, e, dt) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0) { if (d < 14) { E.stage(e, 1, 'Acompanhe os noivos até a aldeia'); avisa(E, e); E.say(e.A[1], 'O humano veio! Vovó disse que vinha! Música!', 4); e.pg = 0; } return; }
      if (e.st === 1) { const L = hyp(e.alvo[0] - e.x0, e.alvo[1] - e.z0), foes = E.mobs(e).length; if (!foes && d < 18) { e.d = Math.min(L, e.d + dt * 2); } const at = i => { const t = Math.max(0, e.d - i * 2.1) / L; return [e.x0 + (e.alvo[0] - e.x0) * t, e.z0 + (e.alvo[1] - e.z0) * t]; }; e.A.forEach((a, i) => { const q = at(i); if (hyp(q[0] - a.x, q[1] - a.z) > .4) a.go = q; }); e.x = e.no.x; e.z = e.no.z; e.pg = e.d / L; e.no.hp = Math.min(100, e.no.hp + dt); for (const [k, f] of [[1, .12], [2, .4], [3, .7]]) if (e.w < k && e.pg > f) { e.w = k; const a = rnd(0, 6); for (let i = 0; i < 2 + k; i++) E.mob(e, i === 3 ? 'wanyu' : 'kamai', e.no.x + S(a + i) * 9, e.no.z + C(a + i) * 9, { ag: 1, prey: i % 2 ? e.no : null }); E.say(e.A[1], pick(['O VÉU! Protejam o véu!', 'Vento! Vento com DENTES!', 'Eu disse para casar em outubro!']), 3); } if (e.no.hp <= 0) return E.end(e, { no: 'O véu rasgou. O cortejo volta amanhã. Eles insistem.' }); if (e.pg >= 1 && !foes) { E.stage(e, 2, 'Eles chegaram'); e.pg = -1; E.say(e.no, 'Você viu a chuva? Ela esperou a gente entrar.', 5); for (const a of e.A) fx(E, 'amor', a); } }
      if (e.st === 2 && e.t > 6) E.end(e, { xp: 140, gold: 140, item: 3, rune: .4, tx: 'O casamento das raposas aconteceu, e você estava lá' });
    },
  },
  salto: {
    start(E, e) { e.lv = 44; e.R = 10; e.tx = 'Fique perto da cachoeira'; e.pg = 0; e.a = E.actor(e, 'y_carpa', e.x, e.z, { h: .4 }); e.nw = 0; e.w = 0; },
    tick(E, e, dt) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0) { if (d < 13) { E.stage(e, 1, 'Mantenha os yokais longe da Sui'); avisa(E, e); for (const q of E.near(e.x, e.z, 40)) E.s.tell(q, 'msg', 'A água ficou escura. Mil carpas que não conseguiram subir querem companhia.'); } return; }
      if (e.st === 1) { const n = E.near(e.x, e.z, e.R).length; e.pg = Math.min(1, e.pg + (n ? dt / 48 : -dt / 160)); if (e.pg < 0) e.pg = 0; e.a.h = .4 + Math.abs(S(e.age * 1.6)) * (1 + e.pg * 5); e.a.a += dt * 2; if (E.s.t > e.nw && e.n < 6) { e.nw = E.s.t + 8; const a = rnd(0, 6), L = e.pg > .5 ? ['onryo', 'kappa', 'onryo'] : ['kappa', 'kappa']; L.forEach((k, i) => E.mob(e, k, e.x + S(a + i * .8) * 11, e.z + C(a + i * .8) * 11, { ag: 1 })); } if (e.pg >= 1) { E.stage(e, 2, 'Ela passou'); for (const m of E.mobs(e)) m.fade = E.s.t; e.a.sp = 9; e.a.h = 16; E.s.emit('tremor', 1.4); fx(E, 'agua', e.a); } }
      if (e.st === 2) { e.pg = -1; e.a.h = 16 + e.t * 3; if (e.t > 5) E.end(e, { xp: 150, gold: 120, item: 3, rune: .4, tx: 'Uma sombra comprida atravessou a lua em direção ao santuário' }); }
    },
  },
  cemvelas: {
    start(E, e) { e.lv = 64; e.R = 9; e.tx = 'As cem velas estão apagadas'; e.V = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; e.V.push(E.actor(e, 'vela', e.x + S(a) * 7, e.z + C(a) * 7)); } },
    tick(E, e) { const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0 && d < 9) { E.stage(e, 1, 'Não olhe para trás'); avisa(E, e); } if (e.st === 1 && e.t > 3.5) { e.m = E.mob(e, 'onryo', e.x, e.z, { ag: 1, big: 1, r: 14, lv: e.lv + 4 }); e.m.nm = 'Aoandon, a Centésima História'; e.m.mh = e.m.hp = Math.round(e.m.hp * 2.4); E.stage(e, 2, 'Ela veio ouvir. Termine a história'); for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'elite', e.m.nm, 'Ela apaga uma vela a cada pedaço de medo'); } if (e.st === 2 && E.s.mb.has(e.m.i)) { e.x = e.m.x; e.z = e.m.z; e.pg = 1 - e.m.hp / e.m.mh; const w = Math.floor(e.pg * 4); if (w > (e.w || 0)) { e.w = w; E.ring(e, ['onryo', 'chochin'], 3, 6, { ag: 1 }); } } if (e.st === 3 && e.t > 4) E.end(e, { xp: 160, gold: 150, item: 3, rune: .6, tx: 'Alguém acendeu as cem velas de uma vez só. Dá para ver do porto' }); },
    died(E, e, m) { if (m !== e.m) return; e.pg = -1; E.stage(e, 3, '"E viveram..." ela sorri'); for (const q of E.mobs(e)) q.fade = E.s.t; for (const v of e.V) { v.f = 1; fx(E, 'luz', v); } },
  },
  // ---------- os que aparecem sozinhos ----------
  desfile: {
    start(E, e) { e.R = 10; e.tx = 'Cem yokais marcham na noite. Faça o desfile parar'; e.A = []; for (let i = 0; i < 7; i++) e.A.push(E.actor(e, ['lantk', 'y_karakasa', 'y_chochin', 'y_onryo', 'y_kitsu', 'y_wanyu', 'lantk'][i], e.x - i * 2.4, e.z, { sp: 1.6, a: 1.57 })); e.w = 0; e.an = rnd(0, 6); e.d = 0; },
    tick(E, e, dt) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0) { e.d += dt * 1.4; const x = e.x, z = e.z; e.A.forEach((a, i) => { const q = e.an + (e.d - i * 2.4) / 9; a.go = [x + S(q) * 9, z + C(q) * 9]; }); if (d < 15) { E.stage(e, 1, 'O desfile viu você'); avisa(E, e); E.say(e.A[2], 'Um vivo no desfile! Que falta de fantasia!', 3.5); } }
      if (e.st === 1) { if (e.t > 2.6 && e.n <= 0) { if (e.w < 3) { e.w++; const L = local(E, e), M = [['karakasa', 'chochin'], ['kitsu', 'onryo', 'chochin'], [...L, 'onryo']][e.w - 1]; if (e.w === 1) for (const a of [...e.A]) { fx(E, 'pop', a); E.drop(e, a); } E.ring(e, M, 4 + e.w, 8, { ag: 1 }); e.t = 0; e.tx = `Desfile da noite: ala ${e.w} de 4`; e.pg = (e.w - 1) / 4; } else { e.pg = .75; e.m = E.mob(e, pick(['oni', 'tengu', 'wanyu']), e.x, e.z, { ag: 1, big: 1, r: 12, lv: e.lv + 2 }); e.m.nm = 'Mestre do Desfile'; E.stage(e, 2, 'Derrube o Mestre do Desfile'); for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'elite', 'Mestre do Desfile', 'O último da fila é sempre o maior'); } } }
      if (e.st === 2 && E.s.mb.has(e.m.i)) { e.x = e.m.x; e.z = e.m.z; e.pg = .75 + .25 * (1 - e.m.hp / e.m.mh); }
    },
    died(E, e, m) { if (m === e.m) E.end(e, { xp: 150, gold: 130, item: 3, rune: .4, m: ['nucleo', 3], tx: 'O desfile se desfez em lanternas. Uma ficou acesa para você' }); },
  },
  matsuri: {
    start(E, e) { e.R = 13; e.pg = 0; e.ct = 0; e.tx = 'O vento levou as lanternas do festival'; E.actor(e, 'barraca', e.x, e.z, { a: rnd(0, 6) }); },
    tick(E, e, dt) { if (!e.go) { e.go = 1; e.lf = 60; for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 4 + Math.sqrt(i) * 3.2, q = solve({ x: e.x + S(a) * r, z: e.z + C(a) * r }, .5); if (H(q.x, q.z) > WATER) E.actor(e, 'lantk', q.x, q.z, { f: 1 }); } e.nd = Math.min(9, e.ac.length - 1); } if (e.st === 0) { e.lf -= dt; for (const a of [...e.ac]) if (a.k === 'lantk' && E.near(a.x, a.z, 1.7)[0]) { E.drop(e, a); e.ct++; e.pg = e.ct / e.nd; e.tx = `Lanternas de volta: ${e.ct} de ${e.nd}`; fx(E, 'luz', a); } if (e.ct >= e.nd) { E.stage(e, 1, 'Olhe para cima!'); e.lf = 0; e.pg = -1; } else if (e.lf < 0) E.end(e, { no: 'As lanternas viraram estrelas. O festival fica para amanhã.' }); } if (e.st === 1) { if (E.s.t > (e.nf || 0)) { e.nf = E.s.t + .55; E.s.emit('fogos', r2(e.x + rnd(-9, 9)), r2(e.z + rnd(-9, 9)), Math.random() * 5 | 0); } if (e.t > 8) E.end(e, { xp: 90, gold: 90, pot: 2, item: 2, rune: .25, tx: 'O festival aconteceu. Você ganhou um peixinho. Ele fugiu' }); } },
  },
  chaleira: {
    start(E, e) { e.R = 6; e.tx = 'Uma chaleira de quatro patas roubou o chá'; e.a = E.actor(e, 'tanuki', e.x, e.z, { sp: 7.4 }); e.ct = 0; e.pg = 0; },
    tick(E, e) { const [p, d] = E.close(e.a.x, e.a.z); if (!p) return; e.x = e.a.x; e.z = e.a.z; if (e.st === 0) { if (d < 13 && !e.c) { e.c = 1; avisa(E, e); E.say(e.a, 'Eu sou uma chaleira normal! Chaleiras normais correm!', 3.5); e.lf = 75; } if (e.c) { e.lf -= 1 / 30; if (d < 8 && (!e.a.go || E.s.t > (e.nt || 0))) { e.nt = E.s.t + rnd(.5, 1.1); const a = Math.atan2(e.a.x - p.x, e.a.z - p.z) + rnd(-1.1, 1.1), q = solve({ x: e.a.x + S(a) * 10, z: e.a.z + C(a) * 10 }, 1); if (H(q.x, q.z) > WATER + .3) e.a.go = [q.x, q.z]; else e.a.go = [e.a.x - S(a) * 6, e.a.z - C(a) * 6]; } if (d < 1.7 && E.s.t > (e.gt || 0)) { e.gt = E.s.t + 1.6; e.ct++; e.pg = e.ct / 3; fx(E, 'pop', e.a); e.a.sp += 1; E.say(e.a, ['Ai! Está quente! Eu estou quente!', 'Quase! Foi por um bule!', 'Tá bom, tá bom! Sou um tanuki!'][e.ct - 1], 3); if (e.ct >= 3) { E.stage(e, 1, 'Pegou!'); e.a.go = null; e.a.m = 0; e.lf = 0; } } if (e.st === 0 && e.lf < 0) E.end(e, { no: 'A chaleira virou uma folha e sumiu, rindo.' }); } } if (e.st === 1 && e.t > 3.5) E.end(e, { xp: 90, gold: 160, item: 2, pot: 2, rune: .2, tx: 'O tanuki devolveu o chá. E o dinheiro. E um sapato que não é seu' }); },
  },
  irmaos: {
    start(E, e) { e.R = 9; e.tx = 'Três ventos: um derruba, um corta, um cura. Poupe quem cura'; e.M = []; },
    tick(E, e) { if (!e.go) { e.go = 1; const n = ['Ichi, o que derruba', 'Ni, o que corta', 'San, a que cura']; for (let i = 0; i < 3; i++) { const a = i * 2.09, m = E.mob(e, 'kamai', e.x + S(a) * 4, e.z + C(a) * 4, { ag: 1, big: i < 2 ? 1 : 0, r: 12 }); m.nm = n[i]; e.M.push(m); } e.M[2].mh = e.M[2].hp = Math.round(e.M[2].hp * 2); avisa(E, e); } const al = e.M.filter(m => E.s.mb.has(m.i)); e.pg = 1 - al.filter(m => m !== e.M[2]).length / 2; const c = e.M[2]; if (al.length === 1 && al[0] === c && !e.st) { E.s.mb.delete(c.i); e.a = E.actor(e, 'y_kamai', c.x, c.z, { a: c.a, sp: 6 }); E.stage(e, 1, 'San parou de lutar'); e.pg = -1; E.say(e.a, 'Meus irmãos exageram. Deixa eu ver esse corte.', 4); fx(E, 'amor', c); for (const p of E.near(e.x, e.z, 30)) p.hp = p.c.hp; } if (e.st === 1 && e.t > 4.5) E.end(e, { xp: 130, gold: 90, item: 3, pot: 3, rune: .35, tx: 'San curou você e levou os irmãos pela orelha' }); if (!al.length && !e.st) E.end(e, { xp: 80, gold: 80, item: 2, tx: 'O vento parou. Todo ele' }); },
  },
  ponte: {
    start(E, e) { e.R = 6; e.tx = 'Uma moça de branco pede ajuda'; e.a = E.actor(e, 'y_onryo', e.x, e.z, { u: 'Falar com ela' }); },
    tick(E, e) { const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st === 0) { olha(e.a, p); if (d < 14 && !e.c) { e.c = 1; avisa(E, e); E.say(e.a, 'Com licença... você pode segurar o meu bebê?', 4); } } if (e.st === 2 && e.n <= 0 && e.t > 1) E.end(e, { xp: 100, gold: 90, item: 2, tx: 'A névoa abriu' }); },
    use(E, e, p) { if (e.st) return; const fim = (t, w) => () => { if (e.st) return; e.st = 1; e.a.u = ''; E.say(e.a, t, 5); fx(E, 'amor', e.a); E.after(e, 5, () => E.end(e, w)); };
      E.choice(e, p, 'Moça de branco', 'Ele é levinho. Só um instante. Ele vai ficando pesado, mas quem aguenta até o fim ganha um presente.', [
        ['Segurar o bebê e não soltar', fim('Você não soltou. Ninguém nunca... Obrigada. Agora nós dois podemos ir.', { xp: 160, gold: 40, item: 3, rune: .5, tx: 'O bebê era uma pedra. Dentro da pedra havia ouro' })],
        ['Perguntar o nome dela', fim('Meu nome? Era... Shizuka. Era Shizuka! Que nome bonito eu tinha!', { xp: 130, gold: 90, m: ['tinta', 3], rune: .3, tx: 'Quem ouve o próprio nome descansa' })],
        ['Recuar devagar', () => { if (e.st) return; E.drop(e, e.a); E.stage(e, 2, 'Ela não gostou'); E.ring(e, 'onryo', 3, 5, { ag: 1 }); }]]); },
  },
};
