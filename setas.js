// Modo "setas" (dança), usado pela página e pelo gerador em Python. O tema vem de temas-setas/NOME.js.
// Quatro direções sobem até os alvos no ritmo; um dançarino faz o passo de cada seta, para quem assiste copiar.
// Tudo é função do tempo, do mapa da música e da semente: os mesmos dados dão o mesmo vídeo.
const W = 540, H = 960, CX = 270, TAU = Math.PI * 2;
const COLUNAS = [90, 210, 330, 450], Y_ALVO = 215, Y_NASCE = 580, ANTES = 1.35, VEL = (Y_NASCE - Y_ALVO) / ANTES, TAM = 92;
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
    if (n.q !== undefined) {   // faixas separadas: cada instrumento tem a sua seta
      if (n.t < livre[n.q]) continue;
      setas.push({ t: n.t, c: n.q, d: n.d || 0, ouro: false, faixa: true }); livre[n.q] = n.t + (n.d || 0) + .12; ult = -1; rep = 0; tUlt = n.t;
      continue;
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
  // graves à direita: espelha esquerda e direita; baixo e cima ficam como estão
  if (mapa.graves === 'direita') for (const s of setas) if (s.c === 0 || s.c === 3) s.c = 3 - s.c;
  setas.sort((a, b) => a.t - b.t || a.c - b.c);
  // passos do dançarino: um por instante (o pulo junta as duas setas)
  const passos = [];
  for (const s of setas) {
    const p = passos[passos.length - 1];
    if (p && Math.abs(p.t - s.t) < .01) { if (!s.faixa) p.pose = 4; p.ouro = p.ouro || s.ouro; continue; }   // duas faixas juntas não são pulo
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

  let K = null;   // só existe nos temas em 3D
  const T0 = fabrica({ g, W, H, CX, TAU, txt, disco, luz, hash, pulso, sm, clamp, forma, boneco, linha, COLUNAS, Y_ALVO, Y_NASCE, D, palco3d: () => K ??= criarPalco3D(2 * W, 2 * H, D, hash) });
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

  // ---------- luz e texto ----------
  const brilhos = new Map();
  function clarao(x, y, r, cor, a) {                          // mancha de luz já pronta (rápida)
    if (a <= .004) return;
    if (!brilhos.has(cor)) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), d = q.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#ffffff'); d.addColorStop(.14, cor); d.addColorStop(.45, cor + '55'); d.addColorStop(1, cor + '00'); q.fillStyle = d; q.fillRect(0, 0, 128, 128); brilhos.set(cor, c); }
    g.globalAlpha = Math.min(1, a); g.drawImage(brilhos.get(cor), x - r, y - r, 2 * r, 2 * r);
  }
  function letreiro(s, x, y, sz, c1, c2, borda = 8, fora = '#1a0412') {
    g.font = `800 ${sz}px Poppins, "Segoe UI", system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const larg = g.measureText(s).width; if (larg > W - 50) return letreiro(s, x, y, Math.floor(sz * (W - 50) / larg), c1, c2, borda, fora);
    g.strokeStyle = fora; g.lineWidth = borda; g.strokeText(s, x, y + sz * .07); g.strokeText(s, x, y);
    const q = g.createLinearGradient(0, y - sz * .45, 0, y + sz * .4); q.addColorStop(0, '#ffffff'); q.addColorStop(.42, c1); q.addColorStop(.5, c2); q.addColorStop(1, c1); g.fillStyle = q; g.fillText(s, x, y);
  }
  // brilho em volta do que é claro (bloom): reduz, realça e soma de volta
  const b1 = document.createElement('canvas'), b2 = document.createElement('canvas'); b1.width = 180; b1.height = 320; b2.width = 60; b2.height = 107;
  const x1 = b1.getContext('2d'), x2 = b2.getContext('2d');
  function bloom(fonte, forca) {
    x1.globalCompositeOperation = 'copy'; x1.drawImage(fonte, 0, 0, 180, 320); x1.globalCompositeOperation = 'multiply'; x1.drawImage(fonte, 0, 0, 180, 320); x1.drawImage(fonte, 0, 0, 180, 320);
    x2.globalCompositeOperation = 'copy'; x2.drawImage(b1, 0, 0, 60, 107);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = forca * .55; g.drawImage(b1, 0, 0, W, H); g.globalAlpha = forca; g.drawImage(b2, 0, 0, W, H); g.restore();
  }

  // ---------- pistas ----------
  function pistas(t, bat) {
    { const q = g.createLinearGradient(0, Y_ALVO - 72, 0, Y_NASCE + 26); q.addColorStop(0, '#07020fd9'); q.addColorStop(.6, '#07020fb0'); q.addColorStop(.86, '#07020f30'); q.addColorStop(1, '#07020f00'); g.fillStyle = q; g.beginPath(); g.roundRect(26, Y_ALVO - 74, W - 52, Y_NASCE - Y_ALVO + 100, 26); g.fill(); }
    for (let c = 0; c < 4; c++) {
      const x = COLUNAS[c], cor = T.cores[c], u = ultimaEm(t, c), e = u ? t - u.t : 9, seg = u && t < u.t + u.d, ac = seg ? 1 : Math.exp(-Math.max(0, e - (u?.d || 0)) * 6), topoY = Y_ALVO - 66, base = Y_NASCE + 22;
      g.save();
      let q;
      g.globalCompositeOperation = 'lighter';
      q = g.createLinearGradient(0, topoY, 0, base); q.addColorStop(0, cor + '66'); q.addColorStop(1, cor + '00'); g.fillStyle = q; g.globalAlpha = .16 + .6 * ac; g.beginPath(); g.roundRect(x - 55, topoY, 110, base - topoY, 18); g.fill();
      q = g.createLinearGradient(0, topoY, 0, base); q.addColorStop(0, cor); q.addColorStop(1, cor + '00'); g.strokeStyle = q; g.lineWidth = 2; g.globalAlpha = .5 + .5 * ac; g.beginPath(); g.roundRect(x - 55, topoY, 110, base - topoY, 18); g.stroke();
      // divisas que sobem com a música
      g.lineWidth = 3; g.lineCap = g.lineJoin = 'round';
      for (let k = 0; k < 6; k++) { const p = (k / 6 + t * .32) % 1, y = base - 20 - p * (base - topoY - 110); g.globalAlpha = (.1 + .16 * bat) * Math.sin(p * Math.PI); g.strokeStyle = cor; g.beginPath(); g.moveTo(x - 13, y + 7); g.lineTo(x, y - 5); g.lineTo(x + 13, y + 7); g.stroke(); }
      g.restore();
    }
  }

  // ---------- acertos ----------
  const VIDA = .95;
  function acertosAtras(t) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = conta(t, D.tempos) - 1; i >= 0 && t - D.setas[i].t < VIDA; i--) {
      const s = D.setas[i], e = t - s.t, x = COLUNAS[s.c], cor = s.ouro ? T.ouro : T.cores[s.c], f = s.ouro ? 1.5 : 1;
      // coluna de luz que desce pela pista
      if (e < .4) { const a = 1 - e / .4, q = g.createLinearGradient(0, Y_ALVO, 0, Y_ALVO + 330); q.addColorStop(0, cor); q.addColorStop(1, cor + '00'); g.fillStyle = q; g.globalAlpha = .6 * a * a; const l = 44 * (1 - .6 * e / .4); g.beginPath(); g.moveTo(x - l, Y_ALVO); g.lineTo(x + l, Y_ALVO); g.lineTo(x + l * .35, Y_ALVO + 330); g.lineTo(x - l * .35, Y_ALVO + 330); g.fill(); }
      clarao(x, Y_ALVO, 120 * f, cor, (s.ouro ? .4 : .6) * Math.exp(-e * 8));
      // raios girando
      if (e < .5) { const a = e / .5; g.save(); g.translate(x, Y_ALVO); g.rotate(hash(i, 3) * 6 + e * 1.4); g.fillStyle = cor; for (let n = 0; n < 12; n++) { g.rotate(TAU / 12); const L = (n % 2 ? 62 : 100) * f * sm(a * 3); g.globalAlpha = (s.ouro ? .35 : .5) * (1 - a); g.beginPath(); g.moveTo(26, -4.5 * (1 - a)); g.lineTo(26 + L, 0); g.lineTo(26, 4.5 * (1 - a)); g.fill(); } g.restore(); }
    }
    g.restore(); g.globalAlpha = 1;
  }
  function acertosFrente(t) {
    g.save(); g.lineCap = 'round';
    for (let i = conta(t, D.tempos) - 1; i >= 0 && t - D.setas[i].t < VIDA; i--) {
      const s = D.setas[i], e = t - s.t, x = COLUNAS[s.c], cor = s.ouro ? T.ouro : T.cores[s.c], f = s.ouro ? 1.5 : 1;
      // fumaça colorida
      for (let n = 0; n < 6 * f; n++) { const d = hash(i, n + 200) * TAU, k = 1 - Math.exp(-e * 5); g.globalCompositeOperation = 'lighter'; clarao(x + Math.cos(d) * 62 * k * f, Y_ALVO + Math.sin(d) * 44 * k * f - 22 * e, 26 + 34 * k, cor, .11 * (1 - e / VIDA)); }
      // ecos no formato da seta
      g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 3; n++) { const a = (e - n * .055) / .42; if (a < 0 || a > 1) continue; forma(x, Y_ALVO, TAM * (1 + (.95 - .2 * n) * (1 - (1 - a) ** 3) * f), s.c); g.lineJoin = 'round'; g.strokeStyle = cor; g.globalAlpha = (1 - a) * .3; g.lineWidth = 16 * (1 - a) + 2; g.stroke(); g.globalAlpha = (1 - a) * .85; g.lineWidth = 4.5 * (1 - a) + .5; g.stroke(); if (!n) { g.globalAlpha = (1 - a) * .3; g.fillStyle = cor; g.fill(); } }
      // ondas de choque
      for (let n = 0; n < 2; n++) { const a = (e - n * .07) / .46; if (a < 0 || a > 1) continue; const k = 1 - (1 - a) ** 3; g.globalAlpha = (1 - a) * .85; g.strokeStyle = n ? '#ffffff' : cor; g.lineWidth = (n ? 2.5 : 11) * (1 - a); g.beginPath(); g.ellipse(x, Y_ALVO, (30 + 66 * k) * f, (30 + 66 * k) * f * (n ? .45 : 1), n ? (hash(i, 9) - .5) * 1.6 : 0, 0, TAU); g.stroke(); }
      // faíscas com rastro
      for (let n = 0; n < 22 * f; n++) {
        const d = hash(i, n) * TAU, v = (110 + 240 * hash(i, n + 40)) * f, vida = .35 + .55 * hash(i, n + 80); if (e > vida) continue;
        const pos = q => [x + Math.cos(d) * v * (1 - Math.exp(-q * 5)) / 2.6, Y_ALVO + Math.sin(d) * v * (1 - Math.exp(-q * 5)) / 2.6 + 190 * q * q], a = pos(e), b = pos(Math.max(0, e - .045)), al = 1 - e / vida;
        g.globalAlpha = al; g.strokeStyle = n % 3 ? cor : '#ffffff'; g.lineWidth = 1 + 2.6 * al * hash(i, n + 120); g.beginPath(); g.moveTo(...b); g.lineTo(...a); g.stroke(); if (n % 4 === 0) clarao(...a, 9, cor, al);
      }
      // estrela de luz no centro
      if (e < .22) { const a = 1 - e / .22; g.fillStyle = '#ffffff'; for (const [r, w, rot] of [[78, 7, 0], [78, 7, Math.PI / 2], [44, 5, Math.PI / 4], [44, 5, -Math.PI / 4]]) { g.save(); g.translate(x, Y_ALVO); g.rotate(rot); g.globalAlpha = a; g.beginPath(); g.moveTo(-r * f, 0); g.quadraticCurveTo(0, -w * a, r * f, 0); g.quadraticCurveTo(0, w * a, -r * f, 0); g.fill(); g.restore(); } clarao(x, Y_ALVO, 46, '#ffffff', a * .7); }
      // brilhinhos que ficam piscando
      for (let n = 0; n < 7 * f; n++) { const p = e / VIDA, r = 5.5 * Math.sin(p * Math.PI) * (.5 + .5 * Math.abs(Math.sin(e * 16 + n * 2))), px = x + (hash(i, n + 160) - .5) * 124 * f, py = Y_ALVO + (hash(i, n + 170) - .5) * 116 - 26 * p; g.globalAlpha = 1 - p; g.fillStyle = '#ffffff'; g.beginPath(); for (let q = 0; q < 8; q++) { const w = q % 2 ? r * .25 : r, an = q * Math.PI / 4; g.lineTo(px + Math.cos(an) * w, py + Math.sin(an) * w); } g.fill(); }
      if (!K) for (let n = 0; n < 9 * f; n++) { const d = hash(i, n + 300) * TAU, v = (70 + 120 * hash(i, n + 330)) * f, k = 1 - Math.exp(-e * 4); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1 - e / VIDA; T.particula(x + Math.cos(d) * v * k, Y_ALVO + Math.sin(d) * v * k + 150 * e * e, 9 * (1 - e * .5), n + e * 5, n % 3 ? cor : '#ffffff'); }
    }
    // soltou: clarão, anel e faíscas
    for (let c = 0; c < 4; c++) { const u = ultimaEm(t, c), solto = u && u.d > 0 ? t - u.t - u.d : -1; if (solto < 0 || solto >= .45) continue; const x = COLUNAS[c], cor = T.cores[c], k = solto / .45; g.globalCompositeOperation = 'lighter';
      clarao(x, Y_ALVO, 90 + 70 * k, cor, .9 * (1 - k));
      g.globalAlpha = 1 - k; g.strokeStyle = '#ffffff'; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); g.arc(x, Y_ALVO, 48 + 90 * k, 0, TAU); g.stroke();
      for (let n = 0; n < 18; n++) { const a = hash(n, c + 5) * TAU, r = 40 + (70 + 80 * hash(n, c)) * k; g.strokeStyle = n % 3 ? cor : '#ffffff'; g.lineWidth = 4 * (1 - k) + .5; g.beginPath(); g.moveTo(x + Math.cos(a) * r, Y_ALVO + Math.sin(a) * r); g.lineTo(x + Math.cos(a) * (r + 18), Y_ALVO + Math.sin(a) * (r + 18)); g.stroke(); }
    }
    // nota segurada: chama contínua no alvo
    for (let c = 0; c < 4; c++) { const u = ultimaEm(t, c); if (!u || !(t < u.t + u.d)) continue; const x = COLUNAS[c], cor = T.cores[c]; g.globalCompositeOperation = 'lighter';
      clarao(x, Y_ALVO, 84 + 12 * Math.sin(t * 40), cor, .8);
      for (let n = 0; n < 3; n++) { g.globalAlpha = .9; g.strokeStyle = n ? cor : '#ffffff'; g.lineWidth = 3.5; g.beginPath(); g.arc(x, Y_ALVO, 58 + 6 * n, t * (n % 2 ? -7 : 9) + n * 2, t * (n % 2 ? -7 : 9) + n * 2 + 1.7); g.stroke(); }
      for (let n = 0; n < 26; n++) { const p = (t * 2.4 + hash(n, 5)) % 1, k = Math.floor(t * 2.4 + hash(n, 5)), d = hash(n, k) * TAU, r = 28 + 80 * p; g.globalAlpha = 1 - p; g.strokeStyle = n % 3 ? cor : '#ffffff'; g.lineWidth = 2.4 * (1 - p); g.beginPath(); g.moveTo(x + Math.cos(d) * r, Y_ALVO + Math.sin(d) * r + 40 * p * p); g.lineTo(x + Math.cos(d) * (r + 13), Y_ALVO + Math.sin(d) * (r + 13) + 40 * p * p); g.stroke(); }
    }
    g.restore(); g.globalAlpha = 1;
  }

  // ---------- setas em 3D ----------
  let mats = null;
  function setas3d(t, lista) {
    mats ??= { cor: T.cores.map(c => K.mat(c, { ro: .16, brilho: .08, borda: .5 })), aro: K.mat('#fff6e0', { metal: .55, ro: .2, brilho: .12 }), ouro: K.mat('#ffb01c', { metal: .35, ro: .16, brilho: .4, borda: .8 }), aroOuro: K.mat('#ffffff', { metal: .2, ro: .15, brilho: .5 }), branco: K.mat('#ffffff', { ro: .25, brilho: .35 }), marrom: K.mat('#8a3a00', { ro: .3 }), alvo: K.mat('#241a30', { metal: .5, ro: .3, borda: .6 }), aceso: T.cores.map(c => K.mat(c, { ro: .3, brilho: 1.1 })) };
    const { mul, T: Tr, S, RX, RY, RZ } = K;
    for (const [x, y, s, dir, tipo, q = {}] of lista) {
      const M0 = mul(Tr(x, -y, q.z || 0), RY(q.gira || 0), RX(q.tomba || 0)), M = mul(M0, RZ(-ANG[dir]));
      if (tipo === 'alvo') { K.poe(K.G.setaBase, mul(M, S(s * 1.08, s * 1.08, s)), q.aceso > .05 ? mats.aceso[dir] : mats.aro); K.poe(K.G.seta, mul(M, Tr(0, 0, s * .06), S(s * .9, s * .9, s * .7)), q.aceso > .6 ? mats.aceso[dir] : mats.alvo); }
      else { const o = tipo === 'ouro'; K.poe(K.G.setaBase, mul(M, S(s * 1.13, s * 1.13, s)), o ? mats.aroOuro : mats.aro); K.poe(K.G.seta, mul(M, Tr(0, 0, s * .07), S(s * .95, s * .95, s)), o ? mats.ouro : mats.cor[dir]); T.icone3d?.(dir, mul(M0, Tr(0, 0, s * .17), S(s * .125)), o ? mats.marrom : mats.branco); }
    }
  }
  function estilhacos3d(t) {   // pedacinhos em 3D que saltam de cada acerto
    const { mul, T: Tr, S, RX, RY, RZ } = K;
    for (let i = conta(t, D.tempos) - 1; i >= 0 && t - D.setas[i].t < 1.15; i--) {
      const s = D.setas[i], e = t - s.t;
      for (let n = 0; n < (s.ouro ? 16 : 7); n++) {
        const d = -Math.PI / 2 + (hash(i, n + 400) - .5) * 4.4, v = (120 + 210 * hash(i, n + 410)) * (s.ouro ? 1.35 : 1), x = COLUNAS[s.c] + Math.cos(d) * v * e, y = Y_ALVO + Math.sin(d) * v * e + 430 * e * e, r = (6 + 8 * hash(i, n + 420)) * (1 - sm((e - .75) / .4));
        if (r < .5) continue; const M = mul(Tr(x, -y, 90 + n * 4), RY(e * (4 + 6 * hash(i, n + 430)) + n), RZ((hash(i, n + 440) - .5) * 2 + e * 3), S(r));
        T.pedaco3d ? T.pedaco3d(n, s, M, n % 3 ? (s.ouro ? mats.ouro : mats.cor[s.c]) : mats.branco) : K.poe(K.G.estrela, M, n % 3 ? mats.cor[s.c] : mats.branco);
      }
    }
  }

  function desenhar(t) {
    const bat = pulso(t, D.beats, 7), feitos = conta(t, D.tempos), fim = t > D.fim + .5, iO = conta(t, D.dourados) - 1, go = iO < 0 ? 99 : t - D.dourados[iO];
    g.save(); g.globalAlpha = 1;
    if (go < .35) { const s = 7 * (1 - go / .35); g.translate((hash(t * 30 | 0, 1) - .5) * s, (hash(t * 30 | 0, 2) - .5) * s); }
    if (K) {
      const colunas = [0, 1, 2, 3].map(c => { const u = ultimaEm(t, c); return u ? { e: t - u.t, segura: t < u.t + u.d } : { e: 99, segura: false }; });
      T.cena3d({ t, bat, go, fim, a: t - D.fim - .5, colunas, passo: D.passos[conta(t + .02, tp) - 1], feitos });
      const tela = K.render(); g.drawImage(tela, 0, 0, W, H); T.luzes?.(t, bat, go); bloom(tela, .2 + .1 * bat);
    } else { T.cenario(t, bat, D); T.palco(t, bat, D); }

    if (go < .9) {   // momento dourado: raios e clarão na tela toda
      const a = go / .9; g.save(); g.globalCompositeOperation = 'lighter'; clarao(CX, 330, 560, T.ouro, .42 * (1 - a) ** 2);
      g.translate(CX, 330); g.rotate(go * .5); for (let n = 0; n < 20; n++) { g.rotate(TAU / 20); const q = g.createLinearGradient(60, 0, 720, 0); q.addColorStop(0, T.ouro); q.addColorStop(1, T.ouro + '00'); g.fillStyle = q; g.globalAlpha = (n % 2 ? .2 : .1) * (1 - a); g.beginPath(); g.moveTo(30, 0); g.lineTo(760, -(n % 2 ? 26 : 62)); g.lineTo(760, n % 2 ? 26 : 62); g.fill(); } g.restore();
    }
    if (!fim) {
      pistas(t, bat); acertosAtras(t);
      const lista = [];
      for (let c = 0; c < 4; c++) {
        const u = ultimaEm(t, c), aceso = !u ? 0 : t < u.t + u.d ? 1 : Math.exp(-(t - u.t - u.d) * 8), e = u ? t - u.t : 9, mola = 1 + (e < .5 ? .2 * Math.exp(-e * 9) * Math.cos(e * 26) : 0) + .035 * bat;
        if (K) lista.push([COLUNAS[c], Y_ALVO, TAM * .94 * mola, c, 'alvo', { aceso, tomba: -.12 }]); else T.alvo(COLUNAS[c], Y_ALVO, TAM * mola, c, aceso > .02 ? aceso : 0, t);
      }
      const vivas = []; for (const s of D.setas) { if (s.t - t > ANTES + .1) break; if (t <= s.t + s.d) vivas.push(s); }
      for (const s of vivas) {   // rastro e luz atrás de cada seta
        const x = COLUNAS[s.c], seg = t >= s.t, y = seg ? Y_ALVO : Y_ALVO + (s.t - t) * VEL, cor = s.ouro ? T.ouro : T.cores[s.c], nasce = sm((Y_NASCE + 10 - y) / 50);
        if (s.d > 0) {
          const y2 = Math.min(Y_NASCE + 14, Y_ALVO + (s.t + s.d - t) * VEL);
          if (y2 > y) { g.save(); g.globalAlpha = nasce; let q = g.createLinearGradient(x - 20, 0, x + 20, 0); q.addColorStop(0, '#00000088'); q.addColorStop(.18, cor); q.addColorStop(.4, '#ffffff'); q.addColorStop(.55, cor); q.addColorStop(1, '#00000088'); g.fillStyle = q; g.beginPath();
            if (!seg) g.roundRect(x - 18, y, 36, y2 - y, 18);
            else {   // segurando: o rastro ondula (preso no alvo) e engorda na batida
              const onda = yy => Math.sin(yy * .055 - t * 18) * (6 + 7 * bat) * Math.min(1, (yy - y) / 70), m = 18 * (1 + .3 * bat), ys = [];
              for (let yy = y; yy < y2; yy += 8) ys.push(yy); ys.push(y2);
              ys.forEach((yy, i) => g[i ? 'lineTo' : 'moveTo'](x + onda(yy) - m, yy));
              for (const yy of ys.reverse()) g.lineTo(x + onda(yy) + m, yy);
              g.closePath();
            }
            g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fff6e0'; g.stroke(); g.clip();
            g.globalCompositeOperation = 'lighter'; g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.globalAlpha = seg ? .8 : .35; for (let k = -1; k < (y2 - y) / 26 + 1; k++) { const yy = y + k * 26 + 26 - (t * 110) % 26; g.beginPath(); g.moveTo(x - 18, yy + 11); g.lineTo(x, yy - 3); g.lineTo(x + 18, yy + 11); g.stroke(); } g.restore(); }
        }
        g.save(); g.globalCompositeOperation = 'lighter';
        if (!seg && !s.d) { const L = 74, q = g.createLinearGradient(0, y, 0, y + L); q.addColorStop(0, cor + '99'); q.addColorStop(1, cor + '00'); g.fillStyle = q; g.globalAlpha = nasce * .8; g.beginPath(); g.moveTo(x - 25, y + 8); g.lineTo(x + 25, y + 8); g.lineTo(x + 6, y + L); g.lineTo(x - 6, y + L); g.fill(); }
        clarao(x, y, s.ouro ? 86 : 64, cor, nasce * (.34 + .16 * bat));
        if (nasce < 1 && nasce > 0) { g.globalAlpha = 1 - nasce; g.strokeStyle = cor; g.lineWidth = 3; g.beginPath(); g.ellipse(x, Y_NASCE, 44 * nasce + 8, 13 * nasce + 3, 0, 0, TAU); g.stroke(); }
        g.restore();
        if (K) lista.push([x, y, TAM * .92 * nasce * (seg ? 1.06 + .05 * Math.sin(t * 34) : 1 + .05 * bat), s.c, s.ouro ? 'ouro' : 'seta', { z: 60 + (s.t % 7), gira: .3 * Math.sin(t * 3.2 + s.t * 5), tomba: -.18 }]);
        else { g.globalAlpha = nasce; T.seta(x, y, TAM * nasce, s.c, cor, s.ouro, t); g.globalAlpha = 1; }
      }
      if (K) { setas3d(t, lista.filter(l => l[2] > 2)); estilhacos3d(t); g.drawImage(K.renderPlano(), 0, 0, W, H); }
      acertosFrente(t);
    }
    if (go < .22) { g.globalAlpha = .16 * (1 - go / .22); g.fillStyle = '#fff3cf'; g.fillRect(-20, -20, W + 40, H + 40); g.globalAlpha = 1; }
    if (!K) { const P = fim ? mistura(PARADO, POSES[4], .5 + .5 * Math.abs(Math.sin((t - D.fim) * Math.PI / beat))) : pose(t); T.dancarino(juntas(P, CX, 938, 1.12), t, P); }
    g.restore();

    topo(t);
    if (fim) {
      const a = t - D.fim - .5; if (T.final) return T.final(a, t, D, feitos);
      const z = sm(a / .35); g.save(); g.translate(CX, 330); g.scale(1 + .4 * (1 - z), 1 + .4 * (1 - z)); g.globalAlpha = z; letreiro(T.fimTxt, 0, 0, 74, T.ouro, '#ff8a00', 13); g.restore(); g.globalAlpha = 1;
      if (a > .4) letreiro(`${D.passos.length} MOVES`, CX, 405, 36, '#ffffff', '#d9cfe8', 8); return;
    }
    const primeira = D.tempos[0] ?? D.dur, sai = 1 - sm((t - Math.max(1.4, primeira - ANTES + .3)) / .4);   // a chamada fica pelo menos 1,4 s
    if (sai > 0) {
      g.save(); g.globalAlpha = sai; const e = 1 + .5 * (1 - sm(t / .25)); g.translate(CX, 352); g.scale(e, e); letreiro(T.titulo, 0, 0, 58, T.ouro, '#ff9a1f', 12); letreiro(T.sub, 0, 52, 25, '#ffffff', '#e6dcff', 6); g.restore();
      const falta = primeira - t; if (falta > 0 && falta < 3 * beat) { const n = Math.ceil(falta / beat), k = falta / beat % 1; g.save(); g.globalAlpha = sai; g.translate(CX, 486); g.scale(1 + .5 * k, 1 + .5 * k); letreiro(String(n), 0, 0, 78, T.cores[n % 4], '#ffffff', 12); g.restore(); }
      g.globalAlpha = 1; return;
    }
    // elogio e contador no meio da pista
    const u = D.setas[feitos - 1];
    if (feitos > 1) { const e = t - u.t, s = 1 + .3 * Math.exp(-e * 11); g.save(); g.translate(CX, 372); g.scale(s, s); g.globalAlpha = .92; letreiro(String(feitos), 0, 0, 44, '#ffffff', T.cores[u.c], 9); g.globalAlpha = .85; letreiro('COMBO', 0, 29, 14, '#ffffff', '#e6dcff', 4); g.restore(); g.globalAlpha = 1; }
    if (u && t - u.t < .5) {
      const e = t - u.t, a = e / .5, s = 1 + .45 * Math.exp(-e * 16), frase = u.ouro ? T.ouroTxt : T.elogios[Math.floor(hash(feitos, 5) * T.elogios.length)];
      g.save(); g.translate(CX, Y_ALVO + 102 - 10 * a); g.rotate((hash(feitos, 6) - .5) * .1); g.scale(s, s); g.globalAlpha = 1 - sm((a - .6) / .4); u.ouro ? letreiro(frase, 0, 0, 62, T.ouro, '#ff8a00', 12) : letreiro(frase, 0, 0, 35, T.cores[u.c], '#ffffff', 8); g.restore(); g.globalAlpha = 1;
    }
    const m = Math.floor(feitos / 50) * 50, tm = m ? D.tempos[m - 1] : -9;   // a cada 50 acertos
    if (m && t - tm < 1.1) { const e = t - tm, z = sm(e / .18) * (1 - sm((e - .8) / .3)); g.save(); g.translate(CX, 455); g.scale(.6 + .4 * z, .6 + .4 * z); g.globalAlpha = z; g.fillStyle = '#1a0412dd'; g.strokeStyle = T.ouro; g.lineWidth = 3; g.beginPath(); g.roundRect(-150, -31, 300, 62, 31); g.fill(); g.stroke(); letreiro(`${m} STREAK!`, 0, 0, 36, T.ouro, '#ff8a00', 7); g.restore(); g.globalAlpha = 1; }
    if (!K) { const ip = conta(t + .02, tp) - 1, p = D.passos[ip]; if (p && t - p.t < Math.max(.45, p.d)) txt(p.pose === 4 ? 'JUMP' : NOMES[p.pose], 445, 770, 30, p.pose === 4 ? T.ouro : T.cores[p.pose], 6); }
  }

  function capa({ musica = '', banda = '', slogan = '' } = {}) {
    if (K) {
      T.cena3d({ t: D.dourados[0] ?? 2, bat: 1, go: .72, capa: true, colunas: [0, 1, 2, 3].map(() => ({ e: .1, segura: false })), feitos: 1 });
      const tela = K.render(); g.drawImage(tela, 0, 0, W, H); T.luzes?.(2, 1, 9); bloom(tela, .25);
      g.save(); g.globalCompositeOperation = 'lighter'; [0, 1, 2, 3].forEach(c => clarao(COLUNAS[c], 405, 110, T.cores[c], .8)); g.restore(); g.globalAlpha = 1;
      setas3d(1, [0, 1, 2, 3].map(c => [COLUNAS[c], 405 + (c % 3 ? 10 : -10), 112, c, 'seta', { gira: (c - 1.5) * -.22, tomba: -.2 }])); g.drawImage(K.renderPlano(), 0, 0, W, H);
    } else {
      T.cenario(1, 1, D); T.palco(1, 1, D);
      [0, 1, 2, 3].forEach(c => { luz(COLUNAS[c], 360, 90, T.cores[c], .7); T.seta(COLUNAS[c], 360 + (c % 2 ? 18 : -18), 104, c, T.cores[c], false, 1); });
      T.dancarino(juntas(POSES[4], CX, 712, 1.05), 1, POSES[4]);
    }
    const linhas = musica.toUpperCase().split('|');
    linhas.forEach((l, i) => letreiro(l, CX, (K ? 225 : 205) + (i - (linhas.length - 1) / 2) * 80, 80, '#ffffff', K ? T.ouro : '#ffffff', 18));
    if (banda) letreiro(banda.toUpperCase(), CX, K ? 500 : 760, 36, T.ouro, '#ffb52e', 9);
    if (slogan) letreiro(slogan.toUpperCase(), CX, K ? 818 : 810, 32, '#ffffff', '#ffe9b0', 9);
  }
  return { desenhar, capa, pose, juntas };
}
