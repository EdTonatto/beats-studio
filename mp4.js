// Junta os quadros H.264 e o áudio (AAC ou Opus) num arquivo MP4.
const u8 = (...a) => Uint8Array.from(a);
const u16 = v => u8(v >>> 8 & 255, v & 255);
const u32 = v => u8(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255);
const txt = s => Uint8Array.from(s, c => c.charCodeAt(0));
const junta = (...p) => { const o = new Uint8Array(p.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of p) { o.set(x, i); i += x.length; } return o; };
const caixa = (tipo, ...p) => { const c = junta(...p); return junta(u32(c.length + 8), txt(tipo), c); };
const cheia = (tipo, ver, flags, ...p) => caixa(tipo, u8(ver, flags >>> 16 & 255, flags >>> 8 & 255, flags & 255), ...p);
const tabela = n => junta(...n.map(u32));
const zeros = n => new Uint8Array(n);
const MATRIZ = tabela([0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000]);

function esds(asc) { // descrição do AAC
  const d = (tag, ...p) => { const c = junta(...p); return junta(u8(tag, c.length), c); };
  return cheia('esds', 0, 0, d(3, u16(1), u8(0), d(4, u8(0x40, 0x15, 0, 0, 0), u32(192000), u32(192000), d(5, asc)), d(6, u8(2))));
}

function faixa(id, t, deslocamento) {
  const video = t.tipo === 'video', total = t.amostras.reduce((s, a) => s + a.dur, 0);
  const durFilme = Math.round(total * 1000 / t.escala);
  const stts = []; for (const a of t.amostras) { const u = stts[stts.length - 1]; if (u && u[1] === a.dur) u[0]++; else stts.push([1, a.dur]); }
  const desc = video
    ? caixa('avc1', zeros(6), u16(1), zeros(16), u16(t.largura), u16(t.altura), u32(0x480000), u32(0x480000), u32(0), u16(1), zeros(32), u16(24), u16(0xffff), caixa('avcC', t.config))
    : caixa(t.codec === 'opus' ? 'Opus' : 'mp4a', zeros(6), u16(1), zeros(8), u16(t.canais), u16(16), u32(0), u32(t.codec === 'opus' ? 48000 * 65536 : t.escala * 65536),
      t.codec === 'opus' ? caixa('dOps', u8(0, t.canais), u16(t.config.length > 11 ? t.config[10] | t.config[11] << 8 : 312), u32(48000), u16(0), u8(0)) : esds(t.config));
  const chaves = t.amostras.map((a, i) => a.chave ? i + 1 : 0).filter(Boolean);
  const comp = video && t.amostras.some(a => a.atraso);
  const stbl = caixa('stbl',
    cheia('stsd', 0, 0, u32(1), desc),
    cheia('stts', 0, 0, u32(stts.length), tabela(stts.flat())),
    ...(video ? [cheia('stss', 0, 0, u32(chaves.length), tabela(chaves))] : []),
    ...(comp ? [cheia('ctts', 1, 0, u32(t.amostras.length), tabela(t.amostras.flatMap(a => [1, a.atraso])))] : []),
    cheia('stsc', 0, 0, u32(1), tabela([1, t.amostras.length, 1])),
    cheia('stsz', 0, 0, u32(0), u32(t.amostras.length), tabela(t.amostras.map(a => a.dados.length))),
    cheia('stco', 0, 0, u32(1), u32(deslocamento)));
  // pular: amostras de silêncio do codificador no começo; o player começa a tocar depois delas
  const edicao = t.pular ? [caixa('edts', cheia('elst', 0, 0, u32(1), u32(Math.round((total - t.pular) * 1000 / t.escala)), u32(t.pular), u16(1), u16(0)))] : [];
  return caixa('trak',
    cheia('tkhd', 0, 3, tabela([0, 0, id, 0, durFilme, 0, 0]), u16(0), u16(0), u16(video ? 0 : 0x100), u16(0), MATRIZ, u32(video ? t.largura * 65536 : 0), u32(video ? t.altura * 65536 : 0)),
    ...edicao,
    caixa('mdia',
      cheia('mdhd', 0, 0, tabela([0, 0, t.escala, total]), u16(0x55c4), u16(0)),
      cheia('hdlr', 0, 0, u32(0), txt(video ? 'vide' : 'soun'), zeros(12), u8(0)),
      caixa('minf', video ? cheia('vmhd', 0, 1, zeros(8)) : cheia('smhd', 0, 0, zeros(4)),
        caixa('dinf', cheia('dref', 0, 0, u32(1), cheia('url ', 0, 1))), stbl)));
}

// faixas: [{tipo, escala, config, amostras:[{dados, dur, chave, atraso}], largura, altura, canais, codec, pular}]
export function montarMP4(faixas) {
  const ftyp = caixa('ftyp', txt('isom'), u32(512), txt('isomiso2avc1mp41'));
  const tamanhos = faixas.map(f => f.amostras.reduce((s, a) => s + a.dados.length, 0));
  const inicio = []; let pos = 0; for (const t of tamanhos) { inicio.push(pos); pos += t; }
  const moov = base => {
    const dur = Math.max(...faixas.map(f => Math.round(f.amostras.reduce((s, a) => s + a.dur, 0) * 1000 / f.escala)));
    return caixa('moov', cheia('mvhd', 0, 0, tabela([0, 0, 1000, dur, 0x10000]), u16(0x100), zeros(10), MATRIZ, zeros(24), u32(faixas.length + 1)),
      ...faixas.map((f, i) => faixa(i + 1, f, base + inicio[i])));
  };
  const base = ftyp.length + moov(0).length + 8;   // moov no começo: abre mais rápido
  return new Blob([ftyp, moov(base), u32(pos + 8), txt('mdat'), ...faixas.flatMap(f => f.amostras.map(a => a.dados))], { type: 'video/mp4' });
}
