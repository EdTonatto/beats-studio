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
  const mediaB = (i, j) => faixas.map((_, k) => { let s = 0; for (let n = i; n < j; n++) s += B[n][k]; return s / (j - i); });
  const nov = new Array(nb).fill(0), sobe = new Array(nb).fill(0);
  for (let i = 4; i < nb - 4; i++) {
    const d = mediaB(i, Math.min(nb, i + 8)), a = mediaB(Math.max(0, i - 8), i);
    nov[i] = Math.hypot(...d.map((x, k) => x - a[k]));
    sobe[i] = Math.log((media(V.slice(i, i + 4)) + 1e-4) / (media(V.slice(i - 4, i)) + 1e-4));
  }
  const pico = nov.map((v, i) => v === maxDe(nov, i - 3, i + 4) ? v : 0);
  const zf = z(forca), zg = z(grave), zp = z(pico), zs = z(sobe), de4 = (a, k) => media(a.filter((_, i) => i % 4 === k));
  const fase = argmax([0, 1, 2, 3].map(k => de4(zf, k) + de4(zg, k) + 2 * de4(zp, k)));
  const corte = pct(V, 95) * .15;
  const nota = zf.map((v, i) => V[i] < corte ? -99 : v + .6 * zg[i] + 1.3 * zp[i] + .8 * zs[i] + (i % 4 === fase ? 1 : 0));
  const escolhidos = [], alvo = Math.max(1, Math.round(dur / 8));
  for (const i of nota.map((_, i) => i).sort((a, c) => nota[c] - nota[a])) {
    const t = beats[i] / fps;
    if (escolhidos.length >= alvo || nota[i] < .8) break;
    if (t < 3 || t > dur - .6 || escolhidos.some(o => Math.abs(t - o) < 4)) continue;
    escolhidos.push(t);
  }
  return escolhidos.sort((a, c) => a - c);
}

export function analisar(y, { dourados = null, bpmFixo = null } = {}) {
  const fps = SR / HOP, { q, L, rms } = espectro(y), dur = y.length / SR;
  const env = (lo, hi) => {
    const e = new Float64Array(q);
    for (let k = 0; k <= N / 2; k++) { const f = k * SR / N; if (f >= lo && f < hi) for (let i = 1; i < q; i++) { const d = L[i][k] - L[i - 1][k]; if (d > 0) e[i] += d; } }
    const m = mediaMovel(e, Math.floor(fps * .5) | 1), r = e.map((v, i) => Math.max(0, v - m[i])), p = pct(r, 99) + 1e-9;
    return r.map(v => v / p);
  };
  const total = env(30, 11000), grave = env(30, 200), agudo = env(200, 8000);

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
  const per = bpmFixo ? Math.max(2, Math.round(60 * fps / bpmFixo)) : Math.round(60 * fps / bpms[im]);

  // batidas (programação dinâmica)
  const score = Float64Array.from(total), back = new Int32Array(q).fill(-1);
  for (let i = 0; i < q; i++) {
    const a = Math.max(0, i - 2 * per), b = i - Math.floor(per / 2); if (b <= a) continue;
    let mv = -Infinity, mj = a;
    for (let j = a; j < b; j++) { const v = score[j] - 6 * Math.log((i - j) / per) ** 2; if (v > mv) { mv = v; mj = j; } }
    score[i] = total[i] + mv; back[i] = mj;
  }
  let i = Math.max(0, q - 2 * per); for (let j = i + 1; j < q; j++) if (score[j] > score[i]) i = j;
  const beats = []; while (i >= 0) { beats.push(i); i = back[i]; } beats.reverse();
  if (beats.length < 12) throw new Error('Áudio curto ou silencioso demais: não achei uma batida.');
  const bpm = 60 * fps / pct(beats.slice(1).map((v, k) => v - beats[k]), 50);

  const k2 = Math.floor(fps * 2) | 1, em = mediaMovel(rms, k2), p95 = pct(em, 95) + 1e-9;
  const energia = em.map(v => Math.min(1, Math.max(0, v / p95)));

  const cand = [];
  for (let n = 0; n < beats.length - 1; n++) for (const [frac, forte] of [[0, true], [.5, false]]) {
    const j = par(beats[n] + (beats[n + 1] - beats[n]) * frac), lo = j - 4, hi = j + 5;
    cand.push({ t: j / fps, forte, s: maxDe(total, lo, hi), g: maxDe(grave, lo, hi), a: maxDe(agudo, lo, hi), e: energia[j] });
  }
  const meia = 60 / bpm / 2, fortes = cand.filter(c => c.forte);
  let ouros = momentosDourados(L, rms, beats, fortes.map(c => c.s), fortes.map(c => c.g), fps, dur);
  if (dourados && dourados.length) ouros = [...new Set(dourados.map(o => {
    let m = 0; for (let j = 1; j < beats.length - 1; j++) if (Math.abs(beats[j] / fps - o) < Math.abs(beats[m] / fps - o)) m = j; return beats[m] / fps;
  }))].sort((a, c) => a - c);

  const montar = corte => {
    const lim = pct(cand.map(c => c.s), corte), notas = [], livre = [0, 0]; let ultHold = -9, lado = 0, rep = 0;
    cand.forEach((c, n) => {
      const t = c.t;
      if (t < 1.5 || t > dur - .6) return;
      if (ouros.some(o => Math.abs(t - o) < .02)) { for (const p of [0, 1]) { notas.push({ t: r3(t), p, d: 0, dupla: true }); livre[p] = t + .2; } return; }
      if (ouros.some(o => Math.abs(t - o) < meia * 1.2)) return;
      if (c.e < .12) return;
      if (c.forte) { if (c.s < .08 && c.e < .5) return; } else if (c.s < lim) return;
      let novo = c.g > c.a * 1.05 ? 0 : 1;
      rep = novo === lado ? rep + 1 : 0;
      if (rep >= 3) { novo = 1 - novo; rep = 0; }
      lado = novo;
      const prox = cand.slice(n + 1, n + 4).map(v => v.s);
      let hold = 0;
      if (c.forte && prox.length === 3 && t - ultHold > 5 && c.e > .35 && media(prox) < lim * 1.05
        && !ouros.some(o => t < o && o < t + meia * 3 + .25) && t + meia * 3 < dur - .4) { hold = r3(meia * 3); ultHold = t; }
      if (t < livre[lado]) { lado = 1 - lado; if (t < livre[lado]) return; }
      notas.push({ t: r3(t), p: lado, d: hold, dupla: false });
      livre[lado] = t + hold + .2;
    });
    return (new Set(notas.map(v => v.t)).size / dur > 3.1 && corte < 95) ? montar(corte + 15) : notas;
  };
  const notas = montar(50), passo = Math.floor(fps / 10);
  return { duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: beats.map(b => r3(b / fps)),
    energia: Array.from(energia.filter((_, k) => k % passo === 0), r3), passo_energia: passo / fps, notas, dourados: ouros.map(r3) };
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
      const nota = 2 * media(dentro) + abre + comeco + fecho + .3 * mapa.dourados.filter(o => o >= ini && o < fim).length / Math.max(1, (fim - ini) / 10) - .012 * (fim - ini - minimo);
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
