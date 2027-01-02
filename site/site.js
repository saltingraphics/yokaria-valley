// Página inicial do site. O jogo em si fica em jogar.html
import { T, CLASSES } from './linguas.js'; import { chama } from '../js/nuvem.js';
// Convite do servidor do Discord. Enquanto estiver vazio, os botões do Discord não aparecem
const DISCORD = 'https://discord.gg/HkdswyjEA5';
// Quem instalou o site como aplicativo quer o jogo, não a apresentação
if (matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone) location.replace('jogar.html');
const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)], el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
const ler = k => { try { return localStorage.getItem(k); } catch { return null; } }, por = (k, v) => { try { localStorage.setItem(k, v); } catch { } };

// Vídeos: só baixam quando chegam perto da tela e param quando saem dela. Quem pede menos movimento ou economia de dados vê a foto
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, visto = new Set();
const toca = v => { if (quieto) return; if (!v.getAttribute('src') && v.dataset.src) v.src = v.dataset.src; v.play?.().catch(() => { }); };
const olho = new IntersectionObserver(L => { for (const o of L) { if (o.isIntersecting) { visto.add(o.target); toca(o.target); } else { visto.delete(o.target); o.target.pause(); } } }, { rootMargin: '120px' });
$$('video').forEach(v => { v.muted = true; olho.observe(v); });

// Classes
const lista = $('.lista'), filme = $('.palco video'), ficha = $('.ficha'), B = []; let qual = 0, lg = 'pt';
function escolhe(n, foca) {
  const c = CLASSES[n], t = c[lg]; qual = n; B.forEach((b, i) => { b.setAttribute('aria-selected', i === n); b.tabIndex = i === n ? 0 : -1; });
  $('.classes').style.setProperty('--c', c.cor); $('#palco').setAttribute('aria-labelledby', 'c' + n); ficha.querySelector('h3').textContent = t[0]; ficha.querySelector('.papel').textContent = t[1]; ficha.querySelector('p').textContent = t[2]; ficha.querySelector('a').textContent = T[lg].jogarDe.replace('#', t[0]);
  const s = `site/c-${c.k}.mp4`; if (filme.dataset.src !== s) { filme.poster = s.replace('.mp4', '.webp'); filme.dataset.src = s; filme.removeAttribute('src'); filme.load(); if (visto.has(filme)) toca(filme); }
  if (foca) { B[n].focus({ preventScroll: true }); lista.scrollTo({ left: B[n].offsetLeft - lista.clientWidth / 2 + B[n].clientWidth / 2, behavior: quieto ? 'auto' : 'smooth' }); }
}
CLASSES.forEach((c, i) => { const b = el('button'), m = el('img'), s = el('span'); b.type = 'button'; b.id = 'c' + i; b.role = 'tab'; b.setAttribute('aria-controls', 'palco'); b.style.setProperty('--c', c.cor); m.src = `site/${c.k}.webp`; m.width = 860; m.height = 920; m.alt = ''; m.loading = 'lazy'; b.append(m, s); if (c.nova) b.append(el('em')); b.onclick = () => escolhe(i, 1); B.push(b); lista.append(b); });
lista.onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); escolhe((qual + d + CLASSES.length) % CLASSES.length, 1); };

// Idiomas: o português é o que está escrito na página
for (const e of $$('[data-t]')) T.pt[e.dataset.t] ??= e.textContent;
const datas = []; const dia = d => new Date(d + 'T12:00:00').toLocaleDateString({ pt: 'pt-BR', en: 'en-US', es: 'es' }[lg], { day: 'numeric', month: 'long' });
function fala(l, guarda) {
  lg = l; document.documentElement.lang = l === 'pt' ? 'pt-BR' : l; for (const e of $$('[data-t]')) e.textContent = T[l][e.dataset.t] || ''; for (const b of $$('.lingua button')) b.setAttribute('aria-pressed', b.dataset.l === l);
  B.forEach((b, i) => { b.querySelector('span').textContent = CLASSES[i][l][0]; const n = b.querySelector('em'); if (n) n.textContent = T[l].nova; }); $('.soPt').hidden = $('.soPt2').hidden = l === 'pt'; datas.forEach(([t, d]) => { t.textContent = dia(d); }); escolhe(qual); if (guarda) por('yokaria.lingua', l);
}
for (const b of $$('.lingua button')) b.onclick = () => fala(b.dataset.l, 1);
const quer = ler('yokaria.lingua') || (navigator.language || 'pt').slice(0, 2); fala(['pt', 'es'].includes(quer) ? quer : 'en');

// Pedido de convite para o beta: vai para a lista que o dono vê no painel
{
  const f = $('#convite'), n = $('#cvDiz'), b = f.querySelector('button'), diz = (k, tom) => { n.dataset.t = k; n.textContent = T[lg][k]; n.className = 'nota ' + (tom || ''); };
  f.onsubmit = async e => {
    e.preventDefault(); const m = f.elements.email; if (!m.value.trim() || !m.checkValidity()) { diz('cvRuim', 'ruim'); m.setAttribute('aria-invalid', 'true'); return m.focus(); } m.removeAttribute('aria-invalid'); b.disabled = true; diz('cvIndo');
    try { await chama('convidar', { email: m.value.trim(), site: f.elements.site.value }); f.classList.add('foi'); diz('cvOk', 'bom'); } catch (x) { b.disabled = false; if (x.s === 400) diz('cvRuim', 'ruim'); else diz('cvErro', 'ruim'); }
  };
}
// O botão pequeno de jogar aparece no topo quando o grande sai da tela
new IntersectionObserver(([o]) => document.body.classList.toggle('desceu', !o.isIntersecting)).observe($('.abre .vai'));
if (DISCORD) for (const a of $$('.discord')) { a.href = DISCORD; a.hidden = false; }
// Novidades: a mesma lista que o jogo mostra ao abrir
fetch('novidades.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(o => { for (const q of o.lista.slice(0, 3)) { const a = el('article'), t = el('time', dia(q.dia)); a.lang = 'pt-BR'; t.dateTime = q.dia; datas.push([t, q.dia]); a.append(t, el('h3', q.titulo), el('p', q.itens[0])); $('.diario').append(a); } }).catch(() => $('.novas').remove());
// O botão de baixar aponta para o launcher mais novo
fetch('launcher.json', { cache: 'no-cache' }).then(r => r.json()).then(o => { if (/^https:\/\/github\.com\/saltingraphics\/lumiar-app\/releases\/download\//.test(o.win?.url)) for (const a of $$('.win')) a.href = o.win.url; }).catch(() => { });
if (!/Windows/.test(navigator.userAgent)) for (const a of $$('.win')) a.hidden = true;
$('a[href="#novidades"]')?.addEventListener('click', () => { const d = $('#novidades'); if (d) d.open = true; });
