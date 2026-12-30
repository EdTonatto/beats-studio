// Modo "setas" (dança), usado pela página e pelo gerador em Python. O tema vem de temas-setas/NOME.js.
// Quatro direções sobem até os alvos no ritmo; um dançarino faz o passo de cada seta, para quem assiste copiar.
// Tudo é função do tempo, do mapa da música e da semente: os mesmos dados dão o mesmo vídeo.
const W = 540, H = 960, CX = 270, TAU = Math.PI * 2;
const COLUNAS = [90, 210, 330, 450], Y_ALVO = 215, Y_NASCE = 625, ANTES = 1.35, VEL = (Y_NASCE - Y_ALVO) / ANTES, TAM = 92;
const ANG = [-Math.PI / 2, Math.PI, 0, Math.PI / 2];          // esquerda, baixo, cima, direita (a seta base aponta para cima)
const NOMES = ['LEFT', 'DOWN', 'UP', 'RIGHT'];
const clamp = x => Math.min(1, Math.max(0, x)), sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const sorteio = s => () => { s |= 0; s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const conta = (t, L) => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; L[m] <= t ? a = m + 1 : b = m; } return a; };
const pulso = (t, L, k = 8) => { const i = conta(t, L) - 1; return i < 0 ? 0 : Math.exp(-(t - L[i]) * k); };

// ---------- coreografia: qual seta em cada som ----------
// Os botões da análise já vêm separados em grave (p 0) e agudo (p 1), com notas de segurar (d) e dourados (dupla).
// Grave vira baixo ou esquerda, agudo vira cima ou direita, dourado vira pulo (duas setas juntas).
// Regras para continuar dançável: no máximo duas iguais seguidas, nada repetido em menos de 0,3 s, coluna com rastro fica ocupada.
function planejarSetas(mapa, { semente = 7 } = {}) {
  const sorte = sorteio(semente), dur = mapa.duracao;
  const ordem = [...mapa.notas].sort((a, b) => a.t - b.t || a.p - b.p);
  const setas = [], livre = [0, 0, 0, 0];
  let ult = -1, rep = 0, tUlt = -9, tOuro = -9;
  for (const n of ordem) {
    if (n.dupla) {
      if (Math.abs(n.t - tOuro) < .01) continue;
      tOuro = n.t;
      for (const c of sorte() < .7 ? [0, 3] : [1, 2]) { setas.push({ t: n.t, c, d: 0, ouro: true }); livre[c] = n.t + .2; }
      ult = -1; rep = 0; tUlt = n.t; continue;
    }
    const opc = n.p === 0 ? [1, 0] : [2, 3], troca = c => c === opc[0] ? opc[1] : opc[0];
    let c = sorte() < .6 ? opc[0] : opc[1];
    if (c === ult && (rep >= 1 || n.t - tUlt < .3)) c = troca(c);
    if (n.t < livre[c]) c = troca(c);
    if (n.t < livre[c]) {                              // as duas ocupadas por rastros: usa o outro lado
      const outro = (n.p === 0 ? [2, 3] : [1, 0]).find(k => n.t >= livre[k] && k !== ult);
      if (outro === undefined) continue;
      c = outro;
    }
    rep = c === ult ? rep + 1 : 0; ult = c; tUlt = n.t;
    setas.push({ t: n.t, c, d: n.d || 0, ouro: false }); livre[c] = n.t + (n.d || 0) + .15;
  }
  setas.sort((a, b) => a.t - b.t || a.c - b.c);
  // passos do dançarino: um por instante (o pulo junta as duas setas)
  const passos = [];
  for (const s of setas) {
    const p = passos[passos.length - 1];
    if (p && Math.abs(p.t - s.t) < .01) { p.pose = 4; p.ouro = p.ouro || s.ouro; continue; }
    passos.push({ t: s.t, pose: s.c, d: s.d, ouro: s.ouro });
  }
  const fim = setas.length ? Math.max(...setas.map(s => s.t + s.d)) : dur;
  return { dur, bpm: mapa.bpm, beats: mapa.batidas, setas, passos, tempos: setas.map(s => s.t),
    dourados: passos.filter(p => p.ouro).map(p => p.t), fim, seed: semente };
}

// ---------- poses do dançarino ----------
// [quadril x, altura do pulo, inclinação, braço esq (ombro, cotovelo), braço dir, perna esq (coxa, canela), perna dir]
// ângulos absolutos: 0 aponta para baixo, positivo para a direita da tela
const POSES = [
  [-30, 0, -.18, -1.57, -1.57, .6, 1.9, -.6, -.35, .08, .02],       // esquerda: braço e perna abertos para o lado
  [0, 0, 0, -.8, .3, .8, -.3, -1.05, .35, 1.05, -.35],               // baixo: agacha
  [0, -50, 0, -2.75, -2.95, 2.75, 2.95, -.25, .35, .25, -.35],       // cima: pula com os braços para cima
  [30, 0, .18, -.6, -1.9, 1.57, 1.57, -.08, -.02, .6, .35],          // direita
  [0, -62, 0, -2.3, -2.3, 2.3, 2.3, -.55, -.55, .55, .55],           // pulo dourado: estrela
];
const PARADO = [0, 0, 0, -.35, -.15, .35, .15, -.12, -.04, .12, .04];
const mistura = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// ---------- desenho ----------
function motorSetas(canvas, D, fabrica) {
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d');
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
  // contorno de uma seta (estilo fliperama de dança), centrada em x, y, apontando para dir
  function forma(x, y, s, dir) {
    const r = s / 2; g.save(); g.translate(x, y); g.rotate(ANG[dir]); g.beginPath();
    [[0, -r], [r * .95, -r * .05], [r * .4, -r * .05], [r * .4, r * .88], [-r * .4, r * .88], [-r * .4, -r * .05], [-r * .95, -r * .05]]
      .forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](a, b));
    g.closePath(); g.restore();
  }
  // esqueleto do dançarino: devolve as juntas para o tema enfeitar
  function juntas(P, x, chao, s) {
    const [hx, ar, inc, aLu, aLf, aRu, aRf, lLt, lLs, lRt, lRs] = P, v = a => [Math.sin(a), Math.cos(a)];
    const q = [hx * s, 0], up = [Math.sin(inc), -Math.cos(inc)], la = [-up[1], up[0]];
    const pt = (o, d, l) => [o[0] + d[0] * l * s, o[1] + d[1] * l * s];
    const pesc = pt(q, up, 70), cab = pt(pesc, up, 27);
    const omE = pt(pesc, la, -17), omD = pt(pesc, la, 17), qE = pt(q, la, -12), qD = pt(q, la, 12);
    const coE = pt(omE, v(aLu), 40), maE = pt(coE, v(aLf), 38), coD = pt(omD, v(aRu), 40), maD = pt(coD, v(aRf), 38);
    const jE = pt(qE, v(lLt), 48), peE = pt(jE, v(lLs), 48), jD = pt(qD, v(lRt), 48), peD = pt(jD, v(lRs), 48);
    const J = { quadril: q, pescoco: pesc, cabeca: cab, ombros: [omE, omD], cotovelos: [coE, coD], maos: [maE, maD], quadris: [qE, qD], joelhos: [jE, jD], pes: [peE, peD] };
    const dy = chao - Math.max(peE[1], peD[1]) + ar * s;
    for (const k in J) { const m = J[k]; if (typeof m[0] === 'number') { m[0] += x; m[1] += dy; } else for (const p of m) { p[0] += x; p[1] += dy; } }
    J.r = 23 * s; J.s = s; return J;
  }
  function linha(pts, l, cor) { g.strokeStyle = cor; g.lineWidth = l; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke(); }
  // dançarino padrão: o tema escolhe as cores e a cabeça
  function boneco(J, e = {}) {
    const s = J.s, cont = e.contorno || '#000', corpo = e.corpo || '#fff', roupa = e.roupa || corpo, calca = e.calca || roupa;
    g.lineCap = g.lineJoin = 'round';
    const bE = [J.ombros[0], J.cotovelos[0], J.maos[0]], bD = [J.ombros[1], J.cotovelos[1], J.maos[1]];
    const pE = [J.quadris[0], J.joelhos[0], J.pes[0]], pD = [J.quadris[1], J.joelhos[1], J.pes[1]];
    for (const [pts, l] of [[pE, 17], [pD, 17], [[J.quadril, J.pescoco], 30], [bE, 14], [bD, 14]]) linha(pts, (l + 7) * s, cont);
    linha(pE, 17 * s, calca); linha(pD, 17 * s, calca); linha([J.quadril, J.pescoco], 30 * s, roupa);
    linha(bE, 14 * s, e.braco || roupa); linha(bD, 14 * s, e.braco || roupa);
    for (const m of J.maos) { disco(...m, 10.5 * s, cont); disco(...m, 7.5 * s, e.mao || corpo); }
    for (const p of J.pes) { disco(p[0], p[1] - 2 * s, 12 * s, cont); disco(p[0], p[1] - 2 * s, 9 * s, e.sapato || calca); }
    disco(...J.cabeca, J.r + 3.5 * s, cont); disco(...J.cabeca, J.r, corpo);
  }

  const T0 = fabrica({ g, W, H, CX, TAU, txt, disco, luz, hash, pulso, sm, clamp, forma, boneco, linha, COLUNAS, Y_ALVO, Y_NASCE });
  const T = {
    cores: ['#c86bff', '#1fd3f2', '#39ff8f', '#ff9d2e'], ouro: '#ffd23c', fundo: ['#0a0614', '#1c0b30'], faixa: '#ffffff',
    titulo: 'COPY THE MOVES', sub: 'dance with me', elogios: ['PERFECT', 'GREAT', 'NICE MOVE', 'GROOVY'], ouroTxt: 'JUMP!', fimTxt: 'YOU NAILED IT!',
    corpo: { corpo: '#ffe0c2', roupa: '#ff3d9a', calca: '#2b2b6b' },
    ...T0,
  };
  T.cenario ??= (t, bat) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, T.fundo[0]); q.addColorStop(1, T.fundo[1]); g.fillStyle = q; g.fillRect(0, 0, W, H); };
  T.palco ??= (t, bat) => { g.fillStyle = '#00000066'; g.beginPath(); g.ellipse(CX, 930, 190, 26, 0, 0, TAU); g.fill(); luz(CX, 820, 260, T.cores[3], .18 + .25 * bat); };
  T.alvo ??= (x, y, s, dir, aceso) => {
    forma(x, y, s, dir); g.fillStyle = '#00000088'; g.fill(); g.lineWidth = 5; g.strokeStyle = aceso > 0 ? T.cores[dir] : '#8b84a3'; g.stroke();
    if (aceso > 0) { forma(x, y, s * (1 + .12 * aceso), dir); g.globalAlpha = aceso; g.fillStyle = T.cores[dir]; g.fill(); g.globalAlpha = 1; }
  };
  T.seta ??= (x, y, s, dir, cor, ouro) => {
    forma(x, y, s, dir); g.fillStyle = cor; g.fill(); g.lineWidth = 5; g.strokeStyle = ouro ? '#fff' : '#000'; g.stroke();
    forma(x, y - s * .04, s * .55, dir); g.fillStyle = '#ffffff55'; g.fill();
  };
  T.rastro ??= (x, y1, y2, cor, ativo) => {
    g.fillStyle = cor; g.globalAlpha = ativo ? .85 : .55; g.beginPath(); g.roundRect(x - 17, y1, 34, Math.max(0, y2 - y1), 17); g.fill();
    g.globalAlpha = 1; g.strokeStyle = '#000'; g.lineWidth = 3; g.stroke();
  };
  T.particula ??= (x, y, s, k, cor) => { g.fillStyle = cor; g.save(); g.translate(x, y); g.rotate(k); g.fillRect(-s / 2, -s / 2, s, s); g.restore(); };
  T.dancarino ??= (J, t, pose) => boneco(J, T.corpo);
  T.final ??= null;

  // pose do dançarino no instante t: cada passo entra rápido, fica enquanto a nota é segurada e solta devagar
  const tp = D.passos.map(p => p.t), beat = 60 / D.bpm;
  const forca = (p, t) => { const e = t - p.t; return sm((e + .09) / .12) * (e < p.d ? 1 : Math.exp(-(e - p.d) * 4.5)); };
  function pose(t) {
    const i = conta(t + .09, tp) - 1;
    let P = PARADO;
    if (i >= 1) P = mistura(PARADO, POSES[D.passos[i - 1].pose], forca(D.passos[i - 1], t));
    if (i >= 0) P = mistura(P, POSES[D.passos[i].pose], forca(D.passos[i], t));
    const b = pulso(t, D.beats, 9);   // balanço no tempo, mesmo parado
    return [P[0] + 6 * Math.sin(t * Math.PI / beat), P[1] - 7 * b, P[2], ...P.slice(3)];
  }
  const ultimaEm = (t, c) => { let u = null; for (const s of D.setas) { if (s.t > t) break; if (s.c === c) u = s; } return u; };

  function topo(t) {
    const q = g.createLinearGradient(0, 0, 0, 120); q.addColorStop(0, T.fundo[0]); q.addColorStop(1, T.fundo[0] + '00'); g.fillStyle = q; g.fillRect(0, 0, W, 120);
    g.fillStyle = '#ffffff22'; g.fillRect(30, 44, 480, 8); g.fillStyle = T.cores[1]; g.fillRect(30, 44, 480 * clamp(t / D.dur), 8);
    for (const v of D.dourados) {
      const x = 30 + 480 * v / D.dur, r = 9 + (t < v ? 5 * pulso(t, D.beats) * clamp(1 - (v - t) / 4) : 0);
      g.fillStyle = t >= v ? T.ouro : '#6b5a3a'; g.beginPath();
      for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, 48 + Math.sin(a) * rr); }
      g.fill();
    }
  }

  function desenhar(t) {
    const bat = pulso(t, D.beats, 7), feitos = conta(t, D.tempos), fim = t > D.fim + .5;
    const ouroAgora = D.dourados.find(v => t >= v && t - v < .6);
    g.save();
    if (ouroAgora !== undefined && t - ouroAgora < .3) { const s = 8 * (1 - (t - ouroAgora) / .3); g.translate((hash(t * 30 | 0, 1) - .5) * s, (hash(t * 30 | 0, 2) - .5) * s); }
    T.cenario(t, bat, D);
    T.palco(t, bat, D);
    // colunas
    for (let c = 0; c < 4; c++) {
      const x = COLUNAS[c], q = g.createLinearGradient(0, Y_ALVO - 70, 0, Y_NASCE + 30);
      q.addColorStop(0, '#00000099'); q.addColorStop(.8, '#00000055'); q.addColorStop(1, '#00000000');
      g.fillStyle = q; g.fillRect(x - 56, Y_ALVO - 70, 112, Y_NASCE - Y_ALVO + 100);
    }
    // alvos (acendem quando acertam e enquanto seguram)
    for (let c = 0; c < 4; c++) {
      const u = ultimaEm(t, c), aceso = !u ? 0 : t < u.t + u.d ? 1 : Math.exp(-(t - u.t - u.d) * 9);
      T.alvo(COLUNAS[c], Y_ALVO, TAM, c, aceso > .02 ? aceso : 0, t);
    }
    // setas e rastros
    for (const s of D.setas) {
      if (s.t - t > ANTES + .35) break;
      if (t > s.t + s.d) continue;
      const x = COLUNAS[s.c], segura = t >= s.t, y = segura ? Y_ALVO : Y_ALVO + (s.t - t) * VEL;
      const a = clamp((Y_NASCE + 20 - y) / 80);
      g.globalAlpha = a;
      if (s.d > 0) T.rastro(x, y, Math.min(Y_NASCE + 20, Y_ALVO + (s.t + s.d - t) * VEL), T.cores[s.c], segura, t);
      g.globalAlpha = a;
      T.seta(x, y, TAM * (segura ? 1 + .06 * Math.sin(t * 30) : 1), s.c, s.ouro ? T.ouro : T.cores[s.c], s.ouro, t);
      g.globalAlpha = 1;
    }
    // acertos: anel que cresce e faíscas
    for (let i = feitos - 1; i >= 0 && t - D.setas[i].t < .5; i--) {
      const s = D.setas[i], a = (t - s.t) / .5, x = COLUNAS[s.c], cor = s.ouro ? T.ouro : T.cores[s.c];
      g.globalAlpha = 1 - a; g.strokeStyle = cor; g.lineWidth = 8 * (1 - a); g.beginPath(); g.arc(x, Y_ALVO, 40 + 50 * a, 0, TAU); g.stroke();
      luz(x, Y_ALVO, s.ouro ? 170 : 90, cor, .9 * (1 - a));
      for (let n = 0; n < (s.ouro ? 18 : 8); n++) {
        const d = hash(i, n) * TAU, v = (40 + 110 * hash(i, n + 30)) * a;
        g.globalAlpha = 1 - a; T.particula(x + Math.cos(d) * v, Y_ALVO + Math.sin(d) * v + 60 * a * a, 9 * (1 - a * .5), n + a * 4, n % 3 ? cor : '#fff');
      }
      g.globalAlpha = 1;
    }
    if (ouroAgora !== undefined) {   // pulo dourado: clarão e raios na tela toda
      const a = (t - ouroAgora) / .6;
      luz(CX, Y_ALVO + 120, 640, T.ouro, .8 * (1 - a));
      g.save(); g.translate(CX, Y_ALVO + 120); g.rotate(a * .6); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .18 * (1 - a);
      for (let n = 0; n < 16; n++) { g.rotate(TAU / 16); g.fillStyle = T.ouro; g.beginPath(); g.moveTo(0, 0); g.lineTo(700, -50); g.lineTo(700, 50); g.fill(); }
      g.restore();
    }
    // dançarino
    const P = fim ? mistura(PARADO, POSES[4], .5 + .5 * Math.abs(Math.sin((t - D.fim) * Math.PI / beat))) : pose(t);
    T.dancarino(juntas(P, CX, 938, 1.12), t, P);
    g.restore();

    topo(t);
    if (fim) {
      const a = t - D.fim - .5;
      if (T.final) return T.final(a, t, D, feitos);
      const z = sm(a / .35); g.save(); g.translate(CX, 380); g.scale(1 + .4 * (1 - z), 1 + .4 * (1 - z)); g.globalAlpha = z;
      txt(T.fimTxt, 0, 0, 62, T.ouro, 10); g.restore(); g.globalAlpha = 1;
      if (a > .4) txt(`${D.passos.length} MOVES`, CX, 450, 34, '#fff', 7);
      return;
    }
    // abertura: chamada para quem assiste
    const primeira = D.tempos[0] ?? D.dur, sai = 1 - sm((t - Math.max(1.4, primeira - ANTES + .3)) / .4);   // fica pelo menos 1,4 s, mesmo com as primeiras setas já subindo
    if (sai > 0) {
      g.globalAlpha = sai; txt(T.titulo, CX, 400, 58, '#fff', 10); txt(T.sub, CX, 455, 26, T.cores[1], 5);
      const falta = primeira - t; if (falta > 0 && falta < 3 * beat) txt(String(Math.ceil(falta / beat)), CX, 540, 70, T.ouro, 9);
      g.globalAlpha = 1;
    }
    // placar e nome do passo atual
    const u = D.setas[feitos - 1];
    if (u && t - u.t < .5) {
      const a = (t - u.t) / .5, s = 1 + .35 * Math.exp(-a * 8), frase = u.ouro ? T.ouroTxt : T.elogios[Math.floor(hash(feitos, 5) * T.elogios.length)];
      g.save(); g.translate(CX, Y_ALVO + 100); g.scale(s, s); g.globalAlpha = 1 - sm((a - .6) / .4); txt(frase, 0, 0, u.ouro ? 48 : 34, u.ouro ? T.ouro : '#fff', 7); g.restore(); g.globalAlpha = 1;
    }
    const ip = conta(t + .02, tp) - 1, p = D.passos[ip];
    if (p && t - p.t < Math.max(.45, p.d)) txt(p.pose === 4 ? 'JUMP' : NOMES[p.pose], 445, 770, 30, p.pose === 4 ? T.ouro : T.cores[p.pose], 6);
    if (feitos > 0) { txt(String(feitos), 92, 760, 46 + 6 * pulso(t, D.tempos, 10), '#fff', 7); txt('COMBO', 92, 800, 18, T.cores[1], 4); }
  }

  function capa({ musica = '', banda = '', slogan = '' } = {}) {
    T.cenario(1, 1, D); T.palco(1, 1, D);
    [0, 1, 2, 3].forEach(c => { luz(COLUNAS[c], 360, 90, T.cores[c], .7); T.seta(COLUNAS[c], 360 + (c % 2 ? 18 : -18), 104, c, T.cores[c], false, 1); });
    T.dancarino(juntas(POSES[4], CX, 712, 1.05), 1, POSES[4]);
    const linhas = musica.toUpperCase().split('|');
    linhas.forEach((l, i) => txt(l, CX, 205 + (i - (linhas.length - 1) / 2) * 70, 66, '#fff', 14));
    if (banda) txt(banda.toUpperCase(), CX, 760, 34, T.cores[1], 8);
    if (slogan) txt(slogan.toUpperCase(), CX, 810, 28, '#fff', 7);
  }
  return { desenhar, capa, pose, juntas };
}
