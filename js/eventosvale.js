// Os quatro acontecimentos da história do Vale de Yokaria: o sino, as charadas, a Parada e a almofada a mais.
const S = Math.sin, C = Math.cos, hyp = Math.hypot, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], r2 = v => Math.round(v * 100) / 100;
const fx = (E, k, a) => E.s.emit('fx', k, r2(a.x), r2(a.z)), olha = (a, p) => { a.a = Math.atan2(p.x - a.x, p.z - a.z); };
const conta = (E, e, t, r = 45) => { for (const q of E.near(e.x, e.z, r)) E.s.tell(q, 'msg', t); };
// ---------- as charadas de Dona Mitsu: [pergunta, opções, a certa, o que ela diz se acertar, se errar] ----------
const CHARADAS = [
  ['Bem-vindo à Estalagem das Sete Vidas. Primeira charada, por conta da casa. O que é seu, mas os outros usam muito mais que você?', ['As suas moedas', 'O seu nome', 'O seu guarda-chuva'], 1, 'Hmpf. Os gatos andam falando demais.', 'Que bonitinho. Errado! Meninos, mostrem a saída.'],
  ['Segunda. Você deve estar cansado. Aquela almofada ali, a melhor da casa, está vazia. Não quer sentar?', ['Sentar, só um pouquinho', 'Perguntar quanto custa', 'Ficar em pé. Essa é a do dono'], 2, 'Certo... é a do dono. Que é... quem era mesmo? Enfim!', 'Nessa almofada NINGUÉM senta. É do... do... Meninos!'],
  ['Última. O hóspede do melhor quarto foi embora de manhãzinha. Quem pagou a conta?', ['Ninguém. Ficou na conta da casa', 'O Tanu, com folhas secas', 'Eu pago, sem problema'], 0, 'Toda manhã a mesma conta. Toda manhã eu mesma pago. Que coisa... estranha.', 'Generoso. Errado, mas generoso. Meninos, cobrem.'],
];
// por onde a Parada passa, contando a partir do meio da estrada
const ROTA = [[0, 0], [0, 28], [0, -4], [13, -20], [26, -36]], TRECHO = ROTA.slice(1).map((q, i) => hyp(q[0] - ROTA[i][0], q[1] - ROTA[i][1])), TODA = TRECHO.reduce((a, b) => a + b, 0);
const naRota = d => { d = Math.max(0, Math.min(TODA, d)); for (let i = 0; i < TRECHO.length; i++) { if (d <= TRECHO[i]) { const t = d / TRECHO[i]; return [ROTA[i][0] + (ROTA[i + 1][0] - ROTA[i][0]) * t, ROTA[i][1] + (ROTA[i + 1][1] - ROTA[i][1]) * t]; } d -= TRECHO[i]; } return ROTA[ROTA.length - 1]; };
export const DEFV = {
  sino: {
    start(E, e) { e.lv = 58; e.R = 13; e.pg = 0; e.w = 0; e.nb = 0; e.tx = 'Fique perto de Hibana enquanto ela forja'; e.a = E.actor(e, 'hibanap', e.x + 1.2, e.z, { a: -1.57 }); e.a.hp = e.a.mh = 100; e.b = E.actor(e, 'sinov', e.x - .5, e.z, { a: 1.57 }); },
    tick(E, e, dt) {
      const [p, d] = E.close(e.x, e.z); if (!p) return;
      if (e.st === 0) { olha(e.a, p); if (d < 16 && !e.c) { e.c = 1; for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'evt', 'sino', 'O sino pequeno', e.tx); E.say(e.a, 'O ferro está pronto. Só preciso de um minuto... e de alguém grande entre mim e eles.', 4.5); e.t = 0; } if (e.c && e.t > 4.5) { E.stage(e, 1, 'Não deixe ninguém chegar em Hibana'); e.a.a = -1.57; } }
      if (e.st === 1) {
        const n = E.near(e.x, e.z, e.R).length, perto = E.mobs(e).some(m => hyp(m.x - e.a.x, m.z - e.a.z) < 3); if (n && !perto) e.pg = Math.min(1, e.pg + dt / 46); e.a.hp = Math.min(100, e.a.hp + dt * 2.2);
        if (n && !perto && (e.nb -= dt) < 0) { e.nb = .95; fx(E, 'luz', e.b); }
        for (const [k, f, L, q] of [[1, .04, ['chochin', 'karakasa'], 4], [2, .3, ['wanyu', 'chochin'], 5], [3, .56, ['oni', 'karakasa', 'wanyu'], 5], [4, .8, ['oni', 'kamai', 'chochin'], 6]]) if (e.w < k && e.pg > f) { e.w = k; const a0 = rnd(0, 6); for (let i = 0; i < q; i++) { const a = a0 + i / q * 6.283; E.mob(e, L[i % L.length], e.x + S(a) * 11, e.z + C(a) * 11, { ag: 1, prey: i % 2 ? e.a : null }); } E.say(e.a, ['Lá vêm eles. O barulho incomoda quem tem culpa.', 'Mais quente! Isso! Não vocês, o FERRO!', 'Falta a borda. A borda é onde o som mora.', 'Quase! Segura mais um pouco!'][k - 1], 3.5); }
        if (e.a.hp <= 0) return E.end(e, { no: 'O ferro esfriou no meio. Hibana já está acendendo o fogo de novo.' });
        if (e.pg >= 1) { E.stage(e, 2, 'Escute'); e.pg = -1; for (const m of E.mobs(e)) m.stunT = E.s.t + 6; E.say(e.a, 'Pronto. ...Toca você.', 2.4); E.after(e, 2.6, () => { fx(E, 'seal', e.b); E.s.emit('sino', r2(e.b.x), r2(e.b.z)); for (const m of E.mobs(e)) { m.hp = 0; E.s.kill(m); } }); }
      }
      if (e.st === 2 && e.t > 4.4 && !e.f) { e.f = 1; E.say(e.a, 'Hibana. Eu ouvi. O sino falou HIBANA.', 4); }
      if (e.st === 2 && e.t > 8.6) E.end(e, { xp: 150, gold: 150, item: 3, rune: .4, m: ['ferro', 5], tx: 'O primeiro sino do vale em duzentos anos. É do tamanho de uma maçã' });
    },
  },
  cha: {
    start(E, e) { e.lv = 64; e.R = 7; e.i = 0; e.tx = 'Fale com a dona da estalagem'; e.a = E.actor(e, 'mitsuv', e.x, e.z - 2.4, { u: 'Ouvir a charada' }); E.actor(e, 'y_bake', e.x - 3.4, e.z - 1.6, { a: .7 }); E.actor(e, 'y_bake', e.x + 3.4, e.z - 1.6, { a: -.7 }); },
    tick(E, e) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (e.st < 3) olha(e.a, p);
      if (d < 14 && !e.c) { e.c = 1; for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'evt', 'cha', 'Três charadas e um chá', e.tx); E.say(e.a, 'Um hóspede! Limpe os pés. Todos os que tiver.', 4); }
      if (e.st === 1 && e.n <= 0 && e.t > 1.2) { E.stage(e, 0, 'Dona Mitsu espera outra resposta'); e.a.u = 'Tentar de novo'; E.say(e.a, 'Que bagunça na minha entrada. Vamos, outra vez. Eu gosto de você.', 3.5); }
      if (e.st === 3 && e.t > 4.6) E.end(e, { xp: 130, gold: 170, item: 3, rune: .4, tx: 'Três respostas certas. A porta do salão está destrancada' });
    },
    use(E, e, p) {
      if (e.st) return; const [q, op, ok, sim, nao] = CHARADAS[e.i];
      E.choice(e, p, 'Dona Mitsu', q, op.map((t, i) => [t, () => {
        if (e.st) return; e.a.u = ''; if (i !== ok) { E.stage(e, 1, 'Os funcionários não gostaram da resposta'); E.say(e.a, nao, 3.4); E.ring(e, 'bake', 3, 6, { ag: 1 }); return; }
        E.say(e.a, sim, 3.6); fx(E, 'luz', e.a); e.i++; e.pg = e.i / 3; if (e.i > 2) { E.stage(e, 3, 'A dona da casa ficou pensativa'); E.after(e, 2.4, () => E.say(e.a, 'O leilão é no salão do fundo. Traga dinheiro. Ou uma lembrança. E... boa sorte.', 4)); } else { E.stage(e, 0, `Charadas certas: ${e.i} de 3`); E.after(e, 2.2, () => { e.a.u = 'Ouvir a próxima charada'; }); }
      }]));
    },
  },
  parada: {
    start(E, e) { e.lv = 68; e.R = 12; e.pg = 0; e.d = 0; e.toca = 1; e.bt = 0; e.V = 0; e.x0 = e.x; e.z0 = e.z; e.tx = 'Entre na Parada, atrás do tambor'; e.A = ['y_karakasa', 'taiko', 'y_kitsu', 'y_chochin', 'cp1', 'y_ashi', 'lantk', 'y_tengu', 'y_chochin'].map((k, i) => E.actor(e, k, e.x + (i % 2 ? .8 : -.8), e.z - i * 1.7, { sp: 2.6, a: 0, thru: 1 })); e.P = {}; },
    tick(E, e, dt) {
      const [p, d] = E.close(e.x, e.z); if (!p) return;
      if (e.st === 0) { if (d < 12) { E.stage(e, 1, 'Ande enquanto o tambor toca'); for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'evt', 'parada', 'A Parada dos Cem', 'Ande com o tambor. No silêncio, vire pedra'); e.tr = 7; } return; }
      if (e.st === 1) {
        const foes = E.mobs(e).length, at = i => { const q = naRota(e.d - i * 1.7); return [e.x0 + q[0] + (i % 2 ? .8 : -.8), e.z0 + q[1] - (e.d < i * 1.7 ? i * 1.7 - e.d : 0)]; };
        if (foes) { if (!e.luta) { e.luta = 1; e.tx = 'Você foi visto! Livre-se dos vigias'; } }
        else {
          if (e.luta) { e.luta = 0; e.toca = 1; e.tr = 6; e.tx = 'O tambor voltou. Ande com ele'; }
          e.tr -= dt;
          if (e.toca) { if (d < 14) e.d = Math.min(TODA, e.d + dt * 2.3); if ((e.bt -= dt) < 0) { e.bt = 1.05; E.say(e.A[1], pick(['DON!', 'DON', 'DON-DON!']), .75); E.s.emit('tambor', r2(e.A[1].x), r2(e.A[1].z)); } if (e.tr < 0) { e.toca = 0; e.tr = 3.2; e.g = .75; e.tx = 'SILÊNCIO. Não se mexa!'; E.say(e.A[0], pick(['. . .', 'Shhh.', 'Quem respirou?']), 2.6); } }
          else { if ((e.g -= dt) < 0) for (const q of E.near(e.x, e.z, 20)) { const o = e.P[q.i]; if (!o) e.P[q.i] = [q.x, q.z]; else if (hyp(q.x - o[0], q.z - o[1]) > .9) { e.V++; e.P = {}; E.say(e.A[7], 'ALI! Aquele ali tem NOME!', 3); const a0 = rnd(0, 6), n = Math.min(4, 2 + e.V); for (let i = 0; i < n; i++) E.mob(e, i % 2 ? 'ashi' : 'karakasa', q.x + S(a0 + i * 6.283 / n) * 5, q.z + C(a0 + i * 6.283 / n) * 5, { ag: 1 }); break; } } if (e.tr < 0 && !E.mobs(e).length) { e.toca = 1; e.P = {}; e.tr = rnd(5.5, 8.5); e.tx = 'Ande enquanto o tambor toca'; } }
        }
        e.A.forEach((a, i) => { const q = at(i); if (hyp(q[0] - a.x, q[1] - a.z) > .35) a.go = q; }); e.x = e.A[2].x; e.z = e.A[2].z; e.pg = e.d / TODA;
        if (e.pg >= 1 && !foes) { E.stage(e, 2, 'A Parada chegou ao portão da serra'); e.pg = -1; E.say(e.A[2], 'Cem lanternas, cem nomes. Ela leva todos nas costas. Coitada.', 5); }
      }
      if (e.st === 2 && e.t > 5.6 && !e.f) { e.f = 1; for (const a of e.A) fx(E, 'pop', a); e.ac = []; }
      if (e.st === 2 && e.t > 7) E.end(e, { xp: 150, gold: 190, item: 3, rune: .45, tx: e.V ? 'Você seguiu a Parada até a serra. Com alguns tropeços' : 'Ninguém viu você. Nem uma vez' });
    },
  },
  convite: {
    start(E, e) { e.lv = 74; e.R = 7; e.tx = 'Decida o que fazer com Nurarihyon'; e.a = E.actor(e, 'nurif', e.x, e.z, { u: 'Falar com ele' }); e.B = [E.actor(e, 'tanup', e.x - 2.6, e.z + 1.6, { a: 1.9 }), E.actor(e, 'hibanap', e.x + 2.6, e.z + 1.4, { a: -1.9 })]; },
    tick(E, e) {
      const [p, d] = E.close(e.x, e.z); if (!p) return; if (!e.st) olha(e.a, p); if (d < 14 && !e.c) { e.c = 1; for (const q of E.near(e.x, e.z, 45)) E.s.tell(q, 'evt', 'convite', 'Uma almofada a mais', e.tx); E.say(e.a, 'Eu ouvi o nome de todo mundo. De todo mundo.', 4.5); }
      if (e.st === 1 && e.t > 4.4 && !e.f) { e.f = 1; E.say(e.B[1], e.fim[1], 4.2); } if (e.st === 1 && e.t > 8.8 && !e.h) { e.h = 1; E.say(e.B[0], e.fim[2], 4.2); for (const a of [e.a, ...e.B]) fx(E, 'amor', a); } if (e.st === 1 && e.t > 13.2) E.end(e, { xp: 170, gold: 220, item: 3, rune: .6, mem: 'nuri', pot: 5, tx: e.fim[3] });
    },
    use(E, e, p) {
      if (e.st) return; const f = (a, b, c, d) => () => { if (e.st) return; e.a.u = ''; e.fim = [a, b, c, d]; E.stage(e, 1, 'Ele está ouvindo'); E.say(e.a, a, 4.2); };
      E.choice(e, p, 'Nurarihyon', 'O sino tocou e eu fiquei esperando. Achei que ia ter um para mim no fim. Não tem, não é? ...Já vou indo. Eu saio como entrei. Ninguém vai notar.', [
        ['Puxar mais uma almofada e convidá-lo para jantar', f('Eu... fui convidado? Isso é um CONVITE? Espera. Espera, eu não sei como faz. A gente bate na porta antes?', 'Bate. Três vezes. E depois espera alguém abrir.', 'E traz sobremesa! É a regra. Acabei de inventar.', 'Pela primeira vez em mil anos, alguém guardou um lugar para ele')],
        ['Dar um nome de presente a ele', f('Um nome? Para mim? ...Hóspede. Posso ser Hóspede? É bonito. Quer dizer que alguém abriu a porta.', 'Hóspede. Vou gravar numa plaquinha. Com o seu nome, não com um roubado.', 'Hóspede! Combina com você! Tem desconto de primeiro nome na minha loja!', 'O sino ganhou mais um nome para tocar')],
        ['Mandar que ele peça desculpas de casa em casa', f('Em todas? São quarenta e três. ...E eu tenho que bater na porta? E esperar ABRIREM? E se abrirem?', 'Então você entra. Se convidarem. É assim que funciona.', 'Eu vou junto! Quarenta e três portas, quarenta e três clientes!', 'Na terceira porta serviram chá para ELE. Ele chorou um pouco')],
      ]);
    },
  },
};
