// Painel do dono do Lumiar: quem está jogando agora, onde e fazendo o quê. Só abre com a conta escrita em DONO no servidor.
import { NUVEM, chama, provaDe } from '../js/nuvem.js'; import { botaoG } from '../js/google.js';
// De onde saem os convites: a conta do Gmail do jogo, aberta no navegador do dono
const REMETENTE = 'yokariavalley@gmail.com', JOGO = 'https://yokariavalley.online/jogar.html';
const $ = s => document.querySelector(s), app = $('#app'), SES = 'lumiar.painel', esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const CLS = { espada: 'Warrior', arco: 'Arqueiro', mago: 'Mago', necro: 'Necromante', pist: 'Pistoleiro', eng: 'Engenheiro', bardo: 'Bardo', malog: 'Malog Hul', reaper: 'Reaper Queen' }, ORD = Object.keys(CLS);
const ATO = { anda: ['ok', 'Andando'], monta: ['ok', 'Viajando montado'], luta: ['luta', 'Lutando'], chefe: ['chefe', 'Enfrentando um chefe'], caido: ['chefe', 'Caiu em combate'], loja: ['calmo', 'Fazendo compras ou itens'], mochila: ['calmo', 'Mexendo no menu'], mapa: ['calmo', 'Olhando o mapa'], conversa: ['calmo', 'Conversando com um morador'], parado: ['calmo', 'Parado'], fora: ['off', 'Ausente'], menu: ['calmo', 'Procurando grupo'] };
let ses = null, ws = null, volta = 0, tent = 0, ping = 0, dif = 0, L = [], H = {}, cota = 0, tot = null, primeiro = 1, sel = '', terra = 'lumiar', modo = '24', busca = '', ordem = ['em', 1], fio = [], som = false, ac = null, tTot = 0;
try { ses = localStorage.getItem(SES); som = localStorage.getItem('lumiar.painel.som') === '1'; } catch { }
const guarda = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { } };
const agora = () => Date.now() + dif, chave = p => p.ap || p.id, nome = p => p.n || 'Herói', plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const dura = ms => { const m = Math.max(1, ms / 6e4 | 0); return m < 60 ? m + ' min' : m < 1440 ? `${m / 60 | 0} h${m % 60 ? ` ${m % 60} min` : ''}` : plural(m / 1440 | 0, 'dia', 'dias'); }, ha = ms => ms < 6e4 ? 'agora há pouco' : 'há ' + dura(ms), hora = t => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const cara = (c, g) => `<span class="cara" style="background-position:${Math.max(0, ORD.indexOf(c)) / 8 * 100}% ${g ? 100 : 0}%"></span>`;
// [cor, texto, observação]
const ato = p => { const q = p.q; if (!q) return ['off', 'Jogando', 'Versão antiga do jogo, sem detalhes']; const [c, t] = ATO[q.t] || ATO.parado; return [c, q.a && q.t === 'luta' ? 'Lutando contra ' + q.a : q.a && q.t === 'chefe' ? 'Enfrentando ' + q.a : q.a && (q.t === 'loja' || q.t === 'mochila') ? 'No menu: ' + q.a : t, '']; };

// ---------- entrada ----------
function porta(msg = '') {
  fecha(); L = []; document.title = 'Painel do Lumiar';
  app.innerHTML = `<div class="porta"><form><div><h1>Painel do Lumiar</h1><small>Entre com a sua conta do jogo. Só a conta do dono abre.</small></div><label>Apelido<input name="ap" autocomplete="username" required></label><label>Senha<input name="se" type="password" autocomplete="current-password" required></label><button class="ir">Abrir o painel</button><p class="sub ou">ou, se você entra no jogo com o Google</p><div id="gg"></div><p class="erro" role="alert">${esc(msg)}</p></form></div>`;
  const f = $('.porta form'), falhou = x => { f.querySelector('.erro').innerHTML = esc(x.message) + (x.o && x.o.id ? ` O número dela é <code>${esc(x.o.id)}</code>` : ''); }, entra = async o => { try { tot = await chama('painel', { t: o.t }); } catch (x) { chama('sair', { t: o.t }).catch(() => { }); throw x; } ses = o.t; guarda(SES, ses); abre(); };
  botaoG($('#gg'), async cred => { f.querySelector('.erro').textContent = ''; try { const o = await chama('google', { cred }); if (o.novo) throw Error('Este Google ainda não tem conta no jogo. Use o mesmo Google com que você joga.'); await entra(o); } catch (x) { falhou(x); } }, m => falhou(Error(m)));
  f.onsubmit = async e => {
    e.preventDefault(); const b = f.querySelector('.ir'), er = f.querySelector('.erro'); b.disabled = true; er.textContent = ''; b.textContent = 'Entrando...';
    try { const ap = f.ap.value.trim(), o = await chama('entrar', { apelido: ap, d: await provaDe(ap, f.se.value) }); await entra(o); }
    catch (x) { b.disabled = false; b.textContent = 'Abrir o painel'; falhou(x); }
  };
}
function sai() { const t = ses; ses = null; tot = null; guarda(SES, null); if (t) chama('sair', { t }).catch(() => { }); porta(); }
const venceu = m => { ses = null; guarda(SES, null); porta(m); };

// ---------- ligação ao vivo ----------
function fecha() { clearTimeout(volta); clearInterval(ping); clearInterval(tTot); const w = ws; ws = null; if (w) try { w.close(1000); } catch { } }
function liga() {
  clearTimeout(volta); const w = ws = new WebSocket(NUVEM.replace(/^http/, 'ws') + '/v1/praca'); w.onopen = () => w.send(JSON.stringify(['d', ses]));
  w.onmessage = e => { if (w !== ws || e.data === 'r') return; let m; try { m = JSON.parse(e.data); } catch { return; } if (m[0] !== 'T') return; tent = 0; dif = m[1] - Date.now(); const antes = L; L = m[2]; H = m[3] || {}; cota = m[4] || 0; if (!primeiro) novidades(antes, L); primeiro = 0; estado(1); pinta(); };
  w.onclose = e => { if (w !== ws) return; ws = null; if (e.code === 4003) return venceu('Sua sessão terminou. Entre de novo.'); if (e.code === 4005) return venceu('Esta conta não é a dona do painel.'); if (e.code === 4001) return estado(0, 'Aberto em outro lugar. Recarregue a página'); estado(0, 'Sem ligação. Tentando de novo'); volta = setTimeout(liga, Math.min(6e4, 2000 * 2 ** tent++)); };
}
function estado(on, t) { const e = $('.vivo'); if (e) { e.classList.toggle('on', !!on); e.textContent = on ? 'Ao vivo' : t; } $('.corpo')?.classList.toggle('velho', !on); }
// A partir do 0.16 a classe salva vem com a marca "2:" na frente
const junta = o => { const M = new Map(), f = c => String(c || '').replace(/^\d:/, ''); for (const x of o.classes) { const c = f(x.c), q = M.get(c); if (q) { q.n += x.n; q.l = Math.max(q.l, x.l); } else M.set(c, { ...x, c }); } o.classes = [...M.values()].sort((a, b) => b.n - a.n); for (const u of o.ultimos) u.c = f(u.c); };
async function totais() { try { tot = await chama('painel', { t: ses }); junta(tot); nums(); classes(); ultimos(); } catch (e) { if (e.s === 401) venceu('Sua sessão terminou. Entre de novo.'); else if (e.s === 403) venceu('Esta conta não é a dona do painel.'); } }
function novidades(a, b) {
  const A = new Map(a.map(p => [chave(p), p])), B = new Map(b.map(p => [chave(p), p])), diz = (p, t) => fio.unshift([agora(), nome(p), t]); let toca = 0;
  for (const [k, p] of B) {
    const q = A.get(k); if (!q) { diz(p, `entrou no jogo, ${CLS[p.c] || ''} nível ${p.l}`); toca = 1; continue; }
    if (p.n !== q.n) { diz(p, `é o herói que ${p.ap || 'a pessoa'} joga agora`); continue; } if (p.l > q.l) diz(p, `subiu para o nível ${p.l}`); if (!p.q || !q.q) continue;
    if (p.q.z && q.q.z && p.q.z !== q.q.z) diz(p, `foi para ${p.q.z}`); if (p.q.t === 'chefe' && q.q.t !== 'chefe') diz(p, `começou a enfrentar ${p.q.a || 'um chefe'}`); if (p.q.t === 'caido' && q.q.t !== 'caido') diz(p, 'caiu em combate'); if (q.q.k && p.q.i > q.q.i) diz(p, `terminou a missão ${q.q.m}`);
  }
  for (const [k, p] of A) if (!B.has(k)) diz(p, `saiu depois de ${dura(agora() - p.em)}`); fio.length = Math.min(fio.length, 80); if (toca && som) sino();
}
function sino() { try { ac ??= new AudioContext(); [660, 990].forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .13; o.frequency.value = f; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .5); }); } catch { } }

// ---------- tela ----------
function abre() {
  primeiro = 1;
  app.innerHTML = `<header class="topo"><span class="marca">Lumiar</span><span class="vivo" role="status">Ligando</span><div class="dir"><button class="bt" id="som" aria-pressed="${som}">Som quando alguém entra</button><button class="bt" id="sair">Sair</button></div></header>
  <div class="corpo"><section class="placa nums" id="nums" aria-label="Resumo"></section>
  <section class="placa" id="convites"><div class="cab"><h2>Convites do beta</h2><small id="cv-n" role="status"></small><form class="dir" id="cv-novo"><input class="busca" name="email" type="email" maxlength="120" placeholder="E-mail para convidar" aria-label="E-mail para convidar" required><button class="bt">Liberar</button></form></div><p class="erro cv-e" role="alert"></p><div class="rola" id="cv-l" tabindex="0"></div></section>
  <div class="meio"><section class="placa" id="gente"><div class="cab"><h2>Jogando agora</h2><div class="dir"><input class="busca" type="search" placeholder="Buscar nome ou lugar" aria-label="Buscar nome ou lugar"></div></div><div id="lista"></div></section>
  <section class="placa"><div class="cab"><h2>Mapa ao vivo</h2><div class="dir"><button class="bt" data-terra="lumiar">Lumiar</button><button class="bt" data-terra="kazemori">Kazemori</button></div></div><div class="mapa" id="mapa"></div><p class="nota sub" id="fora"></p></section></div>
  <div class="meio"><div class="col"><section class="placa"><div class="cab"><h2>Pessoas ao mesmo tempo</h2><div class="dir"><button class="bt" data-modo="24">24 horas</button><button class="bt" data-modo="14">14 dias</button></div></div><div class="graf" id="graf"></div></section>
  <section class="placa"><div class="cab"><h2>Últimos a jogar</h2><small>Só quem tem conta</small></div><div class="rola" id="ultimos" tabindex="0"></div></section></div>
  <div class="col"><section class="placa"><div class="cab"><h2>Acontecendo</h2><small>Desde que o painel abriu</small></div><ul class="fio" id="fio" tabindex="0"></ul></section><section class="placa"><div class="cab"><h2>Heróis por classe</h2></div><div class="classes" id="classes"></div></section></div></div></div>`;
  $('#sair').onclick = sai; $('#som').onclick = e => { som = !som; guarda('lumiar.painel.som', som ? '1' : '0'); e.currentTarget.setAttribute('aria-pressed', som); if (som) sino(); }; $('.busca').oninput = e => { busca = e.target.value.toLowerCase().trim(); lista(); };
  app.querySelectorAll('[data-terra]').forEach(b => b.onclick = () => { terra = b.dataset.terra; mapa(); }); app.querySelectorAll('[data-modo]').forEach(b => b.onclick = () => { modo = b.dataset.modo; graf(); });
  pinta(); classes(); ultimos(); liga(); ligaConvites(); if (!tot) totais(); clearInterval(tTot); tTot = setInterval(totais, 6e4); clearInterval(ping); ping = setInterval(() => { if (ws && ws.readyState === 1) ws.send('p'); lista(); nums(); graf(); }, 25000);
}
function pinta() { nums(); lista(); mapa(); graf(); lefio(); document.title = L.length ? `(${L.length}) Painel do Lumiar` : 'Painel do Lumiar'; }
const cheio = (s, h) => { const e = $(s); if (e && e._h !== h) { e._h = h; e.innerHTML = h; return e; } return null; }; // só redesenha o que mudou
function nums() {
  const k = agora() / 36e5 | 0, p24 = Math.max(0, L.length, ...Object.entries(H).filter(([h]) => h > k - 24).map(([, v]) => v)), gr = L.filter(p => p.gn > 1).length, sem = L.filter(p => p.sem).length, n = v => tot ? v : '...', luta = L.filter(p => ['luta', 'chefe'].includes(p.q?.t)).length;
  cheio('#nums', `<div class="g"><p>Jogando agora</p><b class="num">${L.length}</b><small>${L.length ? `${luta} em combate, ${gr} em grupo${sem ? `, ${sem} sem conta` : ''}` : 'Ninguém no momento'}</small></div><div><p>Pico em 24 horas</p><b class="num">${p24}</b><small>ao mesmo tempo</small></div><div><p>Jogaram hoje</p><b class="num">${n(tot?.hoje)}</b><small>${n(tot?.semana)} nos últimos 7 dias</small></div><div><p>Contas</p><b class="num">${n(tot?.contas)}</b><small>${tot ? plural(tot.novas, 'nova', 'novas') : '...'} em 7 dias</small></div><div><p>Heróis salvos</p><b class="num">${n(tot?.herois)}</b><small>Servidor em ${cota}% do limite do dia</small></div>`);
}
const COL = [['n', 'Jogador'], ['l', 'Nível'], ['t', 'Fazendo agora'], ['z', 'Onde'], ['i', 'História', 1], ['em', 'Jogando há', 1]], val = (p, k) => k === 'n' ? nome(p).toLowerCase() : k === 'l' ? p.l : k === 't' ? ato(p)[1] : k === 'z' ? p.q?.z || '' : k === 'i' ? p.q?.i || 0 : -p.em;
function linha(p) {
  const [c, t, x] = ato(p), q = p.q || {}, gr = q.g?.length ? 'Em grupo com ' + esc(q.g.join(', ')) : p.gn > 1 ? `Em grupo de ${p.gn}` : '';
  return `<tr data-p="${esc(chave(p))}" tabindex="0"${sel === chave(p) ? ' class="sel"' : ''}><td><div class="quem">${cara(p.c, p.gen)}<div><b>${esc(nome(p))}</b><small>${p.sem ? 'Sem conta' : esc(p.ap)}, ${CLS[p.c] || ''}</small></div></div></td><td class="nv num">${p.l}</td><td class="faz"><span class="ato" style="--c:var(--${c})">${esc(t)}</span>${x || gr ? `<br><small>${x || gr}</small>` : ''}</td><td class="lugar">${esc(q.z || (p.s === 'c' ? 'Mundo aberto' : 'Em aventura'))}</td><td class="duas so">${q.k ? `<b>${esc(q.m)}</b><small>${q.i} de ${q.k} missões</small>` : '<small>Sem dados</small>'}</td><td class="duas so num"><b>${dura(agora() - p.em)}</b><small>${q.v ? `${q.d ? 'Celular' : 'PC'}, v${esc(q.v)}` : ''}</small></td></tr>`;
}
function lista() {
  const M = L.filter(p => !busca || [p.n, p.ap, p.q?.z, CLS[p.c]].some(s => String(s || '').toLowerCase().includes(busca))).sort((a, b) => { const x = val(a, ordem[0]), y = val(b, ordem[0]); return (x < y ? -1 : x > y ? 1 : 0) * -ordem[1] || a.em - b.em; }), d = document.activeElement?.dataset || {};
  const e = cheio('#lista', !L.length ? '<div class="vazio"><b>Ninguém jogando agora</b>Quando alguém entrar, aparece aqui na hora.</div>' : !M.length ? '<div class="vazio"><b>Nada encontrado</b>Tente outro nome ou lugar.</div>' : `<table><thead><tr>${COL.map(([k, n, so]) => `<th${so ? ' class="so"' : ''}${ordem[0] === k ? ` aria-sort="${ordem[1] > 0 ? 'descending' : 'ascending'}"` : ''}><button data-o="${k}">${n}${ordem[0] === k ? ordem[1] > 0 ? ' ↓' : ' ↑' : ''}</button></th>`).join('')}</tr></thead><tbody>${M.map(linha).join('')}</tbody></table>`);
  if (!e) return; e.querySelectorAll('[data-o]').forEach(b => { const o = b.dataset.o; b.onclick = () => { ordem = ordem[0] === o ? [o, -ordem[1]] : [o, ['n', 't', 'z'].includes(o) ? -1 : 1]; lista(); }; if (d.o === o) b.focus(); });
  e.querySelectorAll('[data-p]').forEach(r => { r.onclick = () => escolhe(r.dataset.p); r.onkeydown = v => { if (v.key === 'Enter') escolhe(r.dataset.p); }; if (d.p === r.dataset.p) r.focus({ preventScroll: true }); });
}
function escolhe(k) { sel = sel === k ? '' : k; const p = L.find(p => chave(p) === sel); if (p && p.x !== undefined) terra = p.x > 3000 ? 'kazemori' : 'lumiar'; lista(); mapa(); }
function mapa() {
  const e = $('#mapa'); if (!e) return; e.className = 'mapa ' + terra; const K = terra === 'kazemori', S = K ? 2400 : 720, noMapa = L.filter(p => p.x !== undefined), M = noMapa.filter(p => (p.x > 3000) === K), vis = new Set(), postos = [];
  app.querySelectorAll('[data-terra]').forEach(b => { const k = b.dataset.terra === 'kazemori', n = noMapa.filter(p => (p.x > 3000) === k).length; b.setAttribute('aria-pressed', b.dataset.terra === terra); b.textContent = (k ? 'Kazemori' : 'Lumiar') + (n ? ` (${n})` : ''); });
  for (const p of M) {
    let x = (p.x - (K ? 6000 : 0)) / S * 100 + 50, y = p.z / S * 100 + 50; const x0 = x, y0 = y; for (let i = 1; i < 60 && postos.some(q => Math.hypot(q[0] - x, q[1] - y) < 4.6); i++) { x = x0 + Math.cos(i * 2.4) * 1.5 * Math.sqrt(i); y = y0 + Math.sin(i * 2.4) * 1.5 * Math.sqrt(i); } // quem está junto fica lado a lado
    x = Math.max(3, Math.min(97, x)); y = Math.max(3, Math.min(94, y)); postos.push([x, y]); const k = chave(p); vis.add(k); let b = [...e.children].find(c => c.dataset.k === k);
    if (!b) { b = document.createElement('button'); b.dataset.k = k; b.appendChild(document.createElement('span')); e.appendChild(b); b.onclick = () => escolhe(k); }
    b.className = 'pino' + (sel === k ? ' sel' : ''); b.style.cssText = `left:${x}%;top:${y}%;--c:var(--${ato(p)[0]})`; const s = b.firstChild; s.textContent = nome(p); s.hidden = sel !== k && (M.length > 14 || M.some(q => q !== p && Math.hypot(q.x - p.x, q.z - p.z) < S * .07 && chave(q) < k)); b.setAttribute('aria-label', `${nome(p)}, nível ${p.l}`); b.dataset.dica = `${nome(p)}, ${CLS[p.c] || ''} nível ${p.l}. ${ato(p)[1]}`;
  }
  for (const c of [...e.children]) if (!vis.has(c.dataset.k)) c.remove(); const f = L.filter(p => p.x === undefined); $('#fora').textContent = f.length ? `Fora do mapa, em masmorra, esconderijo ou menu: ${f.map(nome).join(', ')}` : L.length ? '' : 'Os jogadores aparecem aqui com a posição ao vivo.';
}
function graf() {
  const k = agora() / 36e5 | 0, B = [];
  if (modo === '24') for (let h = k - 23; h <= k; h++) { const d = new Date(h * 36e5); B.push([h === k ? Math.max(H[h] || 0, L.length) : H[h] || 0, d.getHours() + 'h', h === k ? 'Nesta hora' : `Das ${d.getHours()}h às ${(d.getHours() + 1) % 24}h`]); }
  else for (let i = 13; i >= 0; i--) { const d = new Date(agora()); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i); const f = new Date(d); f.setDate(f.getDate() + 1); let m = i ? 0 : L.length; for (const [h, v] of Object.entries(H)) if (h * 36e5 >= d && h * 36e5 < f) m = Math.max(m, v); B.push([m, `${d.getDate()}/${d.getMonth() + 1}`, i ? d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }) : 'Hoje']); }
  const mx = Math.max(1, ...B.map(b => b[0])), passo = [1, 2, 5, 10, 20, 50].find(s => mx / s <= 4) || 100, teto = Math.ceil(mx / passo) * passo, salto = modo === '24' ? 3 : 1; app.querySelectorAll('[data-modo]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === modo));
  let g = ''; for (let v = passo; v <= teto; v += passo) g += `<u style="bottom:${v / teto * 88}%"><small class="num">${v}</small></u>`;
  cheio('#graf', `<div class="quadro">${g}<div class="barras" role="img" aria-label="${esc(B.map(b => `${b[2]}: ${b[0]}`).join('; '))}">${B.map((b, i) => `<i${i === B.length - 1 ? ' class="agora"' : ''} style="--h:${b[0] / teto * 88}%" data-dica="${esc(`${b[2]}: ${b[0] ? 'até ' + plural(b[0], 'pessoa', 'pessoas') : 'ninguém'}`)}"></i>`).join('')}</div></div><div class="eixo">${B.map((b, i) => `<small>${(B.length - 1 - i) % salto ? '' : b[1]}</small>`).join('')}</div>`);
}
function lefio() { cheio('#fio', fio.length ? fio.map(([t, n, x]) => `<li><small class="num">${hora(t)}</small><span><b>${esc(n)}</b> ${esc(x)}</span></li>`).join('') : '<li class="so1"><small>Nada ainda. Entradas, saídas, níveis e chefes aparecem aqui.</small></li>'); }
function classes() { if (!tot) return; const mx = Math.max(1, ...tot.classes.map(c => c.n)); cheio('#classes', tot.classes.length ? tot.classes.map(c => `<div data-dica="${esc(`${CLS[c.c] || c.c}: maior nível ${c.l}`)}">${esc(CLS[c.c] || c.c)}<span style="width:${c.n / mx * 100}%"></span><b class="num">${c.n}</b></div>`).join('') : '<small>Nenhum herói salvo ainda.</small>'); }
// ---------- convites do beta ----------
let cv = null;
const carta = c => ({ as: 'Seu convite para o beta de Yokaria Valley', tx: `Olá!\n\nSeu acesso ao beta de Yokaria Valley foi liberado.\n\nSeu código: ${c.cod}\n\n1. Abra ${JOGO}\n2. Crie a sua conta, ou entre na que você já tem\n3. Digite o código quando o jogo pedir\n\nO código vale para uma conta só. Não passe para outra pessoa.\n\nSe algo der errado, é só responder este e-mail.\n\nBoa aventura!\nYokaria Valley` });
const gmail = c => { const m = carta(c); return 'https://mail.google.com/mail/?' + new URLSearchParams({ authuser: REMETENTE, view: 'cm', fs: '1', to: c.email, su: m.as, body: m.tx }); };
async function pedeCv(acao, corpo = {}) { const er = $('.cv-e'); if (er) er.textContent = ''; try { cv = await chama(acao, { t: ses, ...corpo }); mostraCv(); return true; } catch (e) { if (e.s === 401) venceu('Sua sessão terminou. Entre de novo.'); else if (er) er.textContent = e.message; return false; } }
function ligaConvites() {
  const f = $('#cv-novo'); f.onsubmit = async e => { e.preventDefault(); const b = f.querySelector('button'); b.disabled = true; if (await pedeCv('liberar', { email: f.email.value })) f.reset(); b.disabled = false; };
  $('#cv-l').onclick = async e => {
    const b = e.target.closest('button[data-cv]'); if (!b) return; const c = cv.lista.find(x => x.id === b.dataset.id), a = b.dataset.cv; if (!c) return;
    if (a === 'copiar') { try { await navigator.clipboard.writeText(carta(c).tx); b.textContent = 'Copiado'; } catch { $('.cv-e').textContent = 'O navegador não deixou copiar. O código é ' + c.cod; } return; }
    if (a === 'recusar' && c.ap && !confirm(`Tirar o acesso de ${c.ap}? A conta e os heróis continuam guardados, mas a pessoa não joga sem outro código.`) || a === 'esquecer' && !confirm(`Apagar o pedido de ${c.email}? O e-mail sai da lista de vez.`)) return;
    b.disabled = true; if (!await pedeCv(a, { id: c.id })) b.disabled = false;
  }; cv = null; mostraCv(); pedeCv('convites');
}
function mostraCv() {
  if (!$('#cv-l')) return; if (!cv) return cheio('#cv-l', '<div class="vazio">Carregando os pedidos.</div>'); const esp = cv.lista.filter(c => c.est === 0).length, jog = cv.lista.filter(c => c.ap).length;
  $('#cv-n').textContent = `${esp} esperando, ${jog} jogando. ${cv.beta ? 'Conta nova precisa de código' : 'O jogo está aberto para todos'}`; const bt = (a, t, c) => `<button class="bt" data-cv="${a}" data-id="${esc(c.id)}">${t}</button>`;
  cheio('#cv-l', cv.lista.length ? `<table><thead><tr><th>E-mail</th><th>Situação</th><th>Código</th><th>O que fazer</th></tr></thead><tbody>${cv.lista.map(c => { const [cor, t, q] = c.est === 0 ? ['ouro', 'Esperando', c.em] : c.est === 2 ? ['off', 'Recusado', c.em] : c.ap ? ['ok', 'Jogando como ' + c.ap, c.uso] : ['calmo', 'Liberado, ainda não usou', c.lib];
    return `<tr><td>${esc(c.email)}</td><td><span class="ato" style="--c:var(--${cor})">${esc(t)}</span><small class="sub"> ${ha(agora() - q)}</small></td><td class="num"><code>${esc(c.cod)}</code></td><td><div class="cv-b">${c.est === 1 ? (c.ap ? bt('recusar', 'Tirar acesso', c) : `<a class="bt forte" href="${esc(gmail(c))}" target="_blank" rel="noopener noreferrer">Abrir o e-mail pronto</a>${bt('copiar', 'Copiar mensagem', c)}${bt('recusar', 'Cancelar', c)}`) : `<button class="bt forte" data-cv="liberar" data-id="${esc(c.id)}">Liberar</button>${c.est === 0 ? bt('recusar', 'Recusar', c) : bt('esquecer', 'Apagar pedido', c)}`}</div></td></tr>`; }).join('')}</tbody></table>` : '<div class="vazio"><b>Nenhum pedido ainda</b>Quem pedir convite no site aparece aqui.</div>');
}
function ultimos() { if (!tot) return; const on = new Map(L.map(p => [p.ap, p.n])); cheio('#ultimos', tot.ultimos.length ? `<table><thead><tr><th>Jogador</th><th>Nível</th><th class="so">Classe</th><th>Última vez</th></tr></thead><tbody>${tot.ultimos.map(u => `<tr><td><div class="quem">${cara(u.c, u.g)}<div><b>${esc(u.n)}</b><small>${esc(u.ap)}</small></div></div></td><td class="nv num">${u.l | 0}</td><td class="so">${esc(CLS[u.c] || '')}</td><td>${on.get(u.ap) === u.n ? '<span class="ato" style="--c:var(--ok)">Jogando</span>' : ha(agora() - u.em)}</td></tr>`).join('')}</tbody></table>` : '<div class="vazio">Nenhuma conta jogou ainda.</div>'); }
// explicação ao passar o mouse
addEventListener('pointerover', e => { const a = e.target.closest?.('[data-dica]'), d = $('#dica'); if (!a) { d.hidden = true; return; } d.textContent = a.dataset.dica; d.hidden = false; const r = a.getBoundingClientRect(), w = d.offsetWidth, cima = (a.closest('.barras') || a).getBoundingClientRect().top; d.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; d.style.top = Math.max(8, cima - d.offsetHeight - 8) + 'px'; });
ses ? abre() : porta();
