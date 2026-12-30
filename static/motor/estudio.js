// Hace el video entero en este navegador: voz, revisión de las escenas, dibujo, sonido y archivo MP4.
import { $imp, $fs, $fmt, aPy, aJs } from './base.js?v=a191825a93';
import './plan.js?v=a191825a93';
import { Motor, subtitulo, marca } from './motor.js?v=a191825a93';
import { armarMP4 } from './mp4.js?v=a191825a93';
import { traer, SinSkin } from './piel.js?v=a191825a93';
import { SR, prepararVoz, mezclar, cual } from './sonido.js?v=a191825a93';

const DATOS = new URL('./datos/', import.meta.url).href;
export class Falla extends Error { }                          // el mensaje es para el visitante
export class Parado extends Error { }

// deja respirar a la página; setTimeout no sirve porque en una pestaña tapada va a una vez por segundo
const canal = new MessageChannel(), espera = []; canal.port1.onmessage = () => espera.shift()?.();
const respiro = () => new Promise(r => { espera.push(r); canal.port2.postMessage(0); });

// ---------------------------------------------------------------- ¿este navegador puede?
const video = (w, h) => ({ codec: 'avc1.640028', width: w, height: h, bitrate: w > 700 ? 12e6 : 4e6, framerate: 24, avc: { format: 'avc' } });
const audio = { codec: 'mp4a.40.2', sampleRate: SR, numberOfChannels: 2, bitrate: 160000 };
export async function puede() {
  const pide = 'Este navegador no puede hacer videos. Abre TownClips en Chrome, Edge o Safari, al día.';
  if (!('VideoEncoder' in window && 'AudioEncoder' in window && 'DecompressionStream' in window)) throw new Falla(pide);
  const ok = await Promise.all([VideoEncoder.isConfigSupported(video(1080, 1920)), AudioEncoder.isConfigSupported(audio)]).catch(() => [{}]);
  if (!ok.every(x => x.supported) || !document.createElement('canvas').getContext('webgl2')) throw new Falla(pide);
}

// ---------------------------------------------------------------- la skin de Roblox del visitante
export async function skin(relevo, user) { try { return await traer(relevo, user, respiro); } catch (e) { if (e instanceof SinSkin) throw new Falla(e.message); console.error(e); throw new Falla('No pude armar esa skin. Elige un personaje de la lista.'); } }

// ---------------------------------------------------------------- 1. la voz
const decodifica = async b => (await new OfflineAudioContext(1, 1, SR).decodeAudioData(b)).getChannelData(0);
// el relevo manda pedazos: [tipo 1 byte][largo 4 bytes][datos]; tipo 1 = mp3, tipo 2 = marcas de palabras, tipo 3 = fin
export async function voz(relevo, guion, voice, segundos, signal) {
  let b;
  try {
    const r = await fetch(relevo + '/api/voz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ voice, text: guion }), signal });
    if (!r.ok) throw new Falla((await r.json().catch(() => ({}))).error || 'La voz no respondió. Prueba otra vez en un minuto.');
    b = await r.arrayBuffer();
  } catch (e) {
    if (signal?.aborted) throw new Parado(); if (e instanceof Falla) throw e;
    throw new Falla('No pude traer la voz. Revisa tu internet y prueba otra vez.');
  }
  const v = new DataView(b), mp3 = [], marcas = []; let fin = false;
  for (let p = 0; p + 5 <= b.byteLength;) { const n = v.getUint32(p + 1), d = new Uint8Array(b, p + 5, Math.min(n, b.byteLength - p - 5)); if (v.getUint8(p) === 1) mp3.push(d); else if (v.getUint8(p) === 2) marcas.push(...JSON.parse(new TextDecoder().decode(d))); else fin = true; p += 5 + n; }
  if (!fin || !mp3.length || !marcas.length) throw new Falla('La voz llegó cortada. Prueba otra vez.');
  return prepararVoz(await decodifica(await new Blob(mp3).arrayBuffer()), marcas, guion, segundos);
}
// La voz con la cuenta de ElevenLabs del visitante, directo desde su navegador
export class FallaClave extends Falla { }                      // hay que abrir la ventana de la clave
const ELEVEN = 'https://api.elevenlabs.io';
async function eleven(camino, clave, opc = {}) {
  let r; try { r = await fetch(ELEVEN + camino, { ...opc, headers: { 'xi-api-key': clave, ...opc.headers } }); } catch (e) { if (opc.signal?.aborted) throw new Parado(); throw new Falla('No pude conectar con ElevenLabs. Revisa tu internet.'); }
  if (r.ok) return r.json().catch(() => { if (opc.signal?.aborted) throw new Parado(); throw new Falla('La voz llegó cortada. Prueba otra vez.'); });
  const d = (await r.json().catch(() => ({}))).detail || {}, que = [d.status, d.code, d.type, d.message].join(' ');
  if (/quota|credit/i.test(que)) throw new Falla('A tu cuenta de ElevenLabs no le alcanzan los créditos para este guion. Hazlo más corto o espera a que se renueven.');
  if (/missing_permission/i.test(que)) throw new FallaClave('A tu clave le faltan permisos. En ElevenLabs actívale “Text to Speech” y “Voices” (leer).');
  if (/unusual_activity/i.test(que)) throw new Falla('ElevenLabs bloqueó el plan gratis en tu conexión. Apaga la VPN si usas una, o revisa tu cuenta.');
  if (r.status === 402 || /paid|payment|subscription|library/i.test(que)) throw new Falla('Esa voz no se puede usar con tu plan de ElevenLabs. Elige otra de la lista.');
  if (r.status === 401 || r.status === 403) throw new FallaClave('ElevenLabs no acepta esa clave. Revisa que esté completa.');
  if (r.status === 404) throw new Falla('Esa voz ya no está en tu cuenta. Elige otra de la lista.');
  if (r.status === 429) throw new Falla('ElevenLabs está ocupado o llegaste a tu límite. Espera un minuto y prueba otra vez.');
  throw new Falla(`ElevenLabs no respondió bien (${r.status}). Prueba otra vez en un minuto.`);
}
// Solo las que el plan gratis puede usar desde otra web: las incluidas (premade) y las que diseñó el visitante (generated).
// Las de la biblioteca y las clonadas piden un plan de pago. -> [{ id, nombre, es }], primero las que son de español
export async function vocesEleven(clave) {
  const L = ((await eleven('/v2/voices?page_size=100', clave)).voices || []).filter(v => ['premade', 'generated'].includes(v.category)).map(v => ({ id: v.voice_id, nombre: v.name, es: v.labels?.language === 'es' || (v.verified_languages || []).some(l => l.language === 'es') }));
  if (!L.length) throw new Falla('Tu cuenta de ElevenLabs no tiene voces gratis ahora. Crea una con “Voice Design” en su página y vuelve a conectar.');
  return L.filter(v => v.es).concat(L.filter(v => !v.es));
}
export async function vozEleven(clave, id, guion, segundos, signal) {
  const r = await eleven(`/v1/text-to-speech/${encodeURIComponent(id)}/with-timestamps?output_format=mp3_44100_128`, clave, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: guion, model_id: 'eleven_multilingual_v2' }), signal });
  const { characters: C = [], character_start_times_seconds: A = [], character_end_times_seconds: Z = [] } = r.alignment || {}, marcas = []; let m = null;
  C.forEach((c, i) => { if (!c.trim()) { m = null; return; } if (!m) marcas.push(m = { t: A[i], d: 0, texto: '' }); m.texto += c; m.d = Z[i] - m.t; });
  if (!r.audio_base64 || !marcas.length) throw new Falla('La voz llegó cortada. Prueba otra vez.');
  return prepararVoz(await decodifica(Uint8Array.from(atob(r.audio_base64), c => c.charCodeAt(0)).buffer), marcas, guion, segundos);
}
export const limpiaGuion = t => { try { return $imp('planguard').clean_script(t); } catch (e) { throw e.args ? new Falla(e.message) : e; } };

// ---------------------------------------------------------------- 2. revisar el plan de la IA (igual que make_video.py check)
const abre = (plan, timings) => { $imp('planguard'); for (const n of Object.values(plan.cast || {})) if (/^skin\d$/.test(n)) $fs[`/assets/avatars_classic/${n}/avatar.json`] = 0; $fs['/v/plan.json'] = plan; $fs['/v/timings.json'] = timings; return $imp('plan_story').load('/v'); };
const enCamino = (path, t) => {
  const k = path.map(aJs).sort((a, b) => a[0] - b[0]), pt = q => [q[1], q[2], q.length > 4 ? q[4] : 0]; if (t <= k[0][0]) return pt(k[0]);
  for (let i = 1; i < k.length; i++) if (t <= k[i][0]) { const u = (t - k[i - 1][0]) / Math.max(1e-6, k[i][0] - k[i - 1][0]), a = pt(k[i - 1]), b = pt(k[i]); return a.map((v, j) => v + (b[j] - v) * u); } return pt(k[k.length - 1]);
};
const lejos = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function gancho(S, fps = 24) {                               // ¿pasa algo grande en el primer segundo?
  const fr = aJs(S.bake(fps)).frames.slice(0, fps); let gente = 0, talla = 0, cosas = 0;
  for (const [n, a0] of Object.entries(fr[0].actors)) for (const f of fr) { gente = Math.max(gente, lejos(a0.loc, f.actors[n].loc)); talla = Math.max(talla, Math.abs((f.actors[n].girth || 0) - (a0.girth || 0))); }
  for (const p of S.props) { const cae = p.get('drop'), ruta = p.get('path'); if (cae && (p.get('show') || 0) + .2 <= 1) cosas = Math.max(cosas, +cae); if (ruta?.length > 1) { const q = enCamino(ruta, 0); for (let j = 0; j < fr.length; j++) cosas = Math.max(cosas, lejos(q, enCamino(ruta, j / fps))); } }
  return [gente >= 2.5 || cosas >= 2.5 || talla >= .3, $fmt('people move max %.1f studs, props %.1f, size change %.2f', [gente, cosas, talla])];
}
// -> { plan, problemas, sirve }: sirve = se puede dibujar aunque queden detalles
export async function revisar(crudo, guion, timings, skins = [], sigue = () => { }) {
  const [limpio, errores] = $imp('planguard').clean_plan(aPy(crudo), guion, skins); if (errores.length) return { problemas: errores, sirve: false };
  const plan = aJs(limpio), L = [], sets = $imp('setinfo').SETS; let i = 0;
  try {
    for (const [n, faltan] of $imp('picture_check').check_plan(limpio)) for (const [w, need] of faltan) L.push($fmt('beat %s PICTURE: the line says %r but the beat stages none of: %s', [n, w, need]));
    const [, SEG, , build] = abre(plan, timings);
    for (; i < SEG.length; i++) {
      await respiro(); sigue();
      const S = build(i), set = SEG[i][3], di = t => L.push(`beat ${i}: ${t}`);
      if (!sets.has(set.replace('_night', '')) && !sets.has(set)) di($fmt('unknown set %r: build it (render/setlib) first', [set]));
      for (const [t, x, y, ov] of S.collisions()) di($fmt('bodies overlap: %s + %s at %.2fs (%.2f studs)', [x, y, t, ov]));
      for (const m of $imp('shot_check').check(S)) di(m);
      const c = [...S.cuts.map(q => q[0]), S.duration].sort((a, b) => a - b);
      for (let j = 1; j < c.length; j++) if (c[j] - c[j - 1] > 3.05) di($fmt('shot %.1f-%.1fs is %.1fs long (max 3 s)', [c[j - 1], c[j], c[j] - c[j - 1]]));
      if (i === 0) { const [ok, que] = gancho(S); if (!ok) di(`HOOK: nothing big happens in the first second (${que}): stage this premise's own action at w0 (a fall, crowd surge, crash, prop flying in, growing...)`); }
    }
  } catch (e) {
    if (e instanceof Parado) throw e;
    return { problemas: [`beat ${i} cannot be built: ${e.name}: ${e.message}`.slice(0, 320)], sirve: false };
  }
  return { plan, problemas: L.slice(0, 40), sirve: true };
}

// ---------------------------------------------------------------- 3. dibujar
let motor;
export function pelicula(plan, timings) {                    // escenas, sonidos y subtítulos
  const [fps, SEG, cuadros, build] = abre(plan, timings), segs = [], sfx = []; let antes = null;
  SEG.forEach(([, t0, t1, set], i) => {
    const b = build(i).bake(fps), [f0, f1] = cuadros(t0, t1), base = f0 / fps; sfx.push(...aJs($imp('foley').segment(b, base, set, antes))[0]); antes = set;
    const s = aJs(b); s.frames = s.frames.slice(0, f1 - f0); segs.push(s); for (const e of s.effects || []) if (e.kind === 'sfx') sfx.push([base + e.t, e.name, e.gain ?? 1, e.dur]);
  });
  const W = timings.words, T = timings.times, captions = W.map((w, k) => [T[k][0], k + 1 < W.length ? T[k + 1][0] : timings.duration, w.replace(/^[".,!?;:¿¡]+|[".,!?;:¿¡]+$/g, '').toLowerCase()]).filter(c => c[2]);
  return { fps, segs, captions, sfx: sfx.sort((a, b) => a[0] - b[0]) };
}
const muestras = new Map();
async function sonido(peli, x, dur) {
  const lista = Object.keys($fs).filter(k => /^\/assets\/sfx\/(?!amb_)/.test(k)).map(k => k.slice(12, -4)), faltan = new Set(peli.sfx.map(([t, n]) => cual(n, t, lista)).filter(n => n && !muestras.has(n)));
  await Promise.all([...faltan].map(async n => { const r = await fetch(`${DATOS}sonidos/${n}.mp3`); if (r.ok) muestras.set(n, await decodifica(await r.arrayBuffer())); }));
  return mezclar(x, peli.sfx, (n, t) => muestras.get(cual(n, t, lista)), dur);
}
const codifica = (Clase, conf, sale) => { let falla; const c = new Clase({ error: e => { falla = e; }, output: (p, m) => { const d = m?.decoderConfig?.description, data = new Uint8Array(p.byteLength); p.copyTo(data); sale(p, data, d && (ArrayBuffer.isView(d) ? new Uint8Array(d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength)) : new Uint8Array(d.slice(0)))); } }); c.configure(conf); return { c, ve() { if (falla) throw falla; }, async fin() { await c.flush(); c.close(); if (falla) throw falla; } }; };

// -> Blob del MP4. avisa(parte 0..1, texto); sigue() lanza Parado si el visitante cancela
export async function dibujar({ plan, timings, x, final, skins }, avisa = () => { }, sigue = () => { }) {
  const [w, h] = final ? [1080, 1920] : [540, 960], peli = pelicula(plan, timings), lienzo = document.createElement('canvas'), pics = [], son = []; let avcC, esd;
  lienzo.width = w; lienzo.height = h; const ctx = lienzo.getContext('2d', { alpha: false }), listo = sonido(peli, x, timings.duration); listo.catch(() => { });
  if (!motor || motor.gl.isContextLost()) motor = new Motor(document.createElement('canvas'), w, h); motor.medir(w, h);
  await motor.preparar(DATOS, peli, t => avisa(0, t), skins); sigue();
  const v = codifica(VideoEncoder, video(w, h), (p, data, d) => { if (d) avcC = d; pics.push({ data, ts: p.timestamp, clave: p.type === 'key' }); }), N = motor.cuadros.length;
  try {
    for (let k = 0; k < N; k++) {
      motor.dibujar(k); ctx.drawImage(motor.gl.canvas, 0, 0, w, h); subtitulo(ctx, w, h, peli.captions, k / peli.fps, peli.fps); marca(ctx, w, h);
      const f = new VideoFrame(lienzo, { timestamp: Math.round(k * 1e6 / peli.fps), duration: Math.round(1e6 / peli.fps) }); v.c.encode(f, { keyFrame: k % 48 === 0 }); f.close();
      do { await respiro(); sigue(); v.ve(); } while (v.c.encodeQueueSize > 6);
      if (motor.gl.isContextLost()) throw new Falla('La tarjeta de video se quedó sin memoria. Cierra otras pestañas y prueba otra vez.');
      if (k % 6 === 0) avisa((k + 1) / N);
    }
    await v.fin();
  } finally { if (v.c.state !== 'closed') v.c.close(); }
  avisa(1, 'Juntando imagen y sonido');
  const y = await listo, a = codifica(AudioEncoder, audio, (p, data, d) => { if (d) esd = d; son.push({ data, dur: 1024, clave: true }); });
  for (let i = 0; i < y.length; i += 4800) { const n = Math.min(4800, y.length - i), b = new Float32Array(n * 2), q = y.subarray(i, i + n); b.set(q); b.set(q, n); const d = new AudioData({ format: 'f32-planar', sampleRate: SR, numberOfFrames: n, numberOfChannels: 2, timestamp: Math.round(i / SR * 1e6), data: b }); a.c.encode(d); d.close(); }
  await a.fin(); sigue();
  for (let i = 1; i < pics.length; i++) if (pics[i].ts < pics[i - 1].ts) throw new Error('video desordenado');
  if (pics.length !== N || !avcC || !esd) throw new Error(`video incompleto: ${pics.length} de ${N}`);
  pics.forEach(p => { p.dur = 90000 / peli.fps; });
  return armarMP4({ w, h, video: pics, audio: son, avcC, esd, canales: 2, hz: SR });
}

// ---------------------------------------------------------------- "Mis videos": los últimos 5, guardados en el navegador del visitante
const caja = (modo, f) => new Promise((ok, mal) => { const a = indexedDB.open('townclips', 1); a.onupgradeneeded = () => a.result.createObjectStore('videos', { keyPath: 'id' }); a.onerror = () => mal(a.error); a.onsuccess = () => { const db = a.result, t = db.transaction('videos', modo), r = f(t.objectStore('videos')); t.oncomplete = () => { db.close(); ok(r.result); }; t.onerror = t.onabort = () => { db.close(); mal(t.error); }; }; });
export const misVideos = async () => (await caja('readonly', s => s.getAll()).catch(() => [])).sort((a, b) => b.cuando - a.cuando);
export async function guardar(v) { try { await caja('readwrite', s => s.put(v)); for (const viejo of (await misVideos()).slice(5)) await caja('readwrite', s => s.delete(viejo.id)); return true; } catch (e) { console.warn('no se pudo guardar', e); return false; } }
