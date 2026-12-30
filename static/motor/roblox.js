// Lee los archivos de Roblox: modelos (.rbxm y .rbxmx) y mallas (.mesh 1 a 7). Hace lo mismo que rbx/rbxm.py, rbx/mesh.py
// y rbx/draco.py. No usa nada de la página, así que también sirve fuera del navegador.

const txt = new TextDecoder(), vista = u8 => new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
const latin = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return s; };
const empieza = (u8, s) => [...s].every((c, i) => u8[i] === c.charCodeAt(0));

// ---------------------------------------------------------------- modelos
export class Pieza {
  constructor(clase) { this.clase = clase; this.props = {}; this.hijos = []; }
  get nombre() { return this.props.Name ?? this.clase; }
  *todos() { for (const h of this.hijos) { yield h; yield* h.todos(); } }
  busca(clase, nombre) { for (const d of this.todos()) if ((!clase || d.clase === clase) && (!nombre || d.nombre === nombre)) return d; return null; }
}

function lz4(s, largo) {
  const d = new Uint8Array(largo); let i = 0, o = 0;
  while (i < s.length) {
    const t = s[i++]; let n = t >> 4, b; if (n === 15) do { b = s[i++]; n += b; } while (b === 255);
    if (o + n > largo || i + n > s.length) throw new Error('lz4 cortado');
    d.set(s.subarray(i, i + n), o); i += n; o += n; if (i >= s.length) break;
    const atras = s[i] | s[i + 1] << 8; i += 2; n = t & 15; if (n === 15) do { b = s[i++]; n += b; } while (b === 255);
    n += 4; if (!atras || atras > o || o + n > largo) throw new Error('lz4 roto'); for (let k = 0; k < n; k++, o++) d[o] = d[o - atras];
  }
  if (o !== largo) throw new Error('lz4 incompleto'); return d;
}

const ROT = { 2: [0, 0, 0], 3: [90, 0, 0], 5: [0, 180, 180], 6: [-90, 0, 0], 7: [0, 180, 90], 9: [0, 90, 90], 10: [0, 0, 90], 12: [0, -90, 90], 13: [-90, -90, 0], 14: [0, -90, 0], 16: [90, -90, 0], 17: [0, 90, 180], 20: [0, 180, 0], 21: [-90, -180, 0], 23: [0, 0, 180], 24: [90, 180, 0], 25: [0, 0, -90], 27: [0, -90, -90], 28: [0, -180, -90], 30: [0, 90, -90], 31: [90, 90, 0], 32: [0, 90, 0], 34: [-90, 90, 0], 35: [0, -90, 180] };
export const por = (a, b) => { const r = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) r.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return r; };
export const giros = (x, y, z) => { const [a, b, c] = [x, y, z].map(v => v * Math.PI / 180), s = Math.sin, k = Math.cos;
  return [[1, 0, 0, 0, k(a), -s(a), 0, s(a), k(a)], [k(b), 0, s(b), 0, 1, 0, -s(b), 0, k(b)], [k(c), -s(c), 0, s(c), k(c), 0, 0, 0, 1]]; };
const giro24 = id => { const [x, y, z] = giros(...(ROT[id] || [0, 0, 0])); return por(por(x, y), z).map(Math.round); };

class Lector {
  constructor(u8) { this.b = u8; this.v = vista(u8); this.p = 0; }
  u8() { return this.b[this.p++]; }
  i32() { const v = this.v.getInt32(this.p, true); this.p += 4; return v; }
  bytes() { const n = this.i32(); if (n < 0 || this.p + n > this.b.length) throw new Error('texto cortado'); const s = this.b.subarray(this.p, this.p + n); this.p += n; return s; }
  texto() { return txt.decode(this.bytes()); }
  mezclados(n) { const a = new Uint32Array(n), b = this.b, p = this.p; if (p + n * 4 > b.length) throw new Error('lista cortada'); for (let i = 0; i < n; i++) a[i] = b[p + i] << 24 | b[p + n + i] << 16 | b[p + 2 * n + i] << 8 | b[p + 3 * n + i]; this.p += n * 4; return a; }
  enteros(n) { return Array.from(this.mezclados(n), u => (u >>> 1) ^ -(u & 1)); }
  refs(n) { let s = 0; return this.enteros(n).map(v => s += v); }
  floats(n) { const u = this.mezclados(n); for (let i = 0; i < n; i++) u[i] = u[i] >>> 1 | (u[i] & 1) << 31; return new Float32Array(u.buffer); }
}
const filas = (n, ...c) => Array.from({ length: n }, (_, i) => c.map(a => a[i]));
function valores(r, t, n) {
  const f = () => r.floats(n);
  if (t === 1) return Array.from({ length: n }, () => r.texto());
  if (t === 2) return Array.from({ length: n }, () => !!r.u8());
  if (t === 3) return r.enteros(n);
  if (t === 4) return [...f()];
  if (t === 0x0B || t === 0x12) return [...r.mezclados(n)];
  if (t === 0x0C || t === 0x0E) return filas(n, f(), f(), f());
  if (t === 0x0D) return filas(n, f(), f());
  if (t === 0x10) { const g = []; for (let i = 0; i < n; i++) { const id = r.u8(); if (id) g.push(giro24(id)); else { g.push(Array.from({ length: 9 }, (_, k) => r.v.getFloat32(r.p + k * 4, true))); r.p += 36; } } return filas(n, f(), f(), f()).map((p, i) => [p, g[i]]); }
  if (t === 0x1A) { const c = [0, 1, 2].map(k => r.b.subarray(r.p + k * n, r.p + (k + 1) * n)); r.p += 3 * n; return filas(n, ...c).map(q => q.map(v => v / 255)); }
  if (t === 0x22) { const k = r.enteros(n), m = r.i32(), u = Array.from({ length: m }, () => r.texto()); let j = 0; return k.map(x => x === 1 && j < m ? u[j++] : ''); }
}
function binario(b) {
  const r = new Lector(b), clases = new Map(), todas = new Map(); let padres = []; r.p = 32;
  while (r.p + 16 <= b.length) {
    const n = latin(b.subarray(r.p, r.p + 4)); r.p += 4; const chico = r.i32(), largo = r.i32(); r.p += 4;
    if (largo < 0 || largo > 64e6) throw new Error('modelo raro');
    const crudo = b.subarray(r.p, r.p += chico || largo);
    if (chico && crudo[0] === 0x28 && crudo[1] === 0xB5 && crudo[2] === 0x2F && crudo[3] === 0xFD) throw new Error('modelo con zstd');
    if (n === 'END\0') break; if (!['INST', 'PROP', 'PRNT'].includes(n)) continue;
    const c = new Lector(chico ? lz4(crudo, largo) : crudo);
    if (n === 'INST') { const id = c.i32(), clase = c.texto(); c.u8(); const ids = c.refs(c.i32()); clases.set(id, ids); for (const i of ids) todas.set(i, new Pieza(clase)); }
    else if (n === 'PROP') { const ids = clases.get(c.i32()), k = c.texto(), t = c.u8(); try { valores(c, t, ids.length)?.forEach((v, i) => { todas.get(ids[i]).props[k] = v; }); } catch { /* una propiedad que no sirve para la ropa */ } }
    else { c.u8(); const m = c.i32(), h = c.refs(m), p = c.refs(m); padres = h.map((x, i) => [x, p[i]]); }
  }
  const raices = []; for (const [h, p] of padres) if (todas.has(p)) todas.get(p).hijos.push(todas.get(h)); else raices.push(todas.get(h)); return raices;
}

// XML chico: alcanza para los .rbxmx de Roblox
const SIGNOS = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
const limpio = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (t, e) => e[0] === '#' ? String.fromCodePoint(/x/i.test(e[1]) ? parseInt(e.slice(2), 16) : +e.slice(1)) : SIGNOS[e] ?? t);
function xml(s) {
  const raiz = { n: '', a: {}, h: [], t: '' }, pila = [raiz];
  for (const m of s.matchAll(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[([\s\S]*?)\]\]>|<\/([\w:.-]+)\s*>|<([\w:.-]+)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g)) {
    const ya = pila[pila.length - 1];
    if (m[1] !== undefined) ya.t += m[1]; else if (m[2]) { if (pila.length > 1) pila.pop(); }
    else if (m[3]) { const e = { n: m[3], a: {}, h: [], t: '' }; for (const q of m[4].matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) e.a[q[1]] = limpio(q[2] ?? q[3]); ya.h.push(e); if (!m[5]) pila.push(e); }
    else if (m[6]) ya.t += limpio(m[6]);
  }
  return raiz;
}
function deXml(e) {
  const p = new Pieza(e.a.class);
  for (const q of e.h.find(h => h.n === 'Properties')?.h || []) {
    const v = Object.fromEntries(q.h.map(c => [c.n, +c.t])), t = q.n;
    const x = /string$/i.test(t) ? q.t : t === 'Content' ? q.h.find(c => c.n === 'url')?.t ?? q.t.trim() : t === 'bool' ? q.t.trim() === 'true' : /^(int|token|int64|float|double)$/.test(t) ? +q.t || 0
      : /^(Vector3|Color3)$/.test(t) && q.h.length ? q.h.map(c => +c.t) : t === 'CoordinateFrame' ? [[v.X, v.Y, v.Z], ['R00', 'R01', 'R02', 'R10', 'R11', 'R12', 'R20', 'R21', 'R22'].map(k => v[k])] : undefined;
    if (x !== undefined) p.props[q.a.name] = x;
  }
  p.hijos = e.h.filter(h => h.n === 'Item').map(deXml); return p;
}
// -> lista de piezas de arriba de todo
export function modelo(u8) {
  if (empieza(u8, '<roblox!')) return binario(u8);
  const r = xml(txt.decode(u8)).h.find(e => e.n === 'roblox'); if (!r) throw new Error('no es un modelo de Roblox');
  return r.h.filter(e => e.n === 'Item').map(deXml);
}
export const numero = ref => { const m = /(\d{4,})/.exec(String(ref ?? '')); return m ? m[1] : null; };
// los archivos que una prenda necesita además de su modelo
const CLAVES = ['MeshId', 'TextureId', 'TextureID', 'ColorMap', 'ShirtTemplate', 'PantsTemplate', 'Graphic'];
export function archivos(raices) { const s = new Set(); for (const r of raices) for (const p of [r, ...r.todos()]) for (const k of CLAVES) { const n = numero(p.props[k]); if (n) s.add(n); } return [...s]; }

// ---------------------------------------------------------------- Draco, la forma "secuencial", que es la que guarda Roblox
class Bits {
  constructor(u8) { this.b = u8; this.v = vista(u8); this.p = 0; }
  u8() { if (this.p >= this.b.length) throw new Error('malla cortada'); return this.b[this.p++]; }
  i8() { return this.u8() << 24 >> 24; }
  i32() { const v = this.v.getInt32(this.p, true); this.p += 4; return v; }
  f32() { const v = this.v.getFloat32(this.p, true); this.p += 4; return v; }
  var() { let r = 0, k = 1, b; do { b = this.u8(); r += (b & 127) * k; k *= 128; } while (b & 128); return r; }
}
class Rans {                                                 // la tabla de cada símbolo y el lector que va de atrás para adelante
  constructor(r, bitsMax) {
    this.bits = Math.min(20, Math.max(12, Math.floor(3 * bitsMax / 2))); this.pre = 1 << this.bits; this.base = this.pre * 4;
    const n = r.var(), P = new Uint32Array(n); if (n > 1 << 22) throw new Error('tabla rara');
    for (let i = 0; i < n; i++) { const d = r.u8(), k = d & 3; if (k === 3) { i += d >> 2; continue; } let p = d >> 2; for (let b = 0; b < k; b++) p |= r.u8() << (8 * (b + 1) - 2); P[i] = p; }
    this.P = P; this.C = new Uint32Array(n); this.T = new Uint32Array(this.pre); let s = 0;
    for (let i = 0; i < n; i++) { this.C[i] = s; if (s + P[i] > this.pre) throw new Error('tabla rota'); this.T.fill(i, s, s += P[i]); } if (n && s !== this.pre) throw new Error('tabla rota');
    const t = r.var(); this.b = r.b.subarray(r.p, r.p += t); let o = t; const x = this.b[o - 1] >> 6; let e = 0; o -= x + 1; for (let i = x; i >= 0; i--) e = e * 256 + (i === x ? this.b[o + i] & 63 : this.b[o + i]);
    this.e = e + this.base; this.o = o;
  }
  lee() { while (this.e < this.base && this.o > 0) this.e = this.e * 256 + this.b[--this.o]; const q = Math.floor(this.e / this.pre), m = this.e % this.pre, s = this.T[m]; this.e = q * this.P[s] + m - this.C[s]; return s; }
}
function simbolos(r, n, comp) {
  const out = new Uint32Array(n); if (!n) return out;
  if (r.u8() === 1) { const d = new Rans(r, r.u8()); for (let i = 0; i < n; i++) out[i] = d.lee(); return out; }
  const d = new Rans(r, 5); let bit = r.p * 8;
  for (let i = 0; i < n; i += comp) { const l = d.lee(); for (let j = 0; j < comp; j++) { let v = 0; for (let k = 0; k < l; k++, bit++) v |= (r.b[bit >> 3] >> (bit & 7) & 1) << k; out[i + j] = v; } }
  r.p = (bit + 7) >> 3; return out;
}
const zig = v => v & 1 ? -(v >>> 1) - 1 : v >>> 1;
function octaedro(max) {                                     // las normales van dobladas en un cuadrado; esto suma la corrección
  const c = (max - 1) >> 1, m2 = v => v > c ? v - max : v < -c ? v + max : v, gira = ([x, y], n) => n === 1 ? [y, -x] : n === 2 ? [-x, -y] : n === 3 ? [-y, x] : [x, y];
  const doblar = ([s, t]) => { let a, b; if (s >= 0 && t >= 0) a = b = 1; else if (s <= 0 && t <= 0) a = b = -1; else { a = s > 0 ? 1 : -1; b = t > 0 ? 1 : -1; } const cs = a * c, ct = b * c; s = 2 * s - cs; t = 2 * t - ct; [s, t] = a * b >= 0 ? [-t, -s] : [t, s]; return [Math.trunc((s + cs) / 2), Math.trunc((t + ct) / 2)]; };
  return (px, py, dx, dy) => {
    let p = [px - c, py - c]; const dentro = Math.abs(p[0]) + Math.abs(p[1]) <= c; if (!dentro) p = doblar(p);
    const [x, y] = p, quieto = (!x && !y) || (x < 0 && y <= 0), n = !x ? (!y ? 0 : y > 0 ? 3 : 1) : x > 0 ? (y >= 0 ? 2 : 1) : y <= 0 ? 0 : 3;
    if (!quieto) p = gira(p, n); let q = [m2(p[0] + dx), m2(p[1] + dy)]; if (!quieto) q = gira(q, (4 - n) % 4); if (!dentro) q = doblar(q); return [q[0] + c, q[1] + c];
  };
}
const TIPOS = { 1: [1, 'getInt8'], 2: [1, 'getUint8'], 3: [2, 'getInt16'], 4: [2, 'getUint16'], 5: [4, 'getInt32'], 6: [4, 'getUint32'], 9: [4, 'getFloat32'] };
function draco(u8) {
  if (!empieza(u8, 'DRACO')) throw new Error('no es Draco'); const r = new Bits(u8); r.p = 5;
  const mayor = r.u8(), menor = r.u8(), tipo = r.u8(), metodo = r.u8(), marcas = r.u8() | r.u8() << 8;
  if (mayor !== 2 || menor !== 2 || tipo !== 1 || metodo !== 0 || marcas) throw new Error(`Draco de otra forma (${mayor}.${menor} ${tipo} ${metodo} ${marcas})`);
  const nf = r.var(), nv = r.var(), ni = nf * 3, caras = new Uint32Array(ni); if (nf > 2e6 || nv > 2e6) throw new Error('malla enorme');
  if (r.u8() === 0) { const s = simbolos(r, ni, 1); let a = 0; for (let i = 0; i < ni; i++) caras[i] = a += s[i] & 1 ? -(s[i] >>> 1) : s[i] >>> 1; }
  else for (let i = 0; i < ni; i++) { if (nv < 256) caras[i] = r.u8(); else if (nv < 65536) caras[i] = r.u8() | r.u8() << 8; else if (nv < 1 << 21) caras[i] = r.var(); else caras[i] = r.i32(); }
  const A = [];
  for (let d = r.u8(); d > 0; d--) {
    const L = Array.from({ length: r.var() }, () => { const a = { clase: r.u8(), dato: r.u8(), n: r.u8(), norma: r.u8() }; a.id = r.var(); return a; }); for (const a of L) a.modo = r.u8();
    for (const a of L) {
      if (a.modo === 0) { const [t, f] = TIPOS[a.dato] || []; if (!t) throw new Error('dato raro'); a.v = new Float64Array(nv * a.n); for (let i = 0; i < a.v.length; i++, r.p += t) a.v[i] = r.v[f](r.p, true); continue; }
      const k = a.modo === 3 ? 2 : a.n, N = nv * k, pred = r.i8(), trans = pred === -2 ? 0 : r.i8(), v = new Int32Array(N); if (pred !== -2 && pred !== 0) throw new Error('predicción rara');
      if (r.u8()) v.set(simbolos(r, N, k)); else { const t = r.u8(); for (let i = 0; i < N; i++) { let x = 0; for (let b = 0; b < t; b++) x |= r.u8() << 8 * b; v[i] = x; } }
      const octa = pred === 0 && (trans === 2 || trans === 3); if (!octa) for (let i = 0; i < N; i++) v[i] = zig(v[i]);
      if (octa) { if (trans !== 3) throw new Error('normales raras'); const suma = octaedro(r.i32()); r.i32(); let x = 0, y = 0; for (let i = 0; i < N; i += 2) { [x, y] = suma(x, y, v[i], v[i + 1]); v[i] = x; v[i + 1] = y; } }
      else if (pred === 0) { if (trans !== 1) throw new Error('corrección rara'); const lo = r.i32(), hi = r.i32(), D = 1 + hi - lo; for (let i = 0; i < N; i++) { const p = i < k ? 0 : v[i - k]; let x = Math.min(hi, Math.max(lo, p)) + v[i]; if (x > hi) x -= D; else if (x < lo) x += D; v[i] = x; } }
      a.v = v;
    }
    for (const a of L) {                                     // de números enteros a medidas
      if (a.modo === 2) { const lo = Array.from({ length: a.n }, () => r.f32()), rango = r.f32(), paso = rango / (2 ** r.u8() - 1), v = new Float32Array(a.v.length); for (let i = 0; i < v.length; i++) v[i] = a.v[i] * paso + lo[i % a.n]; a.v = v; }
      else if (a.modo === 3) { const e = 2 / (2 ** r.u8() - 2), v = new Float32Array(nv * 3); for (let i = 0; i < nv; i++) { let y = a.v[i * 2] * e - 1, z = a.v[i * 2 + 1] * e - 1; const x = 1 - Math.abs(y) - Math.abs(z), o = Math.max(0, -x); y += y < 0 ? o : -o; z += z < 0 ? o : -o; const m = Math.hypot(x, y, z) || 1; v.set([x / m, y / m, z / m], i * 3); } a.v = v; }
    }
    A.push(...L);
  }
  const [p, n, t] = [0, 1, 2].map(id => A.find(a => a.id === id)); if (!p || !n || !t || p.n !== 3 || t.n !== 2) throw new Error('faltan datos en la malla');
  return { v: p.v, n: n.v, t: t.v, f: caras };
}

// ---------------------------------------------------------------- mallas: { v: xyz, n: xyz, t: uv (0 arriba), f: índices }
function vertices(d, p, nv, paso) { const v = new Float32Array(nv * 3), n = new Float32Array(nv * 3), t = new Float32Array(nv * 2); for (let i = 0; i < nv; i++) { const o = p + i * paso; for (let k = 0; k < 3; k++) { v[i * 3 + k] = d.getFloat32(o + k * 4, true); n[i * 3 + k] = d.getFloat32(o + 12 + k * 4, true); } t[i * 2] = d.getFloat32(o + 24, true); t[i * 2 + 1] = d.getFloat32(o + 28, true); } return { v, n, t }; }
const caras = (d, p, nf, paso = 12) => { const f = new Uint32Array(nf * 3); for (let i = 0; i < nf; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = d.getUint32(p + i * paso + k * 4, true); return f; };
export function malla(b) {
  const m = leeMalla(b), nv = m.v.length / 3; if (!nv || !m.f.length || m.f.some(i => i >= nv) || !m.v.every(Number.isFinite)) throw new Error('malla rota');
  return m;
}
function leeMalla(b) {
  if (!empieza(b, 'version ')) throw new Error('no es una malla'); const ver = latin(b.subarray(8, 12)), M = ver[0], d = vista(b); let p = b.indexOf(10) + 1;
  if (ver.startsWith('1.')) {
    const s = latin(b.subarray(p)), nf = parseInt(s, 10), q = [...s.matchAll(/\[([^\]]*)\]/g)].map(x => x[1].split(',').map(Number)), e = ver === '1.00' ? .5 : 1, N = nf * 3; if (!(q.length >= N * 3)) throw new Error('malla cortada');
    const o = { v: new Float32Array(N * 3), n: new Float32Array(N * 3), t: new Float32Array(N * 2), f: Uint32Array.from({ length: N }, (_, i) => i) };
    for (let i = 0; i < N; i++) { o.v.set(q[i * 3].map(x => x * e), i * 3); o.n.set(q[i * 3 + 1], i * 3); o.t.set([q[i * 3 + 2][0], 1 - q[i * 3 + 2][1]], i * 2); } return o;
  }
  if (M === '6' || M === '7') {
    let g, lod;
    while (p + 16 <= b.length) {
      const n = latin(b.subarray(p, p + 8)).replace(/\0+$/, ''), v = d.getUint32(p + 8, true), t = d.getUint32(p + 12, true), c = b.subarray(p + 16, p + 16 + t), q = vista(c); p += 16 + t;
      if (n === 'LODS') lod = Array.from({ length: Math.min(64, q.getUint32(3, true)) }, (_, i) => q.getUint32(7 + i * 4, true));
      else if (n === 'COREMESH') { if (v === 1) { const nv = q.getUint32(0, true); g = vertices(q, 4, nv, 40); g.f = caras(q, 8 + nv * 40, q.getUint32(4 + nv * 40, true)); } else if (v === 2) g = draco(c.subarray(4, 4 + q.getUint32(0, true))); else throw new Error('malla nueva ' + v); }
    }
    if (!g) throw new Error('malla vacía'); if (lod?.length >= 2 && lod[1] > lod[0]) g.f = g.f.slice(lod[0] * 3, lod[1] * 3); return g;
  }
  const u16 = o => d.getUint16(p + o, true), u32 = o => d.getUint32(p + o, true), cab = u16(0); let paso = 40, pasoF = 12, nv, nf, nl = 0, huesos = 0;
  if (M === '2') { paso = b[p + 2]; pasoF = b[p + 3]; nv = u32(4); nf = u32(8); }
  else if (M === '3') { paso = b[p + 2]; pasoF = b[p + 3]; nl = u16(6); nv = u32(8); nf = u32(12); }
  else if (M === '4' || M === '5') { nv = u32(4); nf = u32(8); nl = u16(12); huesos = u16(14); } else throw new Error('malla nueva ' + ver);
  p += cab; const g = vertices(d, p, nv, paso); p += nv * paso + (huesos ? nv * 8 : 0); g.f = caras(d, p, nf, pasoF); p += nf * pasoF;
  if (nl >= 2) g.f = g.f.slice(d.getUint32(p, true) * 3, d.getUint32(p + 4, true) * 3); return g;
}
