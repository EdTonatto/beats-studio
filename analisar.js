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

// ---------- notas que se sustentam (mesmas contas do analisar.py) ----------
const BANDA_SUSTENTA = { baixo: [40, 300], guitarra: [250, 4000] };   // onde procurar a nota que se sustenta
const PAUSA_HOLD = .4;                                                // respiro entre uma nota de segurar e a próxima
const mediana = v => { const o = Float64Array.from(v).sort(), m = o.length >> 1; return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2; };

// Por quantos segundos a nota que começa em t continua soando (até o limite). Segue os harmônicos da própria nota e fica
// de propósito um pouco abaixo do real, para o botão nunca ser segurado depois que o som acabou.
export function sustentacao(y, t, limite, banda = [60, 4000]) {
  if (limite <= .2) return 0;
  const n = banda[1] <= 400 ? 4096 : 2048, passo = 256, ini = par(t * SR), antes = 9, ref0 = 6, ref1 = 15;
  const q = Math.floor(limite * SR / passo) + 8, lo = Math.ceil(banda[0] * n / SR), hi = Math.min(Math.floor(banda[1] * n / SR), n / 2 - 30);
  const C = Math.min(n / 2 + 1, Math.floor(hi * 1.1) + 32), win = hann(n), re = new Float64Array(n), im = new Float64Array(n), R = [], M = [];
  const cru = j => {   // quadro j (0 = 0,1 s antes do ataque), calculado só quando é olhado
    if (R[j]) return R[j];
    const a = ini - n / 2 + passo * (j - antes);
    for (let k = 0; k < n; k++) { re[k] = (y[a + k] || 0) * win[k]; im[k] = 0; }
    fft(re, im);
    return R[j] = Float64Array.from({ length: C }, (_, k) => Math.hypot(re[k], im[k]));
  };
  // M = o som sem a pancada da bateria (mediana de 9 quadros): acha a nota. R = o som como é: decide quando ela parou.
  const viz = new Float64Array(9);
  const semPancada = j => {
    if (M[j]) return M[j];
    const vizinhos = []; for (let d = -4; d <= 4; d++) vizinhos.push(cru(Math.min(antes + q - 1, Math.max(0, j + d))));
    return M[j] = Float64Array.from({ length: C }, (_, k) => {
    for (let d = 0; d < 9; d++) viz[d] = vizinhos[d][k];
    viz.sort(); return viz[4];
    });
  };
  const refs = []; for (let j = antes + ref0; j < antes + ref1; j++) refs.push(semPancada(j));
  const ref = Float64Array.from({ length: C }, (_, k) => mediana(refs.map(l => l[k])));
  let topo = 0; for (let k = lo; k < hi; k++) topo = Math.max(topo, ref[k]);
  if (topo < 1e-3 * n / 1024) return 0;
  const vizMed = (l, k) => mediana(l.subarray(Math.max(0, k - 25), k + 26));
  let picos = [];
  for (let k = Math.max(lo, 3); k < hi; k++) if (ref[k] > .12 * topo && ref[k] === maxDe(ref, k - 3, k + 4) && ref[k] > 4 * vizMed(ref, k)) picos.push(k);
  picos = picos.sort((a, c) => ref[c] - ref[a]).slice(0, 6);
  if (!picos.length) return 0;                              // só pancada ou chiado: nada a segurar
  let nota = 0, tudo = 0;
  for (let k = lo; k < hi; k++) { const e = ref[k] ** 2; tudo += e; if (picos.some(p => k >= p - 2 && k <= p + 2)) nota += e; }
  if (nota < .25 * tudo) return 0;                          // a nota mal aparece no som
  const forte = picos.map(k => ref[k]), total = soma(forte), perto = picos.map(k => Math.max(2, par(k * .045)));
  const le = l => picos.map((k, i) => maxDe(l, k - perto[i], k + perto[i] + 1));
  if (soma(le(semPancada(antes - 6))) > .7 * total) return 0;   // já vinha soando: não é uma nota que começa aqui
  const onde = l => {
    const k = picos[0], w = perto[0]; let m = k - w; for (let x = k - w; x <= k + w; x++) if (l[x] > l[m]) m = x;
    const e = Math.log(l[m - 1] + 1e-9), c = Math.log(l[m] + 1e-9), d = Math.log(l[m + 1] + 1e-9);
    return m + Math.min(.5, Math.max(-.5, .5 * (e - d) / (e - 2 * c + d - 1e-12)));
  };
  let ultimo = 0, menor = null; const desvios = [];
  for (let j = ref0; j < q; j++) {
    const l = semPancada(antes + j), a = le(l), r = le(cru(antes + j)).map((v, i) => v / forte[i]);
    const tom = picos.slice(0, 2).some((k, i) => a[i] > 2.5 * vizMed(l, k));
    let resta = 0; for (let i = 0; i < picos.length; i++) resta += forte[i] * Math.min(r[i], 1);
    if (tom && r[0] >= .4 && resta >= .55 * total) {
      const agora = soma(a);
      if (menor !== null && agora > 1.5 * menor && agora > 1.1 * total) break;   // tocou de novo
      menor = menor === null ? agora : Math.min(menor, agora);
      desvios.push([j, onde(l)]);
      if (desvios.length > 24) {   // mudou de nota: a altura, na média de um ciclo de vibrato, saiu mais de 3% da do começo
        const base = media(desvios.slice(0, 16).map(d => d[1]));
        if (Math.abs(media(desvios.slice(-12).map(d => d[1])) / base - 1) > .032) {
          let fora = desvios.length - 1;
          while (fora > 16 && Math.abs(desvios[fora - 1][1] / base - 1) > .025) fora--;
          ultimo = desvios[fora - 1][0];
          break;
        }
      }
      ultimo = j;
    } else if (j - ultimo > 2) break;                        // parou de soar
  }
  return Math.max(0, Math.min(limite, ultimo * passo / SR - .04));
}

// (segundo) de cada nota que começa numa faixa de frequências
function ataquesDe(y, L, q, rms, fps, baixa, alta, comForca = false) {
  const ks = binsDe(baixa, alta, N / 2 + 1), n = ks.length;
  let e = new Float64Array(q);
  for (let i = 0; i < q; i++) {
    const A = L[Math.max(0, i - 2)], B = L[i]; let s = 0;
    for (let x = 0; x < n; x++) { const d = B[ks[x]] - Math.max(A[ks[x]], x ? A[ks[x - 1]] : 0, x < n - 1 ? A[ks[x + 1]] : 0); if (d > 0) s += d; }
    e[i] = s;
  }
  const m = mediaMovel(e, Math.floor(SR / HOP * .5) | 1); e = e.map((v, i) => Math.max(0, v - m[i]));
  const p = pct(e, 98) + 1e-9; e = e.map(v => v / p);
  const chao = Math.max(.08 * pct(rms, 98), 1e-3), saida = []; let ult = -9;
  for (let i = 4; i < q - 4; i++) if (e[i] > .18 && maxDe(rms, i, i + 8) > chao && e[i] === maxDe(e, i - 3, i + 4) && i - ult >= 5) { const t = Math.max(0, tempoFino(y, i)); saida.push(comForca ? { t, v: Math.min(1, e[i]) } : t); ult = i; }
  return saida;
}

// [começo, duração] de cada ponto em que uma nota começa e continua soando, longe dos dourados
function sustentadas(y, pontos, batida, dur, ouros, banda) {
  const saida = []; let ult = -9;
  for (const t of [...pontos].sort((a, c) => a - c)) {
    if (t - ult < .05 || t < 1.5 || ouros.some(o => t - o > -.25 && t - o < .5)) continue;
    ult = t;
    const limite = Math.min(batida * 4, dur - .4 - t, ...ouros.filter(o => o > t).map(o => o - t - .25));
    if (limite < .4) continue;
    const d = sustentacao(y, t, limite, banda);
    if (d >= Math.max(.3, batida * .5)) saida.push([t, d]);
  }
  return saida;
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

const perto = (g, t) => { let m = 0; for (let j = 1; j < g.length; j++) if (Math.abs(g[j] - t) < Math.abs(g[m] - t)) m = j; return m; };
const unitario = v => { let s = 0; for (const x of v) s += x * x; const n = Math.sqrt(s) + 1e-9; return v.map(x => x / n); };
const produto = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) s += a[k] * b[k]; return s; };
const ordemDe = v => v.map((_, i) => i).sort((a, c) => v[c] - v[a] || a - c);   // do maior para o menor

// A que distância (s) dos pontos dados o grave costuma começar a subir: a mediana de todos tira o que é de uma vez só.
function inicioTipico(z, tempos) {
  const de = Math.trunc(-.12 * SR), ate = Math.trunc(.09 * SR), e = new Float64Array(z.length + 1);
  for (let i = 0; i < z.length; i++) e[i + 1] = e[i] + z[i] * z[i];
  const desl = []; for (let k = de; k < ate; k += 22) desl.push(k);
  const M = [];
  for (const t of tempos) {
    const c = par(t * SR); if (c + desl[0] - 220 < 0 || c + desl[desl.length - 1] + 110 >= z.length) continue;
    M.push(desl.map(d => { const k = c + d; return Math.sqrt(Math.max(0, e[k + 110] - e[k]) / 110) - Math.sqrt(Math.max(0, e[k] - e[k - 220]) / 220); }));
  }
  return M.length ? desl[argmax(desl.map((_, j) => pct(M.map(l => l[j]), 50)))] / SR : 0;
}

// Só os bumbos: {t: instante (s), v: força, perto de 1 = bumbo típico da música}.
// Aprende o som do bumbo desta música pelos golpes graves mais fortes e procura os parecidos; em música de andamento
// certo, cada um é alinhado à grade de semicolcheias.
function acharBumbos(y, L, q, fps, batidas) {
  const bandas = [[30, 65], [65, 100], [100, 150], [150, 260]].map(([a, b]) => binsDe(a, b, N / 2 + 1));
  const B = L.map(l => bandas.map(ks => { let s = 0; for (const k of ks) { const m = Math.expm1(l[k]) / 10; s += m * m; } return Math.sqrt(s); }));
  const sobe = new Float64Array(q);
  for (let i = 2; i < q; i++) for (let b = 0; b < 4; b++) sobe[i] += Math.max(0, B[i][b] - B[i - 2][b]);
  const p99 = pct(sobe, 99) + 1e-9;
  const grade = []; for (let n = 0; n < batidas.length - 1; n++) for (let j = 0; j < 4; j++) grade.push(batidas[n] + (batidas[n + 1] - batidas[n]) * j / 4);
  const colcheias = grade.filter((_, k) => k % 2 === 0);

  let cand = [];
  for (let i = 4; i < q - 10; i++) if (sobe[i] > .08 * p99 && sobe[i] === maxDe(sobe, i - 6, i + 7)) cand.push(i);
  for (const g of grade) {                        // e o golpe mais forte perto de cada semicolcheia
    const c = par(g * fps), lo = Math.max(4, c - 4), hi = Math.min(q - 10, c + 5);
    if (hi > lo) { let i = lo; for (let j = lo + 1; j < hi; j++) if (sobe[j] > sobe[i]) i = j; if (sobe[i] > .05 * p99) cand.push(i); }
  }
  const soltos = [];
  for (const i of [...new Set(cand)].sort((a, c) => sobe[c] - sobe[a] || a - c)) if (soltos.every(j => Math.abs(i - j) > 6)) soltos.push(i);
  cand = soltos.sort((a, c) => a - c);
  if (cand.length < 4) return [];

  let P = [], amp = [];
  for (const i of cand) {
    const antes = B[i - 3].map((v, b) => Math.min(v, B[i - 2][b]));
    const m = [0, 1, 2, 3, 5, 7, 9].map(d => B[i + d].map((v, b) => Math.max(0, v - antes[b])));
    amp.push(soma(antes.map((_, b) => Math.max(m[0][b], m[1][b], m[2][b], m[3][b])))); P.push(unitario(m.flat()));
  }
  const nFortes = Math.max(8, Math.floor(cand.length / 4));
  let fortes = ordemDe(amp).slice(0, nFortes);

  let z = y; for (let k = 0; k < 3; k++) z = mediaMovel(z, 37);   // só o grave (até ~150 Hz)
  const t = cand.map(i => tempoFino(y, i));
  const desvio = inicioTipico(z, fortes.map(k => colcheias[perto(colcheias, t[k])]));
  const justo = media(fortes.map(k => Math.abs(t[k] - desvio - colcheias[perto(colcheias, t[k] - desvio)]) < .035 ? 1 : 0)) >= .6;
  if (justo) for (let n = 0; n < t.length; n++)   // outro som junto do bumbo atrasa a medida: a grade corrige
    for (const [g, folga] of [[colcheias, .065], [grade, .045]]) {
      const alvo = g[perto(g, t[n] - desvio)] + desvio;
      if (Math.abs(t[n] - alvo) < folga) { if (Math.abs(t[n] - alvo) > .012) t[n] = alvo; break; }
    }
  const ordem = [];
  for (const n of ordemDe(amp)) if (ordem.every(m => Math.abs(t[n] - t[m]) > .06)) ordem.push(n);
  ordem.sort((a, c) => a - c);
  const tt = ordem.map(n => t[n]); P = ordem.map(n => P[n]); amp = ordem.map(n => amp[n]);
  fortes = ordemDe(amp).slice(0, nFortes);

  // forma de onda grave de cada golpe: o bumbo de uma música costuma ser sempre o mesmo som
  const W = tt.map(ti => { const a = Math.max(0, Math.trunc(ti * SR) - 110), w = new Float64Array(160); for (let k = 0; k < 160 && a + k * 11 < z.length; k++) w[k] = z[a + k * 11]; return unitario(w); });
  const giro = (w, l) => w.map((_, k) => w[(k - l + 160) % 160]);
  const giros = w => Array.from({ length: 13 }, (_, i) => giro(w, i - 6));
  const G = fortes.map(k => giros(W[k]));
  const parecido = (a, gs) => Math.max(...gs.map(w => produto(a, w)));
  const CC = fortes.map(a => G.map(gs => parecido(W[a], gs)));
  const melhor = argmax(CC.map(l => l.filter(v => v > .8).length + media(l))), coer = pct(CC[melhor], 50);
  const onda = W.map(w => parecido(w, G[melhor]));
  // e o desenho de como o grave sobe e some, faixa por faixa
  const tipico = ks => unitario(Float64Array.from(P[0], (_, c) => pct(ks.map(k => P[k][c]), 50)));
  let mod = tipico(fortes);
  for (let v = 0; v < 3; v++) {
    const sim = P.map(p => produto(p, mod)), corte = .5 * pct(amp, 75), m = P.map((_, k) => k).filter(k => sim[k] > .9 && amp[k] > corte);
    if (m.length < 4) break;
    mod = tipico(m);
  }
  const sim = P.map(p => produto(p, mod)), ref = pct(fortes.map(k => amp[k]), 50) + 1e-9, rel = amp.map(a => a / ref);

  const peso = .7 * Math.min(1, Math.max(0, (coer - .5) / .4));   // música cheia de outros sons no grave: a forma de onda vale menos
  const casa = [], nota = [];
  tt.forEach((ti, n) => {
    const k = perto(grade, ti - desvio), erro = Math.abs(grade[k] + desvio - ti);
    casa.push(erro < .05 ? k : -1);
    const bonus = erro > .055 ? -.05 : k % 4 === 0 ? .08 : k % 4 === 2 ? .03 : 0;
    nota.push((1 - peso) * sim[n] + peso * onda[n] + bonus + .3 * (Math.min(rel[n], 1.1) - .7));
  });
  const ok = nota.map((v, n) => v > .7 && rel[n] > .6), tem = new Array(grade.length).fill(0);
  ok.forEach((o, n) => { if (o && casa[n] >= 0) tem[casa[n]] = 1; });
  const duvidosos = ok.map((o, n) => !o && casa[n] >= 0 ? n : -1).filter(n => n >= 0);
  for (const n of duvidosos)                      // o bumbo se repete: onde os vizinhos têm, o duvidoso vale
    for (const passo of [4, 16]) {
      const viz = [-4, -3, -2, -1, 1, 2, 3, 4].map(k => casa[n] + passo * k).filter(j => j >= 0 && j < grade.length);
      if (viz.length >= 4 && media(viz.map(j => tem[j])) >= .65 && rel[n] > .45 && nota[n] > .5) ok[n] = true;
    }
  return tt.map((ti, n) => ({ t: ti, v: rel[n] })).filter((_, n) => ok[n]);
}

// Os sons que se destacam: {i: quadro, v: nota}. Vale o salto de volume como o ouvido sente, mais quando o timbre é raro
// na música (um naipe, uma virada, uma entrada de voz) e menos quando é o mesmo golpe que se repete sem parar.
function acharMarcantes(L, q, fps) {
  const ouvido = Float64Array.from({ length: N / 2 + 1 }, (_, k) => {   // peso do ouvido (curva A, suavizada)
    const f2 = Math.max(k * SR / N, 1) ** 2;
    return (12194 ** 2 * f2 ** 2 / ((f2 + 20.6 ** 2) * Math.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2))) ** .5;
  });
  const lim = logs(50, 11000, 25), bandas = lim.slice(0, -1).map((a, i) => binsDe(a, Math.max(lim[i + 1], a + 22), N / 2 + 1));
  const E = L.map(l => bandas.map(ks => { let s = 0; for (const k of ks) { const m = Math.expm1(l[k]) / 10 * ouvido[k]; s += m * m; } return Math.sqrt(s) ** .6; }));
  const salto = new Float64Array(q);
  for (let i = 0; i < q; i++) {
    const A = E[Math.max(0, i - 2)];
    for (let b = 0; b < 24; b++) salto[i] += Math.max(0, E[i][b] - Math.max(A[b], b ? A[b - 1] : 0, b < 23 ? A[b + 1] : 0));
  }
  const p99 = pct(salto, 99) + 1e-9, cand = [];
  for (let i = 4; i < q - 8; i++) if (salto[i] > .12 * p99 && salto[i] === maxDe(salto, i - 5, i + 6) && (!cand.length || i - cand[cand.length - 1] > 5)) cand.push(i);
  if (!cand.length) return [];
  const V = cand.map(i => E[i].map((_, b) => { let m = 0; for (let j = i; j < Math.min(q, i + 6); j++) m = Math.max(m, E[j][b]); return Math.max(0, m - Math.min(E[i - 3][b], E[i - 2][b])); }));
  const forca = V.map(soma), U = V.map(unitario);
  const comum = U.map(a => U.filter(b => produto(a, b) > .9).length / U.length);   // quantos golpes da música soam como este
  let nota = forca.map((v, n) => v * (1 + .8 * Math.max(0, 1 - comum[n] / .3)));
  const t = cand.map(i => i / fps), ao = t.map(x => pct(nota.filter((_, k) => Math.abs(t[k] - x) < 4), 75));
  nota = nota.map((v, n) => v / Math.sqrt(ao[n] + 1e-9));   // parte calma também tem os seus destaques
  const topo = pct(nota, 95) + 1e-9;
  return cand.map((i, n) => ({ i, v: nota[n] / topo })).filter(c => c.v > .3);
}

// Separa o que é pancada (bateria) do que é nota sustentada (baixo, guitarra) e devolve os ataques só desse som.
// na mixagem: caixas e palmas, pelo golpe no médio
function acharCaixas(y, L, q, fps, bumbos) {
  const bandas = [[180, 300], [300, 800], [800, 2500]].map(([a, b]) => binsDe(a, b, N / 2 + 1));
  const B = L.map(l => bandas.map(ks => { let s = 0; for (const k of ks) { const m = Math.expm1(l[k]) / 10; s += m * m; } return Math.sqrt(s); }));
  const sobe = new Float64Array(q);
  for (let i = 2; i < q; i++) for (let b = 0; b < 3; b++) sobe[i] += Math.max(0, B[i][b] - B[i - 2][b]);
  const p99 = pct(sobe, 99) + 1e-9, cand = [];
  for (let i = 4; i < q - 8; i++) if (sobe[i] > .1 * p99 && sobe[i] === maxDe(sobe, i - 6, i + 7)) cand.push(i);
  if (!cand.length) return [];
  const amp = cand.map(i => { let s = 0; for (let b = 0; b < 3; b++) s += Math.max(0, Math.max(B[i][b], B[i + 1][b], B[i + 2][b], B[i + 3][b]) - Math.min(B[i - 3][b], B[i - 2][b])); return s; });
  const t = cand.map(i => tempoFino(y, i)), com = t.map(x => bumbos.some(b => Math.abs(b.t - x) < .05));
  const fortes = [...amp].sort((a, c) => a - c).slice(-Math.max(4, Math.floor(cand.length / 5))), ref = pct(fortes, 50);
  const juntos = amp.filter((_, k) => com[k]), vaza = juntos.length ? pct(juntos, 20) : 0;   // quanto o próprio bumbo aparece no médio
  return t.map((x, k) => ({ t: x, v: Math.min(1, amp[k] / ref), ok: amp[k] > .45 * ref && (!com[k] || amp[k] > vaza + .3 * ref) })).filter(c => c.ok);
}

// que tipo de som nasce em cada nota (bumbo, baixo, caixa, prato ou melodia), pela faixa que mais cresce no ataque; aproximado
function tiposDeSom(L, q, fps, notas) {
  const bandas = [[30, 110], [110, 300], [300, 2500], [5000, 10000]].map(([a, b]) => binsDe(a, b, N / 2 + 1)), soltas = notas.filter(n => !n.dupla && !n.som);
  if (!soltas.length) return notas;
  const memo = new Map(), B = i => { if (!memo.has(i)) memo.set(i, bandas.map(ks => { let s = 0; for (const k of ks) { const m = Math.expm1(L[i][k]) / 10; s += m * m; } return Math.sqrt(s); })); return memo.get(i); };
  const D = soltas.map(n => { const i = Math.max(3, Math.min(q - 5, Math.floor(n.t * fps + .5))); return [0, 1, 2, 3].map(b => Math.max(0, Math.max(B(i)[b], B(i + 1)[b], B(i + 2)[b], B(i + 3)[b]) - Math.min(B(i - 3)[b], B(i - 2)[b]))); });
  const ref = [0, 1, 2, 3].map(b => pct(D.map(d => d[b]), 90) + 1e-9);
  soltas.forEach((n, k) => {
    const [g, b, m, a] = D[k].map((v, j) => v / ref[j]);
    n.som = m > .4 && a > .4 && Math.max(m, a) >= .8 * g ? 'caixa' : g >= .3 && g >= .8 * Math.max(b, m, a) ? 'bumbo' : a >= Math.max(b, m) ? 'prato' : b >= m ? 'baixo' : 'melodia';
  });
  return notas;
}

// seguir "batida": cada botão é um bumbo (grave, esquerda) ou uma caixa (agudo, direita), na grade de semicolcheias
function notasBatida(y, L, q, fps, batidas, ouros, batida, dur) {
  const bumbos = acharBumbos(y, L, q, fps, batidas), caixas = acharCaixas(y, L, q, fps, bumbos);
  const grade = []; for (let n = 0; n < batidas.length - 1; n++) for (let j = 0; j < 4; j++) grade.push(batidas[n] + (batidas[n + 1] - batidas[n]) * j / 4);
  const perto = t => { let m = 0; for (let j = 1; j < grade.length; j++) if (Math.abs(grade[j] - t) < Math.abs(grade[m] - t)) m = j; return m; };
  const dif = bumbos.map(b => b.t - grade[perto(b.t)]).filter(d => Math.abs(d) < .06), desvio = dif.length ? pct(dif, 50) : 0;
  const casas = new Map();
  [bumbos, caixas].forEach((lista, lado) => { for (const { t, v } of lista) { const k = perto(t - desvio); if (Math.abs(t - desvio - grade[k]) < .04) casas.set(k * 2 + lado, Math.max(v, casas.get(k * 2 + lado) || 0)); } });
  const ev = [...casas.keys()].sort((a, c) => a - c).map(ch => ({ t: grade[ch >> 1] + desvio, k: ch >> 1, lado: ch & 1, v: casas.get(ch) })).filter(e => e.t >= 1.5 && e.t <= dur - .6);
  if (ev.length < Math.max(4, dur * .15)) throw new Error('Achei poucos bumbos e caixas neste trecho: escolha outra opção em "Botões e setas seguem".');
  const certos = [];
  for (const o of ouros) {   // o dourado cai no golpe mais próximo
    let m = null; for (const e of ev) if (Math.abs(e.t - o) < .6 * batida && (m === null || Math.abs(e.t - o) < Math.abs(m - o))) m = e.t;
    const t = m === null ? o : m; if (t >= 1.5 && t <= dur - .6 && certos.every(c => Math.abs(t - c) > 1)) certos.push(t);
  }
  const notas = []; for (const t of certos) for (const p of [0, 1]) notas.push({ t: r3(t), p, d: 0, dupla: true });
  for (const e of ev) {
    if (certos.some(c => Math.abs(e.t - c) < .2)) continue;
    const meio = Math.floor(e.k / 8) % 2, parte = e.k % 4;   // qual das duas faixas do lado: muda a cada 2 batidas
    notas.push({ t: r3(e.t), p: e.lado, d: 0, dupla: false, g: 1 - e.lado, f: r3(e.v), som: e.lado ? 'caixa' : 'bumbo', q: e.lado === 0 ? meio : 2 + (parte === 3 ? 0 : parte === 2 ? 1 : meio) });
  }
  notas.sort((a, c) => a.t - c.t || a.p - c.p);
  return { notas, ouros: certos.sort((a, c) => a - c) };
}

// seguir "grito": um lado só bumbo; o outro segura no vocal gritado e toca a caixa no resto (mesmas contas do analisar.py)
function notasGrito(bateria, voz, batidas, ouros, batida, dur) {
  const fps = SR / HOP, b = espectro(bateria), v = voz === bateria ? b : espectro(voz);
  const base = notasBatida(bateria, b.L, b.q, fps, batidas, ouros, batida, dur);
  const forca = new Float64Array(v.q);
  for (let i = 0; i < v.q; i++) { let s = 0; for (let k = 0; k < v.L[i].length; k++) { const f = k * SR / N; if (f >= 300 && f < 4000) { const m = Math.expm1(v.L[i][k]) / 10; s += m * m; } } forca[i] = Math.sqrt(s); }
  const p95 = pct(forca, 95), vivos = Array.from(forca).filter(x => x > .05 * p95), corte = vivos.length ? .95 * pct(vivos, 50) : 0;
  const feitos = [];
  for (const [t, d] of sustentadas(voz, ataquesDe(voz, v.L, v.q, v.rms, fps, 250, 4000), batida, dur, base.ouros, [250, 4000]).sort((a, c) => c[1] - a[1])) {
    const trecho = forca.slice(Math.floor(t * fps), Math.floor((t + d) * fps) + 1);
    if (t < 1.5 || !trecho.length || trecho.reduce((a, c) => a + c, 0) / trecho.length < corte) continue;
    if (feitos.some(([i, f]) => t < f + .25 && i < t + d + .25)) continue;
    feitos.push([t, t + d]);
  }
  let notas = base.notas;
  for (const [t, fim] of feitos) {
    notas = notas.filter(n => n.dupla || n.p !== 1 || !(t - .2 < n.t && n.t < fim + .2));
    notas.push({ t: r3(t), p: 1, d: r3(fim - t), dupla: false, g: 0, f: 1, q: 2 + Math.floor(t / (batida * 2)) % 2, som: 'melodia' });
  }
  notas.sort((a, c) => a.t - c.t || a.p - c.p);
  const soltas = notas.filter(n => !n.dupla);
  return { notas, ouros: base.ouros, contagem: { bumbo: soltas.filter(n => n.p === 0).length, caixa: soltas.filter(n => n.p === 1 && !n.d).length, grito: soltas.filter(n => n.d > 0).length } };
}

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
// ---------- faixas separadas (mesmas contas do notas_separadas do analisar.py e do melodia.py) ----------
const SETA_DA_FAIXA = [1, 2, 0, 3], DEDAO_DA_FAIXA = [0, 2, 1, 3], FOLGA_DEDAO = { facil: .30, normal: .22, medio: .16, dificil: .11 };   // 0 bumbo, 1 caixa, 2 baixo, 3 voz e melodia
const somar = (...v) => { const r = new Float32Array(v[0].length); for (const a of v) for (let i = 0; i < r.length; i++) r[i] += a[i]; return r; };
// espectro de uma faixa e se ela está tocando de verdade em cada instante (e não só com o vazamento das outras)
function ouvirFaixa(y) {
  const e = espectro(y), chao = Math.max(.08 * pct(e.rms, 98), 1e-3);
  return { y, ...e, viva: t => { const i = Math.max(0, Math.min(e.q - 1, par(t * SR / HOP))); return maxDe(e.rms, i, i + 8) > chao; }, vivoEm: i => maxDe(e.rms, i, i + 8) > chao };
}

function notasSeparadas(faixas, { batidas, ouros, batida, dur, seguir, dificuldade, dedoes, setas }) {
  const fps = SR / HOP, quatro = dedoes || setas, bat = ouvirFaixa(faixas.drums), resto = somar(faixas.other, ...['guitar', 'piano'].filter(k => faixas[k]).map(k => faixas[k]));
  const melodia = somar(faixas.vocals, resto), trilhas = { 0: acharBumbos(bat.y, bat.L, bat.q, fps, batidas).filter(b => bat.viva(b.t)) };
  let xb = null, xm = null;
  if (seguir !== 'bumbo') {
    trilhas[1] = acharCaixas(bat.y, bat.L, bat.q, fps, trilhas[0]).filter(b => bat.viva(b.t));
    xb = ouvirFaixa(faixas.bass); xm = ouvirFaixa(melodia);
    if (quatro) for (const [k, x] of [[2, xb], [3, xm]]) trilhas[k] = acharMarcantes(x.L, x.q, fps).filter(m => x.vivoEm(m.i)).map(m => ({ t: Math.max(0, tempoFino(x.y, m.i)), v: Math.min(1, m.v) }));
  }
  const ataques = Object.entries(trilhas).flatMap(([k, l]) => l.map(a => ({ t: a.t, v: a.v, k: +k })));
  if (ataques.length < Math.max(4, dur * .15)) throw new Error('Achei poucos toques nas faixas separadas deste trecho: desligue "Separar faixas" ou escolha outro trecho.');
  for (const a of ataques) if (a.k) { const j = ataques.find(b => b.k < a.k && Math.abs(b.t - a.t) < .035); if (j) a.t = j.t; }   // golpes juntos competem no mesmo instante; só um será escolhido

  const certos = ouros.map(o => {   // o dourado cai no bumbo ou na caixa mais próximos
    let m = null; for (const a of ataques) if (a.k < 2 && Math.abs(a.t - o) < .6 * batida && (m === null || Math.abs(a.t - o) < Math.abs(m - o))) m = a.t;
    return m === null ? o : m;
  });
  const nivel = NIVEIS[dificuldade], folga = nivel.colados(batida), teto = dedoes ? nivel.porSegundo : { facil: 1.8, normal: 3.5, medio: 4.5, dificil: 6 }[dificuldade];
  const fixas = dedoes && seguir !== 'bumbo', respiro = Math.max(folga * 1.5, batida * .45, .22), peso = [1.3, 1.2, 1, .9], lado = k => DEDAO_DA_FAIXA[k] >> 1;
  let escolhidos = [];
  for (const a of [...ataques].sort((a, b) => peso[b.k] * b.v - peso[a.k] * a.v || a.t - b.t || a.k - b.k)) {
    const t = a.t, dist = b => Math.abs(b.t - t);
    if (escolhidos.length >= Math.floor(dur * teto)) break;
    if (t < 1.5 || t > dur - .6 || certos.some(o => Math.abs(t - o) < respiro)) continue;
    if (escolhidos.some(b => dist(b) < Math.max(folga, FOLGA_GLOBAL[dificuldade]))) continue;
    if (fixas && escolhidos.some(b => lado(b.k) === lado(a.k) && dist(b) < FOLGA_DEDAO[dificuldade])) continue;
    escolhidos.push(a);
  }

  if (seguir !== 'bumbo') {   // segurar: baixo e voz enquanto a nota continua soando; o resto segue tocando
    const mao = k => dedoes ? lado(k) : setas ? SETA_DA_FAIXA[k] : k % 2, folgaMao = dedoes ? FOLGA_DEDAO[dificuldade] : Math.max(folga, nivel.lado), cands = [];
    for (const [k, x, banda] of [[2, xb, [40, 300]], [3, xm, [100, 4000]]])
      for (const [t, d] of sustentadas(x.y, ataquesDe(x.y, x.L, x.q, x.rms, fps, ...banda), batida, dur, certos, banda)) cands.push({ t, d, k });
    const feitos = [];
    for (const { t, d: d0, k } of cands.sort((a, b) => b.d - a.d)) {
      const h = mao(k), d = Math.min(d0, ...escolhidos.filter(b => b.k === 0 && mao(0) === h && b.t > t - folgaMao).map(b => b.t - t - folgaMao));   // o bumbo nunca sai
      if (d < Math.max(.3, batida * .5) || feitos.some(([i, f]) => t < f + PAUSA_HOLD && i < t + d + PAUSA_HOLD)) continue;
      feitos.push([t, t + d]);
      escolhidos = escolhidos.filter(b => mao(b.k) !== h || !(t - folgaMao < b.t && b.t < t + d + folgaMao));   // o que cairia no mesmo botão enquanto ele está preso sai
      escolhidos.push({ t, v: 1, k, d });
    }
  }
  const valem = certos.filter(o => o >= 1.5 && o <= dur - .6), notas = valem.flatMap(o => [0, 1].map(p => ({ t: r3(o), p, d: 0, dupla: true })));
  for (const a of escolhidos) {
    const n = { t: r3(a.t), p: a.k % 2, d: r3(a.d || 0), dupla: false, f: r3(a.v), origem: ["bumbo","caixa","baixo","voz e melodia"][a.k] };
    if (dedoes) { Object.assign(n, { g: 1, f: r3(a.v), som: ['bumbo', 'caixa', 'baixo', 'melodia'][a.k] }); if (fixas) Object.assign(n, { q: DEDAO_DA_FAIXA[a.k], p: lado(a.k) }); }
    else if (setas) n.q = SETA_DA_FAIXA[a.k];
    notas.push(n);
  }
  notas.sort((a, b) => a.t - b.t || a.p - b.p);
  if (dedoes && !fixas) notas.filter(n => !n.dupla).forEach((n, i) => { n.p = i % 2; });   // toques iguais: alterna o lado
  const contagem = {}; ['bumbo', 'caixa', 'baixo', 'voz e melodia'].forEach((nome, k) => { const n = escolhidos.filter(a => a.k === k).length; if (n || trilhas[k]) contagem[nome] = n; });
  return { notas, ouros: valem.sort((a, b) => a - b), contagem };
}

const FRENTE = ['guitarra', 'voz', 'teclado'];                      // quem pode puxar a mão direita
const BONUS = { guitarra: 1.15, voz: 1.05, teclado: .9 };           // no empate, o que costuma chamar mais o ouvido
const PESO_SOM = { bumbo: 1.3, guitarra: 1.25, voz: 1.25, teclado: 1.2, caixa: 1, baixo: .9 };   // quem fica quando não cabe tudo
const TETO_LADO = { facil: .9, normal: 1.7, medio: 2.5, dificil: 3.5 };        // otimizado: toques por segundo em cada mão

// Nota (número MIDI) que soa logo depois do ataque em t: soma dos harmônicos, de mi grave a mi agudo.
function altura(y, t, ate) {
  const i = Math.floor((t + .012) * SR), n = Math.min(y.length - i, 2048, Math.max(1024, Math.floor((ate - t - .012) * SR)));
  if (n < 512) return 60;
  const re = new Float64Array(8192), im = new Float64Array(8192), win = hann(n); for (let k = 0; k < n; k++) re[k] = y[i + k] * win[k];
  fft(re, im);
  const M = Float64Array.from({ length: 4097 }, (_, k) => Math.hypot(re[k], im[k])), le = p => { const k = Math.floor(p); return k >= 4096 ? M[4096] : M[k] + (M[k + 1] - M[k]) * (p - k); };
  let melhor = 40, topo = -1;
  for (let m = 40; m < 88.5; m += .5) { let s = 0; for (let h = 1; h <= 5; h++) s += le(440 * 2 ** ((m - 69) / 12) * h * 8192 / SR) * .8 ** (h - 1); if (s > topo) { topo = s; melhor = m; } }
  return melhor;
}
const CURVA_A = Float64Array.from({ length: N / 2 + 1 }, (_, k) => { const f2 = (k * SR / N) ** 2; return 12194 ** 2 * f2 ** 2 / ((f2 + 20.6 ** 2) * Math.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2)); });
// energia acumulada por quadro; comoOuvido pesa as frequências como o ouvido sente (quase apaga o grave)
function volumeAcumulado(L, comoOuvido = true) {
  const s = new Float64Array(L.length + 1);
  L.forEach((l, i) => { let e = 0; for (let k = 0; k < l.length; k++) { const m = Math.expm1(l[k]) / 10 * (comoOuvido ? CURVA_A[k] : 1); e += m * m; } s[i + 1] = s[i] + e; });
  return (a, b) => { a = Math.min(L.length, Math.max(0, a)); b = Math.min(L.length, Math.max(a, b)); return s[b] - s[a]; };
}
// posição (0 a quantas-1) de cada nota de uma frase: a mais aguda vai mais para a direita
function viasPorAltura(notas, baixa, alta, quantas) {
  const u = [...new Set(notas.map(par))].sort((a, b) => a - b), onde = m => u.indexOf(par(m));
  if (u.length >= quantas) return notas.map(m => Math.floor(onde(m) * quantas / u.length));
  const base = par((quantas - u.length) * Math.min(1, Math.max(0, (pct(u, 50) - baixa) / Math.max(1, alta - baixa))));
  return notas.map(m => base + onde(m));
}

// otimizado: a mão esquerda segue os graves (bumbo; o baixo preenche) e a direita segue quem se destaca a cada 2 compassos (guitarra, voz ou
// teclado), ou a caixa quando ninguém se destaca. guitarra: só ela, nas duas mãos. Nas setas, cada som tem a sua.
function notasMelodia(y, L, faixas, { batidas, ouros, batida, dur, seguir, dificuldade, dedoes, setas }) {
  const fps = SR / HOP, otimizado = seguir === 'otimizado', frente = otimizado ? FRENTE : ['guitarra'];
  const x = { baixo: ouvirFaixa(faixas.bass), guitarra: ouvirFaixa(faixas.guitar), voz: ouvirFaixa(faixas.vocals), teclado: ouvirFaixa(somar(faixas.piano, faixas.other)) };
  const vol = Object.fromEntries(Object.entries(x).map(([k, f]) => [k, volumeAcumulado(f.L, k !== 'baixo')])), tudo = volumeAcumulado(L), cheio = volumeAcumulado(L, false);
  const parteDe = (k, a, b) => Math.sqrt(vol[k](a, b) / ((k === 'baixo' ? cheio : tudo)(a, b) + 1e-9));   // quanto do que se ouve é o instrumento k
  const presente = (k, t) => { const i = Math.floor(t * fps); return parteDe(k, i, i + 8) > .22; };         // nota fraca demais é vazamento das outras
  const ataques = (k, a, b) => ataquesDe(x[k].y, x[k].L, x[k].q, x[k].rms, fps, a, b, true).filter(e => presente(k, e.t));
  const toques = Object.fromEntries(frente.map(k => [k, ataques(k, 80, 5000)]));
  if (otimizado) {
    const bat = ouvirFaixa(faixas.drums);
    toques.bumbo = acharBumbos(bat.y, bat.L, bat.q, fps, batidas).filter(b => bat.viva(b.t));
    toques.caixa = acharCaixas(bat.y, bat.L, bat.q, fps, toques.bumbo).filter(b => bat.viva(b.t));
    toques.baixo = ataques('baixo', 40, 1500);
  }

  // frases de 2 compassos, e quem puxa cada uma
  const cortes = [0, ...batidas.filter((t, i) => i >= 8 && i % 8 === 0 && t > 1 && t < dur - 1), dur], frases = cortes.slice(1).map((b, i) => [cortes[i], b]);
  const dentro = (k, a, b) => toques[k].filter(e => a <= e.t && e.t < b); let quem = frases.map(() => 'guitarra'), partes;
  if (otimizado) {
    quem = frases.map(([a, b]) => {
      const v = Object.fromEntries(FRENTE.map(k => [k, parteDe(k, Math.floor(a * fps), Math.floor(b * fps) + 1)]));
      const cabe = FRENTE.filter(k => v[k] >= .4 && dentro(k, a, b).length >= (v[k] >= .75 ? 2 : 4));   // toma boa parte do que se ouve e tem notas
      return cabe.length ? cabe.reduce((m, k) => v[k] * BONUS[k] > v[m] * BONUS[m] ? k : m) : 'caixa';
    });
    for (let i = 1; i < quem.length - 1; i++)   // uma frase solta no meio de outras iguais não troca (solo de guitarra pode)
      if (quem[i - 1] === quem[i + 1] && quem[i] !== quem[i - 1] && quem[i] !== 'guitarra' && dentro(quem[i - 1], ...frases[i]).length) quem[i] = quem[i - 1];
    partes = []; frases.forEach(([a, b], i) => { const u = partes[partes.length - 1]; if (u?.quem === quem[i]) u.fim = b; else partes.push({ inicio: a, fim: b, quem: quem[i] }); });
  }

  // eventos: tempo, força, faixa (0 a 3), instrumento
  const alturas = Object.fromEntries(frente.map(k => [k, new Map(toques[k].map((e, i) => [e.t, altura(x[k].y, e.t, i + 1 < toques[k].length ? toques[k][i + 1].t : dur)]))]));
  const ladoAlterna = t => Math.floor(batidas.filter(b => b < t + .03).length / 2) % 2, maoDe = q => setas ? q : q >> 1;   // nas setas cada uma é independente
  let eventos = [];
  frases.forEach(([a, b], i) => {
    const k = quem[i], poe = (nome, q) => { for (const e of dentro(nome, a, b)) eventos.push({ t: e.t, v: e.v, q: typeof q === 'function' ? q(e.t) : q, k: nome }); };
    if (otimizado) { poe('bumbo', setas ? 1 : 0); poe('baixo', setas ? 0 : 1); poe('caixa', setas ? 2 : t => 2 + ladoAlterna(t)); if (k === 'caixa') return; }
    const l = dentro(k, a, b); if (!l.length) return;
    if (setas && otimizado) return poe(k, 3);
    const todas = [...alturas[k].values()], vias = viasPorAltura(l.map(e => alturas[k].get(e.t)), pct(todas, 10), pct(todas, 90), otimizado ? 2 : 4);
    l.forEach((e, j) => eventos.push({ t: e.t, v: e.v, q: vias[j] + (otimizado ? 2 : 0), k }));
  });
  for (const e of eventos) e.peso = PESO_SOM[e.k] * (.5 + e.v) * (batidas.some(b => Math.abs(b - e.t) < .06) ? 1.25 : 1);
  eventos.sort((a, b) => b.peso - a.peso || a.t - b.t);
  if (setas && otimizado) {   // a seta do baixo é só dele: sem reserva, bumbo e caixa enchem o limite antes
    const reserva = new Set(eventos.filter(e => e.k === 'baixo').slice(0, Math.floor(dur * .3))); eventos = [...reserva, ...eventos.filter(e => !reserva.has(e))];
  }
  const firmes = [];
  for (const e of eventos) { const j = firmes.find(t => Math.abs(t - e.t) < .035); if (j !== undefined) { e.t = j; } else firmes.push(e.t); }   // golpes quase juntos: um toque só, no instante do mais forte

  const certos = [];   // o dourado cai no toque mais próximo
  for (const o of ouros) { let m = null; for (const t of firmes) if (Math.abs(t - o) < .6 * batida && (m === null || Math.abs(t - o) < Math.abs(m - o))) m = t; const t = m === null ? o : m; if (t >= 1.5 && t <= dur - .6) certos.push(t); }

  const nivel = NIVEIS[dificuldade], folga = nivel.colados(batida), mao = Math.max(folga, dedoes ? FOLGA_DEDAO[dificuldade] : nivel.lado), respiro = Math.max(folga * 1.5, batida * .45, .22);
  const teto = Math.floor(dur * (setas ? { facil: 1.8, normal: 3.5, medio: 4.5, dificil: 6 }[dificuldade] : otimizado ? TETO_LADO[dificuldade] : nivel.porSegundo)), conta = [0, 0], escolhidos = [];
  for (const e of eventos) {
    const { t, q } = e, h = maoDe(q), c = otimizado && !setas ? h : 0, dist = o => Math.abs(t - o.t);
    if (conta[c] >= teto || t < 1.5 || t > dur - .6 || certos.some(o => Math.abs(t - o) < respiro)) continue;
    if (escolhidos.some(o => dist(o) < Math.max(folga, FOLGA_GLOBAL[dificuldade], maoDe(o.q) === h ? mao : 0))) continue;
    escolhidos.push(e); conta[c]++;
  }
  escolhidos.sort((a, b) => a.t - b.t || a.q - b.q);
  if (escolhidos.length < Math.max(4, dur * .15)) throw new Error('Achei poucos toques neste trecho: tente "Otimizado", outro trecho ou desligue "Separar faixas".');

  // segurar: a nota continua soando. Nunca tira um bumbo; a caixa que cair dentro de um solo ou canto segurado sai
  const segura = new Map(), ult = [-9, -9, -9, -9], fora = new Set();
  escolhidos.forEach((e, i) => {
    const { t, k } = e, h = maoDe(e.q);
    if (k === 'bumbo' || k === 'caixa' || fora.has(i) || t - ult[h] < PAUSA_HOLD || escolhidos.some(o => o !== e && maoDe(o.q) === h && Math.abs(o.t - t) < .001)) return;
    const proximo = toques[k].find(o => o.t > t + .12), depois = escolhidos.slice(i + 1).find(o => maoDe(o.q) === h && o.k !== 'caixa');
    const limite = Math.min(batida * 4, dur - .4 - t, proximo ? proximo.t - t - .08 : Infinity, depois ? depois.t - t - mao : Infinity, ...certos.filter(c => c > t).map(c => c - t - .25));
    const d = limite > 0 ? sustentacao(x[k].y, t, limite, BANDA_SUSTENTA[k] || [60, 4000]) : 0;
    if (d < Math.max(.3, batida * .5)) return;
    segura.set(i, d); ult[h] = t + d;
    escolhidos.forEach((o, j) => { if (maoDe(o.q) === h && t < o.t && o.t < t + d + mao) fora.add(j); });
  });

  const notas = certos.flatMap(t => [0, 1].map(p => ({ t: r3(t), p, d: 0, dupla: true }))), contagem = {};
  escolhidos.forEach((e, i) => {
    if (fora.has(i)) return;
    const n = { t: r3(e.t), p: e.q >> 1, d: r3(segura.get(i) || 0), dupla: false, f: r3(e.v), origem: e.k };
    if (dedoes) Object.assign(n, { g: 1, f: r3(e.v), q: e.q, som: e.k }); else if (setas) n.q = e.q;
    notas.push(n); contagem[e.k] = (contagem[e.k] || 0) + 1;
  });
  notas.sort((a, b) => a.t - b.t || a.p - b.p);
  const mudo = otimizado ? 0 : soma(frases.filter(([a, b]) => !dentro('guitarra', a, b).length).map(([a, b]) => b - a));
  return { notas, ouros: certos.sort((a, b) => a - b), contagem, partes, aviso: mudo > dur * .2 ? `A guitarra fica calada em cerca de ${Math.round(mudo)} s deste trecho (sem toques ali).` : undefined };
}

const NIVEIS = {
  facil: { limiar: .19, viz: 4, colados: batida => Math.min(Math.max(.28, batida * .5), .42), porSegundo: 1.8, lado: .25 },
  normal: { limiar: .14, viz: 3, colados: batida => Math.min(Math.max(.19, batida * .36), .3), porSegundo: 2.5, lado: .15 },
  medio: { limiar: .1, viz: 2, colados: batida => Math.min(Math.max(.14, batida * .25), .2), porSegundo: 4, lado: .13 },
  dificil: { limiar: .06, viz: 2, colados: batida => Math.min(Math.max(.1, batida * .18), .13), porSegundo: 6, lado: .11 },
};

// Barreira final depois de todas as estratégias e notas de segurar.
// Só dourados geram ataques simultâneos; as notas mantêm seus tempos originais.
const FOLGA_GLOBAL = { facil: .28, normal: .20, medio: .18, dificil: .16 };
const NIVEIS_PROGRESSIVOS = ["facil", "normal", "medio"];
const tercoProgressivo = (t, dur) => dur > 0 ? Math.min(2, Math.max(0, Math.floor(3*t/dur))) : 0;
export function limparToques(notas, ouros, dificuldade, duracao) {
  const progressivo = dificuldade === "progressivo", ouro = new Map();
  const folga = t => FOLGA_GLOBAL[progressivo ? NIVEIS_PROGRESSIVOS[tercoProgressivo(t, duracao)] : dificuldade];
  const distantes = (a,b) => Math.abs(a-b) >= Math.max(folga(a), folga(b)) - 1e-9;
  for (const n of notas) if (n.dupla) ouro.set(n.t + "|" + n.p, n);
  const tempos = [...new Set([...ouros.map(r3), ...[...ouro.values()].map(n => n.t)])].sort((a,b)=>a-b);
  const peso = n => Math.min(2, n.f ?? .5) + (n.d > 0 ? .35 : 0);
  const comuns = notas.filter(n => !n.dupla && tempos.every(t => distantes(n.t,t)))
    .sort((a,b) => peso(b)-peso(a) || a.t-b.t || a.p-b.p);
  let escolhidos = [];
  for (const n of comuns) if (escolhidos.every(m => distantes(n.t,m.t))) escolhidos.push(n);
  escolhidos.sort((a,b)=>a.t-b.t || a.p-b.p);
  const limitar = (lista, teto) => lista.length <= teto ? lista :
    Array.from({length:teto}, (_,i)=>lista[Math.floor((i+.5)*lista.length/teto)]);
  if (progressivo) {
    const partes = NIVEIS_PROGRESSIVOS.map(()=>[]);
    for (const n of escolhidos) partes[tercoProgressivo(n.t,duracao)].push(n);
    escolhidos = NIVEIS_PROGRESSIVOS.flatMap((nivel,i)=>limitar(partes[i],Math.floor(duracao/3*NIVEIS[nivel].porSegundo)));
  } else if (dificuldade === "facil") escolhidos = limitar(escolhidos,Math.floor(duracao*1.8));
  return {notas:[...ouro.values(),...escolhidos].sort((a,b)=>a.t-b.t || a.p-b.p), ouros:tempos};
}
function finalizarMapa(mapa, dificuldade, seguir) {
  const limpo = limparToques(mapa.notas, mapa.dourados, dificuldade, mapa.duracao);
  // Os tons continuam associados ao instante dourado, mesmo se houve duplicata.
  const tons = limpo.ouros.map(t=>mapa.tons[mapa.dourados.indexOf(t)]);
  const resultado = {...mapa, notas:limpo.notas, dourados:limpo.ouros, tons};
  if (mapa.faixas) {
    resultado.faixas = Object.fromEntries(Object.keys(mapa.faixas).map(k=>[k,0]));
    for (const n of resultado.notas) if (!n.dupla) {
      const k = n.origem || (seguir === "grito" && n.d > 0 ? "grito" : n.som);
      if (Object.hasOwn(resultado.faixas,k)) resultado.faixas[k]++;
    }
  }
  return resultado;
}

// Envelope da faixa vocal isolada, em segundos do trecho: não depende das notas/bumbo.
// Janela centrada de 40 ms, passo de 20 ms, porta de ruído adaptativa e ataque/soltura suaves.
export function mapaVocal(voz, mixagem) {
  if (!voz || !voz.length || !mixagem || !mixagem.length) return {};
  const hop = Math.round(SR * .020), half = hop, n = mixagem.length;
  const vr = [], mr = [];
  for (let t = 0; t < n; t += hop) {
    const a = Math.max(0, t - half), b = Math.min(n, t + half);
    let v = 0, m = 0;
    for (let i = a; i < b; i++) { const q = voz[i] || 0; v += q*q; m += mixagem[i]*mixagem[i]; }
    vr.push(Math.sqrt(v / (b-a))); mr.push(Math.sqrt(m / (b-a)));
  }
  const ref = Math.max(.008, pct(vr, 95));
  let prev = 0;
  const canto = vr.map((v, i) => {
    const gate = Math.max(.0015, ref * .055, mr[i] * .08);
    const alvo = Math.pow(Math.max(0, Math.min(1, (v-gate)/Math.max(ref*.7-gate, .002))), .65);
    prev += (alvo-prev) * (alvo > prev ? .76 : .62);
    if (alvo === 0 && prev < .045) prev = 0;
    return Math.round(prev * 1000) / 1000;
  });
  return { canto, passo_canto: hop / SR };
}

export function analisar(y, { dourados = null, bpmFixo = null, seguir = 'tudo', dificuldade = 'normal', livres = false, comSegurar = true, faixas = null, setas = false } = {}) {
  const dificuldadeSaida = dificuldade;
  // Um só mapa musical, com candidatos do Médio; a progressão é aplicada
  // depois de todas as estratégias, sem reiniciar batidas, voz ou dourados.
  if (dificuldade === "progressivo") dificuldade = "medio";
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

  if (seguir === 'grito') {
    const vozMapa = mapaVocal(faixas?.vocals, y);
    const r = notasGrito(faixas ? faixas.drums : y, faixas ? faixas.vocals : y, batidasFinas(beats, fps), ouros, batida, dur), passoE = Math.floor(fps / 10);
    return finalizarMapa({ duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: batidasFinas(beats, fps),
      energia: Array.from(energia.filter((_, k) => k % passoE === 0), r3), passo_energia: passoE / fps, notas: r.notas, dourados: r.ouros.map(r3), tons: r.ouros.map(o => tomDe(y, o)), faixas: r.contagem, ...vozMapa }, dificuldadeSaida, seguir);
  }

  if (faixas) {   // separar: os botões vêm das faixas separadas pela IA (separador.js)
    const bt = batidasFinas(beats, fps), passoE = Math.floor(fps / 10), op = { batidas: bt, ouros, batida, dur, seguir, dificuldade, dedoes: livres, setas };
    const r = seguir === 'guitarra' || seguir === 'otimizado' ? notasMelodia(y, L, faixas, op) : notasSeparadas(faixas, op);
    return finalizarMapa({ duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: bt, energia: Array.from(energia.filter((_, k) => k % passoE === 0), r3), passo_energia: passoE / fps,
      notas: r.notas, dourados: r.ouros.map(r3), tons: r.ouros.map(o => tomDe(y, o)), faixas: r.contagem, partes: r.partes, aviso: r.aviso, ...mapaVocal(faixas.vocals, y) }, dificuldadeSaida, seguir);
  }

  if (seguir === 'batida') {
    const r = notasBatida(y, L, q, fps, batidasFinas(beats, fps), ouros, batida, dur), passoE = Math.floor(fps / 10);
    return finalizarMapa({ duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: batidasFinas(beats, fps),
      energia: Array.from(energia.filter((_, k) => k % passoE === 0), r3), passo_energia: passoE / fps, notas: r.notas, dourados: r.ouros.map(r3), tons: r.ouros.map(o => tomDe(y, o)) }, dificuldadeSaida, seguir);
  }

  // ataques: os instantes em que algum som realmente começa. Todo botão nasce de um deles.
  const achar = env => {
    const lista = [];
    for (let i = Math.max(3, nivel.viz); i < q - Math.max(3, nivel.viz); i++) {
      const v = nivel.viz;
      if (!(env[i] > nivel.limiar && env[i] === maxDe(env, i - v, i + v + 1) && energia[i] > .06)) continue;
      if (lista.length && i - lista[lista.length - 1].i < v + 1) continue;
      lista.push({ i, t: i / fps, s: env[i], g: maxDe(grave, i - 2, i + 3), a: maxDe(agudo, i - 2, i + 3) });
    }
    return lista;
  };
  let ataques = achar(total);
  const soltos = seguir === 'bumbo' || seguir === 'marcantes';   // modos com detector próprio: cada botão é um bumbo, ou um som que se destaca
  if (soltos) {
    const achados = seguir === 'bumbo'
      ? acharBumbos(y, L, q, fps, batidasFinas(beats, fps)).map(c => ({ ...c, i: Math.max(0, Math.min(q - 1, par(c.t * fps))) }))
      : acharMarcantes(L, q, fps).map(c => ({ ...c, t: Math.max(0, tempoFino(y, c.i)) }));
    ataques = achados.filter(c => energia[c.i] > .06).map(({ i, t, v }) => ({
      i, t, s: Math.min(1, v), nota: v,
      g: seguir === 'bumbo' ? 1 : maxDe(grave, i - 2, i + 3), a: seguir === 'bumbo' ? 1 : maxDe(agudo, i - 2, i + 3) }));
    if (ataques.length < Math.max(4, dur * .15)) throw new Error(seguir === 'bumbo'
      ? 'Achei poucos bumbos neste trecho: escolha outra opção em "Botões e setas seguem".'
      : 'Achei poucos sons marcantes neste trecho: escolha outra opção em "Botões e setas seguem".');
  } else if (seguir !== 'tudo') {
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
    if (soltos) {   // o dourado cai no próprio bumbo (ou som marcante) mais próximo
      let m = null; for (const c of ataques) if (!c.ouro && Math.abs(c.t - o) < .6 * batida && (!m || Math.abs(c.t - o) < Math.abs(m.t - o))) m = c;
      if (m) { m.ouro = true; continue; }
    }
    const i = noSom(o, total, fps, batida); if (i < 0) continue;
    ataques = ataques.filter(c => Math.abs(c.i - i) > 4 || c.ouro);
    ataques.push({ i, t: soltos ? Math.max(0, tempoFino(y, i)) : i / fps, s: total[i], g: grave[i], a: agudo[i], nota: 1, ouro: true });
  }
  ataques.sort((a, c) => a.i - c.i);
  if (!ataques.length) throw new Error('Não achei sons marcados o bastante para criar os botões.');
  if (!soltos) {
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
  }

  const certos = new Set(); ataques.forEach((c, k) => { if (c.ouro) certos.add(k); });
  ouros = [...certos].map(k => ataques[k].t).sort((a, c) => a - c);

  // escolhe do mais forte para o mais fraco, sem deixar dois botões colados
  let folga = nivel.colados(batida), teto = nivel.porSegundo;
  if (seguir === 'bumbo' && dificuldade !== 'facil') teto = Math.max(teto, bpm / 60 * 1.15);      // um botão por bumbo, mesmo em música rápida
  if (seguir === 'marcantes') {
    folga = { facil: Math.max(.4, batida * .9), normal: Math.max(.3, batida * .7), medio: Math.max(.2, batida * .45), dificil: .15 }[dificuldade];
    teto = { facil: 1.2, normal: 1.6, medio: 2.4, dificil: 3.5 }[dificuldade];
  }
  const respiro = Math.max(folga * 1.5, batida * .45, .22);
  let escolhidos = [];
  for (const k of ataques.map((_, k) => k).sort((a, c) => ataques[c].nota - ataques[a].nota || a - c)) {
    const t = ataques[k].t;
    if (t < 1.5 || t > dur - .6 || certos.has(k)) continue;
    if (ouros.some(o => Math.abs(t - o) < respiro)) continue;   // respiro em volta do dourado
    if (escolhidos.some(j => Math.abs(t - ataques[j].t) < folga)) continue;
    escolhidos.push(k);
  }
  escolhidos = escolhidos.slice(0, Math.floor(dur * teto));          // limite para continuar jogável
  let todos = [...new Set([...escolhidos, ...[...certos].filter(k => ataques[k].t >= 1.5 && ataques[k].t <= dur - .6)])].sort((a, c) => a - c);

  // segurar: onde uma nota começa e continua soando (o botão só fica preso enquanto ela dura)
  const segura = new Map();
  if (comSegurar && seguir !== 'bumbo') {
    const banda = BANDA_SUSTENTA[seguir] || [60, 4000];
    const pontos = [...ataques.map(c => c.t), ...ataquesDe(y, L, q, rms, fps, Math.max(banda[0], 100), banda[1])];
    const feitos = [];
    for (const [t, d] of sustentadas(y, pontos, batida, dur, ouros, banda).sort((a, c) => c[1] - a[1])) {
      if (feitos.some(([ini, fim]) => t < fim + PAUSA_HOLD && ini < t + d + PAUSA_HOLD)) continue;
      feitos.push([t, t + d]);
      let ja = -1;   // já havia botão ali: ele vira o de segurar, terminando no mesmo instante
      for (const k of todos) if (!certos.has(k) && Math.abs(ataques[k].t - t) < .06 && (ja < 0 || Math.abs(ataques[k].t - t) < Math.abs(ataques[ja].t - t))) ja = k;
      if (ja >= 0) { segura.set(ja, r3(t + d - ataques[ja].t)); continue; }
      const i = Math.min(q - 1, Math.floor(t * fps));
      todos = todos.filter(k => certos.has(k) || Math.abs(ataques[k].t - t) >= folga);
      ataques.push({ i, t, s: total[i], g: grave[i], a: agudo[i], nota: 1 });
      segura.set(ataques.length - 1, r3(d));
      todos.push(ataques.length - 1);
    }
    todos.sort((a, c) => ataques[a].t - ataques[c].t);
  }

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
    const ks = frases.get(chave);
    const tipo = seguir === 'bumbo' ? ['alternado', 'pares', 'alternado', 'espelho'][nFrase % 4] : ORDEM[nFrase % ORDEM.length];   // bumbos são todos iguais: só o desenho
    const parteGrave = ks.filter(k => ataques[k].g > ataques[k].a).length / ks.length;
    if (['bateria', 'baixo', 'guitarra'].includes(seguir) && parteGrave >= .35 && parteGrave <= .65) {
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

  const notas = [], livre = [0, 0]; let lado = 0, rep = 0;
  todos.forEach(k => {
    const c = ataques[k], t = c.t;
    if (certos.has(k)) { for (const p of [0, 1]) { notas.push({ t: r3(t), p, d: 0, dupla: true }); livre[p] = t + .2; } return; }
    let novo = lados.get(k);
    rep = novo === lado ? rep + 1 : 0;
    if (rep >= 3) { novo = 1 - novo; rep = 0; }                 // no máximo 3 seguidos do mesmo lado
    lado = novo;
    if (t < livre[lado]) { lado = 1 - lado; if (t < livre[lado]) return; }
    const hold = segura.get(k) || 0;   // o outro lado segue tocando
    notas.push({ t: r3(t), p: lado, d: hold, dupla: false, f: r3(c.s), ...(livres ? { g: r3(c.g / (c.a + .05)), f: r3(c.s) } : {}) });
    livre[lado] = t + hold + nivel.lado;
  });

  if (livres) { if (seguir === 'bumbo') for (const n of notas) if (!n.dupla) n.som = 'bumbo'; tiposDeSom(L, q, fps, notas); }
  const passo = Math.floor(fps / 10);
  return finalizarMapa({ duracao: dur, bpm: Math.round(bpm * 10) / 10, batidas: batidasFinas(beats, fps),
    energia: Array.from(energia.filter((_, k) => k % passo === 0), r3), passo_energia: passo / fps, notas, dourados: ouros.map(r3), tons: ouros.map(o => tomDe(y, o)) }, dificuldadeSaida, seguir);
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
