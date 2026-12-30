// El mismo azar que Python (Mersenne Twister), para que la pagina y Blender saquen los mismos numeros.
export const redondo = x => { const f = Math.floor(x), d = x - f; return d < .5 ? f : d > .5 ? f + 1 : f % 2 ? f + 1 : f; };
export class Azar {
  constructor(semilla) { this.seed(semilla); }
  seed(s) {
    let n = BigInt(Math.abs(s)); const k = []; do { k.push(Number(n & 0xffffffffn)); n >>= 32n; } while (n);
    const m = this.m = new Uint32Array(624); m[0] = 19650218; for (let i = 1; i < 624; i++) m[i] = Math.imul(1812433253, m[i - 1] ^ m[i - 1] >>> 30) + i;
    let i = 1, j = 0;
    for (let t = Math.max(624, k.length); t; t--) { m[i] = (m[i] ^ Math.imul(m[i - 1] ^ m[i - 1] >>> 30, 1664525)) + k[j] + j; if (++i > 623) { m[0] = m[623]; i = 1; } if (++j >= k.length) j = 0; }
    for (let t = 623; t; t--) { m[i] = (m[i] ^ Math.imul(m[i - 1] ^ m[i - 1] >>> 30, 1566083941)) - i; if (++i > 623) { m[0] = m[623]; i = 1; } }
    m[0] = 0x80000000; this.i = 624;
  }
  _u32() {
    const m = this.m;
    if (this.i > 623) { for (let k = 0; k < 624; k++) { const y = m[k] & 0x80000000 | m[(k + 1) % 624] & 0x7fffffff; m[k] = m[(k + 397) % 624] ^ y >>> 1 ^ (y & 1 ? 0x9908b0df : 0); } this.i = 0; }
    let y = m[this.i++]; y ^= y >>> 11; y ^= y << 7 & 0x9d2c5680; y ^= y << 15 & 0xefc60000; return (y ^ y >>> 18) >>> 0;
  }
  random() { const a = this._u32() >>> 5, b = this._u32() >>> 6; return (a * 67108864 + b) / 9007199254740992; }
  uniform(a, b) { return a + (b - a) * this.random(); }
  _menor(n) { const k = 32 - Math.clz32(n); let r; do r = this._u32() >>> 32 - k; while (r >= n); return r; }
  choice(l) { return l[this._menor(l.length)]; }
  randint(a, b) { return a + this._menor(b - a + 1); }
  shuffle(l) { for (let i = l.length - 1; i > 0; i--) { const j = this._menor(i + 1); [l[i], l[j]] = [l[j], l[i]]; } }
  sample(l, k) {
    const n = l.length, out = []; let lim = 21; if (k > 5) lim += 4 ** Math.ceil(Math.log(k * 3) / Math.log(4));
    if (n <= lim) { const p = [...l]; for (let i = 0; i < k; i++) { const j = this._menor(n - i); out.push(p[j]); p[j] = p[n - i - 1]; } }
    else { const ya = new Set(); for (let i = 0; i < k; i++) { let j = this._menor(n); while (ya.has(j)) j = this._menor(n); ya.add(j); out.push(l[j]); } }
    return out;
  }
}
