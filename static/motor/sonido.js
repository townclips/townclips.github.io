// El sonido del video, igual que audio_tools/mix.py y vo_prep.py: voz con pausas cortas, efectos, musica suave y volumen parejo.
import { Azar } from './azar.js?v=3461a43450';
export const SR = 48000;
const db = x => 10 ** (x / 20), rms = (x, f = () => true) => { let s = 0, n = 0; for (const v of x) if (f(v)) { s += v * v; n++; } return 20 * Math.log10(Math.sqrt(s / Math.max(1, n)) + 1e-9); };
const pct = (a, p) => { const s = Float32Array.from(a).sort(), i = (s.length - 1) * p / 100, k = Math.floor(i); return s[k] + ((s[k + 1] ?? s[k]) - s[k]) * (i - k); };
const nivel = (x, hop) => { const n = Math.max(1, Math.floor(x.length / hop)), r = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0; for (let j = i * hop; j < (i + 1) * hop && j < x.length; j++) s += x[j] * x[j]; r[i] = 20 * Math.log10(Math.sqrt(s / hop) + 1e-6); } return r; };

// ---- voz: recorta silencios. Devuelve tambien donde queda cada instante
export function ordenar(x, pausa = .22) {
  const hop = SR / 100, l = nivel(x, hop), lim = pct(l, 95) - 38; let a = 0, b = l.length - 1; while (a < b && l[a] <= lim) a++; while (b > a && l[b] <= lim) b--;
  const ini = Math.max(0, a * hop - 480), fin = Math.min(x.length, (b + 1) * hop + 1440), tramos = []; let pos = ini, s0 = -1;
  for (let i = a; i <= b + 1; i++) { const q = i <= b && l[i] < lim; if (q && s0 < 0) s0 = i; if (!q && s0 >= 0) { const qs = s0 * hop, qe = i * hop; s0 = -1; if ((qe - qs) / SR > pausa + .03) { const k = Math.floor(pausa * SR / 2); tramos.push([pos, qs + k]); pos = qe - k; } } }
  tramos.push([pos, fin]); const y = new Float32Array(tramos.reduce((s, [p, q]) => s + q - p, 0)), mapa = []; let o = 0;
  for (const [p, q] of tramos) { y.set(x.subarray(p, q), o); mapa.push([p, q, o]); o += q - p; if (q !== fin) for (let i = 0; i < 192; i++) y[o - 1 - i] *= i / 191; }
  return { x: y, t: s => { const v = s * SR; for (const [p, q, d] of mapa) { if (v < p) return d / SR; if (v <= q) return (d + v - p) / SR; } return y.length / SR; } };
}
// acelera sin cambiar el tono (WSOLA)
export function acelerar(x, v) {
  if (v < 1.005) return x; const W = 1440, H = W / 2, B = 480, n = Math.floor(x.length / v), y = new Float32Array(n + W), win = Float32Array.from({ length: W }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / W)); let prev = -1;
  for (let o = 0; o < n; o += H) { const c = Math.round(o * v); let mejor = c;
    if (prev >= 0) { let m = -Infinity; for (let d = -B; d <= B; d += 4) { const p = c + d; if (p < 0 || p + H >= x.length) continue; let s = 0, e = 1e-6; for (let i = 0; i < H; i += 4) { const q = x[p + i]; s += q * (x[prev + H + i] || 0); e += q * q; } s /= Math.sqrt(e); if (s > m) { m = s; mejor = p; } } }
    for (let i = 0; i < W && mejor + i < x.length; i++) y[o + i] += x[mejor + i] * (o === 0 && i < H ? 1 : win[i]); prev = mejor; }
  return y.subarray(0, n);
}
const letras = s => s.toLowerCase().normalize('NFD').replace(/[^\p{L}\p{N}]/gu, '');
// marcas de la voz [{ t, d, texto }] -> [inicio, fin] de cada palabra del guion
export function palabras(guion, marcas) {
  const toks = guion.split(/\s+/).filter(Boolean), T = toks.map(() => null); let k = 0, resto = letras(toks[0] || '');
  const pon = (i, m) => { T[i] = T[i] ? [T[i][0], m.t + m.d] : [m.t, m.t + m.d]; };
  for (const m of marcas) { let q = letras(m.texto); if (!q) continue;
    for (let j = k; j < Math.min(toks.length, k + 6); j++) { const w = j === k ? resto : letras(toks[j]); if (w && (w.startsWith(q) || q.startsWith(w))) {
      k = j; let r = w; while (q && k < toks.length) { pon(k, m); if (r.length > q.length) { resto = r.slice(q.length); q = ''; } else { q = q.slice(r.length); k++; resto = r = letras(toks[k] || ''); if (q && r && !r.startsWith(q) && !q.startsWith(r)) q = ''; } } break; } } }
  return { toks, T };
}
export function rellenar({ toks, T }, dur) {
  for (let i = 0; i < T.length; i++) if (!T[i]) { let j = i; while (j < T.length && !T[j]) j++; const a = i ? T[i - 1][1] : 0, b = j < T.length ? Math.max(a, T[j][0]) : Math.max(a, dur), L = toks.slice(i, j).map(w => w.length + 1), S = L.reduce((x, y) => x + y, 0); let p = a; for (let k = i; k < j; k++) { const q = p + (b - a) * L[k - i] / S; T[k] = [p, q]; p = q; } }
  return T;
}
// audio crudo + marcas -> voz lista y timings.json
export function prepararVoz(crudo, marcas, guion, meta) {
  const o = ordenar(crudo), v = Math.min(1.25, Math.max(1, o.x.length / SR / meta)), x = acelerar(o.x, v), dur = x.length / SR, r3 = n => Math.round(n * 1000) / 1000;
  const p = palabras(guion, marcas), faltan = p.T.filter(t => !t).length; p.T = p.T.map(t => t && [o.t(t[0]) / v, o.t(t[1]) / v]);
  return { x, faltan, timings: { words: p.toks, times: rellenar(p, dur).map(t => t.map(r3)), duration: r3(dur) } };
}

// ---- sonidos hechos con cuentas, como en mix.py
const N = d => Math.floor(d * SR), gen = (d, f) => { const r = new Float32Array(N(d)); for (let i = 0; i < r.length; i++) r[i] = f(i / SR, i); return r; };
const env = (t, d, a) => Math.min(1, t / a) * Math.exp(-t / (d / 4)), tono = (f, d, a, h) => gen(d, t => { let s = 0; h.forEach((v, i) => s += v * Math.sin(2 * Math.PI * f * (i + 1) * t)); return s * env(t, d, a); });
const barrido = (d, f, g) => { let p = 0; return gen(d, t => { p += f(t) / SR; return Math.sin(2 * Math.PI * p) * g(t); }); }, onda = d => t => Math.sin(Math.PI * t / d);
const suma = (d, l) => { const r = new Float32Array(N(d)); for (const [x, t, g] of l) { const o = Math.floor(t * SR); for (let i = 0; i < x.length && o + i < r.length; i++) r[o + i] += x[i] * g; } return r; };
const hechos = {
  sparkle: () => suma(.7, [1568, 1976, 2349, 3136, 3951].map((f, i) => [tono(f, .5, .002, [1, .2]), i * .045, .5])), ding: () => tono(1760, .7, .002, [1, .4, .15]), boing: () => barrido(.38, t => 180 + 240 * Math.abs(Math.sin(2 * Math.PI * 7 * t)), t => env(t, .38, .004)),
  sad: () => suma(.78, [[tono(392, .28, .01, [1, .5]), 0, .6], [tono(311, .5, .01, [1, .5]), .28, .6]]), rise: () => barrido(.5, t => 300 + 900 * (t / .5) ** 2, onda(.5)), fall: () => barrido(.5, t => 1100 - 1600 * t, onda(.5)),
};
export function musica(dur) {
  const out = new Float32Array(N(dur)), paso = 60 / 112, C = [[261.6, 329.6, 392], [196, 246.9, 293.7], [220, 261.6, 329.6], [174.6, 220, 261.6]], R = new Azar(7), memo = {};
  const pon = (x, t, g) => { const o = Math.floor(t * SR); for (let i = 0; i < x.length && o + i < out.length; i++) out[o + i] += x[i] * g; }, nota = (f, d, a, h) => memo[f + ' ' + d] ??= tono(f, d, a, h);
  const roce = gen(.05, t => { const x = (R.random() + R.random() + R.random() - 1.5) * 1.2; return x * env(t, .05, .002); });
  for (let b = 0; b * paso < dur; b++) { const c = C[Math.floor(b / 4) % 4], s = b % 4; pon(nota(c[0] / 2, .4, .004, [1, .5, .2]), b * paso, .5); pon(nota(c[[0, 2, 1, 2][s]] * 2, .3, .002, [1, .25]), b * paso, .35); pon(nota(c[[1, 0, 2, 1][s]] * 2, .25, .002, [1, .25]), (b + .5) * paso, .28); for (const k of [0, .5]) pon(roce, (b + k) * paso, .05); }
  return out;
}
const ALIAS = { thud: 'hit_soft', pop: 'ui_pop', tick: 'ui_toggle' };
export const variantes = (nombre, lista) => { nombre = ALIAS[nombre] || nombre; const v = lista.filter(n => n.startsWith(nombre + '_') && /^\d/.test(n.slice(nombre.length + 1))).sort(); return v.length ? v : lista.includes(nombre) ? [nombre] : []; };
export const cual = (nombre, t, lista) => { const v = variantes(nombre, lista); return v.length ? v[Math.floor(t * 1000 + 7) % v.length] : null; };

// filtro para medir el volumen como se oye (ITU BS.1770)
const biq = (x, [b0, b1, b2, a1, a2]) => { const y = new Float32Array(x.length); let p = 0, q = 0, r = 0, s = 0; for (let i = 0; i < x.length; i++) { const v = x[i], w = b0 * v + b1 * p + b2 * q - a1 * r - a2 * s; q = p; p = v; s = r; r = w; y[i] = w; } return y; };
export function sonoridad(x) {                               // LUFS de un sonido igual en los dos lados
  const k = biq(biq(x, [1.53512485958697, -2.69169618940638, 1.19839281085285, -1.69065929318241, .73248077421585]), [1, -2, 1, -1.99004745483398, .99007225036621]), H = SR / 10, e = []; for (let i = 0; i + 4 * H <= k.length; i += H) { let s = 0; for (let j = i; j < i + 4 * H; j++) s += k[j] * k[j]; e.push(2 * s / (4 * H)); }
  const L = v => -.691 + 10 * Math.log10(v + 1e-12), m = l => l.reduce((a, b) => a + b, 0) / Math.max(1, l.length), f = e.filter(v => L(v) > -70), g = L(m(f)) - 10; return L(m(f.filter(v => L(v) > g)));
}
// eventos: [t, nombre, fuerza, largo]; muestra(nombre, t) -> Float32Array o null
export function mezclar(voz, eventos, muestra, dur, bajoVoz = 22) {
  const n = N(dur), out = new Float32Array(n), vr = rms(voz, v => Math.abs(v) > .01), K = db(vr + 5) / .9, W = N(.12), e = new Float32Array(n); out.set(voz.subarray(0, n));
  let s = 0, max = 0; const h = W >> 1; for (let i = 0; i < n + h; i++) { s += Math.abs(voz[i] || 0) - Math.abs(voz[i - W] || 0); if (i >= h) { e[i - h] = s / W; if (e[i - h] > max) max = e[i - h]; } }
  const m = musica(dur), g = db(vr - bajoVoz - rms(m)); for (let i = 0; i < n; i++) out[i] += m[i] * g * (1 - .45 * Math.min(1, Math.max(0, e[i] / (max * .25 + 1e-9))));
  for (const [t, nombre, f, largo] of eventos) { let x = muestra(nombre, t); if (!x) { if (!hechos[nombre]) continue; x = hechos[nombre](); let p = 1e-9; for (const v of x) p = Math.max(p, Math.abs(v)); x = x.map(v => v / p * .9); }
    const L = largo && largo * SR < x.length ? Math.floor(largo * SR) : x.length, fd = L < x.length ? Math.min(L >> 1, SR / 4) : 0, o = Math.floor(Math.max(0, t) * SR); for (let i = 0; i < L && o + i < n; i++) out[o + i] += x[i] * f * K * (i > L - fd ? (L - 1 - i) / fd : 1); }
  const fin = N(.05); for (let i = 0; i < fin && i < n; i++) out[n - 1 - i] *= i / fin;
  // compresor suave, volumen a -14 LUFS y tope a -1 dB
  let c = 0; const at = Math.exp(-1 / (.005 * SR)), re = Math.exp(-1 / (.08 * SR)); for (let i = 0; i < n; i++) { const v = Math.abs(out[i] * .8); c = v > c ? at * c + (1 - at) * v : re * c + (1 - re) * v; const d = 20 * Math.log10(c + 1e-9) + 18; out[i] *= .8 * (d > 0 ? db(-d * 2 / 3) : 1); }
  for (let r = 0; r < 3; r++) { const q = db(-14 - sonoridad(out)); for (let i = 0; i < n; i++) out[i] *= q; tope(out, db(-1.2)); if (Math.abs(q - 1) < .01) break; }
  return out;
}
function tope(x, T) {                                         // baja solo los picos, mirando 5 ms adelante
  const A = 240, g = new Float32Array(x.length + A).fill(1); for (let i = 0; i < x.length; i++) { const v = Math.abs(x[i]); if (v > T) { const q = T / v; for (let j = Math.max(0, i - A); j <= i; j++) if (g[j] > q) g[j] = q; } }
  let s = 1; const re = 1 - Math.exp(-1 / (.05 * SR)); let ac = A; const cola = []; for (let i = 0; i < x.length; i++) { s = Math.min(g[i], s + (1 - s) * re); cola.push(s); ac += s; if (cola.length > A) ac -= cola[cola.length - A - 1]; else ac -= 1; x[i] = Math.max(-T, Math.min(T, x[i] * ac / A)); }
}
