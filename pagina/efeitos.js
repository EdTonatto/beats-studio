// Efeito sonoro do acerto dourado (mesmas contas do localworker/nucleo/efeitos.py).
// Um sopro que sobe antes, a pancada grave no acerto e um acorde de sinos afinado na nota da música, com brilhos nos dois lados.
const TAU = 2 * Math.PI, ANTES = .4, DEPOIS = 1.8;
const sorteio = s => () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296 * 2 - 1; };
const midi = m => 440 * 2 ** ((m - 69) / 12);

// um efeito pronto: [esquerda, direita]; o acerto fica em ANTES segundos
function efeito(tom, taxa) {
  const n = Math.round((ANTES + DEPOIS) * taxa), z = Math.round(ANTES * taxa), L = new Float32Array(n), R = new Float32Array(n), ruido = sorteio(12345 + tom);
  const soma = (t0, dur, pan, f) => { const a = z + Math.round(t0 * taxa), m = Math.round(dur * taxa), gl = Math.sqrt((1 - pan) / 2), gr = Math.sqrt((1 + pan) / 2); for (let i = 0; i < m && a + i < n; i++) { if (a + i < 0) continue; const v = f(i / taxa); L[a + i] += v * gl; R[a + i] += v * gr; } };
  let ant = 0; soma(-ANTES, ANTES, 0, t => { const r = ruido(), v = r - ant; ant = r; return .13 * v * (t / ANTES) ** 3; });      // sopro
  soma(0, .45, 0, t => .75 * Math.sin(TAU * (46 * t + 74 * (1 - Math.exp(-t * 22)) / 22)) * Math.exp(-t * 8) * Math.min(1, t * 400));   // pancada
  ant = 0; soma(0, .5, 0, t => { const r = ruido(), v = r - ant; ant = r; return .16 * v * Math.exp(-t * 11); });                    // prato
  const base = 72 + (tom > 6 ? tom - 12 : tom);
  const sino = (t0, m, g, pan, cai) => { const f = midi(m); soma(t0, DEPOIS - t0, pan, t => g * Math.min(1, t * 500) * (Math.sin(TAU * f * t) * Math.exp(-t * cai) + .45 * Math.sin(TAU * 2 * f * t) * Math.exp(-t * cai * 1.5) + .28 * Math.sin(TAU * 2.76 * f * t) * Math.exp(-t * cai * 3) + .12 * Math.sin(TAU * 5.4 * f * t) * Math.exp(-t * cai * 6))); };
  [[0, 0, .3, 0], [0, 7, .22, -.3], [.06, 12, .28, .3], [.12, 19, .24, -.4], [.18, 24, .26, .4]].forEach(([t, m, g, p]) => sino(t, base + m, g, p, 3.4));   // tônica, quinta e oitavas: serve para tom maior e menor
  for (let k = 0; k < 9; k++) sino(.3 + k * .085, base + [24, 31, 36][k % 3], .05 * (1 - k / 11), k % 2 ? .8 : -.8, 9);                // brilhos
  for (const [d, g] of [[.053, .22], [.089, .17], [.137, .12]]) { const a = Math.round(d * taxa); for (let i = n - 1; i >= a + z; i--) { L[i] += g * R[i - a]; R[i] += g * L[i - a]; } }
  const fim = Math.round(.25 * taxa); for (let i = 0; i < fim; i++) { L[n - 1 - i] *= i / fim; R[n - 1 - i] *= i / fim; }
  let p = 0; for (let i = 0; i < n; i++) p = Math.max(p, Math.abs(L[i]), Math.abs(R[i])); for (let i = 0; i < n; i++) { L[i] /= p; R[i] /= p; }
  return [L, R];
}

// Soma o efeito em cada dourado, nos próprios canais. A música abaixa um pouco no acerto e volta em meio segundo.
export function somDourado(L, R, taxa, tempos, tons) {
  const n = L.length;
  tempos.forEach((t, k) => {
    const z = Math.round(t * taxa), [eL, eR] = efeito(tons?.[k] ?? 9, taxa), a = z - Math.round(ANTES * taxa), f1 = Math.min(n, z + taxa);
    let e2 = 0; for (let i = z; i < f1; i++) e2 += L[i] * L[i] + R[i] * R[i];
    const rms = Math.sqrt(e2 / (2 * Math.max(1, f1 - z))), volume = rms < .003 ? .8 : Math.min(.85, Math.max(.3, 4.2 * rms));   // acompanha o volume da música
    for (let i = Math.max(0, z - Math.round(.03 * taxa)); i < Math.min(n, z + Math.round(.7 * taxa)); i++) {
      const u = (i - z) / taxa, q = 1 - .42 * (u < 0 ? 1 + u / .03 : u < .16 ? 1 : (1 - (u - .16) / .54) ** 2); L[i] *= q; R[i] *= q;
    }
    for (let i = 0; i < eL.length; i++) { const j = a + i; if (j >= 0 && j < n) { L[j] += volume * eL[i]; R[j] += volume * eR[i]; } }
    for (let j = Math.max(0, a); j < Math.min(n, a + eL.length); j++) for (const c of [L, R]) { const v = Math.abs(c[j]); if (v > .8) c[j] = Math.sign(c[j]) * (.8 + .19 * Math.tanh((v - .8) / .19)); }   // sem estourar
  });
}
