// Lo que Python hace distinto a JavaScript, para plan.js (hecho por taller/traducir.py).
import { Azar, redondo } from './azar.js?v=c9253ac70b';
const A = Array.isArray;

// ---- errores
export class PyErr extends Error { constructor(...a) { super(a.length ? $str(a[0]) : ''); this.args = a; this.name = this.constructor.py || 'Exception'; } }
const cls = (py, B = PyErr) => { const C = class extends B { }; C.py = py; return $class(C); };
export function $class(C) { const F = (...a) => new C(...a); F.$c = C; const i = C.prototype.__init__; if (i) { F.$p = i.$p; F.$raw = i.$raw; } if (C.prototype instanceof Error && !Object.hasOwn(C, 'py')) C.py = 'Error'; return F; }
export const $is = (e, F) => A(F) ? F.some(f => $is(e, f)) : F === $b.Exception ? true : e instanceof F.$c;

// ---- diccionarios y conjuntos: las claves pueden ser tuplas
const kk = k => A(k) ? '\u0001' + JSON.stringify(k) : k;
export class Dic extends Map {
  get(k) { return super.get(kk(k)); } has(k) { return super.has(kk(k)); } delete(k) { return super.delete(kk(k)); }
  set(k, v) { if (A(k)) { const q = kk(k); (this.o ??= new Map()).set(q, k); return super.set(q, v); } return super.set(k, v); }
  *claves() { if (!this.o) yield* super.keys(); else for (const k of super.keys()) yield this.o.get(k) ?? k; }
}
export class Con extends Set {
  add(k) { if (A(k)) { const q = kk(k); (this.o ??= new Map()).set(q, k); return super.add(q); } return super.add(k); }
  has(k) { return super.has(kk(k)); } delete(k) { return super.delete(kk(k)); }
  *[Symbol.iterator]() { if (!this.o) yield* super.values(); else for (const k of super.values()) yield this.o.get(k) ?? k; }
}
export const $D = ent => { const d = new Dic(); if (ent) for (const [k, v] of ent) d.set(k, v); return d; };
export const $ent = d => d instanceof Dic ? $m.items(d) : d;
export const aPy = v => A(v) ? v.map(aPy) : v && typeof v === 'object' ? $D(Object.entries(v).map(([k, x]) => [k, aPy(x)])) : v;
export const aJs = v => A(v) ? v.map(aJs) : v instanceof Dic ? Object.fromEntries($m.items(v).map(([k, x]) => [k, aJs(x)])) : v;

// ---- operadores
export const $T = x => !(x == null || x === false || x === 0 || x === '') && (typeof x !== 'object' || (A(x) ? x.length > 0 : x instanceof Map || x instanceof Set ? x.size > 0 : true));
export const $it = x => { if (A(x) || typeof x === 'string') return x; if (x instanceof Dic) return x.claves(); if (x == null || typeof x[Symbol.iterator] !== 'function') throw $b.TypeError('not iterable'); return x; };
export const $un = (x, n) => { const a = A(x) ? x : [...$it(x)]; if (n >= 0 && a.length !== n) throw $b.ValueError('unpack ' + a.length + ' into ' + n); return a; };
export const $add = (a, b) => typeof a === 'number' && typeof b === 'number' ? a + b : A(a) ? a.concat(b) : a + b;
export const $iadd = (a, b) => { if (A(a)) { for (const x of [...$it(b)]) a.push(x); return a; } return a + b; };
export const $sub = (a, b) => a instanceof Con ? $b.set([...a].filter(x => !b.has(x))) : a - b;
export const $mul = (a, b) => { if (typeof a === 'number' && typeof b === 'number') return a * b; if (typeof a === 'number') [a, b] = [b, a]; if (typeof a === 'string') return a.repeat(Math.max(0, b)); if (A(a)) { const r = []; for (let i = 0; i < b; i++) r.push(...a); return r; } return a * b; };
export const $mod = (a, b) => { if (typeof a === 'string') return $fmt(a, b, false); const r = a % b; return r !== 0 && (r < 0) !== (b < 0) ? r + b : r; };
export const $or = (a, b) => a instanceof Con ? $b.set([...a, ...b]) : a instanceof Dic ? $D([...$ent(a), ...$ent(b)]) : a | b;
export const $and = (a, b) => a instanceof Con ? $b.set([...a].filter(x => b.has(x))) : a & b;
export const $eq = (a, b) => { if (a === b) return true; if (a == null || b == null) return a == b; if (typeof a !== 'object' || typeof b !== 'object') return false;
  if (A(a)) return A(b) && a.length === b.length && a.every((x, i) => $eq(x, b[i])); if (a instanceof Con) return b instanceof Con && a.size === b.size && [...a].every(x => b.has(x));
  if (a instanceof Dic) return b instanceof Dic && a.size === b.size && $m.items(a).every(([k, v]) => b.has(k) && $eq(v, b.get(k))); return false; };
export const $cmp = (a, b) => { if (typeof a === 'number' && typeof b === 'number') return a < b ? -1 : a > b ? 1 : a === b ? 0 : NaN; if (A(a)) { for (let i = 0; i < a.length && i < b.length; i++) if (!$eq(a[i], b[i])) return $cmp(a[i], b[i]); return a.length - b.length; }
  if (typeof a === 'boolean' || typeof b === 'boolean') return a - b; if (a == null || b == null || typeof a !== typeof b) throw $b.TypeError('cannot order'); return a < b ? -1 : a > b ? 1 : 0; };
export const $in = (x, c) => { if (typeof c === 'string') return c.includes(x); if (A(c)) return c.some(y => $eq(x, y)); if (c instanceof Map || c instanceof Set) return c.has(x); return [...$it(c)].some(y => $eq(x, y)); };
export const $g = (o, k) => { if (A(o) || typeof o === 'string') { const v = o[k < 0 ? k + o.length : k]; if (v === undefined) throw $b.IndexError('index out of range'); return v; }
  const v = o.get(k); if (v === undefined && !o.has(k)) throw $b.KeyError(k); return v; };
export const $s = (o, k, v) => { if (A(o)) { const i = k < 0 ? k + o.length : k; if (!(i < o.length)) throw $b.IndexError('assignment index'); o[i] = v; } else o.set(k, v); };
export const $del = (o, k) => { if (A(o)) o.splice(k < 0 ? k + o.length : k, 1); else o.delete(k); };
export const $sl = (o, a, b, c) => { if (c == null || c === 1) return o.slice(a ?? 0, b ?? undefined); const n = o.length, r = [], f = (v, d) => v == null ? d : v < 0 ? Math.max(v + n, c < 0 ? -1 : 0) : Math.min(v, c < 0 ? n - 1 : n);
  if (c > 0) for (let i = f(a, 0); i < f(b, n); i += c) r.push(o[i]); else for (let i = f(a, n - 1), e = b == null ? -1 : f(b, -1); i > e; i += c) r.push(o[i]); return typeof o === 'string' ? r.join('') : r; };

// ---- llamadas con nombre
class KW { constructor(d) { this.d = d; } }
export const $f = (f, p, raw) => { f.$p = p; if (raw) f.$raw = true; return f; };
export const $kw = a => a.length && a[a.length - 1] instanceof KW ? a.pop().d : null;
export const $ck = (f, self, pos, kw) => {
  if (typeof f !== 'function') throw $b.TypeError('not callable'); if (!kw.length) return f.apply(self, pos); if (f.$raw) return f.call(self, ...pos, new KW(kw)); const p = f.$p; if (!p) throw new Error('sin nombres: ' + f);
  for (const [k, v] of kw) { const i = p.indexOf(k); if (i < 0) throw $b.TypeError('unexpected keyword argument ' + k); pos[i] = v; } return f.apply(self, pos); };
export const $bind = (a, kw, p, n, va) => { const r = Array(p.length).fill(undefined); for (let i = 0; i < Math.min(a.length, va ? n : p.length); i++) r[i] = a[i]; const w = $D(); for (const [k, v] of kw || []) { const i = p.indexOf(k); if (i < 0) w.set(k, v); else r[i] = v; } return [...r, va ? a.slice(n) : [], w]; };
export const $bound = (o, n) => { const v = o[n]; return typeof v === 'function' && !Object.hasOwn(o, n) ? $f(v.bind(o), v.$p, v.$raw) : v; };

// ---- texto
const fl = (x, n) => { const s = Math.abs(x).toFixed(n); return (x < 0 || Object.is(x, -0) ? '-' : '') + s; };
export const $str = x => x == null ? 'None' : x === true ? 'True' : x === false ? 'False' : typeof x === 'string' ? x : x instanceof Error ? x.message : typeof x === 'object' ? $repr(x) : String(x);
export const $repr = x => typeof x === 'string' ? (x.includes("'") && !x.includes('"') ? '"' + x + '"' : "'" + x.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'") : A(x) ? '[' + x.map($repr).join(', ') + ']'
  : x instanceof Dic ? '{' + $m.items(x).map(([k, v]) => $repr(k) + ': ' + $repr(v)).join(', ') + '}' : x instanceof Con ? '{' + [...x].map($repr).join(', ') + '}' : x && typeof x === 'object' ? '<object>' : $str(x);
export const $fmt = (s, v, tup) => { const n = (s.match(/%[-+ 0#]*\d*(\.\d+)?[a-zA-Z]/g) || []).length, a = tup || n > 1 && A(v) ? v : [v]; let i = 0;
  return s.replace(/%(?:%|([-+ 0#]*)(\d*)(?:\.(\d+))?([a-zA-Z]))/g, (m, f, w, p, c) => { if (m === '%%') return '%'; const x = a[i++]; let r;
    if (c === 's') r = $str(x); else if (c === 'r') r = $repr(x); else if (c === 'd' || c === 'i') r = String(Math.trunc(x)); else if (c === 'f') r = fl(x, p === undefined ? 6 : +p); else if (c === 'g') r = String(+x.toPrecision(p === undefined ? 6 : +p || 1)); else throw new Error('formato ' + m);
    if ((c === 's' || c === 'r') && p !== undefined) r = r.slice(0, +p); if (f.includes('+') && x >= 0) r = '+' + r; w = +w || 0; return f.includes('-') ? r.padEnd(w) : f.includes('0') && c !== 's' ? (r[0] === '-' ? '-' + r.slice(1).padStart(w - 1, '0') : r.padStart(w, '0')) : r.padStart(w); }); };

// ---- metodos de listas, diccionarios, conjuntos y textos
const propio = o => !(A(o) || typeof o === 'string' || o instanceof Map || o instanceof Set);
const cuantos = (o, n) => (typeof o[n] !== 'function' ? () => { throw $b.TypeError('no method ' + n); } : (...a) => o[n](...a));
const M = {
  append: (o, x) => { o.push(x); return null; }, extend: (o, x) => { $iadd(o, x); return null; }, insert: (o, i, x) => { o.splice(i, 0, x); return null; }, index: (o, x) => { const i = typeof o === 'string' ? o.indexOf(x) : o.findIndex(y => $eq(x, y)); if (i < 0) throw $b.ValueError('not in list'); return i; },
  count: (o, x) => typeof o === 'string' ? o.split(x).length - 1 : o.filter(y => $eq(x, y)).length, remove: (o, x) => { if (o instanceof Set) o.delete(x); else o.splice(M.index(o, x), 1); return null; }, discard: (o, x) => { o.delete(x); return null; },
  sort: (o, key, rev) => { const r = orden(o, key, rev); o.splice(0, o.length, ...r); return null; }, copy: o => A(o) ? [...o] : o instanceof Set ? $b.set(o) : $D($ent(o)), clear: o => { if (A(o)) o.length = 0; else { o.clear(); o.o = undefined; } return null; },
  pop: (o, k, d) => { if (A(o)) { if (!o.length) throw $b.IndexError('pop'); return k === undefined ? o.pop() : o.splice(k < 0 ? k + o.length : k, 1)[0]; } if (o instanceof Set) { const [x] = o; o.delete(x); return x; } if (o.has(k)) { const v = o.get(k); o.delete(k); return v; } if (d === undefined) throw $b.KeyError(k); return d; },
  get: (o, k, d = null) => { const v = o.get(k); return v === undefined ? d : v; }, setdefault: (o, k, d = null) => { if (!o.has(k)) o.set(k, d); return o.get(k); }, items: o => { const r = []; if (o.o) for (const k of o.claves()) r.push([k, o.get(k)]); else for (const e of Map.prototype.entries.call(o)) r.push(e); return r; },
  keys: o => [...o.claves()], values: o => [...Map.prototype.values.call(o)], update: (o, ...x) => { for (const y of x) if (o instanceof Set) for (const z of $it(y)) o.add(z); else for (const [k, v] of $ent(y)) o.set(k, v); return null; }, add: (o, x) => { o.add(x); return null; },
  join: (s, l) => [...$it(l)].join(s), split: (s, x, n) => { if (x == null) return s.trim() ? s.trim().split(/\s+/) : []; const p = s.split(x); return n == null || p.length <= n + 1 ? p : [...p.slice(0, n), p.slice(n).join(x)]; }, rsplit: (s, x, n) => { const p = s.split(x); return n == null || p.length <= n + 1 ? p : [p.slice(0, p.length - n).join(x), ...p.slice(p.length - n)]; },
  startswith: (s, x) => A(x) ? x.some(y => s.startsWith(y)) : s.startsWith(x), endswith: (s, x) => A(x) ? x.some(y => s.endsWith(y)) : s.endsWith(x), lower: s => s.toLowerCase(), upper: s => s.toUpperCase(), title: s => s.replace(/\p{L}+/gu, w => w[0].toUpperCase() + w.slice(1).toLowerCase()),
  strip: (s, c) => M.lstrip(M.rstrip(s, c), c), lstrip: (s, c) => { if (c == null) return s.trimStart(); let i = 0; while (i < s.length && c.includes(s[i])) i++; return s.slice(i); }, rstrip: (s, c) => { if (c == null) return s.trimEnd(); let i = s.length; while (i && c.includes(s[i - 1])) i--; return s.slice(0, i); },
  replace: (s, a, b) => s.split(a).join(b), partition: (s, x) => { const i = s.indexOf(x); return i < 0 ? [s, '', ''] : [s.slice(0, i), x, s.slice(i + x.length)]; }, isdigit: s => /^\d+$/.test(s),
};
export const $m = Object.fromEntries([...Object.keys(M), 'group', 'groups'].map(n => [n, M[n] ? (o, ...a) => o == null || propio(o) ? cuantos(o, n)(...a) : M[n](o, ...a) : (o, ...a) => o[n](...a)]));
const orden = (x, key, rev) => { const r = [...$it(x)].map(v => [key ? key(v) : v, v]); r.sort(rev ? (a, b) => $cmp(b[0], a[0]) : (a, b) => $cmp(a[0], b[0])); return r.map(v => v[1]); };

// ---- funciones de Python
const extremo = s => $f((...a) => { const kw = Object.fromEntries($kw(a) || []), l = a.length === 1 ? A(a[0]) ? a[0] : [...$it(a[0])] : a; if (!l.length) { if ('default' in kw) return kw.default; throw $b.ValueError('empty sequence'); }
  let m = l[0], km = kw.key ? kw.key(m) : m; for (let i = 1; i < l.length; i++) { const k = kw.key ? kw.key(l[i]) : l[i]; if (typeof k === 'number' && typeof km === 'number' ? (s > 0 ? k > km : k < km) : $cmp(k, km) * s > 0) { m = l[i]; km = k; } } return m; }, [], true);
const ids = new WeakMap(); let nid = 1;
const tipos = (x, t) => t === $b.str ? typeof x === 'string' : t === $b.dict ? x instanceof Dic : t === $b.list || t === $b.tuple ? A(x) : t === $b.float ? typeof x === 'number' : t === $b.int ? Number.isInteger(x) || typeof x === 'boolean' : t === $b.bool ? typeof x === 'boolean' : t === $b.set ? x instanceof Con : !!t.$c && x instanceof t.$c;
export const $b = {
  vars: o => ({ get: (k, d = null) => o[k] ?? d }),
  dict: x => $D(x && $ent(x)), range: (a, b, c = 1) => { if (b === undefined) [a, b] = [0, a]; const r = []; if (c > 0) for (let i = a; i < b; i += c) r.push(i); else for (let i = a; i > b; i += c) r.push(i); return r; }, len: x => x.length ?? x.size, print: () => null, max: extremo(1), min: extremo(-1),
  open: $f(p => ({ p: norm(p), read: () => $fs[norm(p)] }), ['p', 'mode', 'encoding']), tuple: x => x ? [...$it(x)] : [], list: x => x ? [...$it(x)] : [], enumerate: $f((x, start = 0) => [...$it(x)].map((v, i) => [i + start, v]), ['x', 'start']), set: x => { const s = new Con(); if (x) for (const v of $it(x)) s.add(v); return s; },
  int: x => { const v = typeof x === 'string' ? (/^\s*[+-]?\d+\s*$/.test(x) ? +x : NaN) : Math.trunc(x); if (!Number.isFinite(v)) throw $b.ValueError('invalid literal for int(): ' + $repr(x)); return v; }, float: x => { const v = typeof x === 'string' && !x.trim() ? NaN : +x; if (x == null || typeof x === 'object' || Number.isNaN(v) && typeof x === 'string') throw $b.ValueError('could not convert string to float: ' + $repr(x)); return v; },
  sorted: $f((x, key = null, reverse = false) => orden(x, key, reverse), ['x', 'key', 'reverse']), sum: (x, s = 0) => { for (const v of $it(x)) s = $add(s, v); return s; }, round: (x, n) => n ? +fl(x, n) : redondo(x), getattr: (o, n, d) => { const v = o?.[n]; if (v === undefined) { if (d === undefined) throw $b.TypeError('no attribute ' + n); return d; } return v; }, hasattr: (o, n) => o?.[n] !== undefined,
  any: x => { for (const v of $it(x)) if ($T(v)) return true; return false; }, all: x => { for (const v of $it(x)) if (!$T(v)) return false; return true; }, abs: Math.abs, next: (x, d) => { for (const v of $it(x)) return v; if (d === undefined) throw new Error('StopIteration'); return d; }, isinstance: (x, t) => A(t) ? t.some(q => tipos(x, q)) : tipos(x, t), callable: x => typeof x === 'function',
  reversed: x => [...$it(x)].reverse(), repr: $repr, bool: $T, str: $str, zip: (...l) => { l = l.map(x => A(x) ? x : [...$it(x)]); const n = Math.min(...l.map(x => x.length)), r = []; for (let i = 0; i < n; i++) r.push(l.map(x => x[i])); return r; }, id: o => { if (!ids.has(o)) ids.set(o, nid++); return ids.get(o); }, ord: c => c.codePointAt(0), chr: c => String.fromCodePoint(c), map: (f, x) => [...$it(x)].map(v => f(v)), filter: (f, x) => [...$it(x)].filter(v => $T(f(v))),
};
$b.Exception = $class(PyErr); PyErr.py = 'Exception'; for (const n of ['ValueError', 'KeyError', 'IndexError', 'TypeError', 'OSError']) $b[n] = cls(n);

// ---- modulos de Python
export const $fs = {};                                        // los pocos archivos que lee el planificador
const lista = d => { d = d.replace(/\/$/, '') + '/'; return [...new Set(Object.keys($fs).filter(k => k.startsWith(d)).map(k => k.slice(d.length).split('/')[0]))].sort(); };
const norm = p => { const r = []; for (const s of p.split('/')) if (s === '..') r.pop(); else if (s && s !== '.') r.push(s); return '/' + r.join('/'); };
const path = { join: (...a) => norm(a.join('/')), dirname: p => p.replace(/\/[^/]*$/, ''), basename: p => p.replace(/.*\//, ''), abspath: norm, exists: p => p in $fs || lista(p).length > 0, isdir: p => lista(p).length > 0 };
const rx = (p, f = '') => { if (typeof p !== 'string') return p; const src = p.replace(/\\w/g, '\\p{L}\\p{N}_').replace(/(\[[^\]]*\])|\\p\{L\}\\p\{N\}_/g, (m, c) => c || '[\\p{L}\\p{N}_]').replace(/\\([-'"%:;,! ])/g, (m, c) => c === '-' ? '\\-' : c).replace(/\\b/g, '(?:(?<=[\\p{L}\\p{N}_])(?![\\p{L}\\p{N}_])|(?<![\\p{L}\\p{N}_])(?=[\\p{L}\\p{N}_]))');
  const s = new RegExp(src, 'u' + f), y = new RegExp(src, 'uy' + f), g = new RegExp(src, 'gu' + f), m = r => r && { group: (...n) => n.length > 1 ? n.map(i => r[i] ?? null) : r[n[0] || 0] ?? null, groups: () => r.slice(1).map(v => v ?? null), start: () => r.index, end: () => r.index + r[0].length };
  return { match: t => { y.lastIndex = 0; return m(y.exec(t)); }, fullmatch: t => { y.lastIndex = 0; const r = y.exec(t); return r && r[0].length === t.length ? m(r) : null; }, search: t => m(s.exec(t)), findall: t => [...t.matchAll(g)].map(r => r.length > 2 ? r.slice(1) : r[1] ?? r[0]), finditer: t => [...t.matchAll(g)].map(m), split: t => t.split(g), sub: (q, t) => t.replace(g, (...r) => typeof q === 'function' ? q(m(Object.assign([...r.slice(0, -2)], { index: r[r.length - 2] }))) : q.replace(/\\(\d)/g, (_, i) => r[i] ?? '')) }; };
const std = {
  math: { pi: Math.PI, e: Math.E, inf: Infinity, radians: x => x * (Math.PI / 180), degrees: x => x * (180 / Math.PI), dist: (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), copysign: (a, b) => Math.sign(b) < 0 || Object.is(b, -0) ? -Math.abs(a) : Math.abs(a), isfinite: Number.isFinite, log: (x, b) => b === undefined ? Math.log(x) : Math.log(x) / Math.log(b),
    ...Object.fromEntries(['sqrt', 'cos', 'sin', 'exp', 'atan', 'tan', 'hypot', 'atan2', 'floor', 'tanh', 'asin', 'acos', 'ceil'].map(n => [n, Math[n]])) },
  os: { path, listdir: lista, environ: $D(), makedirs: () => null, sep: '/' }, sys: { path: [], argv: [] }, glob: { glob: p => { const r = new RegExp('^' + norm(p).replace(/[.+]/g, '\\$&').replace(/\*/g, '[^/]*') + '$'); return Object.keys($fs).filter(k => r.test(k)); } },
  json: { load: f => aPy($fs[f.p]), dump: $f((v, f) => { $fs[f.p] = aJs(v); return null; }, ['v', 'f', 'indent']), dumps: v => JSON.stringify(aJs(v)) }, random: { Random: s => new Azar(s) },
  re: { compile: rx, escape: s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'), ...Object.fromEntries(['match', 'fullmatch', 'search', 'findall', 'finditer', 'split'].map(n => [n, (p, t) => rx(p)[n](t)])), sub: (p, q, t) => rx(p).sub(q, t) },
};
const hechos = {}, planos = {};
export const $modulo = (n, f) => { planos[n] = f; };
export const $imp = n => { if (std[n]) return std[n]; if (!hechos[n]) { if (!planos[n]) throw $b.Exception('no module ' + n); const M = hechos[n] = {}; planos[n](M); } return hechos[n]; };
