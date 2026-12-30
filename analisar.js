// Análise do áudio (mesmas contas do analisar.py). Entrada: amostras mono a 22050 Hz.
export const SR = 22050;
const HOP = 256, N = 1024;

function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < h; k++) {
        const p = i + k, q = p + h, vr = re[q] * cr - im[q] * ci, vi = re[q] * ci + im[q] * cr;
        re[q] = re[p] - vr; im[q] = im[p] - vi; re[p] += vr; im[p] += vi;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
const hann = n => Float64Array.from({ length: n }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / (n - 1)));
const soma = a => { let s = 0; for (const v of a) s += v; return s; };
const media = a => a.length ? soma(a) / a.length : 0;
const pct = (a, p) => { const o = Float64Array.from(a).sort(), k = (o.length - 1) * p / 100, i = Math.floor(k); return o[i] + (o[Math.min(o.length - 1, i + 1)] - o[i]) * (k - i); };
const argmax = a => { let m = 0; for (let i = 1; i < a.length; i++) if (a[i] > a[m]) m = i; return m; };
const maxDe = (a, i, j) => { let m = 0; for (let k = Math.max(0, i); k < Math.min(a.length, j); k++) if (a[k] > m) m = a[k]; return m; };
const mediaMovel = (a, k) => { // igual a np.convolve(..., 'same') com zeros nas pontas
  const s = new Float64Array(a.length + 1); for (let i = 0; i < a.length; i++) s[i + 1] = s[i] + a[i];
  const h = (k - 1) / 2; return Float64Array.from(a, (_, i) => (s[Math.min(a.length, i + h + 1)] - s[Math.max(0, i - h)]) / k);
};
const par = v => { const r = Math.round(v); return r - v === .5 && r % 2 ? r - 1 : r; }; // arredonda como o Python
const r3 = v => Math.round(v * 1000) / 1000;
const bordas = (n) => Array.from({ length: n }, (_, i) => 40 * Math.pow(250, i / (n - 1)));
const z = v => { const m = media(v), d = Math.sqrt(media(v.map(x => (x - m) ** 2))); return v.map(x => (x - m) / (d + 1e-9)); };

const logs = (a, b, n) => Array.from({ length: n }, (_, i) => a * (b / a) ** (i / (n - 1)));
const binsDe = (lo, hi, n) => { const ks = []; for (let k = 0; k < n; k++) { const f = k * SR / N; if (f >= lo && f < hi) ks.push(k); } return ks; };

function espectro(y) {
  const q = 1 + Math.floor(y.length / HOP), pad = new Float32Array(y.length + N / 2 + N); pad.set(y, N / 2);
  const win = hann(N), L = [], rms = new Float64Array(q);
  for (let i = 0; i < q; i++) {
    const re = new Float64Array(N), im = new Float64Array(N); let e = 0;
    for (let k = 0; k < N; k++) { const v = pad[i * HOP + k] || 0; re[k] = v * win[k]; e += v * v; }
    rms[i] = Math.sqrt(e / N); fft(re, im);
    const l = new Float32Array(N / 2 + 1);
    for (let k = 0; k <= N / 2; k++) l[k] = Math.log1p(10 * Math.hypot(re[k], im[k]));
    L.push(l);
  }
  return { q, L, rms };
}

function momentosDourados(L, rms, beats, forca, grave, fps, dur) {
  const nb = beats.length - 1, b = bordas(25);
  const faixas = b.slice(0, -1).map((a, i) => {
    const ks = []; for (let k = 0; k <= N / 2; k++) { const f = k * SR / N; if (f >= a && f < Math.max(b[i + 1], a + 25)) ks.push(k); } return ks;
  });
  const B = [], V = [];
  for (let n = 0; n < nb; n++) {
    const acc = new Array(faixas.length).fill(0); let v = 0;
    for (let i = beats[n]; i < beats[n + 1]; i++) { faixas.forEach((ks, j) => { let s = 0; for (const k of ks) s += L[i][k]; acc[j] += s / ks.length; }); v += rms[i]; }
    const c = beats[n + 1] - beats[n]; B.push(acc.map(x => x / c)); V.push(v / c);
  }
  for (let n = 0; n < nb; n++) V[n] += 1e-4;
  const mediaB = (i, j) => faixas.map((_, k) => { let s = 0; for (let n = i; n < j; n++) s += B[n][k]; return s / (j - i); });
  const mv = (i, j) => media(V.slice(Math.max(0, i), j)), zc = v => z(v).map(x => Math.min(3, x));   // teto: um momento gigante não apaga os outros
  const agudos = B.map(l => media(l.slice(20))), ma = (i, j) => media(agudos.slice(i, j));
  const nov = new Array(nb).fill(0), sobe = new Array(nb).fill(0), prato = new Array(nb).fill(0), volta = new Array(nb).fill(0);
  for (let i = 4; i < nb - 4; i++) {
    for (const [n, peso] of [[8, 1], [4, .5]]) {
      const d = mediaB(i, Math.min(nb, i + n)), a = mediaB(Math.max(0, i - n), i);
      nov[i] += peso * Math.hypot(...d.map((x, k) => x - a[k]));
    }
    nov[i] *= Math.min(1, Math.max(0, 1 + 2 * Math.log(mv(i, i + 8) / mv(i - 8, i))));   // mudança para uma parte mais calma vale menos
    sobe[i] = Math.max(0, Math.log(mv(i, i + 8) / mv(i - 4, i)));
    prato[i] = Math.max(0, ma(i, i + 2) - ma(i - 4, i));
    volta[i] = Math.min(1.5, Math.max(0, Math.log(V[i] / V[i - 1])));
  }
  // só o pico local da mudança conta; os vizinhos ganham metade, e a força do ataque decide a batida exata
  const topo = nov.map((v, i) => v === maxDe(nov, i - 4, i + 5) ? v : 0), pico = topo.map((v, i) => Math.max(v, .5 * maxDe(topo, i - 1, i + 2)));
  const zf = zc(forca), zg = zc(grave), zp = zc(pico), zr = zc(prato), zs = zc(sobe), zv = zc(volta);
  const cada = (a, ini, passo) => media(a.filter((_, i) => i >= ini && (i - ini) % passo === 0));
  const marca = zf.map((v, i) => v + zg[i] + 2 * zp[i] + zr[i]);
  const fase = argmax([0, 1, 2, 3].map(k => cada(marca, k, 4)));                                // primeiro tempo do compasso (4 por compasso)
  const frase = (fase + 4 * argmax([0, 4].map(k => cada(zp, fase + k, 8)))) % 8, p95 = pct(V, 95);   // começo de frase de 2 compassos
  const nota = zf.map((v, i) => .7 * v + .4 * zg[i] + 1.6 * zp[i] + zs[i] + .8 * zr[i] + .6 * zv[i] + (i % 4 === fase ? 1.2 : 0) + (i % 8 === frase ? .6 : 0)
    - 4 * Math.max(0, .6 - mv(i, i + 8) / p95));                                                 // parte calma não é hora de dourado
  const folga = Math.min(12, Math.max(8, 16 * pct(beats.slice(1).map((v, k) => v - beats[k]), 50) / fps));
  const escolhidos = [], alvo = Math.max(1, par(dur / 15)), minimo = Math.max(1, par(dur / 19));   // abaixo do mínimo, aceita momentos menos óbvios
  let melhor = 0;
  for (const i of nota.map((_, i) => i).sort((a, c) => nota[c] - nota[a] || a - c)) {
    const t = beats[i] / fps;
    if (escolhidos.length >= alvo || (escolhidos.length >= minimo && nota[i] < .3 * melhor) || nota[i] < .5) break;
    if (t < 4 || t > dur - 2.5 || escolhidos.some(o => Math.abs(t - o) < folga)) continue;
    if (!escolhidos.length) melhor = nota[i];
    escolhidos.push(t);
  }
  return escolhidos.sort((a, c) => a - c);
}

// Leva o dourado para o quadro em que o som mais forte perto dessa batida começa (-1 se não houver som).
function noSom(t, env, fps, batida) {
  const w = Math.max(.07, .3 * batida), a = Math.max(1, Math.ceil((t - w) * fps)), b = Math.min(env.length - 2, Math.floor((t + w) * fps)), valor = i => env[i] * (1 - .6 * Math.abs(i / fps - t) / w);
  let m = -1; for (let i = a; i <= b; i++) if (env[i] > .14 && env[i] >= env[i - 1] && env[i] >= env[i + 1] && (m < 0 || valor(i) > valor(m))) m = i;
  return m;
}

// Instante exato (s) em que o som do quadro i começa: maior salto de energia, de 1 em 1 ms, no grave, no som todo e no agudo.
function tempoFino(y, i) {
  const P = 22, J = 5, A = 12, n = 95, c = i * HOP, a0 = c - 45 * P, tam = (n + J + A) * P + 1;   // janelas de 5 ms depois e 12 ms antes
  const x = new Float64Array(tam); for (let k = 0; k < tam; k++) { const j = a0 - A * P + k; if (j >= 0 && j < y.length) x[k] = y[j]; }
  const dif = x.map((v, k) => k ? v - x[k - 1] : 0), g = new Float64Array(tam);
  for (let k = 0; k < tam; k++) { let s = 0; for (let j = Math.max(0, k - 63); j <= k; j++) s += x[j]; g[k] = s / 64; }
  const nota = new Float64Array(n);
  for (const [v, peso] of [[x, 1], [dif, 1], [g, .7]]) {
    const e = new Float64Array(tam + 1); for (let k = 0; k < tam; k++) e[k + 1] = e[k] + v[k] * v[k];
    const piso = 1e-3 * (e[tam] / (n + J + A)) + 1e-9;
    for (let k = 0; k < n; k++) { const m = (k + A) * P; nota[k] += peso * Math.max(0, Math.log(((e[m + J * P] - e[m]) / J + piso) / ((e[m] - e[m - A * P]) / A + piso))); }
  }
  let m = 0, mv = -1; for (let k = 0; k < n; k++) { const v = nota[k] * (1 - .5 * ((Math.abs(k - 53)) / 40) ** 2); if (v > mv) { mv = v; m = k; } }
  return nota[m] > .25 ? (a0 + m * P) / SR : (c + 8 * P) / SR;
}

// Tempo de cada batida (s): reta pelas vizinhas (4 de cada lado), para tirar o arredondamento dos quadros.
function batidasFinas(beats, fps) {
  return beats.map((_, i) => {
    const a = Math.max(0, i - 4), z = Math.min(beats.length, i + 5), mj = (a + z - 1) / 2; let mb = 0, sb = 0, s2 = 0;
    for (let j = a; j < z; j++) mb += beats[j] / (z - a);
    for (let j = a; j < z; j++) { sb += (j - mj) * beats[j]; s2 += (j - mj) ** 2; }
    return r3(Math.max(0, (mb + sb / s2 * (i - mj)) / fps + .005));
  });
}

// Nota (0 = dó ... 11 = si) em que a música está logo depois de t, para o efeito sonoro combinar com ela.
function tomDe(y, t) {
  const i0 = Math.floor(t * SR), x = y.subarray(i0, i0 + Math.floor(1.2 * SR)), n = x.length; if (n < Math.floor(SR / 4)) return 9;
  const croma = new Float64Array(12);
  for (let m = 38; m < 87; m++) {
    const w = 2 * Math.PI * 440 * 2 ** ((m - 69) / 12) / SR; let c = 0, s = 0;
    for (let k = 0; k < n; k++) { const v = x[k] * (.5 - .5 * Math.cos(2 * Math.PI * k / (n - 1))); c += v * Math.cos(w * k); s += v * Math.sin(w * k); }
    croma[m % 12] += Math.hypot(c, s);
  }
  return argmax(Array.from({ length: 12 }, (_, r) => croma[r] + .6 * croma[(r + 7) % 12] + .3 * Math.max(croma[(r + 3) % 12], croma[(r + 4) % 12])));
}

const FAIXAS = { bateria: [30, 2500], baixo: [35, 260], guitarra: [260, 4000] };

// Separa o que é pancada (bateria) do que é nota sustentada (baixo, guitarra) e devolve os ataques só desse som.
function envelopeInstrumento(L, q, fps, instrumento) {
  const nb = Math.floor(6000 * N / SR), [lo, hi] = FAIXAS[instrumento], bins = [];
  for (let k = 0; k < nb; k++) { const f = k * SR / N; if (f >= lo && f < hi) bins.push(k); }
  const S = []; for (let i = 0; i < q; i++) { const l = new Float64Array(nb); for (let k = 0; k < nb; k++) l[k] = Math.expm1(L[i][k]) / 10; S.push(l); }
  const janela = new Float64Array(17);
  const med = v => {   // mediana de 17 valores, por inserção
    for (let a = 1; a < 17; a++) { const x = v[a]; let b = a - 1; while (b >= 0 && v[b] > x) { v[b + 1] = v[b]; b--; } v[b + 1] = x; }
    return v[8];
  };
  const parte = S.map((linha, i) => {
    const r = new Float64Array(nb);
    for (const k of bins) {
      for (let d = -8; d <= 8; d++) janela[d + 8] = S[Math.min(q - 1, Math.max(0, i + d))][k];
      const H = med(janela);                                   // sustentado no tempo
      for (let d = -8; d <= 8; d++) janela[d + 8] = linha[Math.min(nb - 1, Math.max(0, k + d))];
      const P = med(janela), mp = P * P / (P * P + H * H + 1e-12);   // espalhado nas frequências
      r[k] = linha[k] * (instrumento === 'bateria' ? mp : 1 - mp);
    }
    return r;
  });
  const lim = logs(lo, hi, 11), grupos = lim.slice(0, -1).map((a, i) => bins.filter(k => { const f = k * SR / N; return f >= a && f < Math.max(lim[i + 1], a + 22); }));
  const bruto = new Float64Array(q), som = new Float64Array(q), centro = new Float64Array(q);
  for (let i = 0; i < q; i++) {
    let c = 0;
    for (const k of bins) {
      som[i] += parte[i][k]; c += parte[i][k] * k * SR / N;
    }
    if (i) for (const ks of grupos) { let s = 0; for (const k of ks) { const d = Math.log1p(10 * parte[i][k]) - Math.log1p(10 * parte[i - 1][k]); if (d > 0) s += d; } bruto[i] += s / ks.length; }   // mesmo peso do grave ao agudo
    centro[i] = c / (som[i] + 1e-9);
  }
  const m = mediaMovel(bruto, Math.floor(fps * .5) | 1), r = bruto.map((v, i) => Math.max(0, v - m[i])), p = pct(r, 99) + 1e-9;
  const corte = .15 * pct(som, 95);
  const e = r.map((v, i) => maxDe(som, i, i + 4) < corte ? 0 : v / p);   // instrumento calado
  return { e, parte, centro };
}

// limiar = força mínima de um som; viz = vizinhança do pico (quadros); colados = folga mínima (s) entre botões;
// porSegundo = teto de botões; lado = respiro no mesmo lado
const NIVEIS = {
  normal: { limiar: .14, viz: 3, colados: batida => Math.min(Math.max(.19, batida * .36), .3), porSegundo: 2.5, lado: .15 },
  medio: { limiar: .1, viz: 2, colados: batida => Math.min(Math.max(.14, batida * .25), .2), porSegundo: 4, lado: .13 },
  dificil: { limiar: .06, viz: 2, colados: batida => Math.min(Math.max(.1, batida * .18), .13), porSegundo: 6, lado: .11 },
};

export function analisar(y, { dourados = null, bpmFixo = null, seguir = 'tudo', dificuldade = 'normal' } = {}) {
  const nivel = NIVEIS[dificuldade];
  const fps = SR / HOP, { q, L, rms } = espectro(y), dur = y.length / SR;
  const env = (lo, hi) => {
    const e = new Float64Array(q);
    for (let k = 0; k <= N / 2; k++) { const f = k * SR / N; if (f >= lo && f < hi) for (let i = 1; i < q; i++) { const d = L[i][k] - L[i - 1][k]; if (d > 0) e[i] += d; } }
    const m = mediaMovel(e, Math.floor(fps * .5) | 1), r = e.map((v, i) => Math.max(0, v - m[i])), p = pct(r, 99) + 1e-9;
    return r.map(v => v / p);
  };
  // som geral: 24 faixas do grave ao agudo com o mesmo peso (o bumbo conta tanto quanto o prato); comparar com as notas
  // vizinhas do quadro anterior evita que vibrato e nota que escorrega pareçam batida
  const somGeral = () => {
    const e = new Float64Array(q), lim = logs(30, 11000, 25);
    for (let b = 0; b < 24; b++) {
      const ks = binsDe(lim[b], Math.max(lim[b + 1], lim[b] + 22), N / 2 + 1);
      for (let i = 1; i < q; i++) { const A = L[i - 1], C = L[i]; let s = 0; for (const k of ks) { const d = C[k] - Math.max(A[k], k ? A[k - 1] : 0, k < N / 2 ? A[k + 1] : 0); if (d > 0) s += d; } e[i] += s / ks.length; }
    }
    const m = mediaMovel(e, Math.floor(fps * .5) | 1), r = e.map((v, i) => Math.max(0, v - m[i])), p = pct(r, 99) + 1e-9;
    return r.map(v => v / p);
  };
  const total = somGeral(), grave = env(30, 200), agudo = env(200, 8000);

  // andamento
  const mt = media(total), x = total.map(v => v - mt), ac = new Float64Array(Math.min(q, 700));
  for (let l = 0; l < ac.length; l++) { let s = 0; for (let i = 0; i + l < q; i++) s += x[i] * x[i + l]; ac[l] = s / (q - l); }
  const interp = p => { const i = Math.floor(p); return i >= ac.length - 1 ? ac[ac.length - 1] : ac[i] + (ac[i + 1] - ac[i]) * (p - i); };
  const forcaDe = (b, ms) => ms.reduce((s, m) => s + interp(60 * fps / b * m), 0);
  const bpms = Array.from({ length: 520 }, (_, i) => 70 + i * .25);
  const F = bpms.map(b => forcaDe(b, [1, 2, 4])), G = bpms.map(b => forcaDe(b, [1, 4]));
  let im = argmax(F.map((v, i) => v * Math.exp(-.5 * (Math.log2(bpms[i] / 120) / .9) ** 2)));
  for (const razao of [1.5, 2 / 3]) {
    let alt = -1; bpms.forEach((b, i) => { if (Math.abs(b / (bpms[im] * razao) - 1) < .015 && (alt < 0 || G[i] > G[alt])) alt = i; });
    if (alt >= 0 && G[alt] > 1.03 * G[im]) { im = alt; break; }
  }
  const per = bpmFixo ? Math.max(2, Math.round(60 * fps / bpmFixo)) : Math.round(60 * fps / bpms[im]), periodo = 60 * fps / (bpmFixo || bpms[im]);

  // batidas (programação dinâmica)
  const score = Float64Array.from(total), back = new Int32Array(q).fill(-1);
  for (let i = 0; i < q; i++) {
    const a = Math.max(0, i - 2 * per), b = i - Math.floor(per / 2); if (b <= a) continue;
    let mv = -Infinity, mj = a;
    for (let j = a; j < b; j++) { const v = score[j] - 40 * Math.log((i - j) / periodo) ** 2;   // firme: não sai do andamento atrás de viradas
      if (v > mv) { mv = v; mj = j; } }
    score[i] = total[i] + mv; back[i] = mj;
  }
  let i = Math.max(0, q - 2 * per); for (let j = i + 1; j < q; j++) if (score[j] > score[i]) i = j;
  const beats = []; while (i >= 0) { beats.push(i); i = back[i]; } beats.reverse();
  if (beats.length < 12) throw new Error('Áudio curto ou silencioso demais: não achei uma batida.');
  const bpm = 60 * fps * 8 / pct(beats.slice(8).map((v, k) => v - beats[k]), 50);   // de 8 em 8 batidas, para não arredondar no quadro

  const k2 = Math.floor(fps * 2) | 1, em = mediaMovel(rms, k2), p95 = pct(em, 95) + 1e-9;
  const energia = em.map(v => Math.min(1, Math.max(0, v / p95)));

  // candidatos em cada meia batida (só para escolher os momentos dourados)
  const cand = [];
  for (let n = 0; n < beats.length - 1; n++) for (const [frac, forte] of [[0, true], [.5, false]]) {
    const j = par(beats[n] + (beats[n + 1] - beats[n]) * frac), lo = j - 4, hi = j + 5;
    cand.push({ forte, s: maxDe(total, lo, hi), g: maxDe(grave, lo, hi) });
  }
  const batida = 60 / bpm, fortes = cand.filter(c => c.forte);
  let ouros = momentosDourados(L, rms, beats, fortes.map(c => c.s), fortes.map(c => c.g), fps, dur);
  if (dourados && dourados.length) ouros = dourados;   // escolhidos à mão

  // ataques: os instantes em que algum som realmente começa. Todo botão nasce de um deles.
  const achar = env => {
    const lista = [];
    for (let i = 3; i < q - 3; i++) {
      const v = nivel.viz;
      if (!(env[i] > nivel.limiar && env[i] === maxDe(env, i - v, i + v + 1) && energia[i] > .06)) continue;
      if (lista.length && i - lista[lista.length - 1].i < v + 1) continue;
      lista.push({ i, t: i / fps, s: env[i], g: maxDe(grave, i - 2, i + 3), a: maxDe(agudo, i - 2, i + 3) });
    }
    return lista;
  };
  let ataques = achar(total);
  if (seguir !== 'tudo') {
    const { e, parte, centro } = envelopeInstrumento(L, q, fps, seguir), doInst = achar(e);
    if (seguir === 'bateria') {   // bumbo de um lado, caixa e pratos do outro
      for (const c of doInst) {
        let grv = 0, tudo = 0; const depois = parte[Math.min(q - 1, c.i + 1)], antes = parte[Math.max(0, c.i - 2)];
        for (let k = 0; k < depois.length; k++) { const d = Math.max(0, depois[k] - antes[k]); tudo += d; if (k * SR / N < 150) grv += d; }
        [c.g, c.a] = grv > .3 * tudo ? [1, 0] : [0, 1];
      }
    } else if (doInst.length) {   // notas graves de um lado, agudas do outro
      const alturas = doInst.map(c => centro[Math.min(q - 1, c.i + 2)]), meioTom = pct(alturas, 50);
      doInst.forEach((c, k) => { [c.g, c.a] = alturas[k] < meioTom ? [1, 0] : [0, 1]; });
    }
    // em pausas longas do instrumento (mais de 4 s) entram os outros sons
    const ti = doInst.length ? doInst.map(c => c.t) : [-99];
    const dist = t => ti.reduce((m, v) => Math.min(m, Math.abs(v - t)), Infinity);
    const extra = ataques.filter(c => dist(c.t) > 2);
    ataques = [...doInst, ...extra].sort((a, c) => a.i - c.i);
  }
  // os dourados são os mesmos em qualquer dificuldade e instrumento: cada um entra na lista como um ataque próprio
  for (const o of ouros) {
    const i = noSom(o, total, fps, batida); if (i < 0) continue;
    ataques = ataques.filter(c => Math.abs(c.i - i) > 4 || c.ouro);
    ataques.push({ i, t: i / fps, s: total[i], g: grave[i], a: agudo[i], ouro: true });
  }
  ataques.sort((a, c) => a.i - c.i);
  if (!ataques.length) throw new Error('Não achei sons marcados o bastante para criar os botões.');
  // quem cai na batida (ou no contratempo) tem preferência
  const grade = [];
  for (let n = 0; n < beats.length - 1; n++) for (const [frac, peso] of [[0, 1.35], [.25, 1], [.5, 1.18], [.75, 1]])
    grade.push([(beats[n] + (beats[n + 1] - beats[n]) * frac) / fps, peso]);
  for (const c of ataques) {
    let m = 0; for (let j = 1; j < grade.length; j++) if (Math.abs(grade[j][0] - c.t) < Math.abs(grade[m][0] - c.t)) m = j;
    c.nota = c.s * (Math.abs(grade[m][0] - c.t) < .06 ? grade[m][1] : .85);
    c.casa = Math.abs(grade[m][0] - c.t) < batida * .11 ? m : -1;
  }
  // o que se repete no mesmo lugar do compasso (bumbo, caixa, riff) é o que o ouvido acompanha: vale mais
  const casas = new Float64Array(grade.length + 1);
  for (const c of ataques) if (c.casa >= 0) casas[c.casa] = Math.max(casas[c.casa], Math.min(1, c.s));
  for (const c of ataques) {
    if (c.casa < 0) { c.nota *= .6; continue; }
    const viz = []; for (let n = -4; n < 5; n++) { const k = c.casa + 16 * n; if (n && k >= 0 && k < grade.length) viz.push(casas[k]); }
    c.nota *= .55 + .9 * (viz.length ? media(viz) : .4);
  }
  for (const c of ataques) c.t = Math.max(0, tempoFino(y, c.i));

  const certos = new Set(); ataques.forEach((c, k) => { if (c.ouro) certos.add(k); });
  ouros = [...certos].map(k => ataques[k].t).sort((a, c) => a - c);

  // escolhe do mais forte para o mais fraco, sem deixar dois botões colados
  const folga = nivel.colados(batida), respiro = Math.max(folga * 1.5, batida * .45, .22);
  let escolhidos = [];
  for (const k of ataques.map((_, k) => k).sort((a, c) => ataques[c].nota - ataques[a].nota || a - c)) {
    const t = ataques[k].t;
    if (t < 1.5 || t > dur - .6 || certos.has(k)) continue;
    if (ouros.some(o => Math.abs(t - o) < respiro)) continue;   // respiro em volta do dourado
    if (escolhidos.some(j => Math.abs(t - ataques[j].t) < folga)) continue;
    escolhidos.push(k);
  }
  escolhidos = escolhidos.slice(0, Math.floor(dur * nivel.porSegundo));          // limite para continuar jogável
  const todos = [...new Set([...escolhidos, ...[...certos].filter(k => ataques[k].t >= 1.5 && ataques[k].t <= dur - .6)])].sort((a, c) => a - c);

  // Lado de cada botão: muda de desenho a cada frase de 2 compassos, para não repetir sempre a mesma sequência.
  // Nas frases "som", a metade mais grave vai para a esquerda e a mais aguda para a direita.
  const DESENHOS = { alternado: [0, 1], pares: [0, 0, 1, 1], espelho: [0, 1, 1, 0], trio: [0, 0, 1, 0, 1, 1] };
  const ORDEM = ['som', 'alternado', 'som', 'pares', 'som', 'espelho', 'som', 'trio'];
  const frases = new Map(), lados = new Map();
  for (const k of todos) {
    if (certos.has(k)) continue;
    let n = 0; while (n < beats.length && beats[n] / fps <= ataques[k].t + .03) n++;
    const fr = Math.floor(n / 8);
    if (!frases.has(fr)) frases.set(fr, []);
    frases.get(fr).push(k);
  }
  [...frases.keys()].sort((a, c) => a - c).forEach((chave, nFrase) => {
    const ks = frases.get(chave), tipo = ORDEM[nFrase % ORDEM.length];
    const parteGrave = ks.filter(k => ataques[k].g > ataques[k].a).length / ks.length;
    if (seguir !== 'tudo' && parteGrave >= .35 && parteGrave <= .65) {
      for (const k of ks) lados.set(k, ataques[k].g > ataques[k].a ? 0 : 1);   // o instrumento já separa os lados
    } else if (tipo === 'som') {
      const peso = k => ataques[k].g / (ataques[k].a + .05);
      const graves = new Set([...ks].sort((a, c) => peso(c) - peso(a) || a - c).slice(0, Math.floor((ks.length + Math.floor(nFrase / 2) % 2) / 2)));
      for (const k of ks) lados.set(k, graves.has(k) ? 0 : 1);
    } else {
      const vira = Math.floor(nFrase / 3) % 2;
      ks.forEach((k, i) => lados.set(k, DESENHOS[tipo][i % DESENHOS[tipo].length] ^ vira));
    }
  });

  const notas = [], livre = [0, 0], pulados = new Set(); let ultHold = -9, lado = 0, rep = 0;
  todos.forEach((k, n) => {
    if (pulados.has(k)) return;
    const c = ataques[k], t = c.t;
    if (certos.has(k)) { for (const p of [0, 1]) { notas.push({ t: r3(t), p, d: 0, dupla: true }); livre[p] = t + .2; } return; }
    let novo = lados.get(k);
    rep = novo === lado ? rep + 1 : 0;
    if (rep >= 3) { novo = 1 - novo; rep = 0; }                 // no máximo 3 seguidos do mesmo lado
    lado = novo;
    // segurar: nota marcante, o som continua e o que vem logo depois é fraco
    let hold = 0; const d = batida * 1.5;
    if (t - ultHold > 6 && t + d < dur - .4 && c.s > .3 && energia[c.i] > .35) {
      const dentro = todos.slice(n + 1).filter(j => ataques[j].t < t + d + .2);
      const fraco = dentro.every(j => !certos.has(j) && ataques[j].s < Math.min(.55, c.s * .8));
      if (fraco && energia[Math.min(q - 1, Math.floor((t + d) * fps))] > energia[c.i] * .7) { hold = r3(d); ultHold = t; dentro.forEach(j => pulados.add(j)); }
    }
    if (t < livre[lado]) { lado = 1 - lado; if (t < livre[lado]) return; }
    notas.push({ t: r3(t), p: lado, d: hold, dupla: false });
    livre[lado] = t + hold + nivel.lado;
  });

  const passo = Math.floor(fps / 10);
  return { duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: batidasFinas(beats, fps),
    energia: Array.from(energia.filter((_, k) => k % passo === 0), r3), passo_energia: passo / fps, notas, dourados: ouros.map(r3), tons: ouros.map(o => tomDe(y, o)) };
}

// quanto cada batida marca uma parte importante: mudança de timbre, volta do grave, subida de volume e pratada
export function importancia(y, batidas) {
  const win = hann(2048), faixas = [[30, 150], [150, 600], [600, 2000], [2000, 5000], [5000, 10000]], F = [];
  for (let n = 0; n < batidas.length - 1; n++) {
    const a = Math.floor(batidas[n] * SR), x = y.subarray(a, Math.max(Math.floor(batidas[n + 1] * SR), a + 2048)), S = new Float64Array(1025);
    let c = 0, e = 0;
    for (let i = 0; i + 2048 <= x.length; i += 1024, c++) {
      const re = new Float64Array(2048), im = new Float64Array(2048); for (let k = 0; k < 2048; k++) re[k] = x[i + k] * win[k];
      fft(re, im); for (let k = 0; k <= 1024; k++) S[k] += Math.hypot(re[k], im[k]);
    }
    for (const v of x) e += v * v;
    F.push({ vol: Math.sqrt(e / (x.length || 1)), b: faixas.map(([lo, hi]) => { let s = 0, q = 0; for (let k = 0; k <= 1024; k++) { const f = k * SR / 2048; if (f >= lo && f < hi) { s += S[k] / (c || 1); q++; } } return Math.log1p(s / q); }) });
  }
  const md = (i, j, f) => media(F.slice(i, j).map(f));
  return F.map((v, i) => {
    if (i < 4 || i >= F.length - 4) return 0;
    const dif = faixas.map((_, k) => md(i, i + 8, q => q.b[k]) - md(Math.max(0, i - 8), i, q => q.b[k]));
    const sobe = md(i, i + 8, q => q.vol) - md(Math.max(0, i - 8), i, q => q.vol), prato = v.b[4] - md(i - 4, i, q => q.b[4]);
    return r3(Math.hypot(...dif) + 2 * Math.max(0, dif[0]) + 4 * Math.max(0, sobe) + 1.5 * Math.max(0, prato));
  });
}

export function sugerirTrecho(y, mapa, minimo = 60, maximo = 90) {
  const dur = y.length / SR, b = mapa.batidas;
  if (dur <= minimo + 3 || b.length < 16) return { inicio: 0, duracao: Math.round(dur * 10) / 10, motivo: 'música curta: usar inteira' };
  const bd = bordas(17), win = hann(2048), feat = [], vol = [];
  for (let n = 0; n < b.length - 1; n++) {
    const a = Math.floor(b[n] * SR), x = y.subarray(a, Math.max(Math.floor(b[n + 1] * SR), a + 2048)), S = new Float64Array(1025); let c = 0;
    for (let i = 0; i + 2048 <= x.length; i += 1024) {
      const re = new Float64Array(2048), im = new Float64Array(2048); for (let k = 0; k < 2048; k++) re[k] = x[i + k] * win[k];
      fft(re, im); for (let k = 0; k <= 1024; k++) S[k] += Math.hypot(re[k], im[k]); c++;
    }
    feat.push(bd.slice(0, -1).map((lo, j) => { let s = 0, q = 0; for (let k = 0; k <= 1024; k++) { const f = k * SR / 2048; if (f >= lo && f < Math.max(bd[j + 1], lo + 12)) { s += S[k] / (c || 1); q++; } } return Math.log1p(q ? s / q : 0); }));
    let e = 0; for (const v of x) e += v * v; vol.push(Math.sqrt(e / (x.length || 1)));
  }
  const n = vol.length, md = (i, j) => feat[0].map((_, k) => { let s = 0; for (let q = i; q < j; q++) s += feat[q][k]; return s / (j - i); });
  let nov = new Array(n).fill(0);
  for (let i = 4; i < n - 4; i++) { const d = md(i, Math.min(n, i + 8)), a = md(Math.max(0, i - 8), i); nov[i] = Math.hypot(...d.map((v, k) => v - a[k])); }
  const mx = Math.max(...nov) + 1e-9; nov = nov.map(v => v / mx);
  const pv = pct(vol, 95) + 1e-9, V = vol.map(v => v / pv);
  const fase = argmax([0, 1, 2, 3].map(k => media(nov.filter((_, i) => i % 4 === k))));
  const tempos = b.slice(0, -1), cands = [0]; for (let i = fase; i < n; i += 4) cands.push(tempos[i]);
  const antes = pct(b.slice(1).map((v, i) => v - b[i]), 50) * 4;
  const idx = t => { let i = 0; while (i < tempos.length && tempos[i] < t) i++; return i; };
  let melhor = null;
  for (const t of cands) {
    const ini = Math.max(0, t - antes), i = idx(t), comeco = maxDe(nov, i - 1, i + 2);
    const fins = []; for (let j = fase; j < n; j += 4) if (tempos[j] - ini >= minimo && tempos[j] - ini <= maximo) fins.push(tempos[j]);
    if (dur - ini >= minimo && dur - ini <= maximo) fins.push(dur);
    for (const fim of fins) {
      const j = Math.min(n - 1, idx(fim)), fecho = fim >= dur - .1 ? 1 : maxDe(nov, j - 1, j + 2);
      const dentro = V.filter((_, k) => tempos[k] >= ini && tempos[k] < fim), abre = i < n ? media(V.slice(i, i + 16)) : 0;
      const nota = 2 * media(dentro) + abre + comeco + fecho + .3 * mapa.dourados.filter(o => o >= ini && o < fim).length / Math.max(1, (fim - ini) / 18) - .012 * (fim - ini - minimo);
      if (!melhor || nota > melhor.nota) melhor = { nota, ini, fim, comeco, fecho };
    }
  }
  const { ini, fim, comeco, fecho } = melhor, motivo = ['trecho com mais energia e destaques'];
  if (comeco > .4) motivo.push('começa numa mudança de parte');
  if (fim >= dur - .1) motivo.push('termina no fim da música'); else if (fecho > .4) motivo.push('termina numa mudança de parte');
  return { inicio: Math.round(ini * 100) / 100, duracao: Math.max(minimo, Math.round((fim - ini) * 10) / 10), motivo: motivo.join(', ') };
}

export function temaAutomatico(y, bpm) {
  const x = y.subarray(0, SR * 120); let n = 1; while (n < x.length) n *= 2;
  const re = new Float64Array(n), im = new Float64Array(n); re.set(x); fft(re, im);
  let a = 0, s = 0; for (let k = 0; k <= n / 2; k++) { const m = Math.hypot(re[k], im[k]); a += k * SR / n * m; s += m; }
  return bpm >= 135 || a / s > 2600 ? 'inferno' : bpm >= 112 ? 'neon' : 'praia';
}
