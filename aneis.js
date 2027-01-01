// Modo "anéis", usado pela página e pelo gerador em Python. O tema vem de temas-aneis/NOME.js.
// Tudo é função do tempo, do mapa da música e da semente: os mesmos dados dão o mesmo vídeo.
const W = 540, H = 960, CX = 270, CY = 500, R0 = 80, SP = 7.5, PASSO = 1.5, VISIVEIS = 66, TAU = Math.PI * 2, TOTAL = 5000;
const clamp = x => Math.min(1, Math.max(0, x)), sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const sorteio = s => () => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const conta = (t, L) => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; L[m] <= t ? a = m + 1 : b = m; } return a; };
const pulso = (t, L, k = 8) => { const i = conta(t, L) - 1; return i < 0 ? 0 : Math.exp(-(t - L[i]) * k); };

// ---------- roteiro: quando abre, quando bate ----------
function planejar(mapa, { semente = 7, abrir = [] } = {}) {
  const dur = mapa.duracao, beat = 60 / mapa.bpm, sorte = sorteio(semente);
  const b = mapa.batidas.filter(t => t > .25 && t < dur - .1), perto = v => b.reduce((m, t) => Math.abs(t - v) < Math.abs(m - v) ? t : m, b[0]);
  const imp = mapa.batidas.map((t, i) => [t, mapa.importancia?.[i] || 0]);
  let pontos = [];
  if (abrir.length) pontos = abrir.filter(v => v > 3.5 && v < dur - 4).sort((x, y) => x - y).map(v => [perto(v), 9]);
  else {
    for (const [t, n] of imp.filter(p => p[1] >= 1).sort((x, y) => y[1] - x[1]))
      if (t >= 6 && t <= dur - 7 && pontos.every(p => Math.abs(p[0] - t) >= 7.5)) pontos.push([t, n]);
    pontos.sort((x, y) => x[0] - y[0]);
    // trechos sem mudança marcante também ganham abertura, para não ficar abafado tempo demais
    for (let ant = 2, i = 0; i <= pontos.length; i++) {
      const prox = i < pontos.length ? pontos[i][0] : dur - 6;
      if (prox - ant > (i < pontos.length ? 15 : 9)) { pontos.splice(i, 0, [perto(i < pontos.length ? (ant + prox) / 2 : dur - 7), 1]); }
      ant = pontos[i]?.[0] ?? prox;
    }
  }
  const maior = Math.max(1, ...pontos.map(p => p[1])), open = [{ a: 0, b: perto(2) }];
  pontos.forEach(([a, n], i) => {
    const longo = i === pontos.length - 1 || n < .6 * maior ? 4 : 8;
    const ant = open[open.length - 1];
    if (a - ant.b >= 2 * beat) open.push({ a, b: Math.min(a + longo * beat, dur - 3, i + 1 < pontos.length ? pontos[i + 1][0] - 2 * beat : dur) });
  });
  const fim = open[open.length - 1].b;
  // cada abertura tem uma batida de lançamento: a bola bate na parede uma batida antes e vai direto para a saída
  const lanca = open.slice(1).map(o => o.a - beat);
  const livre = t => !open.some(o => t >= (o.a ? o.a - beat - .24 : 0) && t <= o.b + .15);
  const hits = [...lanca];
  for (const t of [...new Set([...b, ...mapa.notas.map(n => n.t)])].sort((x, y) => x - y))
    if (t < fim && livre(t) && hits.every(h => Math.abs(h - t) >= .24)) hits.push(t);
  hits.sort((x, y) => x - y);
  const pesos = open.map(o => (o.b - o.a) * (.8 + .4 * sorte())), soma = pesos.reduce((s, v) => s + v, 0), resto = TOTAL - hits.length;
  open.forEach((o, i) => { o.q = Math.floor(resto * pesos[i] / soma); o.th = sorte() * TAU; });
  open[open.length - 1].q += resto - open.reduce((s, o) => s + o.q, 0);
  return { dur, bpm: mapa.bpm, beats: [0, ...b], hits, lanca, open, total: TOTAL, fim, seed: semente };
}

// Quão aberto está o som: 0 abafado ... 4 música inteira. Sobe enquanto os anéis se alinham.
function nivelAbafado(D, t) {
  let n = 0;
  for (const o of D.open) {
    let v = o.a === 0 ? 4 : t < o.a - .012 ? 3 * clamp((t - o.a + .95) / .95) : 3 + clamp((t - o.a + .012) / .012);
    const fim = o.b === D.fim ? D.dur : o.b;
    if (t > fim) v = 4 * clamp(1 - (t - fim) / .25);
    n = Math.max(n, v);
  }
  return n;
}
const MEIO = .4;                           // meia largura da fresta, em radianos
const PAREDE = R0 - 21;                    // até onde vai o centro da bola quando bate (raio da bola + espessura do anel)
const CORTES = [750, 1100, 1700, 2800];   // Hz; o nível 4 é o som sem filtro

// ---------- desenho ----------
function motorAneis(canvas, D, fabrica) {
  canvas.width = 2 * W; canvas.height = 2 * H;                 // desenha direto em 1080 x 1920
  const g = canvas.getContext('2d'); g.scale(2, 2); g.imageSmoothingQuality = 'high';
  const hash = (a, b = 0) => { let h = Math.imul((a | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((b | 0) + D.seed * 7919, 0xc2b2ae35); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
  const disco = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const txt = (s, x, y, sz, cor, borda = 5) => {
    g.font = `800 ${sz}px Poppins, "Segoe UI", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const larg = g.measureText(s).width; if (larg > W - 40) return txt(s, x, y, Math.floor(sz * (W - 40) / larg), cor, borda);
    if (borda) { g.lineWidth = borda; g.strokeStyle = '#000'; g.lineJoin = 'round'; g.strokeText(s, x, y); } g.fillStyle = cor; g.fillText(s, x, y);
  };
  const luz = (x, y, r, cor, a) => {
    if (a <= 0) return; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, a);
    const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, cor); q.addColorStop(1, 'transparent'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  };
  const T = fabrica({ g, W, H, CX, CY, TAU, txt, disco, luz, hash, pulso, sm, clamp });
  const beat = 60 / D.bpm;

  // ----- anéis -----
  // Cada anel já nasce com a fresta no lugar. Os trechos que a bola vai atravessar estão alinhados desde o começo:
  // dá para ver o corredor lá fora, chegando mais perto a cada batida.
  const avanco = t => D.open.reduce((v, o) => v + 30 * Math.min(o.b - o.a, Math.max(0, t - o.a)),
    D.hits.reduce((v, h) => v + PASSO * sm((t - h) / .12), 0));                        // anéis já quebrados, na tela
  const corredores = D.open.map(o => ({ de: Math.floor(avanco(o.a) + 1e-6), ate: Math.ceil(avanco(o.b) - 1e-6), th: o.th }));
  const ultimo = corredores[corredores.length - 1].ate;
  const passados = t => Math.round(D.open.reduce((n, o) => n + o.q * sm((t - o.a) / (o.b - o.a)), conta(t, D.hits)));
  function fundo(t, al) {
    const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, T.fundo[0]); q.addColorStop(1, T.fundo[1]); g.fillStyle = q; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 40; i++) { g.globalAlpha = .1 + .12 * al; T.enfeite(hash(i, 3) * W, (hash(i, 4) * H + t * (14 + 40 * al) * (1 + i % 3)) % H, 14 + hash(i, 5) * 18, i); }
    g.globalAlpha = 1; T.cenario?.(t, al, pulso(t, D.beats, 6), D);   // opcional: cenário atrás dos anéis
    g.globalAlpha = 1; luz(CX, CY, 470, T.brilho, .22 + .3 * al + .3 * al * pulso(t, D.beats, 6));
  }
  // ----- trajetória da bola -----
  const polar = (an, r) => [CX + Math.cos(an) * r, CY + Math.sin(an) * r];
  const vel = D.open.map(() => 320);
  function noCorredor(i, t) {
    const o = D.open[i], s = o.a ? t - o.a : t + 1;
    let r = R0 + 95 * (1 - Math.exp(-s * vel[i] / 95));
    // a bola só fica fora do círculo de dentro enquanto há corredor à frente: volta antes de ele acabar
    if (o.b < D.fim) r = Math.min(r, PAREDE + Math.max(0, corredores[i].ate - avanco(t) - 1) * SP);
    const folga = Math.max(0, Math.min(16, r * Math.sin(MEIO) - 21)), lado = Math.sin(s * Math.PI / beat) * folga * sm(s / .4), [x, y] = polar(o.th, r);
    return [x - Math.sin(o.th) * lado, y + Math.cos(o.th) * lado];
  }
  const chaves = [], angulo = new Map();
  let an = 1;
  D.hits.forEach((t, i) => {
    an += Math.PI + (hash(i, 1) - .5) * 2.2;
    const alvo = D.open.find(o => o.a && Math.abs(o.a - beat - t) < .01);                 // lançamento
    const volta = D.open.find(o => t > o.b && (i === 0 || D.hits[i - 1] < o.b));          // primeira parede depois do túnel
    const ref = alvo || volta;
    if (ref) an = ref.th + Math.PI + (hash(i, 2) - .5) * 1.1;
    angulo.set(t, an);
    chaves.push([t, ...polar(an, PAREDE)]);
  });
  D.open.forEach((o, i) => {
    if (o.a) {
      const saida = polar(o.th, R0), p = polar(angulo.get(D.lanca[i - 1]), PAREDE);
      vel[i] = Math.hypot(saida[0] - p[0], saida[1] - p[1]) / beat;
      chaves.push([o.a, ...saida]);
    }
  });
  D.open.forEach((o, i) => chaves.push([o.b, ...noCorredor(i, o.b)]));
  chaves.push([0, ...noCorredor(0, 0)]);
  chaves.sort((x, y) => x[0] - y[0]);
  const tempos = chaves.map(c => c[0]);
  const aberta = t => D.open.findIndex(o => t >= o.a && t < o.b);
  function bola(t) {
    const o = aberta(t); if (o >= 0) return noCorredor(o, t);
    const i = Math.max(0, conta(t, tempos) - 1), p = chaves[i], q = chaves[i + 1] || p, k = q === p ? 0 : (t - p[0]) / (q[0] - p[0]);
    return [p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k];
  }

  function aneisEm(t) {   // anéis visíveis no instante t (também usado para conferir colisões)
    const v = avanco(t), primeiro = Math.floor(v), frac = v - primeiro, restam = Math.max(0, D.total - passados(t)), lista = [];
    for (let k = 0; k < Math.min(VISIVEIS, restam, ultimo - primeiro); k++) {
      const j = primeiro + k, c = corredores.find(c => j >= c.de && j < c.ate);
      // o anel que segura a bola fica parado em R0 e é fechado; só tem fresta se for parte de um corredor
      lista.push({ j, k, R: R0 + Math.max(0, k - frac) * SP, preso: !!c, gap: c ? c.th : k === 0 ? null : hash(j, 7) * TAU + (hash(j, 8) * 1.6 - .8) * t });
    }
    return lista;
  }
  function aros(t) {
    const restam = Math.max(0, D.total - passados(t)), hi = conta(t, D.hits) - 1, dt = hi >= 0 ? t - D.hits[hi] : 9, ah = hi >= 0 ? angulo.get(D.hits[hi]) : 0;
    for (const { j, k, R, gap, preso } of aneisEm(t).reverse()) {
      const meio = gap === null ? 0 : MEIO, ini = gap === null ? 0 : gap;
      g.globalAlpha = (k > VISIVEIS - 26 ? (VISIVEIS - k) / 26 : 1) * (preso ? 1 : .5); g.strokeStyle = T.aro[Math.floor((j % 36) / 12)]; g.lineWidth = k === 0 ? 7 : 3; g.beginPath();
      if (k === 0) {   // o anel que segura a bola amassa (para fora) onde apanha
        for (let n = 0; n <= 120; n++) {
          const a = ini + meio + (TAU - 2 * meio) * n / 120, d = Math.atan2(Math.sin(a - ah), Math.cos(a - ah));
          const r = R + (dt < .6 ? 16 * Math.exp(-d * d / .07) * Math.abs(Math.cos(dt * 28)) * Math.exp(-dt * 7) : 0);
          g[n ? 'lineTo' : 'moveTo'](CX + Math.cos(a) * r, CY + Math.sin(a) * r);
        }
        g.globalAlpha = 1; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.setLineDash([9, 13]); g.stroke(); g.setLineDash([]);
      } else { g.arc(CX, CY, R, ini + meio, ini + TAU - meio); g.stroke(); }
      if (preso) for (const s of [-meio, meio]) disco(...polar(gap + s, R), 1.8, '#fff');       // borda do corredor
    }
    g.globalAlpha = 1; return restam;
  }
  function impactos(t) {
    for (let i = conta(t, D.hits) - 1; i >= 0 && t - D.hits[i] < .6; i--) {
      const a = (t - D.hits[i]) / .6, an = angulo.get(D.hits[i]), [x, y] = polar(an, R0), forte = D.lanca.some(v => Math.abs(v - D.hits[i]) < .01);
      luz(x, y, forte ? 160 : 70, forte ? T.livre : T.preso, 1 - a * (forte ? 1.6 : 2.5));
      for (let n = 0; n < (forte ? 26 : 10); n++) {
        const d = an + (hash(i, n + 20) - .5) * 1.9, v = (40 + 150 * hash(i, n + 40)) * a * (forte ? 1.7 : 1), px = x + Math.cos(d) * v, py = y + Math.sin(d) * v + 70 * a * a;
        g.globalAlpha = 1 - a;
        if (n % 3 === 0) T.enfeite(px, py, 17 * (1 - a * .5), n);
        else { g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(px, py); g.lineTo(px - Math.cos(d) * 12 * (1 - a), py - Math.sin(d) * 12 * (1 - a)); g.stroke(); }
      }
      g.strokeStyle = T.livre; g.lineWidth = 4 * (1 - a);   // o anel quebrado estoura para fora
      for (let n = 0; n < 14; n++) { const f = n * TAU / 14 + i; g.globalAlpha = (1 - a) * .8; g.beginPath(); g.arc(CX, CY, R0 + a * 120, f, f + .16); g.stroke(); }
      g.globalAlpha = 1;
    }
  }
  function passagem(t) {
    D.open.forEach((o, i) => {
      if (t < o.a || t > o.b + .5) return;
      const some = 1 - clamp((t - o.b) / .4), dt = t - o.a;
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 34; n++) {
        const d = o.th + (hash(i, n) - .5) * .6, r = ((hash(n, i + 9) * 420 + dt * (560 + 300 * hash(n, 2))) % 440) + 40, comp = 26 + 40 * hash(n, 4);
        g.globalAlpha = .75 * some * clamp(r / 200); g.strokeStyle = n % 3 ? T.livre : '#fff'; g.lineWidth = 1.5 + 2.5 * hash(n, 3);
        g.beginPath(); g.moveTo(...polar(d, r)); g.lineTo(...polar(d, r + comp)); g.stroke();
      }
      g.restore();
      for (let n = 0; n < 7; n++) { const p = (dt * 1.15 + n / 7) % 1, d = o.th + (n % 2 ? 1 : -1) * (.22 + p * .5); g.globalAlpha = some * clamp(p * 5); T.voador(...polar(d, 30 + p * p * 520), 9 + p * 52, dt * 4 + n, n); }
      g.globalAlpha = 1;
      if (o.a > 0 && dt < .7) { const a = dt / .7; g.lineWidth = 16 * (1 - a); g.strokeStyle = '#fff'; g.globalAlpha = 1 - a; g.beginPath(); g.arc(CX, CY, 40 + a * 520, 0, TAU); g.stroke(); g.globalAlpha = 1; luz(CX, CY, 600, T.clarao, .7 * (1 - a * 1.8)); }
    });
  }
  function desenhar(t) {
    const fim = t >= D.fim, o = aberta(t), al = sm(nivelAbafado(D, Math.min(t, D.fim - .01)) / 4);
    g.save();
    const entrada = D.open.find(v => v.a > 0 && t >= v.a && t < v.a + .35);
    if (entrada) { const s = 9 * (1 - (t - entrada.a) / .35); g.translate((hash(t * 30 | 0, 1) - .5) * s, (hash(t * 30 | 0, 2) - .5) * s); }
    fundo(t, al);
    let restam = 0;
    if (!fim) {
      restam = aros(t); if (o < 0) impactos(t); passagem(t);
      const cor = al > .5 ? T.livre : T.preso;
      for (let k = 12; k > 0; k--) { g.globalAlpha = .5 * (1 - k / 13); disco(...bola(Math.max(0, t - k * .014)), 13 - k * .8, cor); }
      g.globalAlpha = 1;
      const [x, y] = bola(t); luz(x, y, 45 + 45 * al, cor, .9); T.bola(x, y, 14 + 3 * al, al, t * 7);
    } else T.final(t - D.fim, t, D);
    if (!fim) { T.moldura?.(t, al, pulso(t, D.beats, 6), D); g.globalAlpha = 1; }   // opcional: figuras na frente, nos cantos
    g.restore();
    const q = g.createLinearGradient(0, 0, 0, 230); q.addColorStop(0, T.fundo[0]); q.addColorStop(.75, T.fundo[0] + 'e6'); q.addColorStop(1, T.fundo[0] + '00'); g.fillStyle = q; g.fillRect(0, 0, W, 230);
    g.fillStyle = '#ffffff22'; g.fillRect(30, 62, 480, 8); g.fillStyle = T.aro[0]; g.fillRect(30, 62, 480 * t / D.dur, 8);
    for (const v of D.open.slice(1)) { const x = 30 + 480 * v.a / D.dur, r = 8 + 4 * (t < v.a ? pulso(t, D.beats) : 0); g.fillStyle = t >= v.a ? T.livre : '#8a7446'; g.beginPath(); g.moveTo(x, 66 - r * 1.3); g.lineTo(x + r, 66); g.lineTo(x, 66 + r * 1.3); g.lineTo(x - r, 66); g.fill(); }
    if (!fim) {
      txt(T.titulo, CX, 122, 36, '#fff', 7); txt(T.sub(D.total), CX, 160, 20, T.livre, 4);
      g.fillStyle = T.fundo[0] + 'dd'; g.strokeStyle = o >= 0 ? T.livre : '#4b3a6b'; g.lineWidth = 3; g.beginPath(); g.roundRect(150, 800, 240, 108, 24); g.fill(); g.stroke();
      txt(String(restam), CX, 842, 54 + 6 * (o >= 0 ? pulso(t, D.beats) : 0), o >= 0 ? T.livre : '#fff', 4); txt('RINGS LEFT', CX, 884, 19, '#beaad2', 0);
    }
  }
  function capa({ musica = '', banda = '', slogan = '' } = {}) {
    fundo(1, 1);
    for (let k = 40; k >= 0; k--) { const gap = hash(k, 7) * TAU; g.strokeStyle = T.aro[Math.floor(k % 36 / 12)]; g.lineWidth = 4; g.beginPath(); g.arc(CX, CY, R0 + k * 9, gap + .34, gap + TAU - .34); g.stroke(); }
    luz(CX, CY, 160, T.livre, .9); T.bola(CX, CY, 42, 1, .4);
    const linhas = musica.toUpperCase().split('|');
    linhas.forEach((l, i) => txt(l, CX, 250 + (i - (linhas.length - 1) / 2) * 74, 68, '#fff', 14));
    if (banda) txt(banda.toUpperCase(), CX, 750, 34, T.livre, 8);
    if (slogan) txt(slogan.toUpperCase(), CX, 805, 28, '#fff', 7);
  }
  return { desenhar, capa, bola, aneisEm };
}
