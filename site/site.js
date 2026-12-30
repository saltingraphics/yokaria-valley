// Página inicial do site. O jogo em si fica em jogar.html
import '../js/letras.js';
// Quem instalou o site como aplicativo quer o jogo, não a apresentação
if (matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone) location.replace('jogar.html');
const $ = q => document.querySelector(q), el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
const C = [
  ['warrior', 'Warrior', 'Linha de frente', '#ffcf6b', 'Protege o grupo com luz e abre caminho a golpes. Luta de lâmina, com cortes largos, ou de adagas, rápido e colado no alvo.'],
  ['arqueiro', 'Arqueiro', 'Caça de longe', '#7df0b4', 'Rápido e preciso. Controla o campo de longe com vento, espinhos e uma chuva de flechas.'],
  ['mago', 'Mago', 'Gelo, fogo e raio', '#b79bff', 'Combina os elementos para causar reações em área. Também pode trocar a magia de longe pelo cajado de guerra.'],
  ['necromante', 'Necromante', 'Comanda os mortos', '#b6f26a', 'Luta com um exército. Levanta os monstros que já venceu e lança almas pelo cajado de caveira.'],
  ['pistoleiro', 'Pistoleiro', 'Pólvora e estilo', '#ffa05c', 'Pistolas, rifles, escopetas e snipers, cada uma com o seu jeito de atirar.'],
  ['engenheiro', 'Engenheiro', 'Máquinas a vapor', '#5fd3c4', 'Bate de perto com uma chave de cano e deixa as máquinas fazerem o resto. Quanto mais martela, mais elas esquentam.'],
  ['bardo', 'Bardo', 'Música que cura', '#ff9ed8', 'O curandeiro do grupo. Com cinco instrumentos, fere, cura e apressa os amigos.'],
];
const lista = $('.lista'), porta = $('.porta'), nome = $('.palco h3'), diz = $('.palco p'), palco = $('.palco'), B = [], I = [];
const poe = i => { if (I[i]) return I[i]; const m = el('img'); m.src = `site/${C[i][0]}.webp`; m.width = 860; m.height = 920; m.alt = `${C[i][1]} com armadura lendária`; m.decoding = 'async'; porta.append(m); return I[i] = m; };
function escolhe(n, foca) {
  const m = poe(n); B.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; }); palco.style.setProperty('--c', C[n][3]); palco.setAttribute('aria-labelledby', 'c' + n); nome.textContent = C[n][1]; diz.textContent = C[n][4];
  const mostra = () => { if (B[n].tabIndex) return; I.forEach(x => x && x.classList.toggle('on', x === m)); }; m.complete ? mostra() : m.addEventListener('load', mostra, { once: true });
  if (foca) { B[n].focus({ preventScroll: true }); lista.scrollTo({ left: B[n].offsetLeft - 20, behavior: 'smooth' }); } poe((n + 1) % C.length);
}
C.forEach(([, n, s, c], i) => { const b = el('button'); b.type = 'button'; b.id = 'c' + i; b.role = 'tab'; b.setAttribute('aria-controls', 'palco'); b.style.setProperty('--c', c); b.append(el('b', n), el('span', s)); b.onclick = () => escolhe(i, 1); B.push(b); lista.append(b); });
lista.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); escolhe((B.indexOf(document.activeElement) + d + C.length) % C.length, 1); };
escolhe(0);
// Novidades: a mesma lista que o jogo mostra ao abrir
const diario = $('.diario'), dia = d => new Date(d + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
fetch('novidades.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(o => { for (const q of o.lista.slice(0, 3)) { const a = el('article'), h = el('header'), t = el('time', dia(q.dia)), u = el('ul'); t.dateTime = q.dia; h.append(el('h3', q.titulo), t); for (const x of q.itens.slice(0, 5)) u.append(el('li', x)); a.append(h, u); diario.append(a); } }).catch(() => $('.novas').remove());
// O botão de baixar aponta para o launcher mais novo
fetch('launcher.json', { cache: 'no-cache' }).then(r => r.json()).then(o => { if (/^https:\/\/github\.com\/saltingraphics\/lumiar-app\/releases\/download\//.test(o.win?.url)) for (const a of document.querySelectorAll('.win')) a.href = o.win.url; }).catch(() => { });
if (!/Windows/.test(navigator.userAgent)) for (const a of document.querySelectorAll('.win')) a.hidden = true;
