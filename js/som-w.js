// Esculpe os efeitos fora da linha principal, para o jogo nunca engasgar
import { esculpe } from './som.js'; onmessage = e => { const [k, i, tx] = e.data, [l, r, sr] = esculpe(k, i, tx); postMessage([k, i, l, r, sr], [l.buffer, r.buffer]); };
