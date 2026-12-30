// Arma un archivo MP4 (H.264 + AAC) con los pedazos que entrega el navegador. Sin librerias.
const txt = s => [...s].map(c => c.charCodeAt(0)), u16 = n => [n >> 8 & 255, n & 255], u32 = n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255];
const caja = (t, ...c) => { const d = c.flat(1); return [...u32(d.length + 8), ...txt(t), ...d]; };
const plena = (t, v, f, ...c) => caja(t, [v, f >> 16 & 255, f >> 8 & 255, f & 255], ...c);
const MAT = [65536, 0, 0, 0, 65536, 0, 0, 0, 0x40000000].flatMap(u32);

export function armarMP4({ w, h, video, audio, avcC, esd, canales, hz }) {
  // video/audio: [{data:Uint8Array, dur, clave}] con dur en su propia escala (video: 90000, audio: hz)
  const suma = p => p.reduce((s, x) => s + x.dur, 0);
  const pistas = [{ m: video, esc: 90000 }]; if (audio.length) pistas.push({ m: audio, esc: hz });
  const total = Math.max(...pistas.map(p => Math.round(suma(p.m) / p.esc * 1000)));
  const moov = base => {
    let pos = base; const traks = pistas.map((p, i) => {
      const V = i === 0, off = pos, tam = p.m.reduce((s, x) => s + x.data.length, 0); pos += tam;
      const stts = []; for (const x of p.m) { const u = stts[stts.length - 1]; if (u && u[1] === x.dur) u[0]++; else stts.push([1, x.dur]); }
      const claves = p.m.flatMap((x, j) => x.clave ? [j + 1] : []);
      const L = n => [0x80 | n >> 21 & 127, 0x80 | n >> 14 & 127, 0x80 | n >> 7 & 127, n & 127];
      const entrada = V
        ? caja('avc1', [0, 0, 0, 0, 0, 0, 0, 1], new Array(16).fill(0), u16(w), u16(h), u32(0x480000), u32(0x480000), u32(0), u16(1), new Array(32).fill(0), u16(24), [255, 255], caja('avcC', [...avcC]), caja('colr', txt('nclx'), u16(1), u16(1), u16(1), [0]))
        : caja('mp4a', [0, 0, 0, 0, 0, 0, 0, 1], new Array(8).fill(0), u16(canales), u16(16), u32(0), u32(hz * 65536),
          plena('esds', 0, 0, [3, ...L(3 + 5 + 13 + 5 + esd.length + 5 + 1)], u16(1), [0], [4, ...L(13 + 5 + esd.length)], [0x40, 0x15, 0, 0, 0], u32(160000), u32(128000), [5, ...L(esd.length)], [...esd], [6, ...L(1), 2]));
      return caja('trak',
        plena('tkhd', 0, 3, u32(0), u32(0), u32(i + 1), u32(0), u32(Math.round(suma(p.m) / p.esc * 1000)), new Array(8).fill(0), u16(0), u16(0), u16(V ? 0 : 256), u16(0), MAT, u32(V ? w * 65536 : 0), u32(V ? h * 65536 : 0)),
        caja('mdia', plena('mdhd', 0, 0, u32(0), u32(0), u32(p.esc), u32(suma(p.m)), u16(0x55c4), u16(0)),
          plena('hdlr', 0, 0, u32(0), txt(V ? 'vide' : 'soun'), new Array(12).fill(0), txt('TownClips'), [0]),
          caja('minf', V ? plena('vmhd', 0, 1, new Array(8).fill(0)) : plena('smhd', 0, 0, u32(0)),
            caja('dinf', plena('dref', 0, 0, u32(1), plena('url ', 0, 1))),
            caja('stbl', plena('stsd', 0, 0, u32(1), entrada), plena('stts', 0, 0, u32(stts.length), stts.flat().flatMap(u32)),
              V ? plena('stss', 0, 0, u32(claves.length), claves.flatMap(u32)) : [],
              plena('stsc', 0, 0, u32(1), u32(1), u32(p.m.length), u32(1)), plena('stsz', 0, 0, u32(0), u32(p.m.length), p.m.flatMap(x => u32(x.data.length))), plena('stco', 0, 0, u32(1), u32(off))))));
    });
    return caja('moov', plena('mvhd', 0, 0, u32(0), u32(0), u32(1000), u32(total), u32(65536), u16(256), new Array(10).fill(0), MAT, new Array(24).fill(0), u32(pistas.length + 1)), ...traks);
  };
  const ftyp = caja('ftyp', txt('isom'), u32(512), txt('isomiso2avc1mp41')), n = moov(0).length;
  const mdat = pistas.reduce((s, p) => s + p.m.reduce((a, x) => a + x.data.length, 0), 0);
  return new Blob([new Uint8Array(ftyp), new Uint8Array(moov(ftyp.length + n + 8)), new Uint8Array([...u32(mdat + 8), ...txt('mdat')]), ...pistas.flatMap(p => p.m.map(x => x.data))], { type: 'video/mp4' });
}
