// Música escrita (MIDI ou partitura em texto) para o sintetizador do arranjo.js. Sem IA e sem adivinhar nota.
// lerMidi: arquivo .mid -> partes. montarPartitura: escolhe melodia, baixo, harmonia e bateria.
// comporPartitura: JSON escrito pelo Claude -> partitura. escreverMidi: partitura -> .mid. O mesmo código serve à página e ao Python.
function lerMidi(bytes) {
  const b = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), ruim = m => { throw new Error('Não consegui ler esse MIDI: ' + m); };
  let p = 0; const u8 = () => { if (p >= b.length) ruim('o arquivo está cortado.'); return b[p++]; }, u16 = () => u8() << 8 | u8(), u32 = () => u16() * 65536 + u16(), var7 = () => { let v = 0; for (let i = 0; i < 4; i++) { const x = u8(); v = v << 7 | x & 127; if (!(x & 128)) break; } return v; };
  const id = () => String.fromCharCode(u8(), u8(), u8(), u8());
  if (b.length >= 12 && String.fromCharCode(...b.subarray(0, 4)) === 'RIFF') { p = 12; while (p + 8 <= b.length && id() !== 'data') { const n = u8() | u8() << 8 | u8() << 16 | u8() << 24; p += n + (n & 1); } p += 4; }   // .rmi
  if (b.length < p + 14 || id() !== 'MThd') ruim('ele não parece um arquivo .mid.');
  const tam = u32(), fim0 = p + tam, formato = u16(), ntr = u16(), div = u16(); p = fim0;
  if (formato === 2) ruim('este tipo (formato 2) não é aceito.');
  const tempos = [], compassos = [], trilhas = []; let fimTick = 0;
  for (let k = 0; k < ntr && p + 8 <= b.length; k++) {
    const nome = id(), n = u32(), fim = Math.min(b.length, p + n); if (nome !== 'MTrk') { p = fim; k--; continue; }
    const tr = { nome: '', canais: {} }, abertas = {}; let t = 0, st = 0;
    const canal = c => tr.canais[c] ||= { programa: 0, notas: [] };
    const fecha = (c, m) => { const l = abertas[c * 128 + m]; if (l?.length) { const a = l.shift(); canal(c).notas.push({ a: a.t, f: t, m, v: a.v }); } };
    while (p < fim) {
      t += var7(); let x = u8(); if (x < 128) { if (!st) ruim('há um evento inválido.'); p--; x = st; } else if (x < 240) st = x;
      if (x === 255) { const tipo = u8(), L = var7(), d = b.subarray(p, p + L); p += L; if (tipo === 81 && L === 3) tempos.push({ t, us: d[0] << 16 | d[1] << 8 | d[2] }); else if (tipo === 88 && L >= 2) compassos.push({ t, n: d[0], d: 2 ** d[1] }); else if (tipo === 3 && !tr.nome) tr.nome = new TextDecoder('latin1').decode(d).replace(/[^\x20-\xff]/g, '').trim(); else if (tipo === 47) break; continue; }
      if (x === 240 || x === 247) { p += var7(); continue; } if (x > 240) { p += x === 242 ? 2 : x === 241 || x === 243 ? 1 : 0; continue; }
      const c = x & 15, q = x >> 4, d1 = u8(), d2 = q === 12 || q === 13 ? 0 : u8();
      if (q === 9 && d2) (abertas[c * 128 + d1] ||= []).push({ t, v: d2 / 127 }); else if (q === 8 || q === 9) fecha(c, d1); else if (q === 12) canal(c).programa = d1;
    }
    for (const q of Object.keys(abertas)) while (abertas[q].length) fecha(q >> 7, q & 127);
    fimTick = Math.max(fimTick, t); p = fim; trilhas.push(tr);
  }
  // de ticks para segundos, seguindo as mudanças de andamento
  tempos.sort((a, c) => a.t - c.t); if (!tempos.length || tempos[0].t > 0) tempos.unshift({ t: 0, us: 500000 });
  const smpte = div & 32768 ? 1 / ((256 - (div >> 8)) * (div & 255)) : 0; if (!smpte && !div) ruim('falta a divisão de tempo.');
  let ac = 0; tempos.forEach((x, i) => { if (i) ac += (x.t - tempos[i - 1].t) * tempos[i - 1].us / 1e6 / div; x.s = ac; });
  const seg = t => { if (smpte) return t * smpte; let i = tempos.length - 1; while (i && tempos[i].t > t) i--; return tempos[i].s + (t - tempos[i].t) * tempos[i].us / 1e6 / div; };
  const uso = {}; tempos.forEach((x, i) => { const d = (tempos[i + 1]?.t ?? fimTick) - x.t; uso[x.us] = (uso[x.us] || 0) + Math.max(0, d); });
  const us = smpte ? 500000 : Number(Object.entries(uso).sort((a, c) => c[1] - a[1])[0][0]), partes = [];
  for (const tr of trilhas) for (const [c, x] of Object.entries(tr.canais)) if (x.notas.length) partes.push({ nome: tr.nome, canal: +c, programa: x.programa, bateria: +c === 9, notas: x.notas.map(n => ({ t: seg(n.a), d: Math.max(.03, seg(n.f) - seg(n.a)), m: n.m, v: n.v })).sort((a, d) => a.t - d.t || d.m - a.m) });
  if (!partes.length) ruim('não há nenhuma nota dentro dele.');
  const batidas = [], passo = smpte ? .5 / smpte : div; for (let t = 0; t <= fimTick && batidas.length < 20000; t += passo) batidas.push(seg(t));
  return { bpm: 6e7 / us, constante: smpte || new Set(tempos.map(x => x.us)).size === 1, compasso: compassos[0]?.n || 4, batidas, partes };
}

// nome que a pessoa reconhece na lista de melodias
const FAMILIAS_MIDI = ['Piano', 'Percussão melódica', 'Órgão ou sanfona', 'Violão ou guitarra', 'Baixo', 'Cordas', 'Conjunto ou voz', 'Metais', 'Sopros', 'Flauta', 'Sintetizador (solo)', 'Sintetizador (fundo)', 'Efeito', 'Étnico', 'Percussão', 'Efeito sonoro'];
function montarPartitura(midi, op = {}) {
  const partes = midi.partes.map((x, i) => ({ ...x, i })), tons = partes.filter(x => !x.bateria && x.programa < 112), fimM = Math.max(...partes.flatMap(x => x.notas.map(n => n.t + n.d)));
  if (!tons.length) throw new Error('Esse MIDI só tem bateria: falta a melodia.');
  const med = v => { const s = [...v].sort((a, b) => a - b); return s[s.length >> 1] ?? 0; };
  for (const x of tons) {
    const n = x.notas; let junto = 0, cobre = 0, ate = -1; for (let i = 1; i < n.length; i++) if (n[i].t - n[i - 1].t < .03) junto++; for (const q of n) { cobre += Math.max(0, q.t + Math.min(q.d, 1.5) - Math.max(ate, q.t)); ate = Math.max(ate, q.t + Math.min(q.d, 1.5)); }
    x.alt = med(n.map(q => q.m)); x.mono = 1 - junto / n.length; x.cobre = cobre / fimM; const s = x.nome.toLowerCase();
    x.nota = 1.6 * x.mono + 1.5 * Math.min(.7, x.cobre) + .5 * med(n.map(q => q.v)) + Math.min(1, n.length / 60) * .6 + (x.alt >= 58 && x.alt <= 86 ? .7 : x.alt < 50 ? -1.6 : 0) + (/melod|vocal|voice|voz|lead|sing|canto|solo|tune/.test(s) ? 3 : 0) - (/bass|baixo|acomp|backing|chord|pad|harm|rhythm|fx/.test(s) ? 1.5 : 0) + ((x.programa >= 32 && x.programa < 40) ? -2.5 : x.programa >= 88 && x.programa < 104 ? -.6 : 0);
    x.grave = (/bass|baixo|contrab/.test(s) ? 3 : 0) + (x.programa >= 32 && x.programa < 40 ? 3 : 0) + (x.alt < 50 ? 1.5 : 0) + x.mono;
  }
  const ordem = [...tons].sort((a, b) => b.nota - a.nota), mel = tons.find(x => x.i === op.melodia) || ordem[0], baixoT = tons.filter(x => x !== mel && x.grave >= 2.4).sort((a, b) => b.grave - a.grave)[0];
  // linha de cima da melodia; o que sobrar dela vira harmonia
  const melodia = [], sobra = [], topo = (l, dest) => { let i = 0; while (i < l.length) { let j = i, k = i; while (j < l.length && l[j].t - l[i].t < .03) { if (l[j].m > l[k].m) k = j; j++; } for (let q = i; q < j; q++) (q === k ? dest : sobra).push({ ...l[q] }); i = j; } };
  topo(mel.notas, melodia);
  // uma nota bem mais grave no meio de uma nota longa é acompanhamento da mão direita, não melodia
  for (let i = melodia.length - 1; i > 0; i--) { const a = melodia[i - 1], x = melodia[i]; if (mel.mono < .85 && x.t < a.t + a.d - .05 && x.m < a.m - 7) sobra.push(melodia.splice(i, 1)[0]); }
  // quando a melodia descansa mais de um compasso, outra parte aguda assume
  const comp = 60 / midi.bpm * (midi.compasso || 4), usados = new Set([mel, baixoT]);
  if (op.melodia === undefined || op.melodia === null) for (const x of ordem) { if (usados.has(x) || x.alt < 55 || x.nota < 2.2) continue; const livre = (t, d) => !melodia.some(q => q.t < t + d + comp * .25 && q.t + q.d > t - comp * .25), buracos = []; let ant = 0; for (const q of [...melodia, { t: fimM, d: 0 }]) { if (q.t - ant > comp) buracos.push([ant, q.t]); ant = Math.max(ant, q.t + q.d); } const entra = x.notas.filter(n => buracos.some(([a, b]) => n.t >= a && n.t + Math.min(n.d, .3) <= b) && livre(n.t, Math.min(n.d, .2))); if (entra.length > 3) { const s = new Set(entra), novo = []; topo(entra, novo); melodia.push(...novo); melodia.sort((a, b) => a.t - b.t); x.resto = x.notas.filter(n => !s.has(n)); } }
  let grave = (baixoT ? baixoT.notas : []).map(n => ({ ...n })), harm = [...sobra, ...tons.filter(x => x !== mel && x !== baixoT).flatMap(x => x.resto || x.notas).map(n => ({ ...n }))].sort((a, b) => a.t - b.t || b.m - a.m);
  if (!grave.length) { const g = []; let i = 0; while (i < harm.length) { let j = i, k = i; while (j < harm.length && harm[j].t - harm[i].t < .03) { if (harm[j].m < harm[k].m) k = j; j++; } if (harm[k].m < 55) g.push(k); i = j; } const s = new Set(g); grave = harm.filter((_, q) => s.has(q)); harm = harm.filter((_, q) => !s.has(q)); }
  for (const l of [melodia, grave]) { l.sort((a, b) => a.t - b.t || (l === grave ? a.m - b.m : b.m - a.m)); for (let i = l.length - 1; i > 0; i--) if (l[i].t - l[i - 1].t < .03) l.splice(i, 1); for (let i = 0; i < l.length - 1; i++) l[i].d = Math.max(.05, Math.min(l[i].d, l[i + 1].t - l[i].t)); }
  // no máximo 4 notas de fundo por ataque, sem dobrar a melodia
  const fundo = []; let i = 0; while (i < harm.length) { let j = i; const v = new Map(); while (j < harm.length && harm[j].t - harm[i].t < .03) { if (!v.has(harm[j].m)) v.set(harm[j].m, harm[j]); j++; } fundo.push(...[...v.values()].slice(0, 4)); i = j; }
  const c = med(melodia.map(x => x.m)); let sobe = 0; while (c + sobe < 64) sobe += 12; while (c + sobe > 81) sobe -= 12; for (const x of melodia) x.m += sobe; for (const x of fundo) { while (x.m < 50) x.m += 12; while (x.m > 84) x.m -= 12; }
  const forte = Math.max(.2, ...melodia.map(x => x.v)), golpes = [];
  for (const x of partes.filter(q => q.bateria)) for (const n of x.notas) { const m = n.m, k = m === 35 || m === 36 || (m >= 41 && m <= 45) ? 'bumbo' : m >= 37 && m <= 40 || (m >= 47 && m <= 50 && m !== 49) || m === 54 ? 'caixa' : 'prato'; golpes.push({ t: n.t, d: 0, k, v: n.v * (m >= 41 && m <= 50 && ![42, 44, 46, 49].includes(m) ? .75 : 1) }); }
  const semBateria = golpes.filter(x => x.k !== 'prato').length < fimM * .15;
  if (semBateria && op.levada !== false) { golpes.length = 0; const C = midi.compasso || 4; midi.batidas.forEach((t, k) => { if (t > fimM - .1) return; const m = (midi.batidas[k + 1] ?? t + 60 / midi.bpm) - t; if (m < .22 && k % 2) return; golpes.push({ t, d: 0, k: k % C === 0 || (C === 4 && k % C === 2) ? 'bumbo' : 'caixa', v: k % C === 0 ? .8 : .45 }); if (m >= .36) golpes.push({ t: t + m / 2, d: 0, k: 'prato', v: .4 }); }); }
  // a música começa em 0,35 s e sobra um respiro no fim para a chamada de comentar
  const ini = Math.min(...[...melodia, ...grave, ...fundo].map(x => x.t)), mv = .35 - ini, ajeita = l => l.map(x => ({ ...x, t: x.t + mv })).filter(x => x.t >= 0), P = { melodia: ajeita(melodia).map(x => ({ ...x, g: Math.max(.55, Math.min(1, x.v / forte)) })), grave: ajeita(grave), harmonia: ajeita(fundo), acordes: [], golpes: ajeita(golpes) };
  const fim = Math.max(...[...P.melodia, ...P.grave, ...P.harmonia].map(x => x.t + x.d)), dur = Math.round((fim + (fim < 100 ? 3.8 : 1.5)) * 100) / 100;
  const rotulo = x => `${x.nome && !/^(track|untitled|staff)?\s*\d*$/i.test(x.nome) ? x.nome.slice(0, 32) + ' · ' : ''}${FAMILIAS_MIDI[x.programa >> 3]} (${x.notas.length} notas)`;
  return { partitura: P, dur, bpm: midi.bpm, constante: !!midi.constante, batidas: midi.batidas.map(t => t + mv).filter(t => t >= 0 && t < dur), escolhida: mel.i, semBateria, melodias: ordem.map(x => ({ i: x.i, nome: rotulo(x) })) };
}

// Partitura em texto: { titulo, bpm, levada, compasso, partes: { A: { melodia, acordes, segunda?, baixo? } }, ordem: [['A', 1], ...] }
// melodia "A4:1 A4:.5 r:.5 C#5:1" (duração em batidas; r = pausa; | é só para ler). acordes "Dm:4 C:4". Número da ordem = força, de 0 a 4.
function comporPartitura(j) {
  const erro = m => { throw new Error('Partitura: ' + m); }, bpm = Number(j.bpm), b = 60 / bpm, NOTA = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }; if (!(bpm >= 40 && bpm <= 240)) erro('bpm precisa estar entre 40 e 240.');
  const sinal = s => s === '#' ? 1 : s === 'b' ? -1 : 0, itens = (s, onde) => String(s || '').split(/[\s|]+/).filter(Boolean).map(x => { const [a, d] = x.split(':'), q = Number(d); if (!(q > 0)) erro(`"${x}" em ${onde} está sem duração (ex.: A4:1).`); return [a, q]; });
  const notas = (s, onde) => itens(s, onde).map(([a, d]) => { if (/^[rR]$/.test(a)) return [null, d]; const q = a.match(/^([A-G])([#b]?)(-?\d)$/); if (!q) erro(`não entendi a nota "${a}" em ${onde}.`); return [NOTA[q[1]] + sinal(q[2]) + 12 * (Number(q[3]) + 1), d]; });
  const acordes = (s, onde) => itens(s, onde).map(([a, d]) => { const q = a.match(/^([A-G])([#b]?)(m?)$/); if (!q) erro(`não entendi o acorde "${a}" em ${onde} (use C, Dm, F#m, Bb).`); return [(NOTA[q[1]] + sinal(q[2]) + 12) % 12, q[3] ? 1 : 0, d]; });
  const soma = l => l.reduce((a, x) => a + x[x.length - 1], 0), P = { melodia: [], grave: [], harmonia: [], acordes: [], golpes: [] }, C = j.compasso || (j.levada === 'valsa' ? 3 : 4), g = (t, k, v) => P.golpes.push({ t, d: 0, k, v }); let t = .35;
  if (!j.partes || !Array.isArray(j.ordem) || !j.ordem.length) erro('faltam "partes" e "ordem".');
  j.ordem.forEach(([nome, f = 2], si) => {
    const s = j.partes[nome]; if (!s) erro(`a parte "${nome}" não existe.`); const mel = notas(s.melodia, nome + '.melodia'), ac = acordes(s.acordes, nome + '.acordes'), B = soma(mel), t0 = t;
    for (const [l, q] of [[ac, 'acordes'], ...(s.segunda ? [[notas(s.segunda), 'segunda']] : []), ...(s.baixo ? [[notas(s.baixo), 'baixo']] : [])]) if (Math.abs(soma(l) - B) > .01) erro(`na parte "${nome}", a melodia tem ${B} batidas e "${q}" tem ${soma(l)}.`);
    const poe = (l, dest, fn) => { let x = t0; for (const [m, d] of l) { if (m !== null) dest.push(fn(x, d * b, m)); x += d * b; } };
    poe(mel, P.melodia, (x, d, m) => ({ t: x, d: d * .94, m, v: 1, g: 1 })); if (f >= 4) poe(mel, P.melodia, (x, d, m) => ({ t: x, d: d * .9, m: m + 12, v: 1, g: .3 })); if (s.segunda && f >= 2) poe(notas(s.segunda), P.melodia, (x, d, m) => ({ t: x, d: d * .94, m, v: 1, g: .42 }));
    if (s.baixo) poe(notas(s.baixo), P.grave, (x, d, m) => ({ t: x, d: d * .9, m, v: 1 }));
    let k = 0, x = t0; for (const [r, me, d] of ac) { for (let z = 0; z < d; z += 2) P.acordes.push({ t: x + z * b, d: Math.min(2, d - z) * b, r, me }); if (!s.baixo) for (let z = 0; z < d; z++) { const T = x + z * b, o = 36 + r, l = Math.min(1, d - z); if (f < 1 || C === 3) { if (C !== 3 || (k + z) % 3 === 0) P.grave.push({ t: T, d: b * l * .8, m: o }); } else { P.grave.push({ t: T, d: b * .42, m: o }); if (l === 1) P.grave.push({ t: T + b / 2, d: b * .4, m: z % 2 ? o + 7 : o + 12 }); } } k += d; x += d * b; }
    for (let z = 0; z < B - .01; z++) { const T = t0 + z * b, n = z % C, meia = z + .5 < B; if (C === 3) { g(T, n ? 'caixa' : 'bumbo', n ? .4 + .06 * f : .85); if (f >= 2 && meia) g(T + b / 2, 'prato', .5); } else if (j.levada === 'rock') { if (n % 2 === 0) g(T, 'bumbo', 1); else if (f >= 1) g(T, 'caixa', .8); g(T, 'prato', .5); if (meia) g(T + b / 2, 'prato', .5); if (f >= 3 && n === 2 && meia) g(T + b / 2, 'bumbo', .7); } else if (j.levada !== 'nenhuma') { g(T, 'bumbo', f ? 1 : .7); if (meia) g(T + b / 2, f >= 1 ? 'caixa' : 'prato', f >= 1 ? .65 + .08 * f : .5); if (f >= 2 && z + .75 < B) { g(T + b / 4, 'prato', .6); g(T + b * .75, 'prato', .6); } } }
    if (j.ordem[si + 1] && B >= 4 && f >= 1 && C === 4 && j.levada !== 'nenhuma') [.5, .65, .8, 1].forEach((v, q) => g(t0 + (B - 1 + q / 4) * b, 'caixa', v));
    t = t0 + B * b;
  });
  if (j.fim !== false) { const [r, me] = (l => l[l.length - 1])(acordes(j.partes[j.ordem.at(-1)[0]].acordes)); const u = P.melodia.filter(x => x.g === 1).at(-1).m; let m = Math.round((u - r) / 12) * 12 + r; P.melodia.push({ t, d: 2 * b, m, v: 1, g: 1 }, { t, d: 2 * b, m: m + 7, v: 1, g: .4 }); P.grave.push({ t, d: 2 * b, m: 36 + r }); P.acordes.push({ t, d: 2 * b, r, me }); g(t, 'bumbo', 1); g(t, 'caixa', .8); t += 2 * b; }
  P.melodia.sort((a, c) => a.t - c.t || c.g - a.g); P.grave.sort((a, c) => a.t - c.t); const dur = Math.ceil(t + 3.6);
  return { partitura: P, dur, bpm, constante: true, compasso: C, titulo: j.titulo || 'Musica', batidas: Array.from({ length: Math.floor((dur - .35) / b) }, (_, i) => .35 + i * b) };
}

function escreverMidi({ partitura: P, bpm, titulo = 'Musica', compasso = 4 }) {
  const PPQ = 480, tk = s => Math.max(0, Math.round((s - .35) * bpm / 60 * PPQ)), v7 = n => { const r = [n & 127]; while (n >>= 7) r.unshift(n & 127 | 128); return r; }, txt = (tipo, s) => { const a = [...s].map(c => c.charCodeAt(0) < 256 ? c.charCodeAt(0) : 63); return [0, 255, tipo, ...v7(a.length), ...a]; }, u32 = n => [n >>> 24, n >> 16 & 255, n >> 8 & 255, n & 255];
  const bloco = d => [77, 84, 114, 107, ...u32(d.length + 4), ...d, 0, 255, 47, 0], us = Math.round(6e7 / bpm);
  const trilha = (nome, c, prog, notas) => { const e = []; for (const x of notas) { const v = Math.max(1, Math.min(127, Math.round(127 * (x.g ?? x.v ?? .8)))), a = tk(x.t); e.push([a, 1, 144 | c, x.m, v], [Math.max(a + 12, tk(x.t + x.d)), 0, 128 | c, x.m, 0]); } e.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const d = [...txt(3, nome), ...(c === 9 ? [] : [0, 192 | c, prog])]; let t = 0; for (const [q, , s, m, v] of e) { d.push(...v7(q - t), s, m, v); t = q; } return bloco(d); };
  const pad = P.acordes.flatMap(a => [a.r, a.r + (a.me ? 3 : 4), a.r + 7].map(z => ({ t: a.t, d: a.d * .97, m: 60 + z - (a.r > 6 ? 12 : 0), v: .5 }))), partes = [trilha('Melodia', 0, 80, P.melodia.filter(x => (x.g ?? 1) >= .55)), trilha('Segunda voz', 1, 81, P.melodia.filter(x => (x.g ?? 1) < .55)), trilha('Baixo', 2, 33, P.grave), trilha('Harmonia', 3, 48, [...pad, ...(P.harmonia || [])]), trilha('Bateria', 9, 0, P.golpes.map(x => ({ ...x, d: .06, g: undefined, m: { bumbo: 36, caixa: 38, prato: 42 }[x.k] })))];
  return Uint8Array.from([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, partes.length + 1, PPQ >> 8, PPQ & 255, ...bloco([...txt(3, titulo), 0, 255, 81, 3, us >> 16, us >> 8 & 255, us & 255, 0, 255, 88, 4, compasso, 2, 24, 8]), ...partes.flat()]);
}
if (typeof module !== 'undefined') module.exports = { lerMidi, montarPartitura, comporPartitura, escreverMidi };
