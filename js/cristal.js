// Cristal do Véu: depois do nível máximo, o XP continua e sobe o cristal, que aparece ao lado do número. É só enfeite: não muda atributo nenhum.
import { CAP, need } from './data.js';
export const CRMAX = 9999, needC = n => Math.min(9e5, Math.round(need(CAP) * (1 + n * .05)));
// A cor muda nos marcos, para dar para ver de longe quem já foi fundo
const CORES = [[100, '#fff3c4', '#ff9ae0', '#7c5cff', 'Prismático'], [75, '#ffe0e6', '#ff5b7f', '#a3123f', 'Rubi'], [50, '#fff2c0', '#ffc53d', '#b86a00', 'Âmbar'], [25, '#f0dcff', '#b57bff', '#5a24b8', 'Ametista'], [10, '#d8ffe9', '#3fe0a0', '#0b7d5c', 'Esmeralda'], [0, '#e0fbff', '#52d6ff', '#1463c4', 'Safira']];
export const corC = n => CORES.find(c => n >= c[0]), falta = v => v.lv >= CAP ? Math.min(1, v.xp / needC(v.cr || 0)) : 0;
export const gemaS = n => { const [, a, b, c] = corC(n); return `<svg class="cvz-s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8 20.5 9 12 23.200 3.500 9z" fill="#0b1226"/><path d="M12 2.600 7.800 9H4.900z" fill="${a}"/><path d="M12 2.600 16.200 9h2.900z" fill="${b}"/><path d="M12 2.600 7.800 9h8.400z" fill="#fff" opacity=".94"/><path d="M4.900 9h2.900L12 21z" fill="${b}"/><path d="M7.800 9h8.400L12 21z" fill="${a}"/><path d="M12 9h4.200L12 21z" fill="${b}" opacity=".7"/><path d="M19.100 9h-2.900L12 21z" fill="${c}"/><path class="cvz-b" d="M18.500 1.500c.3 1.900 1.200 2.800 3 3.100-1.800.3-2.700 1.200-3 3.100-.3-1.900-1.200-2.800-3-3.100 1.800-.3 2.700-1.200 3-3.100z" fill="#fff"/></svg>`; };
// "100" vira "100 ◆7"
export const selo = n => n > 0 ? `<span class="cvz" title="Cristal ${corC(n)[4]}, nível ${n}" aria-label="cristal nível ${n}" style="--c:${corC(n)[2]}">${gemaS(n)}<b>${n}</b></span>` : '';
