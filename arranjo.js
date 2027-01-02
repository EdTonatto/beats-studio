// Versões 8-bit e 16-bit sem vocal: lê a melodia cantada, o baixo, os acordes e a bateria das faixas separadas e toca tudo num
// sintetizador de videogame. Mesmo código na página e no Python (que o roda no Chrome). Sem imports nem Math.random.
function arranjarChip(faixas, mapa, dur, estilo = '8bit', SRE = 22050, SAI = 48000) {
  const n = Math.round(dur * SRE), vazio = new Float32Array(n), lim = (x, a, b) => Math.max(a, Math.min(b, x));
  const junta = ks => { const v = new Float32Array(n); for (const k of ks) { const f = faixas[k]; if (f) for (let i = 0; i < Math.min(n, f.length); i++) v[i] += f[i]; } return v; };
  const voz = junta(['vocals']), baixo = junta(['bass']), bat = junta(['drums']), acomp = junta(['other', 'guitar', 'piano']);
  const HOP = 256, FPS = SRE / HOP, Q = Math.floor(n / HOP);
  const rms = y => { const r = new Float32Array(Q); for (let q = 0; q < Q; q++) { let s = 0; const a = Math.max(0, q * HOP - 256), b = Math.min(n, a + 768); for (let i = a; i < b; i++) s += y[i] * y[i]; r[q] = Math.sqrt(s / (b - a || 1)); } return r; };
  const perc = (v, p) => { const s = Float32Array.from(v).sort(); return s[Math.min(s.length - 1, Math.floor(s.length * p))] || 0; };
  const forte = Math.max(perc(rms(junta(['vocals', 'bass', 'drums', 'other', 'guitar', 'piano'])), .9), 1e-5);
  const batidas = (mapa.batidas || []).filter(t => t >= 0 && t < dur), spb = 60 / (mapa.bpm || 120);

  // ---------- altura, quadro a quadro: YIN com caminho de menor custo, para não pular de oitava ----------
  function alturas(y0, fMin, fMax, dec, jan) {
    const sr = SRE / dec, m = Math.floor(n / dec), y = new Float32Array(m);
    for (let i = 0; i < m; i++) { let s = 0; for (let k = 0; k < dec; k++) s += y0[i * dec + k]; y[i] = s / dec; }
    const tMin = Math.max(2, Math.floor(sr / fMax)), tMax = Math.ceil(sr / fMin), d = new Float32Array(tMax + 2), e = rms(y0), teto = perc(e, .95), corte = Math.max(teto * .07, forte * .035);
    const cand = [];
    for (let q = 0; q < Q; q++) {
      const a = Math.floor(q * HOP / dec) - (jan >> 1), c = [];
      if (e[q] > corte && a >= 0 && a + jan + tMax + 1 < m) {
        let ac = 0; d[0] = 1;
        for (let t = 1; t <= tMax + 1; t++) { let s = 0; for (let i = a; i < a + jan; i++) { const z = y[i] - y[i + t]; s += z * z; } ac += s; d[t] = ac > 0 ? s * t / ac : 1; }
        for (let t = tMin; t <= tMax; t++) if (d[t] < .55 && d[t] <= d[t - 1] && d[t] < d[t + 1]) { const p = (d[t - 1] - d[t + 1]) / (2 * (d[t - 1] - 2 * d[t] + d[t + 1]) || 1); c.push({ p: 69 + 12 * Math.log2(sr / (t + lim(p, -.5, .5)) / 440), c: d[t] + .0006 * t / tMin }); }
        c.sort((u, v) => u.c - v.c); c.length = Math.min(5, c.length);
      }
      c.push({ p: 0, c: .34 }); cand.push(c);                          // p = 0: sem altura
    }
    let ant = cand[0].map(x => x.c); const volta = [];
    for (let q = 1; q < Q; q++) { const at = [], vo = []; for (const x of cand[q]) { let m2 = 1e9, k2 = 0; cand[q - 1].forEach((w, k) => { const s = ant[k] + (x.p && w.p ? Math.min(.6, .035 * Math.abs(x.p - w.p)) : x.p || w.p ? .09 : 0); if (s < m2) { m2 = s; k2 = k; } }); at.push(m2 + x.c); vo.push(k2); } ant = at; volta.push(vo); }
    const P = new Float32Array(Q); let k = ant.indexOf(Math.min(...ant)); for (let q = Q - 1; q >= 0; q--) { P[q] = cand[q][k].p; if (q) k = volta[q - 1][k]; }
    return { P, e };
  }
  const mediana = (v, r) => v.map((x, i) => { if (!x) return 0; const w = []; for (let k = i - r; k <= i + r; k++) if (v[k]) w.push(v[k]); w.sort((a, b) => a - b); return w[w.length >> 1]; });
  // ---------- notas: muda de altura, para de soar ou é atacada de novo ----------
  function notasDe({ P, e }, minimo) {
    let sx = 0, sy = 0; for (const p of P) if (p) { sx += Math.cos(p * 2 * Math.PI); sy += Math.sin(p * 2 * Math.PI); }
    const desafino = Math.atan2(sy, sx) / (2 * Math.PI), S = mediana(Array.from(P), 3).map(p => p ? p - desafino : 0), r = []; let at = null;
    const fecha = q => { if (at) { at.f = q; if (at.f - at.a >= minimo) r.push(at); at = null; } };
    for (let q = 0; q < Q; q++) {
      if (!S[q]) { if (at && !S[q + 1]) fecha(q); continue; }
      const meio = Math.round(S[q]);
      if (at) {
        let muda = Math.abs(S[q] - at.m) > .62; for (let k = 1; k < 4 && muda; k++) if (!S[q + k] || Math.abs(S[q + k] - at.m) <= .55) muda = false;
        // mesma nota cantada outra vez: o volume cai e volta a subir
        let vale = 1e9; for (let k = 2; k <= 7; k++) vale = Math.min(vale, e[q - k] ?? 1e9);
        const ataque = q - at.a > 7 && e[q] > vale * 1.5 && e[q] > e[q - 1] && at.pico > vale * 1.45;
        if (muda || ataque) fecha(q); else at.pico = Math.max(at.pico, e[q]);
      }
      if (!at) { let m = meio; const w = []; for (let k = 2; k < 8; k++) if (S[q + k]) w.push(S[q + k]); if (w.length) { w.sort((a, b) => a - b); m = Math.round(w[w.length >> 1]); } at = { a: q, m, pico: e[q] }; }
    }
    fecha(Q); return r.map(x => ({ t: x.a / FPS, d: (x.f - x.a) / FPS, m: x.m, v: x.pico }));
  }
  const ataques = (mapa.notas || []).map(x => x.t);
  const encosta = l => { let k = 0; for (const x of l) { while (k < ataques.length - 1 && Math.abs(ataques[k + 1] - x.t) <= Math.abs(ataques[k] - x.t)) k++; if (ataques.length && Math.abs(ataques[k] - x.t) < .045) { x.d += x.t - ataques[k]; x.t = ataques[k]; } } return l; };

  // ---------- espectro: acordes, melodia instrumental e bateria ----------
  const N = 2048, cosT = new Float32Array(N / 2), sinT = new Float32Array(N / 2), jan = new Float32Array(N); for (let i = 0; i < N; i++) { jan[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N); if (i < N / 2) { cosT[i] = Math.cos(2 * Math.PI * i / N); sinT[i] = Math.sin(2 * Math.PI * i / N); } }
  const re = new Float32Array(N), im = new Float32Array(N), inv = new Uint16Array(N); for (let i = 0, j = 0; i < N; i++) { inv[i] = j; let b = N >> 1; while (j & b) { j ^= b; b >>= 1; } j |= b; }
  function fft(y, a, tam = N) { re.fill(0); im.fill(0); for (let i = 0; i < tam; i++) { const x = y[a + i] || 0; re[inv[i]] = x * (tam === N ? jan[i] : .5 - .5 * Math.cos(2 * Math.PI * i / tam)); } for (let L = 2; L <= N; L <<= 1) { const h = L >> 1, p = N / L; for (let i = 0; i < N; i += L) for (let k = 0; k < h; k++) { const c = cosT[k * p], s = -sinT[k * p], b = i + k + h, xr = re[b] * c - im[b] * s, xi = re[b] * s + im[b] * c; re[b] = re[i + k] - xr; im[b] = im[i + k] - xi; re[i + k] += xr; im[i + k] += xi; } } const M = new Float32Array(N / 2); for (let i = 0; i < N / 2; i++) M[i] = Math.hypot(re[i], im[i]); return M; }
  const bin = f => f * N / SRE;
  const picos = (v, piso, gap) => { const r = [], alto = perc(v, .985); if (alto <= 0) return r; for (let q = 2; q < Q - 2; q++) { if (v[q] < alto * piso) continue; let m = true; for (let k = -gap; k <= gap && m; k++) if (k && (v[q + k] || 0) > v[q]) m = false; if (m && (!r.length || q - r[r.length - 1].q > gap)) r.push({ q, t: q / FPS, v: Math.min(1, v[q] / alto) }); } return r; };
  const fluxo = (y, bandas) => { const o = bandas.map(() => new Float32Array(Q)); let ant = null; for (let q = 0; q < Q; q++) { const M = fft(y, q * HOP - 256, 1024), E = bandas.map(([a, b]) => { let s = 0; for (let i = Math.floor(bin(a)); i < bin(b); i++) s += M[i]; return s; }); if (ant) E.forEach((x, k) => { o[k][q] = Math.max(0, x - ant[k]); }); ant = E; } return o; };

  // ---------- leitura das partes ----------
  const meioSom = y => perc(rms(y), .9) / forte;
  let melodia = meioSom(voz) > .05 ? notasDe(alturas(voz, 75, 1050, 1, 900), 5) : [];
  const grave = meioSom(baixo) > .05 ? notasDe(alturas(baixo, 32, 260, 4, 420), 6) : [];
  // tom da música: notas curtas de passagem fora da escala vão para a vizinha
  const peso = new Float32Array(12); for (const x of melodia) peso[((x.m % 12) + 12) % 12] += x.d; for (const x of grave) peso[((x.m % 12) + 12) % 12] += x.d * .7;
  const MAIOR = [0, 2, 4, 5, 7, 9, 11]; let tom = 0, melhor = -1; for (let k = 0; k < 12; k++) { const s = MAIOR.reduce((a, g) => a + peso[(g + k) % 12], 0) + .05 * peso[k]; if (s > melhor) { melhor = s; tom = k; } }
  const naEscala = m => MAIOR.includes((((m - tom) % 12) + 12) % 12);
  for (const x of melodia) if (x.d < .16 && !naEscala(x.m)) { x.m += naEscala(x.m - 1) ? -1 : 1; }
  // onde ninguém canta, a melodia vem dos instrumentos
  const cantadas = melodia.length;
  if (meioSom(acomp) > .05) {
    const oc = x => melodia.some(y => y.t < x + .35 && y.t + y.d > x - .35), [fl] = fluxo(acomp, [[200, 4000]]), p = picos(fl, .16, 7).filter(x => !oc(x.t));
    p.forEach((x, i) => { const a = Math.round((x.t + .015) * SRE), M = fft(acomp, a); let m = 0, s = 0; for (let k = 57; k <= 86; k++) { let z = 0; for (let h = 1; h <= 4; h++) { const b = bin(440 * 2 ** ((k - 69) / 12) * h), j = Math.floor(b); if (j < N / 2 - 1) z += Math.max(M[j], M[j + 1]) * .72 ** (h - 1); } if (z > s) { s = z; m = k; } } const prox = p[i + 1]?.t ?? 1e9; if (m) melodia.push({ t: x.t, d: lim(prox - x.t, .08, spb), m, v: forte * .8, inst: 1 }); });
  }
  melodia.sort((a, b) => a.t - b.t); encosta(melodia); encosta(grave);
  for (let i = 0; i < melodia.length - 1; i++) melodia[i].d = Math.min(melodia[i].d, melodia[i + 1].t - melodia[i].t);
  melodia = melodia.filter(x => x.d > .035);
  // melodia numa altura boa de ouvir no celular: o miolo fica entre o dó central e duas oitavas acima
  const centro = m => { const v = m.map(x => x.m).sort((a, b) => a - b); return v.length ? v[v.length >> 1] : 72; };
  let sobe = 0; const c0 = centro(melodia.filter(x => !x.inst)); while (c0 + sobe < 64) sobe += 12; while (c0 + sobe > 80) sobe -= 12; for (const x of melodia) { if (!x.inst) x.m += sobe; while (x.inst && x.m < c0 + sobe - 9) x.m += 12; while (x.inst && x.m > c0 + sobe + 12) x.m -= 12; }
  // acordes, um a cada duas batidas
  const acordes = [], tempos = batidas.length > 3 ? batidas : Array.from({ length: Math.ceil(dur / spb) }, (_, i) => i * spb), fonte = junta(['other', 'guitar', 'piano', 'bass']);
  let antes = -1; if (meioSom(fonte) > .05) for (let i = 0; i < tempos.length; i += 2) { const a = tempos[i], b = tempos[i + 2] ?? Math.min(dur, a + 2 * spb), C = new Float32Array(12); for (let z = a + .02; z < b - .05; z += .09) { const M = fft(fonte, Math.round(z * SRE)); for (let k = 36; k <= 83; k++) { const j = Math.round(bin(440 * 2 ** ((k - 69) / 12))); C[k % 12] += Math.sqrt(Math.max(M[j - 1] * .5 || 0, M[j], M[j + 1] * .5 || 0)) * (k < 50 ? 1.3 : 1); } } for (const x of melodia) if (x.t < b && x.t + x.d > a) C[((x.m % 12) + 12) % 12] += .15 * C.reduce((u, v) => Math.max(u, v), 0) * Math.min(1, x.d / spb); let q = 0, s = -1e9; for (let r = 0; r < 12; r++) for (const me of [0, 1]) { const t3 = (r + (me ? 3 : 4)) % 12, t5 = (r + 7) % 12; let z = C[r] * 1.15 + C[t3] + C[t5] * .95 - .33 * (C.reduce((u, v) => u + v, 0) - C[r] - C[t3] - C[t5]); const id = r * 2 + me; z += (naEscala(r) && naEscala(t3) && naEscala(t5) ? .12 : 0) * C[r] + (id === antes ? .08 * C[r] : 0); if (z > s) { s = z; q = id; } } antes = q; acordes.push({ t: a, d: b - a, r: q >> 1, me: q & 1 }); }
  // bateria
  const golpes = []; let batFraca = meioSom(bat) < .07;
  if (!batFraca) { const [g, c, p] = fluxo(bat, [[30, 130], [1400, 5200], [7000, 10900]]), K = picos(g, .24, 7), C = picos(c, .3, 7), Pr = picos(p, .2, 5), perto = (l, t, z) => l.some(x => Math.abs(x.t - t) < z); for (const x of K) golpes.push({ ...x, k: 'bumbo' }); for (const x of C) if (!K.some(y => Math.abs(y.t - x.t) < .03 && y.v > x.v * 1.1)) golpes.push({ ...x, k: 'caixa' }); for (const x of Pr) if (!perto(C, x.t, .04)) golpes.push({ ...x, k: 'prato' }); if (golpes.filter(x => x.k !== 'prato').length < dur * .4) batFraca = true; }
  if (batFraca) { golpes.length = 0; tempos.forEach((t, i) => { const m = (tempos[i + 1] ?? t + spb) - t; golpes.push({ t, v: .75, k: 'bumbo' }, { t: t + m / 2, v: .5, k: i & 1 ? 'caixa' : 'prato' }); }); }   // música sem bateria ganha uma levada simples
  encosta(golpes.map(x => Object.assign(x, { d: 0 })));

  // música já escrita (MIDI ou partitura do midi.js): toca exatamente as notas recebidas
  const escrita = mapa.partitura, harmonia = escrita?.harmonia || []; if (escrita) { melodia = escrita.melodia; grave.splice(0, Infinity, ...escrita.grave); acordes.splice(0, Infinity, ...escrita.acordes); golpes.splice(0, Infinity, ...escrita.golpes); batFraca = false; }

  // ---------- sintetizador ----------
  const L = Math.round(dur * SAI), esq = new Float32Array(L), dir = new Float32Array(L), hz = m => 440 * 2 ** ((m - 69) / 12);
  const some = (t, d, f, pan = 0) => { const a = Math.round(t * SAI), m = Math.round(d * SAI), ge = Math.min(1, 1 - pan), gd = Math.min(1, 1 + pan); for (let i = Math.max(0, -a); i < m && a + i < L; i++) { const v = f(i / SAI, i); esq[a + i] += v * ge; dir[a + i] += v * gd; } };
  // onda quadrada sem serrilhado: a borda é suavizada em uma amostra
  const quad = (fase, inc, ciclo) => { const p = fase - Math.floor(fase); const s = x => { if (x < inc) { x /= inc; return x + x - x * x - 1; } if (x > 1 - inc) { x = (x - 1) / inc; return x * x + x + x + 1; } return 0; }; return (p < ciclo ? 1 : -1) + s(p) - s((p - ciclo + 1) % 1); };
  const tri = p => { p -= Math.floor(p); return 4 * Math.abs(p - .5) - 1; };
  if (estilo === '16bit') {
    // 16-bit: timbres de FM e amostra, com coro, cama de cordas, harpa, bateria encorpada e eco
    const TAU = 2 * Math.PI, sen = Math.sin, solta = (t, d, r) => t > d ? Math.max(0, 1 - (t - d) / r) : 1, r16 = (() => { let z = 99991; return () => ((z = (Math.imul(z, 1664525) + 1013904223) >>> 0) / 2147483648) - 1; })();
    for (const x of melodia) { const f = hz(x.m), d = Math.max(.08, x.d * .96), g = (x.g ?? 1) * .2 * lim(.72 + .35 * x.v / (forte || 1), .7, 1.1); for (const [det, pan, k] of [[.9978, -.55, .6], [1.0022, .55, .6], [1, 0, .5]]) { let fa = 0; some(x.t, d + .1, t => { const vib = t > .18 ? 1 + .006 * sen(TAU * 5.3 * t) * Math.min(1, (t - .18) * 5) : 1; fa += f * det * vib / SAI; const p = TAU * fa, ind = 1.05 + 1.5 * Math.exp(-t * 11), env = Math.min(1, t / .014) * (.72 + .28 * Math.exp(-t * 5)) * solta(t, d, .1); return g * k * env * (sen(p + ind * sen(p)) * .72 + .3 * sen(2 * p + .7 * sen(p)) + .1 * sen(3 * p)); }, pan); } }
    const sub = (m, t0, d) => { const f = hz(m); let fa = 0; some(t0, d + .06, t => { fa += f / SAI; const p = TAU * fa; return .34 * Math.min(1, t / .005) * (.62 + .38 * Math.exp(-t * 4)) * solta(t, d, .06) * (sen(p + 1.9 * Math.exp(-t * 9) * sen(p) + .35 * sen(2 * p)) + .22 * sen(2 * p)); }); };
    for (const x of grave) { let m = x.m; while (m < 33) m += 12; while (m > 52) m -= 12; sub(m, x.t, Math.max(.09, x.d * .94)); }
    if (!grave.length) for (const a of acordes) for (let k = 0; k < 2; k++) sub(36 + a.r, a.t + k * a.d / 2, a.d / 2 * .8);
    for (const a of acordes) { const tr = [a.r, a.r + (a.me ? 3 : 4), a.r + 7].map(z => 60 + z - (a.r > 6 ? 12 : 0));
      tr.forEach((m, i) => { const f = hz(m); let fa = 0, fb = .3; some(a.t, a.d + .25, t => { fa += f * .9985 / SAI; fb += f * 1.0015 / SAI; let v = 0; for (let h = 1; h <= 4; h++) v += (sen(TAU * h * fa) + sen(TAU * h * fb)) / h ** 1.7; return .021 * Math.min(1, t / .09) * solta(t, a.d, .25) * v; }, (i - 1) * .5); });
      for (let k = 0; k < 8; k++) { const f = hz([...tr, tr[0] + 12][[0, 1, 2, 3, 2, 1, 2, 3][k]] + 12); let fa = 0; some(a.t + k * a.d / 8, .42, t => { fa += f / SAI; const p = TAU * fa; return .034 * Math.min(1, t / .003) * Math.exp(-t * 8) * Math.min(1, (.42 - t) / .05) * (sen(p + .9 * Math.exp(-t * 20) * sen(3 * p)) + .3 * sen(2 * p)); }, k % 2 ? .5 : -.5); } }
    for (const x of harmonia) { const f = hz(x.m), d = Math.max(.08, x.d), G = .055 * (.5 + .5 * (x.v ?? .8)); let fa = 0; some(x.t, d + .12, t => { fa += f / SAI; const p = TAU * fa; return G * Math.min(1, t / .008) * (.35 + .65 * Math.exp(-t * 4)) * solta(t, d, .12) * (sen(p + .8 * Math.exp(-t * 9) * sen(p)) + .28 * sen(2 * p)); }, x.m % 3 === 0 ? -.45 : x.m % 3 === 1 ? .45 : 0); }
    for (const x of golpes.sort((a, b) => a.t - b.t)) { const v = .6 + .4 * (x.v || 1); if (x.k === 'bumbo') { let fa = 0; some(x.t, .3, t => { fa += (48 + 110 * Math.exp(-t * 30) + 260 * Math.exp(-t * 160)) / SAI; return .6 * v * Math.exp(-t * 11) * Math.min(1, (.3 - t) / .03) * Math.tanh(1.5 * sen(TAU * fa)); }); } else if (x.k === 'caixa') { let b = 0, c = 0, fa = 0; some(x.t, .24, t => { const w = r16(); b += .55 * (w - b); c += .09 * (b - c); fa += (182 + 60 * Math.exp(-t * 50)) / SAI; return v * Math.min(1, (.24 - t) / .03) * (.34 * Math.exp(-t * 16) * (b - c) + .2 * Math.exp(-t * 24) * (sen(TAU * fa) + .5 * sen(TAU * fa * 1.83))); }); } else { let b = 0; some(x.t, .08, t => { const w = r16(); b += .5 * (w - b); return .07 * v * Math.exp(-t * 52) * (w - b); }, .25); } }
    // eco estéreo curto, abafado a cada volta, como o dos consoles de 16 bits
    const D = Math.round(Math.min(.24, spb * .375) * SAI), ee = new Float32Array(D), ed2 = new Float32Array(D); let le = 0, ld = 0; for (let i = 0; i < L; i++) { const j = i % D, a = ee[j], b = ed2[j]; le += .38 * (a - le); ld += .38 * (b - ld); ee[j] = esq[i] * .55 + ld * .42; ed2[j] = dir[i] * .55 + le * .42; esq[i] += le * .3; dir[i] += ld * .3; }
  } else {
  for (const x of melodia) { const f = hz(x.m), d = Math.max(.07, x.d * .97), g = (x.g ?? 1) * .17 * lim(.72 + .35 * x.v / (forte || 1), .7, 1.1); let fa = 0, fb = 0; const toca = (ecoG, pan, at) => { fa = fb = 0; some(x.t + at, d + .06, (t) => { const vib = t > .16 ? 1 + .0055 * Math.sin(2 * Math.PI * 5.6 * t) * Math.min(1, (t - .16) * 6) : 1, inc = f * vib / SAI; fa += inc; fb += inc / 2; const env = Math.min(1, t / .004) * (.55 + .45 * Math.exp(-t * 7)) * (t > d ? Math.max(0, 1 - (t - d) / .06) : 1); return ecoG * g * env * (quad(fa, inc, t < .03 ? .5 : .25) * .75 + tri(fb) * .55); }, pan); }; toca(1, 0, 0); if (d > .12) toca(.16, x.m % 2 ? .6 : -.6, spb / 2); }
  for (const x of grave) { let m = x.m; while (m < 33) m += 12; while (m > 52) m -= 12; const f = hz(m), d = Math.max(.08, x.d * .94); let fa = 0; some(x.t, d + .03, t => { const inc = f / SAI; fa += inc; return .3 * Math.min(1, t / .004) * (.7 + .3 * Math.exp(-t * 5)) * (t > d ? 1 - (t - d) / .03 : 1) * (Math.round(tri(fa) * 7.5) / 7.5 * .8 + quad(fa * 2, inc * 2, .5) * .13); }); }
  if (!grave.length) for (const a of acordes) for (let k = 0; k < 2; k++) { const f = hz(36 + a.r + (a.r < 5 ? 0 : 0)), d = a.d / 2 * .8; let fa = 0; some(a.t + k * a.d / 2, d, t => { fa += f / SAI; return .26 * Math.min(1, t / .004) * Math.max(0, 1 - t / d) * tri(fa); }); }
  for (const a of acordes) { const nts = [a.r, a.r + (a.me ? 3 : 4), a.r + 7, a.r + 12].map(z => 60 + z - (a.r > 6 ? 12 : 0)), passo = a.d / 8; for (let k = 0; k < 8; k++) { const f = hz(nts[[0, 1, 2, 3, 2, 1, 2, 3][k]]); let fa = 0; some(a.t + k * passo, passo * .9, t => { const inc = f / SAI; fa += inc; return .042 * Math.min(1, t / .003) * Math.exp(-t * 9) * quad(fa, inc, .125); }, k % 2 ? .45 : -.45); } }
  for (const x of harmonia) { const f = hz(x.m), d = Math.max(.06, x.d * .95), G = .04 * (.5 + .5 * (x.v ?? .8)); let fa = 0; some(x.t, d + .03, t => { const inc = f / SAI; fa += inc; return G * Math.min(1, t / .003) * (.4 + .6 * Math.exp(-t * 7)) * (t > d ? Math.max(0, 1 - (t - d) / .03) : 1) * quad(fa, inc, .125); }, x.m % 2 ? .45 : -.45); }
  let lf = 1; const chiado = () => { const b = (lf ^ (lf >> 1)) & 1; lf = (lf >> 1) | (b << 14); return lf & 1 ? 1 : -1; };
  for (const x of golpes.sort((a, b) => a.t - b.t)) { const v = .55 + .45 * (x.v || 1); lf = 0x5a5a; if (x.k === 'bumbo') { let fa = 0; some(x.t, .24, t => { fa += (46 + 130 * Math.exp(-t * 34)) / SAI; return .52 * v * Math.exp(-t * 13) * Math.sin(2 * Math.PI * fa) + (t < .004 ? .12 : 0); }); } else if (x.k === 'caixa') { let fa = 0, r = 0; some(x.t, .17, (t, i) => { if (i % 4 === 0) r = chiado(); fa += (190 - 300 * t) / SAI; return v * (.17 * Math.exp(-t * 20) * r + .2 * Math.exp(-t * 30) * tri(fa)); }); } else { let r = 0, ra = 0; some(x.t, .055, (t, i) => { if (i % 2 === 0) r = chiado(); const h = r - ra; ra = r; return .05 * v * Math.exp(-t * 70) * h; }, .2); } }
  }
  let pico = 0; for (let i = 0; i < L; i++) pico = Math.max(pico, Math.abs(esq[i]), Math.abs(dir[i])); const g = pico ? 1.25 / pico : 1, fe = Math.round(.15 * SAI), fs = Math.round(1.5 * SAI);
  for (let i = 0; i < L; i++) { const e = Math.min(1, i / fe, (L - i) / fs); esq[i] = Math.tanh(esq[i] * g) * .96 * e; dir[i] = Math.tanh(dir[i] * g) * .96 * e; }
  return { esq, dir, resumo: { cantadas, instrumentais: melodia.filter(x => x.inst).length, baixo: grave.length, acordes: acordes.length, golpes: golpes.length, batFraca }, melodia, grave, golpes };
}
if (typeof module !== 'undefined') module.exports = { arranjarChip };
