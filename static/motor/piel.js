// Arma la skin de Roblox de un visitante en su propio navegador: ropa, cara y accesorios sobre el cuerpo clásico.
// Hace lo mismo que build_avatar.py, rbx/composite.py y rbx/headface.py. El relevo solo trae los archivos.
import { modelo, malla, numero, por, giros } from './roblox.js?v=aa4d5a52ae';

export class SinSkin extends Error { }                        // el mensaje es para el visitante
const CALMA = ['neutral', 'happy', 'smug', 'sus'], IDENT = [1, 0, 0, 0, 1, 0, 0, 0, 1], RECTO = [0, 1, 2];
const CUERPO = {
  Torso: ['torso', [0, 0, 0], [0, 0, 0], null], Head: ['head', [0, 1.5, 0], [0, 1, 0], 'Torso'], 'Left Arm': ['leftarm', [-1.5, 0, 0], [-1, .5, 0], 'Torso'],
  'Right Arm': ['rightarm', [1.5, 0, 0], [1, .5, 0], 'Torso'], 'Left Leg': ['leftleg', [-.5, -2, 0], [-.5, -1, 0], 'Torso'], 'Right Leg': ['rightleg', [.5, -2, 0], [.5, -1, 0], 'Torso'],
};
const ENGANCHES = {
  Hat: ['Head', [0, .6, 0]], Hair: ['Head', [0, .6, 0]], FaceFront: ['Head', [0, 0, -.6]], FaceCenter: ['Head', [0, 0, 0]], Neck: ['Torso', [0, 1, 0]], BodyFront: ['Torso', [0, 0, -.5]], BodyBack: ['Torso', [0, 0, .5]],
  LeftCollar: ['Torso', [-1, 1, 0]], RightCollar: ['Torso', [1, 1, 0]], WaistFront: ['Torso', [0, -1, -.5]], WaistCenter: ['Torso', [0, -1, 0]], WaistBack: ['Torso', [0, -1, .5]],
  LeftShoulder: ['Left Arm', [0, 1, 0]], RightShoulder: ['Right Arm', [0, 1, 0]], LeftGrip: ['Left Arm', [0, -1, 0]], RightGrip: ['Right Arm', [0, -1, 0]],
};
let cuenta = 0;
const AN = 2048, AL = 1024;                 // la ropa del cuerpo entero en una sola imagen

// [tipo 1 byte][largo 4 bytes][datos]...: tipo 1 = índice (JSON), tipo 2 = un archivo, tipo 3 = fin
export function paquete(b) {
  const v = new DataView(b), f = []; let indice, fin = false;
  for (let p = 0; p + 5 <= b.byteLength;) { const n = v.getUint32(p + 1), t = v.getUint8(p); if (p + 5 + n > b.byteLength) break; const d = new Uint8Array(b, p + 5, n); if (t === 1) indice = JSON.parse(new TextDecoder().decode(d)); else if (t === 2) f.push(d); else fin = true; p += 5 + n; }
  if (!fin || !indice || indice.length !== f.length) throw new Error('paquete cortado'); return new Map(indice.map((k, i) => [String(k), f[i]]));
}

// ---------------------------------------------------------------- imágenes
const lienzo = (w, h) => { if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h); const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const NETO = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
const abre = u8 => createImageBitmap(new Blob([u8]), NETO);
function puntos(bm, w = bm.width, h = bm.height) { const x = lienzo(w, h).getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(bm, 0, 0, w, h); return { w, h, d: x.getImageData(0, 0, w, h).data }; }

// pinta una malla plana sobre la imagen de la ropa; lee devuelve el color [r, g, b, a] de 0 a 255 en (u, v)
function pinta(dst, P, T, F, fuente, color) {
  const { w, h, d: s } = fuente || {}, c = color || [0, 0, 0, 0];
  for (let i = 0; i < F.length; i += 3) {
    const [a, b, e] = [F[i], F[i + 1], F[i + 2]], x0 = P[a * 2], y0 = P[a * 2 + 1], x1 = P[b * 2], y1 = P[b * 2 + 1], x2 = P[e * 2], y2 = P[e * 2 + 1], area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(area) < 1e-9) continue;
    const xa = Math.max(Math.floor(Math.min(x0, x1, x2)), 0), xb = Math.min(Math.ceil(Math.max(x0, x1, x2)), AN), ya = Math.max(Math.floor(Math.min(y0, y1, y2)), 0), yb = Math.min(Math.ceil(Math.max(y0, y1, y2)), AL);
    for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
      const gx = x + .5 - x0, gy = y + .5 - y0, w1 = (gx * (y2 - y0) - (x2 - x0) * gy) / area, w2 = ((x1 - x0) * gy - gx * (y1 - y0)) / area, w0 = 1 - w1 - w2; if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
      if (fuente) {
        const u = Math.min(w - 1.001, Math.max(0, (w0 * T[a * 2] + w1 * T[b * 2] + w2 * T[e * 2]) * w - .5)), v = Math.min(h - 1.001, Math.max(0, (w0 * T[a * 2 + 1] + w1 * T[b * 2 + 1] + w2 * T[e * 2 + 1]) * h - .5));
        const ix = u | 0, iy = v | 0, fx = u - ix, fy = v - iy, q = (iy * w + ix) * 4, r = q + w * 4, p0 = (1 - fx) * (1 - fy) * s[q + 3], p1 = fx * (1 - fy) * s[q + 7], p2 = (1 - fx) * fy * s[r + 3], p3 = fx * fy * s[r + 7], t = p0 + p1 + p2 + p3; if (!t) continue; c[3] = t;   // lo transparente no aporta color
        for (let k = 0; k < 3; k++) c[k] = (s[q + k] * p0 + s[q + 4 + k] * p1 + s[r + k] * p2 + s[r + 4 + k] * p3) / t;
      }
      const o = (y * AN + x) * 4, t = c[3] / 255; for (let k = 0; k < 3; k++) dst[o + k] = c[k] * t + dst[o + k] * (1 - t); dst[o + 3] = c[3] + dst[o + 3] * (1 - t);
    }
  }
}
function ropa(base, colores, camisa, pantalon, remera) {
  const dst = new Float32Array(AN * AL * 4), pon = (n, f, c) => { const m = base(n), P = new Float64Array(m.v.length / 3 * 2); for (let i = 0; i < P.length / 2; i++) { P[i * 2] = m.v[i * 3] * 2; P[i * 2 + 1] = (512 - m.v[i * 3 + 1]) * 2; } pinta(dst, P, m.t, m.f, f, c); };
  for (const [k, n] of [['torso', 'TorsoBase'], ['leftArm', 'LeftArmBase'], ['rightArm', 'RightArmBase'], ['leftLeg', 'LeftLegBase'], ['rightLeg', 'RightLegBase']]) pon(n, null, [...colores[k], 255]);
  if (pantalon) pon('PantsTemplate', pantalon); if (camisa) pon('ShirtTemplate', camisa);
  let lleno = new Uint8Array(AN * AL); for (let i = 0; i < lleno.length; i++) lleno[i] = dst[i * 4 + 3] > 127.5 ? 1 : 0;
  for (let v = 0; v < 6; v++) {                              // el color sigue un poco más allá del borde: así no se ven costuras negras
    const nuevos = []; for (let y = 0; y < AL; y++) for (let x = 0; x < AN; x++) {
      const i = y * AN + x; if (lleno[i]) continue; let n = 0, r = 0, g = 0, b = 0;
      for (const j of [y * AN + (x + 1) % AN, y * AN + (x + AN - 1) % AN, (y + 1) % AL * AN + x, (y + AL - 1) % AL * AN + x]) if (lleno[j]) { n++; r += dst[j * 4]; g += dst[j * 4 + 1]; b += dst[j * 4 + 2]; }
      if (n) nuevos.push(i, r / n, g / n, b / n);
    }
    if (!nuevos.length) break; for (let q = 0; q < nuevos.length; q += 4) { const i = nuevos[q]; lleno[i] = 1; for (let k = 0; k < 3; k++) dst[i * 4 + k] = nuevos[q + 1 + k]; }
  }
  for (let i = 3; i < dst.length; i += 4) dst[i] = 255;
  if (remera) { const e = (x, y) => [(.09375 + y * .06476) * AN, (.25 - x * .1295) * AL]; pinta(dst, [...e(1, 1), ...e(-1, 1), ...e(-1, -1), ...e(1, -1)], [0, 0, 1, 0, 1, 1, 0, 1], [0, 1, 2, 0, 2, 3], remera); }
  return new ImageData(new Uint8ClampedArray(dst), AN, AL);
}

// la cara de una cabeza animada, vista de frente, como imagen plana; lo que es piel queda transparente
function caraDe(m, tex) {
  const n = 2048, L = 1024, V = Float64Array.from(m.v), N = V.length / 3, lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], { w, h, d } = tex;
  for (let i = 0; i < V.length; i++) { lo[i % 3] = Math.min(lo[i % 3], V[i]); hi[i % 3] = Math.max(hi[i % 3], V[i]); }
  const e = 1.2024 / (hi[1] - lo[1]), X = new Float64Array(N), Y = new Float64Array(N), Z = new Float64Array(N); for (let i = 0; i < N; i++) { X[i] = (.5 - (V[i * 3] - (lo[0] + hi[0]) / 2) * e / 1.2024) * n; Y[i] = (.5 - (V[i * 3 + 1] - (lo[1] + hi[1]) / 2) * e / 1.2024) * n; Z[i] = (V[i * 3 + 2] - (lo[2] + hi[2]) / 2) * e; }
  const de = new Int32Array(n * n).fill(-1), prof = new Float32Array(n * n).fill(Infinity), T = m.t, F = m.f;
  for (let i = 0; i < F.length; i += 3) {
    const a = F[i], b = F[i + 1], c = F[i + 2], x0 = X[a], y0 = Y[a], area = (X[b] - x0) * (Y[c] - y0) - (X[c] - x0) * (Y[b] - y0); if (Math.abs(area) < 1e-9 || Z[a] + Z[b] + Z[c] > 0) continue;
    const xa = Math.max(Math.trunc(Math.min(x0, X[b], X[c])), 0), xb = Math.min(Math.trunc(Math.max(x0, X[b], X[c])) + 2, n), ya = Math.max(Math.trunc(Math.min(y0, Y[b], Y[c])), 0), yb = Math.min(Math.trunc(Math.max(y0, Y[b], Y[c])) + 2, n);
    for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
      const gx = x + .5 - x0, gy = y + .5 - y0, w1 = (gx * (Y[c] - y0) - (X[c] - x0) * gy) / area, w2 = ((X[b] - x0) * gy - gx * (Y[b] - y0)) / area, w0 = 1 - w1 - w2; if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
      const z = w0 * Z[a] + w1 * Z[b] + w2 * Z[c], o = y * n + x; if (z >= prof[o]) continue; prof[o] = z;
      const u = w0 * T[a * 2] + w1 * T[b * 2] + w2 * T[c * 2], v = w0 * T[a * 2 + 1] + w1 * T[b * 2 + 1] + w2 * T[c * 2 + 1]; de[o] = Math.min(h - 1, Math.max(0, Math.trunc(v * h))) * w + Math.min(w - 1, Math.max(0, Math.trunc(u * w)));
    }
  }
  const s = new Uint8ClampedArray(L * L * 4); let mayor = 0;
  for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) {
    let r = 0, g = 0, b = 0, a = 0; for (const o of [(y * 2) * n + x * 2, (y * 2) * n + x * 2 + 1, (y * 2 + 1) * n + x * 2, (y * 2 + 1) * n + x * 2 + 1]) { const q = de[o] * 4; if (q >= 0) { const t = d[q + 3]; a += t; r += d[q] * t; g += d[q + 1] * t; b += d[q + 2] * t; } }
    mayor = Math.max(mayor, a); if (a) { const o = (y * L + x) * 4; s[o] = Math.trunc(r / a); s[o + 1] = Math.trunc(g / a); s[o + 2] = Math.trunc(b / a); s[o + 3] = Math.trunc(a / 4); }
  }
  return mayor < 510 ? null : new ImageData(s, L, L);
}

// ---------------------------------------------------------------- accesorios
const mult = (R, x, y, z) => [R[0] * x + R[1] * y + R[2] * z, R[3] * x + R[4] * y + R[5] * z, R[6] * x + R[7] * y + R[8] * z];
const traspuesta = R => [0, 3, 6, 1, 4, 7, 2, 5, 8].map(i => R[i]);
function accesorio(prenda, id, ajuste) {
  const raiz = modelo(prenda.get('modelo'))[0], asa = raiz.busca(null, 'Handle'), at = asa?.hijos.find(h => h.clase === 'Attachment'), sitio = ENGANCHES[at?.nombre.replace(/Attachment$/, '')];
  if (!sitio) throw new Error(`${id}: enganche ${at?.nombre}`); const [parte, ancla] = sitio, [apos, arot] = at.props.CFrame || [[0, 0, 0], IDENT], sm = asa.busca('SpecialMesh'); let ref, tex, esc = [1, 1, 1], corre = [0, 0, 0], tinte = [1, 1, 1];
  if (sm) { ref = sm.props.MeshId; tex = sm.props.TextureId; esc = sm.props.Scale || esc; corre = sm.props.Offset || corre; tinte = sm.props.VertexColor || tinte; }
  else { ref = asa.props.MeshId; tex = asa.props.TextureID || asa.busca('SurfaceAppearance')?.props.ColorMap; const t = asa.props.size || asa.props.Size, i = asa.props.InitialSize; if (t && i) esc = t.map((v, k) => v / i[k]); }
  const m = malla(prenda.get(numero(ref)) || new Uint8Array(9)), N = m.v.length / 3, R = traspuesta(arot), ap = mult(R, ...apos), v = new Float64Array(N * 3), n = new Float64Array(N * 3); let imagen = null;
  if (numero(tex)) { imagen = prenda.get(numero(tex)); if (!imagen) throw new Error(`${id}: falta su imagen`); }
  for (let i = 0; i < N; i++) { const o = i * 3, p = mult(R, ...RECTO.map(k => m.v[o + k] * esc[k] + corre[k])), q = mult(R, m.n[o], m.n[o + 1], m.n[o + 2]); for (let k = 0; k < 3; k++) { v[o + k] = p[k] + ancla[k] - ap[k]; n[o + k] = q[k]; } }
  if (parte === 'Head' && asa.busca('WrapLayer')) {          // el pelo por capas se estira para abrazar nuestra cabeza
    const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < v.length; i++) { lo[i % 3] = Math.min(lo[i % 3], v[i]); hi[i % 3] = Math.max(hi[i % 3], v[i]); }
    const c = lo.map((x, k) => (x + hi[k]) / 2), k = [Math.max(1, .68 / ((hi[0] - lo[0]) / 2)), 1, Math.max(1, .70 / ((hi[2] - lo[2]) / 2))], va = [0, c[1], 0]; for (let i = 0; i < v.length; i++) v[i] = (v[i] - c[i % 3]) * k[i % 3] + va[i % 3];
  }
  if (ajuste) {                                              // lo que la persona movió a mano en el editor de Roblox
    const q = (k, d) => ['X', 'Y', 'Z'].map(c => +(ajuste[k]?.[c] ?? d)), [x, y, z] = giros(...q('rotation', 0)), G = por(por(y, x), z), s = q('scale', 1), mueve = q('position', 0);
    for (let i = 0; i < v.length; i += 3) { const p = mult(G, ...RECTO.map(k => (v[i + k] - ancla[k]) * s[k])), w = mult(G, n[i], n[i + 1], n[i + 2]); for (let k = 0; k < 3; k++) { v[i + k] = p[k] + ancla[k] + mueve[k]; n[i + k] = w[k]; } }
  }
  if (!v.every(Number.isFinite)) throw new Error(`${id}: medidas raras`); return { v, n, t: m.t, f: m.f, parte, tinte, imagen };
}

// ---------------------------------------------------------------- todo junto
const conv = ([x, y, z]) => [x, -z, y];
// ficha: { id, nombre, colores: { head: [r, g, b]... }, piezas: [{ id, clase, ajuste }] }; prendas: Map(id -> Map(archivo -> bytes) o null)
export async function armar(basicas, ficha, prendas, respira = async () => { }) {
  const base = n => malla(basicas.get(n)), imgs = {}, V = [], I = [], partes = {}, acc = []; let nv = 0, ni = 0, perdidas = 0;
  const pon = (m, color, rug) => {
    const N = m.v.length / 3, b = new ArrayBuffer(N * 28), f = new Float32Array(b), i8 = new Int8Array(b), u8 = new Uint8Array(b);
    for (let i = 0; i < N; i++) {
      const p = conv([m.v[i * 3], m.v[i * 3 + 1], m.v[i * 3 + 2]]), n = conv([m.n[i * 3], m.n[i * 3 + 1], m.n[i * 3 + 2]]), l = Math.hypot(...n) || 1; f.set(p, i * 7); f[i * 7 + 5] = m.t[i * 2]; f[i * 7 + 6] = m.t[i * 2 + 1];
      for (let k = 0; k < 3; k++) { i8[i * 28 + 12 + k] = Math.round(n[k] / l * 127); u8[i * 28 + 16 + k] = color[k]; } i8[i * 28 + 15] = rug * 127;
    }
    V.push(u8); I.push(m.f.map(x => x + nv)); const e = { start: ni, count: m.f.length }; nv += N; ni += m.f.length; return e;
  };
  const una = async (p, f) => { try { const q = prendas.get(p.id); if (!q) throw new Error(`${p.id}: no llegó`); return await f(q); } catch (e) { perdidas++; console.warn('prenda que no se pudo usar', p.id, e.message); return null; } finally { await respira(); } };
  const de = c => ficha.piezas.find(p => p.clase === c), foto = (c, k) => de(c) && una(de(c), async q => puntos(await abre(q.get(numero(modelo(q.get('modelo'))[0].props[k]))), ...(c === 'remera' ? [512, 512] : [])));
  const camisa = await foto('camisa', 'ShirtTemplate'), pantalon = await foto('pantalon', 'PantsTemplate'), remera = await foto('remera', 'Graphic');
  imgs.cuerpo = await createImageBitmap(ropa(base, ficha.colores, camisa, pantalon, remera), NETO); await respira();
  const cara = de('cabeza') && await una(de('cabeza'), async q => {
    for (const r of modelo(q.get('modelo'))) for (const s of [r, ...r.todos()]) if (s.clase === 'SpecialMesh' && numero(s.props.MeshId) && numero(s.props.TextureId)) return caraDe(malla(q.get(numero(s.props.MeshId))), puntos(await abre(q.get(numero(s.props.TextureId))))); return null;
  });
  if (cara) imgs.cara = await createImageBitmap(cara, NETO);
  for (const [k, [n, c, pv, padre]] of Object.entries(CUERPO)) { const esCara = k === 'Head'; partes[k] = { ...pon(base(n), esCara ? ficha.colores.head : [255, 255, 255], .62), tex: esCara ? 'cara' : 'cuerpo', cara: esCara, padre, c: conv(c), pv: conv(pv) }; }
  for (const p of ficha.piezas) if (p.clase === 'accesorio') await una(p, async q => {
    const a = accesorio(q, p.id, p.ajuste); let tex = null;
    if (a.imagen) { const b = await abre(a.imagen), e = Math.min(1, 512 / Math.max(b.width, b.height)); tex = 'acc' + p.id; imgs[tex] = e < 1 ? await createImageBitmap(b, { ...NETO, resizeWidth: Math.round(b.width * e), resizeHeight: Math.round(b.height * e), resizeQuality: 'high' }) : b; }
    acc.push({ ...pon(a, a.tinte.map(x => Math.round(Math.min(1, Math.max(0, x)) * 255)), .7), tex, parte: a.parte });
  });
  const vb = new Uint8Array(nv * 28), ib = new Uint32Array(ni); let o = 0; for (const b of V) { vb.set(b, o); o += b.length; } o = 0; for (const f of I) { ib.set(f, o); o += f.length; }
  return { id: `${ficha.id}-${++cuenta}`, nombre: ficha.nombre, retrato: ficha.retrato, vb, ib, partes, acc, brillo: cara ? .7 : 0, caras: cara ? CALMA : [], imgs, perdidas };
}

// ---------------------------------------------------------------- traerla con el relevo
let basicas;
const traeBase = () => basicas ??= (async () => { const r = await fetch(new URL('./datos/cuerpo.gz', import.meta.url)); if (!r.ok) throw new Error('falta cuerpo.gz'); return paquete(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); })().catch(e => { basicas = null; throw e; });
async function pide(url, opc) {
  const r = await fetch(url, opc).catch(() => { throw new SinSkin('No pude conectar. Revisa tu internet.'); });
  if (!r.ok) throw new SinSkin((await r.json().catch(() => ({}))).error || 'Roblox no respondió bien. Prueba otra vez.'); return r;
}
async function destapa(m) { for (const [k, b] of m) if (b[0] === 0x1f && b[1] === 0x8b) m.set(k, new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())); return m; } // Roblox manda algunas cosas comprimidas
export async function traer(relevo, user, respira) {
  const [b, ficha] = await Promise.all([traeBase().catch(() => { throw new SinSkin('No pude conectar. Revisa tu internet.'); }), pide(relevo + '/api/ropa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ user }) }).then(r => r.json())]);
  const prendas = new Map(), cola = [...ficha.piezas], uno = async () => { for (let p; (p = cola.shift());) prendas.set(p.id, await (async () => destapa(paquete(await (await fetch(`${relevo}/api/prenda/${p.id}?f=${p.firma}`)).arrayBuffer())))().catch(() => null)); };
  await Promise.all([uno(), uno(), uno(), uno()]);
  if (ficha.piezas.length && ![...prendas.values()].some(Boolean)) throw new SinSkin('Roblox no me dejó copiar esa skin ahora. Elige un personaje de la lista o prueba más tarde.');
  const piel = await armar(b, ficha, prendas, respira); piel.retrato = `${relevo}/api/retrato/${ficha.id}?f=${ficha.firma}`; return piel;
}
