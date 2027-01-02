// In the Hall of the Mountain King, em cinco cenas da mesma fuga: floresta ao luar com a montanha que dorme, gruta de cristais,
// salão do rei dos trolls, perseguição entre cogumelos gigantes e o nascer do sol, que transforma os trolls em pedra.
// Troll do tambor e raposa do violino tocam o vídeo todo. O rei gigante reage ao grave nas cinco fases.
var MUNDOS_FINGER = typeof MUNDOS_FINGER === 'undefined' ? {} : MUNDOS_FINGER;
MUNDOS_FINGER['mountain-king'] = (K0, fase) => {
  const K = KIT_FINGER(K0), { W, H, TAU, CX, clamp, lerp, sm, rampa, mat, MT, T, poe, peca, luz, h2, fbm, ruido, pinta, tom } = K, N = fase % 5;
  const gl = (r, g = .7) => mat(r, T.liso, { g });
  const pedA = mat('#171a2c #2a3048 #434c66 #646f86 #8b97a5 #b7c0c2 #e2e6da', T.pedra), pedQ = mat('#2b1a2c #4a2f40 #705058 #9a7a72 #c4a78d #e9d2ab #fff0cf', T.pedra);
  const pelo = mat('#3a1a24 #6f2d27 #b04c2a #e27a35 #f8ab57 #ffdb98', T.pelo), branco = mat('#7c6a74 #b8a5a2 #e4d6c8 #fff6e6 #ffffff', T.pelo), trollP = mat('#1f2a2c #36493d #567049 #7d9a58 #a9c271 #dbe8a0', T.grao), nariz = mat('#4b3038 #7c4c48 #b3745a #dea172 #ffd2a0');
  const LAR = mat('#4a1a22 #8a2c26 #cf5527 #f68a33 #ffbd5f #ffe7a6', T.pelo), OL = gl('#d9801f #ffc53d #ffef9a #ffffff');
  // tricô norueguês: barras e losangos
  const TRI = (a, b) => (x, y) => { const q = ((y % 16) + 16) % 16, l = Math.floor(x / 2), m = Math.floor(q / 2); return m === 0 || m === 7 ? b : m >= 2 && m <= 5 && (((l + m) % 6 + 6) % 6 === 0 || ((l - m) % 6 + 6) % 6 === 0) ? b : a; };

  // ---------- os dois músicos ----------
  const tamborileiro = (v, bo, pis, ped) => peca('tkTam' + v + bo + pis + ped, 132, 128, 66, 118, e => {
    const p = m => ped ? pedQ : m, u = v & 1, b = [0, 2, 0, 2][v], a = [-.06, 0, .06, 0][v], pe = p(trollP);
    e.lin([[20, -8], [38, -6], [49, -16], [48, -30 - u * 5]], 3.2, pe, { z: -6 }); e.moita(48, -36 - u * 5, 7, 9, p(LAR), { z: -3, s: 3 });
    for (const s of [-1, 1]) { e.esf(s * 15, -4, 15, 8, pe, { z: 8 }); for (const k of [-6, 0, 6]) e.esf(s * 15 + k, -2, 4, 4, pe, { z: 15 }); }
    e.esf(0, -28 + b, 28, 25, p(TRI(MT.marinho, MT.vela)), { p: 20 });
    e.em(0, -50 + b, a, 1, q => {
      for (const s of [-1, 1]) { q.pol([[s * 22, -24], [s * 52, -32 + u * 3], [s * 46, -17 + u * 3], [s * 24, -8]], pe, { z: 6, bis: 4 }); q.pol([[s * 27, -21], [s * 44, -27 + u * 3], [s * 40, -19 + u * 3], [s * 27, -13]], p(nariz), { z: 9 }); }
      q.esf(0, -17, 31, 24, pe, { p: 22 }); q.esf(0, -6, 24, 13, pe, { p: 14, z: 11, liga: 6 });
      for (let i = 0; i < 7; i++) { const x = (i - 3) * 5; q.cap(x, -36, 5, x * 1.9 + a * 30, -54 - (3 - Math.abs(i - 3)) * 4 - u * 2, 1.5, p(LAR), { z: 8 + (i & 1) * 4 }); } q.moita(0, -36, 22, 7, p(LAR), { z: 15, s: 2 });
      for (const s of [-1, 1]) { q.esf(s * 12, -22, 7.5, 8, p(MT.branco), { z: 20, p: 4 }); q.olho(s * 11, -21, 4.2, { z: 30, fecha: pis }); q.cap(s * 6, -31, 2, s * 19, -32 - bo, 2, p(LAR), { z: 27 }); q.esf(s * 22, -11, 5, 3, p(MT.rosa), { z: 21, p: 1 }); }
      q.esf(0, -12, 9.5, 11, p(nariz), { z: 30, p: 8 });
      if (bo) q.esf(0, 3, 10, 2 + bo * 2.5, p(MT.vermelho), { z: 26, p: 1, b: -.25 }); else q.lin([[-9, 1], [0, 4], [9, 1]], 1.1, K.PRETO, { z: 28 });
      for (const s of [-1, 1]) q.pol([[s * 9, 4], [s * 5, 4], [s * 7.5, -4]], p(MT.branco), { z: 31, bis: 1 });
    }, 6);
    // tambor de pele, com cordas em zigue-zague
    e.cil(-23, -27, 46, 25, p(MT.vermelho), { z: 22, ach: .6 }); for (let i = 0; i < 6; i++) e.cap(-21 + i * 7, i & 1 ? -6 : -23, 1.3, -14 + i * 7, i & 1 ? -23 : -6, 1.3, p(MT.corda), { z: 37 - Math.abs(i - 2.5) * 2 });
    for (const y of [-29, -5]) e.cil(-25, y, 50, 5, p(MT.ouro), { z: 24, ach: .6 }); e.esf(0, -29, 23, 6.5, p(MT.vela), { z: 36, p: 2 });
    for (const s of [-1, 1]) { const q = (s > 0 ? u : 1 - u), x = q ? 43 : 30, y = q ? -50 : -40, px = q ? 33 : 9, py = q ? -74 : -32; e.cap(s * 24, -42 + b, 6.5, s * 37, -33 - q * 4, 6, p(TRI(MT.marinho, MT.vela)), { z: 14 }); e.cap(s * 37, -33 - q * 4, 5, s * x, y, 5, pe, { z: 24 }); e.esf(s * x, y - 1, 6, 6, pe, { z: 34 }); e.cap(s * x, y - 3, 1.8, s * px, py, 1.8, p(MT.madeira), { z: 44 }); e.esf(s * px, py, 3.8, 3.8, p(MT.vela), { z: 46 }); }
  });
  const raposa = (v, bo, pis, ped) => peca('tkRap' + v + bo + pis + ped, 128, 136, 62, 126, e => {
    const p = m => ped ? pedQ : m, a = [-.07, 0, .07, 0][v], ar = [-9, -2, 7, 0][v], pe = p(pelo);
    for (const [x0, y0, r0, x1, y1, r1, m] of [[12, -14, 7, 34, -12, 11, pe], [34, -12, 11, 46, -32 + ar * .3, 12, pe], [46, -32 + ar * .3, 11, 43, -52 + ar * .5, 5, p(branco)]]) e.cap(x0, y0, r0, x1, y1, r1, m, { z: -12 });
    for (const s of [-1, 1]) { e.cap(s * 8, -20, 7, s * 9, -5, 6, p(MT.marinho)); e.esf(s * 11, -3, 10, 5.5, p(MT.escura), { z: 8 }); }
    e.cap(0, -24, 18, 0, -46, 14, p(TRI(MT.vermelho, MT.vela)), { z: 2 }); e.cil(-16, -14, 32, 5, p(MT.vela), { z: 8, ach: .7 });
    e.em(0, -56, a, 1, q => {
      for (const s of [-1, 1]) { q.pol([[s * 24, -12], [s * 25, -40], [s * 6, -26]], pe, { z: 6, bis: 3 }); q.pol([[s * 21, -18], [s * 22, -33], [s * 12, -25]], p(mat('#3a1a24 #5a2a2c #8a4a3c')), { z: 9 }); q.pol([[s * 18, -14], [s * 33, -2], [s * 14, 4]], p(branco), { z: 9, bis: 2 }); }
      q.esf(0, -14, 25, 20, pe, { p: 19, z: 2 }); for (const s of [-1, 1]) q.esf(s * 10, -5, 11, 8, p(branco), { z: 15, p: 7 }); q.esf(0, -5, 8, 7, p(branco), { z: 22, p: 7 }); q.esf(0, -9, 4.2, 3.2, K.PRETO, { z: 31, p: 3 });
      for (const s of [-1, 1]) { q.olho(s * 11, -17, 4.4, { z: 28, fecha: pis }); q.esf(s * 18, -8, 4, 2.4, p(MT.rosa), { z: 24, p: 1 }); q.cap(s * 8, -25, 1.3, s * 15, -25 - bo, 1.3, p(MT.escura), { z: 26 }); }
      if (bo) q.esf(0, 1, 4.5, 1.5 + bo * 2, p(MT.vermelho), { z: 26, p: 1, b: -.2 }); else q.lin([[-4, -1], [0, 1], [4, -1]], 1, K.PRETO, { z: 30 });
      // gorro de lã com pompom
      q.pol([[-19, -27], [17, -29], [4, -50], [-14 - ar * .6, -58], [-27 - ar, -46], [-14, -46]], p(MT.vermelho), { z: 18, bis: 5 }); q.cap(-19, -28, 4, 17, -30, 4, p(MT.vela), { z: 23 }); q.esf(-28 - ar, -44, 6, 6, p(MT.branco), { z: 24 });
    }, 8);
    // rabeca (violino) e arco
    e.em(-12, -40, -.42, 1, q => { q.esf(0, 0, 9.5, 9, p(MT.madeira), { z: 26, p: 5 }); q.esf(-14, 0, 8.5, 7.5, p(MT.madeira), { z: 26, p: 5 }); q.cai(-15, -4, 14, 8, p(MT.madeira), { z: 28, bis: 2 }); q.cai(-38, -1.7, 27, 3.4, p(MT.escura), { z: 32, bis: 1 }); q.esf(-39, 0, 3.5, 3.5, p(MT.ouro), { z: 31 }); for (const y of [-1, 1]) q.cap(-36, y, .5, 2, y, .5, p(MT.vela), { z: 38 }); for (const y of [-4, 4]) q.cap(-9, y, .8, -4, y, .8, K.PRETO, { z: 34 }); });
    e.cap(-14, -46, 6, -34, -36, 5, p(TRI(MT.vermelho, MT.vela)), { z: 12, z2: 20 }); e.esf(-40, -28, 5.5, 5.5, p(MT.escura), { z: 32 });
    e.cap(14, -46, 6.5, 24 + ar * .6, -32, 5.5, p(TRI(MT.vermelho, MT.vela)), { z: 14, z2: 24 }); e.cap(24 + ar * .6, -32, 5, 10 + ar, -28, 4.5, p(MT.escura), { z: 30, z2: 42 }); e.cap(12 + ar, -28, 1.3, -32 + ar, -50, 1.3, p(MT.escura), { z: 46 }); e.cap(13 + ar, -25, .6, -31 + ar, -47, .6, p(MT.branco), { z: 46 });
  });
  // trollzinho da plateia
  const tro = (k, v, cor, es = 1) => peca('tkTro' + k + v + cor + es, 70 * es, 72 * es, 35 * es, 64 * es, e => e.em(0, 0, 0, es, q => {
    const pd = cor === 9, c = pd ? pedQ : [trollP, mat('#2a1f3c #46335c #6c4f86 #9670ac #c39bd0 #eccdf0', T.grao), mat('#1b2c40 #2b4a5e #43707c #659a98 #95c3b0 #d0ecd0', T.grao)][cor % 3], r = pd ? pedQ : [MT.vermelho, MT.ouro, MT.azul, MT.roxo][k % 4], cab = pd ? pedQ : [LAR, branco, MT.escura][(k + cor) % 3], u = v ? -14 : 0;
    for (const s of [-1, 1]) { q.esf(s * 8, -3, 8, 5, c, { z: 5 }); q.cap(s * 15, -20, 4, s * 23, -20 + (s > 0 ? u : -14 - u), 4, c, { z: 4 }); q.pol([[s * 13, -38], [s * 31, -44 + u * .2], [s * 14, -28]], c, { z: 3, bis: 2 }); }
    q.esf(0, -14, 16, 14, r, { p: 11 }); q.esf(0, -33, 18, 14, c, { p: 13, z: 4 }); for (let i = 0; i < 4; i++) q.cap((i - 1.5) * 5, -43, 3.5, (i - 1.5) * 9, -56 - h2(i, k) * 6, 1, cab, { z: 8 }); q.esf(0, -29, 5, 6.5, pd ? pedQ : nariz, { z: 19, p: 5 });
    for (const s of [-1, 1]) q.olho(s * 8, -35, 3, { z: 19, fecha: pd }); if (v) q.esf(0, -21, 5, 3, pd ? pedA : MT.vermelho, { z: 16, p: 1, b: -.2 }); else q.lin([[-5, -22], [0, -20], [5, -22]], 1, K.PRETO, { z: 18 });
  }));

  // ---------- o rei da montanha ----------
  const REI = {
    vivo: { pele: trollP, manto: mat('#2c0f24 #541a33 #862a3b #b94a42 #e47e55 #ffc08a', T.pano), barba: mat('#4c4a5c #7d7a88 #aeaab0 #d9d5cf #fbf7e8', T.pelo), ouro: MT.ouro, olho: OL, gema: gl('#a11b4c #ff4a78 #ffb0c0 #ffffff') },
    mina: { pele: mat('#0d2530 #17424a #286a62 #47957a #7cc096 #c4ecb8', T.grao), manto: mat('#141238 #24205c #3c3686 #5f58ae #9a8ed4', T.pano), barba: mat('#1f4a5a #3a7a84 #6cb0ac #aee0d0 #effff0', T.pelo), ouro: MT.ouro, olho: gl('#ff5a2a #ffb43a #fff0a0 #ffffff'), gema: gl('#1c8a9a #40e0d8 #b8fff0 #ffffff') },
    monte: { pele: mat('#0c1830 #15283f #213d50 #34586a #547c86 #86aaa4', T.pedra), manto: mat('#0c1830 #15283f #213d50 #34586a #547c86 #86aaa4', T.pedra), barba: mat('#0c2a2c #144238 #216046 #3a8256 #6cac6c', T.folha), ouro: mat('#15283f #2a4a5a #4a7480 #80a8a4 #c0dccc', T.pedra), olho: OL, gema: gl('#1c8a7a #48d8a8 #c0ffe0 #ffffff') },
    pedra: { pele: pedQ, manto: pedQ, barba: mat('#2b2430 #4a4440 #6a6a50 #909464 #bcc084', T.folha), ouro: mat('#4a2f40 #7c5a56 #ad8a74 #dcbd90 #fff0c0', T.pedra), olho: pedA, gema: gl('#c0506a #ff90a0 #ffd8d0 #ffffff') }
  };
  const rei = (tipo, v, ab, bo) => peca('tkRei' + tipo + v + ab + bo, 260, 176, 130, 160, e0 => e0.em(0, 0, 0, .76, e => {
    const c = REI[tipo], monte = tipo === 'monte', ped = tipo === 'pedra', y = v;
    // ombros, gola de pele e manto
    e.esf(0, 10, monte ? 140 : 100, monte ? 62 : 52, c.manto, { p: 24 }); if (!monte) { for (let i = 0; i < 9; i++) { const q = (i - 4) / 4; e.moita(q * 62, -24 + q * q * 20, 15, 10, c.barba, { z: 22, s: i }); } }
    else for (let i = 0; i < 16; i++) { const q = (i - 7.5) / 7.5, x = q * 108, b = -44 + q * q * 48 + h2(i, 4) * 10; if (Math.abs(x) > 40) for (let j = 0; j < 3; j++) e.pol([[x - 7 + j * 1.6, b - j * 6], [x, b - 13 - j * 6], [x + 7 - j * 1.6, b - j * 6]], c.barba, { z: 26 + j, bis: 2 }); }
    e.em(0, -30 + y, 0, 1, q => {
      for (const s of [-1, 1]) { q.pol([[s * 32, -40], [s * 74, -54], [s * 64, -32], [s * 34, -18]], c.pele, { z: 12, bis: 6 }); q.pol([[s * 38, -36], [s * 62, -46], [s * 55, -33], [s * 38, -24]], ped || monte ? c.pele : nariz, { z: 15, b: -.1 }); if (!monte) q.varre(s * 62 - 5, -36, s * 62 + 5, -24, (a, b) => { const d = Math.hypot(a - s * 62, b + 30); return d > 5 || d < 2.8 ? NaN : 3; }, c.ouro, { z: 22 }); }
      q.esf(0, -28, 41, 34, c.pele, { p: 30, z: 6 }); for (const s of [-1, 1]) q.esf(s * 22, -16, 16, 13, c.pele, { z: 20, p: 12, liga: 8 });
      // olhos acesos sob a testa pesada
      for (const s of [-1, 1]) { q.esf(s * 17, -33, 11, 9, K.PRETO, { z: 28, p: 2 }); if (ab) { q.esf(s * 16, -32, 7.5, ab > 1 ? 7 : 4, c.olho, { z: 34, p: 1 }); q.esf(s * 14.5, -31, 2.4, ab > 1 ? 4.5 : 3, K.PRETO, { z: 37, p: 1 }); } else q.esf(s * 17, -33, 11, 8.5, c.pele, { z: 30, p: 4 }); q.cap(s * 5, -38 + (ab > 1 ? 1 : 0), 5, s * 31, -46 - (ab > 1 ? 3 : 0), 4, c.barba, { z: 36 }); }
      q.esf(0, -17, 13, 15, ped || monte ? c.pele : nariz, { z: 36, p: 12 }); q.esf(5, -21, 2.5, 2.5, c.pele, { z: 47, p: 2 });
      for (let i = 0; i < 11; i++) { const z = (i - 5) / 5; q.cap(z * 31, -6 + Math.abs(z) * -10, 8, z * 25 + Math.sin(i) * 3, 28 - Math.abs(z) * 24, 2.5, c.barba, { z: 29 + (i & 1) * 3 }); }
      if (bo) q.esf(0, 3, 14, 2 + bo * 4, mat('#1a0a16 #3a1022 #701c30'), { z: 42, p: 1 }); for (const s of [-1, 1]) { q.cap(s * 2, -4, 5, s * 25, 1 - bo, 2.5, c.barba, { z: 43 }); q.pol([[s * 15, 4], [s * 9, 4], [s * 12.5, -9]], ped ? pedQ : MT.vela, { z: 50, bis: 2 }); }
      // coroa de pontas e cristais
      q.varre(-37, -66, 37, -52, (a, b) => { const d = a / 37, t = -62 + d * d * 6; return b < t || b > t + 9 ? NaN : Math.sqrt(1 - d * d) * 24; }, c.ouro, { z: 12 });
      for (const [x, h] of [[-32, 15], [-17, 20], [0, 28], [17, 20], [32, 15]]) { const b = -59 + (x / 37) ** 2 * 6; q.pol([[x - 7, b], [x - 1.5, b - h], [x + 1.5, b - h], [x + 7, b]], c.ouro, { z: 27 - Math.abs(x) * .4, bis: 2 }); q.esf(x, b - h, 3, 3, c.gema, { z: 34, p: 1 }); q.esf(x, b + 2, 3, 2.6, c.gema, { z: 40 - Math.abs(x) * .3, p: 1 }); }
      if (ped) for (const l of [[[-34, -40], [-26, -26], [-30, -14], [-22, -2]], [[8, -58], [14, -46], [10, -40]], [[30, -30], [24, -20], [30, -8]]]) q.lin(l, 1, K.PRETO, { z: 48 });
    }, 4);
    if (ped) { for (let i = 0; i < 9; i++) e.moita((h2(i, 8) - .5) * 150, -12 + h2(i, 9) * 18, 11, 6, c.barba, { z: 36, s: i }); }
  }));
  const maoRei = (v, tipo) => peca('tkMao' + tipo + v, 76, 70, 38, 50, e => { const c = REI[tipo]; e.cap(0, 14, 15, 0, -4, 16, c.pele, { z: 2 }); e.cil(-18, 8, 36, 9, c.ouro, { z: 12, ach: .6 }); for (let i = 0; i < 4; i++) { const x = -18 + i * 12, d = v ? 8 : 0; e.cap(x * .8, -8, 6.5, x * 1.15, -26 + d + Math.abs(i - 1.5) * 3, 5.5, c.pele, { z: 8, z2: 8 + d }); e.pol([[x * 1.15 - 4, -29 + d], [x * 1.15 + 4, -29 + d], [x * 1.25, -39 + d]], MT.vela, { z: 14 + d, bis: 1 }); } e.cap(-14, 2, 7, -29, -8, 5.5, c.pele, { z: 10 }); });

  // ---------- peças dos lugares ----------
  const ABE = mat('#0a1c2a #0f3036 #174a42 #246a4c #4a9058 #94c07a', T.folha);
  const abeto = (k, es) => peca('tkAbe' + k + es, 110 * es, 220 * es, 55 * es, 210 * es, e => e.em(0, 0, 0, es, q => { q.cil(-7, -44, 14, 48, MT.escuraV); for (let i = 0; i < 6; i++) { const y = -24 - i * 29, l = 48 - i * 7.2; q.varre(-l - 3, y - 44, l + 3, y + 7, (a, b) => { const u = (b - y + 44) / 44, w = l * u ** .8, f = y + Math.sin(a * .55 + k + i) * 3 - Math.abs(a) * (es < .5 ? .7 : .34); return u <= 0 || Math.abs(a) > w || b > f ? NaN : 15 - Math.abs(a) * .22 + u * 7; }, ABE, { z: 12 - i }); } }));
  const CRI = [['#3c1260 #7226a0 #b04ad8 #e68cf8 #ffd2ff #ffffff', '#c860ff'], ['#122a78 #1f58b8 #3a9ae8 #84d8fa #d4f8ff #ffffff', '#46b4ff'], ['#701048 #b02474 #ec4c9c #ff94c4 #ffdcec #ffffff', '#ff5ab0']];
  const cristal = (k, cor, es, on) => peca('tkCri' + k + cor + es + on, 110 * es, 130 * es, 55 * es, 118 * es, e => e.em(0, 0, 0, es, q => { const m = mat(CRI[cor][0], T.liso, { g: on ? .62 : .48 }); for (let i = 0; i < 7; i++) { const a = (i - 3) * .24 + (h2(i, k) - .5) * .15, h = 52 + h2(k, i) * 48 - Math.abs(i - 3) * 9, w = 7 + h2(i, k + 3) * 5; q.em((i - 3) * 6, 0, a, 1, c => { for (const [x0, x1, b] of [[-w, -w * .2, .2], [-w * .2, w * .5, -.02], [w * .5, w, -.26]]) c.pol([[x0, 2], [x0, -h + w * (x0 < 0 ? 1.3 : .8)], [(x0 + x1) / 2 * .3, -h - w], [x1, -h + w * (x1 < 0 ? 1.1 : 1.1)], [x1, 2]], m, { z: 10 - Math.abs(i - 3) * 2, b }); }); } q.rocha(0, 2, 34, 9, mat('#1c1030 #34204e #543874 #7c5a9c', T.pedra), { z: 22, s: k }); }));
  const COG = [['#0e4a66 #147a92 #28b4bc #6ae6d4 #c8fff0', '#38e0d0'], ['#4a1a72 #7c34a8 #b45cd8 #e69af4 #ffdcff', '#c070ff'], ['#176038 #249a52 #58d074 #a8f498 #eaffd0', '#70f090']];
  const cogu = (k, es, on) => peca('tkCog' + k + es + on, 140 * es, 190 * es, 70 * es, 178 * es, e => e.em(0, 0, 0, es, q => { const c = COG[k % 3][0], pinta1 = mat(c, T.liso, { g: on ? .95 : .8 }), capa = mat(c, T.grao), ta = mat('#1c3a54 #346480 #62a0a8 #a8d8c8 #f0fff0', T.madeiraV), h = 112; q.varre(-22, -h, 22, 2, (x, y) => { const r = 10 + Math.max(0, y + 26) * .3 + Math.sin(y * .05 + k) * 1.5, d = (x - Math.sin(y * .03 + k) * 6) / r; return Math.abs(d) > 1 ? NaN : Math.sqrt(1 - d * d) * r; }, ta); q.varre(-56, -h - 14, 56, -h + 14, (x, y) => { const d = (x / 54) ** 2 + ((y + h) / 11) ** 2; return d > 1 ? NaN : 4; }, { r: rampa(c), g: on ? .8 : .55, t: x => (Math.abs(x | 0) % 6 < 2 ? -.2 : 0) }, { z: 8 }); q.varre(-60, -h - 50, 60, -h + 4, (x, y) => { const d = 1 - (x / 60) ** 2 - ((y + h - 2) / 50) ** 2; return d < 0 || y > -h + 3 - x * x * .002 ? NaN : Math.sqrt(d) * 34; }, (x, y) => [[-34, -124, 7], [-12, -144, 9], [16, -128, 8], [38, -126, 6], [2, -116, 5]].some(([a, b, r]) => Math.hypot(x - a, (y - b) * 1.2) < r) ? pinta1 : capa, { z: 12 }); q.cil(-15, -74, 30, 7, ta, { z: 14, ach: .5 }); }));
  const madG = mat('#22101c #42202a #6c3830 #985a3a #c48648 #ecbc68', T.madeiraV);
  // coluna entalhada, com nós e cabeça de troll no capitel
  const coluna = peca('tkCol', 90, 260, 45, 246, e => { e.cil(-19, -186, 38, 190, madG, { ach: .7 }); for (const y of [-172, -120, -68, -16]) { e.cil(-23, y, 46, 7, MT.ouro, { ach: .6, z: 3 }); } for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const y = -152 + i * 52; e.lin([[s * -11, y - 10], [s * 9, y + 2], [s * 9, y + 14], [s * -11, y + 24]], 2.6, MT.ouro, { z: s > 0 ? 15 : 13 }); } e.cai(-28, -198, 56, 14, madG, { p: 18, bis: 3 }); e.esf(0, -208, 24, 18, madG, { z: 8, p: 14 }); for (const s of [-1, 1]) { e.esf(s * 9, -212, 4, 4, OL, { z: 24, p: 1 }); e.pol([[s * 18, -214], [s * 40, -226], [s * 20, -202]], madG, { z: 10, bis: 2 }); } e.esf(0, -204, 6, 8, madG, { z: 24 }); e.cai(-26, -4, 52, 10, madG, { p: 18, bis: 3 }); });
  const estandarte = v => peca('tkEst' + v, 56, 120, 28, 8, e => { e.cih(-25, -3, 50, 6, MT.ouro, { z: 4 }); e.varre(-20, 0, 20, 100, (x, y) => { const o = Math.sin(y * .06 - v * 1.57) * 3 * y / 100, f = 96 - Math.abs(Math.abs(x - o) - 10) * 1.2; return Math.abs(x - o) > 19 || y > f ? NaN : 6 + Math.sin(x * .35 + v) * 1.6; }, (x, y) => Math.abs(x) > 15 || y < 5 ? MT.ouro : REI.vivo.manto); e.pol([[-11, 52], [-12, 32], [-6, 42], [0, 28], [6, 42], [12, 32], [11, 52]], MT.ouro, { z: 12, bis: 1 }); e.cai(-11, 54, 22, 4, MT.ouro, { z: 12 }); });
  const vagao = (v, k) => peca('tkVag' + v + k, 84, 84, 42, 74, e => { const b = v ? -1 : 0; for (const s of [-1, 1]) { e.esf(s * 16, -6, 7.5, 7.5, MT.ferro, { z: 14, p: 3 }); e.esf(s * 16, -6, 3, 3, MT.ouro, { z: 18, p: 2 }); } e.varre(-30, -34 + b, 30, -8 + b, (x, y) => Math.abs(x) > 29 - (y + 34) * .3 ? NaN : 12, MT.tabuas, { z: 2 }); e.cih(-31, -37 + b, 62, 6, MT.ferro, { z: 14 }); for (const x of [-20, 18]) e.cai(x, -34 + b, 4, 25, MT.ferro, { z: 15, bis: 1 }); for (let i = 0; i < 4; i++) { e.esf(-19 + i * 13, -38 + b, 7, 6, [MT.ouro, MT.roxo, MT.ouro, MT.azul][(i + k) % 4], { z: 2 }); } });
  const igreja = v => peca('tkIgr' + v, 120, 170, 60, 160, e => { const te = mat('#2a1420 #4a2430 #74383a #a45a48 #d68c60', T.telha), pa = mat('#301a20 #56302c #84503a #b67c4c #e4b06a', T.tabuasV); e.cai(-34, -44, 68, 48, pa, { p: 8 }); e.pol([[-44, -40], [0, -84], [44, -40]], te, { z: 12, f: (x, y) => y * .2 + 12, bis: 1 }); e.cai(-19, -92, 38, 34, pa, { p: 14, z: 6 }); e.cai(-12, -88, 24, 22, K.PRETO, { z: 22, bis: 0 }); e.em(0, -88, (v - 1) * .28, 1, q => { q.esf(0, 10, 7, 8, MT.ouro, { z: 26, p: 5 }); q.cai(-9, 13, 18, 4, MT.ouro, { z: 27, r: 2 }); q.esf(0, 19, 2.5, 2.5, MT.ferro, { z: 28 }); }); e.pol([[-27, -90], [0, -138], [27, -90]], te, { z: 24, f: (x, y) => y * .1 + 12, bis: 1 }); e.cai(-1.2, -152, 2.5, 16, MT.ouro, { z: 24 }); e.esf(0, -153, 3, 3, MT.ouro, { z: 26 }); for (const s of [-1, 1]) { e.cap(s * 44, -40, 2, s * 53, -50, 1.6, pa, { z: 22 }); e.cai(s * 22 - 4, -34, 8, 13, MT.janela, { z: 18, r: 3, bis: 0 }); } e.cai(-8, -24, 16, 27, MT.escuraV, { z: 20, r: 6 }); });
  const cabana = k => peca('tkCab' + k, 80, 76, 40, 66, e => { const pa = [mat('#4a1620 #84242a #bc4034 #e46c48 #ffa870', T.tabuas), mat('#6a4a2a #a87a3a #dcae54 #f8d880 #fff4c0', T.tabuas)][k % 2]; e.cai(-24, -28, 48, 30, pa, { p: 7 }); e.pol([[-32, -26], [0, -54], [32, -26]], MT.musgo, { z: 10, f: (x, y) => y * .2 + 10, bis: 1 }); e.cap(-32, -26, 2, 0, -54, 2, MT.branco, { z: 18 }); e.cap(0, -54, 2, 32, -26, 2, MT.branco, { z: 18 }); for (const x of [-18, 8]) { e.cai(x, -22, 11, 11, MT.branco, { z: 9 }); e.cai(x + 2, -20, 7, 7, MT.janela, { z: 12, bis: 0 }); } e.cai(-4, -18, 9, 19, MT.branco, { z: 9 }); });
  const ave = (v, m, c) => peca('tkAve' + v + c, 44, 30, 22, 16, e => { const a = [-9, -4, 3, 7, 3, -4][v]; for (const s of [-1, 1]) { e.cap(0, 0, 2.6, s * 10, a * .7, 2.4, m); e.cap(s * 10, a * .7, 2.4, s * 18, a, 1, m); } e.esf(0, 1, 4, 4.5, m, { z: 3 }); if (c === 'm') for (const s of [-1, 1]) { e.pol([[s * 1, -2], [s * 4, -8], [s * 5, -1]], m, { z: 5 }); e.esf(s * 1.8, 0, 1, 1, OL, { z: 10, p: 1 }); } });
  const MOR = mat('#1c1234 #34205a #583a88 #8a66b8 #c4a0e4'), GAI = mat('#6a5a7a #a894a0 #e0d0c4 #fffaf0 #ffffff');
  const pano = (r, y0, h, s, o = {}) => pinta(W, h, (x, y) => { const d = Math.abs(x - CX) / 180; return tom(rampa(r), clamp((o.l ?? .36) + (fbm(x * (o.ex ?? .045) + s, y * (o.ey ?? .045) + s * 2, 4) - .5) * (o.c ?? 1) + y / h * (o.desce ?? .1) + (o.meio ?? 0) * (1 - d), 0, .99), x, y, .8); });
  const teto = (chave, m, lista) => peca('tkTeto' + chave, W, 120, 0, 0, e => lista.forEach(([x, l, w], i) => e.varre(x - w, 0, x + w, l, (a, b) => { const q = w * (1 - b / l) ** .7, d = Math.abs(a - x); return d > q ? NaN : (q - d) * .8 + Math.floor(fbm(a * .1 + i, b * .07, 3) * 7); }, m)));
  const par = (g, c, x, y, d = 0) => { poe(g, c, x, y); poe(g, c, W - x + d, y, 1); };
  const olhinhos = (g, t, lista) => lista.forEach(([x, y], i) => { const f = (t * .7 + h2(i, 44) * 5) % 3.4; if (f < .18) return; g.fillStyle = i % 3 ? '#ffd24a' : '#ff9a4a'; const d = Math.round(Math.sin(t * .9 + i) * 1.4); for (const s of [0, 7]) { g.fillRect(x + s, y, 4, 4); } g.fillStyle = '#140c20'; for (const s of [0, 7]) g.fillRect(x + s + 1 + (d > 0 ? 1 : 0), y + 1, 2, 2); });
  const tremor = s => Math.round(Math.sin(s.t * 46) * s.grave * 1.6);
  // cristais, vaga-lumes e chamas marcam o som dos dois lados
  const acesoK = (s, k) => ((s.n + k) % 2 ? s.bat : s.agudo) > .45 ? 1 : 0;

  const PED = ['#101a2a #1c2c3e #2e4454 #48626a #6c8a84 #9ab4a0 #d0dcc0', '#1a1030 #2c1c4a #46306c #664a90 #8e6cb4 #bc9ad8 #ecd4fa', '#20121c #3c2228 #5e3a34 #875a42 #b28454 #dcb474 #fbe2a8', '#0a1a2c #122e42 #1e4a5a #326c70 #58948a #94c4a8 #d8f4d0', '#2c1c34 #4a3048 #704c5c #9a7070 #c69c84 #ecca9e #fff0cc'][N], pm = mat(PED, T.pedra);
  const BRI = ['#48d8a8', '#d070ff', '#ffb040', '#40e0d0', '#ffb070'][N];
  const NEV = ['#2f6a78', '#8a4ab8', '#c9743a', '#2a8a8c', '#ffc08a'][N];

  // ---------- cenas ----------
  const TOPO = [
    g => { // floresta ao luar
      g.drawImage(K.ceu(W, 150, rampa('#071226 #0b1f3c #103454 #185468 #2c8078 #6cb48c'), { nuvem: .2, s: 2, pot: 1.2 }), 0, 0); g.drawImage(K.serra(W, 70, rampa('#10263e #1a3a52 #2a5668 #4a7c80 #a8ccc0'), 23, { min: .15, neve: 1, nevoa: .2 }), 0, 60);
      g.drawImage(pano('#0a1a2a #10303a #1a4a46 #2c684e #548a5c', 0, 212, 3, { l: .3, desce: -.1 }), 0, 124);
      for (let i = 0; i < 14; i++) { const x = i * 29 - 10; if (Math.abs(x - CX) > 74) poe(g, abeto(i % 3, .35), x, 136 + (i % 3) * 4); }
    },
    g => { // gruta de cristais
      g.drawImage(pano('#120a26 #20123e #351e5e #533084 #7a4aac #a874cc', 0, 336, 7, { l: .26, c: 1.1, meio: .22, desce: .05 }), 0, 0);
      luz(g, CX, 96, 90, '#a050ff', .6); g.drawImage(teto('g1', mat('#150c2a #281846 #432a6a #664494 #9268bc', T.pedra), [[6, 96, 22], [44, 70, 18], [78, 104, 14], [112, 52, 16], [250, 58, 16], [284, 108, 15], [320, 74, 19], [354, 100, 22]]), 0, 0);
    },
    g => { // salão do rei
      g.drawImage(pinta(W, 336, (x, y) => { const d = Math.abs(x - CX) / 180, l = .3 + .3 * (1 - d) * (y < 150 ? 1 : .6) + T.tijolo(x, y) * .55 - (y < 40 ? (40 - y) * .006 : 0); return tom(rampa('#190d1c #301724 #50282c #7c4234 #ac6a42 #d89c5c'), clamp(l, 0, .99), x, y, .8); }), 0, 0);
      for (const s of [-1, 1]) { g.save(); g.fillStyle = '#2a1420'; for (const x of [CX + s * 92]) { g.beginPath(); g.moveTo(x - 13, 128); g.lineTo(x - 13, 92); g.arc(x, 92, 13, Math.PI, 0); g.lineTo(x + 13, 128); g.fill(); } g.restore(); luz(g, CX + s * 92, 108, 24, '#ff9a3a', .8); }
      poe(g, peca('tkTrono', 210, 140, 105, 132, e => { for (const s of [-1, 1]) { e.cil(s * 74 - 9, -118, 18, 124, madG, { z: 4 }); e.esf(s * 74, -122, 11, 11, MT.ouro, { z: 8 }); for (const y of [-96, -60, -24]) e.cil(s * 74 - 11, y, 22, 6, MT.ouro, { z: 7 }); } e.cai(-68, -112, 136, 116, REI.vivo.manto, { p: 3 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) e.esf(-54 + i * 27 + (j & 1) * 9 - 4, -98 + j * 26, 2.4, 2.4, MT.ouro, { z: 5 }); }), CX, 130);
    },
    g => { // caverna dos cogumelos
      g.drawImage(pano('#06121f #0b2434 #123e4c #1e6062 #38887a #70b898', 0, 336, 12, { l: .28, c: 1, meio: .2 }), 0, 0); luz(g, CX, 100, 96, '#20b0a8', .55);
      g.drawImage(teto('g3', mat('#081a28 #10303e #1c4e58 #30746e #5c9e88', T.pedra), [[16, 60, 24], [66, 82, 16], [104, 40, 20], [262, 46, 18], [300, 86, 17], [346, 56, 24]]), 0, 0);
      for (const [k, x, y] of [[0, 104, 138], [1, 256, 136], [2, 128, 132], [0, 236, 133]]) poe(g, cogu(k, .35, 0), x, y);
    },
    g => { // nascer do sol no fiorde
      g.drawImage(K.ceu(W, 150, rampa('#6a5aa8 #9a70b4 #d488ac #f8a494 #ffc484 #ffe49a #fff8d0'), { sol: [CX, 100, 150, .3], nuvem: .22, pot: .8 }), 0, 0); luz(g, CX, 84, 110, '#ffdc80', .8);
      g.drawImage(K.serra(W, 62, rampa('#8a6aa0 #b886a8 #e4a8a4 #ffd4a8 #fff4dc'), 31, { min: .15, neve: 1, nevoa: .4 }), 0, 66);
      g.drawImage(pano('#4a5a4a #6a7e4c #94a454 #c4c468 #ecdf92', 0, 212, 5, { l: .42, c: .8, desce: -.05 }), 0, 126); g.drawImage(K.serra(W, 34, rampa('#4a5a4a #6a7e4c #94a454 #c4c468'), 14, { min: .25, esc: .015 }), 0, 100);
    }
  ][N];

  return montaFinger(K, 'mountain-king' + N, {
    nome: ['MOONLIT GATE', 'CRYSTAL CAVE', "KING'S HALL", 'TROLL CHASE!', 'SUNRISE!'][N], nevoa: NEV, placa: N === 2 ? madG : pm,
    onda: [['#d8ffe8', '#48c8a0', '#185468'], ['#ffffff', '#e090ff', '#6a2aa8'], ['#fff4c0', '#ffb040', '#a03a2c'], ['#e8fff4', '#40e0d0', '#1e6062'], ['#ffffff', '#ffdc8a', '#f08a8a']][N],
    piso: {
      r: [PED.replace(/(#\w+) (#\w+)$/, ''), ['#0e2c2c #1a4a3c #2e6c4a #549060', '#3c1a6a #6a34a0 #a464d0 #dcaaf0', '#3a1a1c #6a3424 #986034 #c4924c', '#1c2430 #364454 #5c7078 #8ea4a0', '#3e3c3a #565a40 #747a4c #94945e'][N]].map(r => r.trim()),
      t: (u, v) => {
        if (N === 3) { const k = Math.floor(v * 3), f = v * 3 - k, a = Math.abs(u); if (f < .08) return [0, .06]; if (a > .93 && a < 1.05) return [1, .5 + (a < .97 ? .2 : -.1)]; return [0, .46 + (h2(k, 4) - .5) * .25 + (ruido(u * 5 + k * 9, v * 34, 256, 136) - .5) * .44 + (f < .17 ? .14 : f > .93 ? -.14 : 0)]; }
        const q = K.lajes([5, 4, 3, 0, 5][N], [2, 1.6, 1.5, 0, 2][N], [.06, .05, .04, 0, .06][N])(u, v);
        if (N === 0 || N === 4) { const n = fbm(u * 3 + 9 + N, Math.sin(v * Math.PI / 2) * 2 + 7, 3); return Math.abs(u) * .2 + n > (N ? .83 : .76) ? [1, .3 + ruido(u * 30, v * 32, 256, 128) * .6] : q; }
        if (N === 1) { const n = Math.abs(fbm(u * 2.4 + 5, Math.sin(v * Math.PI / 2) * 1.4 + 4, 3) - .5); return n < .012 ? [1, .55] : n < .03 ? [1, .15] : q; }
        const a = Math.abs(u), w = v * 2 % 1; if (a > .9 && a < .95) return [1, .6]; if (a > .8 && a < .9) { const z = Math.sin(w * TAU) * .03, d = Math.min(Math.abs(a - .85 - z), Math.abs(a - .85 + z)); return d < .012 ? [1, .7] : [0, .2]; } return q;
      }
    },
    parede: N === 3
      ? { h: .31, larg: .12, topo: 0, r: [PED, '#1c2430 #42525e #76888a #b8c8be'], t: (u, v) => { const f = (u * 2) % 1; if (f < .12 || f > .88) return [0, .5 + T.madeiraV(f * 60, v * 50)]; if (v < .14) return [0, .7]; if (v > .42 && v < .56) return [0, .5 + T.madeira(u * 60, v * 40)]; if (v > .9) return [1, .5]; const d = Math.abs((f - .12) / .76 - v); return d < .07 ? [0, .38] : null; } }
      : { h: .34, larg: .15, topo: 0, r: [PED, ['#0c2a2c #1a5040 #348058 #70b470', '#3c1a6a #8a44c8 #d890ff #ffe0ff', '#5a2a20 #a8642c #e8ac48 #ffe49a', '', '#4c5440 #7c8450 #b0b268 #e4dc98'][N]], t: N === 2
          ? K.murado((u, v, f) => { const a = Math.abs(v - .55) * 2.2 + Math.abs(f - .5) * 1.6, z = Math.abs(a - .55); return v > .3 && v < .82 && (z < .08 || a < .16) ? [1, .62 - v * .2] : null; })
          : N === 1 ? (u, v) => { const k = Math.floor(u * 3), f = u * 3 - k, hh = .2 + h2(k, 5) * .35; return v > hh * .5 && v < .9 && Math.abs(f - .5) < (v - hh * .5) * .5 && h2(k, 6) > .35 ? [1, .8 - Math.abs(f - .35) * 1.2 - v * .2] : K.murado()(u, v); }
            : (u, v) => { const n = ruido(u * 5, 3, 20) * .9 + ruido(u * 14, v * 5, 56) * .35; return v < n * .7 - .06 ? [1, .3 + ruido(u * 26, v * 16, 104) * .6 - v * .2] : K.murado()(u, v); } },
    poste: [
      { w: 50, h: 120, fora: 10, luz: 62, raio: 42, cor: '#ffc860', f: (e, a) => { for (const [y, w] of [[0, 15], [-12, 13], [-23, 11], [-33, 9]]) e.rocha(0, y - 4, w, 9, pm, { s: w, z: (15 - w) }); e.cai(-7, -72, 14, 22, MT.ferro, { z: 5, r: 2 }); e.cai(-5, -69, 10, 16, { ...MT.janela, g: a ? .95 : .6 }, { z: 9, bis: 0 }); e.cai(-.7, -69, 1.4, 16, MT.ferro, { z: 11, bis: 0 }); e.pol([[-10, -71], [0, -81], [10, -71]], MT.ferro, { z: 9 }); } },
      { w: 60, h: 130, fora: 10, luz: 60, raio: 46, cor: '#d070ff', f: (e, a) => { e.rocha(0, -6, 17, 13, pm, { s: 4 }); const m = mat(CRI[0][0], T.liso, { g: a ? .85 : .55 }); for (const [x, h, w, r] of [[-9, 46, 6, -.3], [9, 52, 6, .28], [0, 82, 8, 0]]) e.em(x, -10, r, 1, q => { q.pol([[-w, 4], [-w, -h + w], [0, -h - w], [0, 4]], m, { z: 8, b: .15 }); q.pol([[0, 4], [0, -h - w], [w, -h + w], [w, 4]], m, { z: 8, b: -.15 }); }); } },
      { w: 54, h: 140, fora: 10, chama: 68, ck: 1.5, f: e => { e.cil(-8, -52, 16, 56, madG); for (const y of [-46, -28, -8]) e.cil(-10, y, 20, 5, MT.ouro, { z: 3 }); e.varre(-16, -70, 16, -50, (x, y) => Math.abs(x) > 16 - (y + 70) * .5 ? NaN : 14 - Math.abs(x) * .5, MT.ouro, { z: 2 }); for (const s of [-1, 1]) e.cap(s * 14, -64, 3, s * 20, -76, 1, MT.vela, { z: 6 }); } },
      { w: 60, h: 130, fora: 9, luz: 66, raio: 46, cor: '#40e0d0', f: (e, a) => { e.cap(0, 0, 7, 0, -58, 5, mat('#1c3a54 #346480 #62a0a8 #a8d8c8 #f0fff0', T.madeiraV)); const m = mat(COG[0][0], T.liso, { g: a ? .88 : .6 }); e.varre(-24, -82, 24, -52, (x, y) => { const d = 1 - (x / 23) ** 2 - ((y + 54) / 26) ** 2; return d < 0 || y > -54 + x * x * .01 ? NaN : Math.sqrt(d) * 16; }, { ...m, t: (x, y) => .1 - (y + 68) * .012 - Math.abs(x + 5) * .012 }, { z: 6 }); for (const [x, y, r] of [[-9, -66, 4], [6, -72, 4], [13, -60, 3]]) e.esf(x, y, r, r, MT.branco, { z: 22, p: 1 }); } },
      { w: 50, h: 120, fora: 10, luz: 74, raio: 40, cor: '#ffd080', f: (e, a) => { e.cil(-6, -62, 12, 66, MT.madeiraV); e.cai(-9, -66, 18, 6, MT.madeira, { z: 5 }); e.moita(0, -2, 15, 7, MT.musgo, { z: 9 }); for (const [x, y, m] of [[-7, -6, MT.rosa], [6, -4, MT.branco], [0, -9, MT.ouro]]) e.esf(x, y, 2.6, 2.6, m, { z: 24 }); e.esf(0, -76, 11, 10, a ? gl('#ffb43a #ffe07a #fff8c8 #ffffff') : MT.ouro, { z: 3 }); e.cai(-11, -72, 22, 5, MT.ouro, { z: 10, r: 2 }); e.esf(0, -65, 3, 3, MT.ferro, { z: 11 }); } }
    ][N],
    arco: {
      r: PED, lado: 150, alt: 66, fim: 196, cone: .4,
      t: (x, y) => { if (N === 2 || N === 3) return (y < 17 ? T.tabuas(x, y + 3) : T.tabuasV(x + 2, y)) * .9; return T.pedra(x, y) * 1.2 + (ruido(x * .06 + 4, y * .05) > .64 ? T.folha(x, y) * .6 : 0); },
      pecas: e => {
        // runas acesas nos pilares e uma coroa na viga
        const r = gl(['#1c8a7a #48d8a8 #c0ffe0', '#8a34c0 #d878ff #ffe0ff', '#c87820 #ffc040 #fff0a0', '#1c8a9a #40e0d8 #c8fff0', '#e0704a #ffb070 #fff0c8'][N]), R = [[[0, 0, 0, 14], [0, 0, 5, 4], [0, 6, 5, 9]], [[-4, 0, 4, 14], [4, 0, -4, 14]], [[0, 0, 0, 14], [0, 3, -5, 8], [0, 3, 5, 8]], [[-4, 0, -4, 14], [4, 0, 4, 14], [-4, 4, 4, 10]]];
        for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const [a, b, c, d] of R[(i + (s > 0 ? 2 : 0)) % 4]) e.cap(CX + s * 170 + a, 76 + i * 30 + b, 1.2, CX + s * 170 + c, 76 + i * 30 + d, 1.2, r, { z: 4 });
        for (const x of [60, 110, 250, 300]) e.esf(x, 8, 4.5, 4.5, N === 1 ? MT.roxo : MT.ouro, { z: 2, p: 3 });
        if (N === 0 || N === 4) for (let i = 0; i < 18; i++) { const s = i & 1 ? 1 : -1; e.moita(CX + s * (168 - h2(i, 2) * 26 * (i < 8 ? 2.6 : .4)), i < 8 ? 18 + h2(i, 4) * 8 : 34 + h2(i, 5) * 160, 12, 7, N ? MT.musgo : ABE, { z: 5, s: i }); }
        if (N === 1) for (let i = 0; i < 10; i++) { const x = CX + (i & 1 ? 1 : -1) * (118 + (i >> 1) * 13 + h2(i, 6) * 5), l = 10 + h2(i, 3) * 22, w = 5 + h2(i, 7) * 4, m = mat(CRI[i % 5 === 2 ? 1 : 0][0], T.liso, { g: .55 }); e.pol([[x - w, 12], [x, 12], [x, 14 + l]], m, { z: 3, b: .18 }); e.pol([[x, 12], [x + w, 12], [x, 14 + l]], m, { z: 3, b: -.2 }); }
        if (N === 3) for (let i = 0; i < 6; i++) { const x = CX + (i & 1 ? 1 : -1) * (154 + (i % 3) * 7), y = 48 + i * 24; e.cap(x, y + 8, 2, x, y, 2, MT.vela, { z: 6 }); e.esf(x, y, 7, 5, mat(COG[i % 3][0], T.liso, { g: .7 }), { z: 8 }); }
      }
    },
    pulseira: e => { // punho de pele com a coroa do rei
      e.cil(-47, 8, 94, 62, { r: REI.vivo.manto.r, t: T.pano }, { ach: .5 }); for (const y of [40, 48]) e.cil(-48, y, 96, 3, MT.ouro, { ach: .5, z: 1.5 }); for (let i = 0; i < 11; i++) e.moita(-46 + i * 9.2, 7 + (i & 1) * 2, 8.5, 9, branco, { z: 16 - Math.abs(i - 5) * 1.5, s: i });
      e.pol([[-20, 44], [-24, 20], [-12, 30], [0, 13], [12, 30], [24, 20], [20, 44]], MT.ouro, { z: 30, bis: 3 }); e.cai(-21, 42, 42, 8, MT.ouro, { z: 32, r: 2, bis: 2 }); for (const [x, y] of [[-24, 19], [0, 12], [24, 19]]) e.esf(x, y, 3.4, 3.4, MT.ouro, { z: 34 }); for (const x of [-13, 13]) e.esf(x, 46, 2.6, 2.6, MT.azul, { z: 36 }); e.pol([[0, 28], [6, 36], [0, 45], [-6, 36]], gl('#a11b4c #ff4a78 #ffb0c0 #ffffff'), { z: 38, f: (x, y) => -Math.abs(x) * .5 });
    },
    pulsoVivo: (g, x, y, t, s) => { luz(g, x, y + 36, 16 + s.grave * 10, '#ff4a78', .25 + .6 * s.bat); },
    pintaTopo: g => TOPO(g),
    topoVivo(g, t, s) {
      const q = K.est(t, s), ab = s.grave > .45 ? 2 : 1, tr = tremor(s), bo = s.grave > .6 ? 2 : s.grave > .25 ? 1 : 0;
      if (N === 0) {
        K.estrelas(g, t, 70, 0, 84); g.save(); g.globalCompositeOperation = 'lighter';                     // aurora em cortinas
        for (let x = 0; x < W; x += 3) { const y = 34 + Math.sin(x * .018 + t * .5) * 15 + Math.sin(x * .05 - t * .7) * 6, a = .16 + .32 * ruido(x * .05 + t * .6, 3) + s.en * .07; for (let k = 0; k < 6; k++) { g.globalAlpha = a * (1 - k / 6); g.fillStyle = k < 2 ? '#8affb8' : k < 4 ? '#38d0a8' : '#5a6ae0'; g.fillRect(x, Math.round(y - k * 7), 3, 7); } } g.restore();
        luz(g, 60, 50, 54, '#d8f0ff', .6); g.drawImage(K.sprite('tkLua', () => K.esculpe(50, 50, 25, 25, 1, e => { const l = mat('#94a8c8 #c8d8e8 #f0f8f8 #ffffff'); e.esf(0, 0, 20, 20, l, { p: 10 }); for (const [x, y, r] of [[-7, -5, 4], [6, 4, 5], [-3, 9, 3]]) e.esf(x, y, r, r, l, { z: 9, p: 1, b: -.22 }); }, { linha: null, amb: .25 })), 35, 25);
        const dorme = ((s.n + s.fase) % 16), a = s.grave > .6 || dorme > 12 ? 2 : dorme > 10 ? 1 : 0;       // a montanha abre os olhos
        poe(g, rei('monte', Math.round(Math.sin(t * 1.3) * 1.4), a, 0), CX, 152); if (a) for (const x of [-12, 12]) luz(g, CX + x, 104, 18, '#ffc53d', .5 + .4 * s.grave);
        poe(g, abeto(2, .62), 92, 176); poe(g, abeto(1, .62), 270, 174); poe(g, abeto(0, 1), 50, 226); poe(g, abeto(1, 1), 318, 228); poe(g, abeto(2, 1), 4, 262); poe(g, abeto(0, 1), 356, 264);
        olhinhos(g, t, [[38, 150], [84, 152], [308, 152], [262, 148], [14, 204], [336, 206], [60, 186], [292, 188]]);
      }
      if (N === 1) {
        for (const [k, x, y, c, es] of [[1, 104, 140, 1, .5], [2, 258, 138, 0, .5], [3, 66, 166, 2, .7], [4, 298, 164, 1, .7], [5, 22, 222, 0, 1.15], [6, 340, 222, 2, 1.15]]) { const on = acesoK(s, k); poe(g, cristal(k, c, es, on), x, y); luz(g, x, y - 40 * es, 54 * es, CRI[c][1], .25 + (on ? .2 : 0)); }
        // sombra do rei no fundo da gruta: só os olhos
        poe(g, peca('tkBoca', 120, 90, 60, 80, e => { e.varre(-52, -72, 52, 6, (x, y) => { const d = Math.hypot(x / 50, (y + 20) / 50), i = Math.hypot(x / 34, (y + 16) / 36); return d + (fbm(x * .1, y * .1) - .5) * .25 > 1 ? NaN : i < 1 ? 0 : 12; }, (x, y) => Math.hypot(x / 34, (y + 16) / 36) < 1 ? K.PRETO : pm); }), CX, 128); for (const x of [-11, 11]) { luz(g, CX + x, 100, 16 + s.grave * 10, '#ffb030', .4 + .5 * s.grave); g.fillStyle = '#ffd24a'; const h = s.grave > .4 ? 6 : 3; g.fillRect(CX + x - 5, 100 - h / 2, 10, h); g.fillStyle = '#140c20'; g.fillRect(CX + x - 1 + Math.round(Math.sin(t) * 2), 100 - h / 2, 2, h); }
        for (let k = 0; k < 6; k++) poe(g, ave((Math.floor(t * 11) + k * 2) % 6, MOR, 'm'), ((h2(k, 65) * W + t * (24 + k * 6)) % (W + 40)) - 20, 72 + k * 8 + Math.sin(t * 2 + k * 2) * 9);
        for (const [x, d] of [[78, 0], [284, 1.1], [44, .6], [320, 1.7]]) { const f = (t * .8 + d) % 1.6; g.fillStyle = '#d8c0ff'; if (f < 1) g.fillRect(x, Math.round(72 + 110 * f * f), 1, 4); }
      }
      if (N === 2) {
        poe(g, rei('vivo', Math.round(-s.bat * 3) , ab, bo), CX, 150 + tr); for (const x of [-1, 1]) { const v = (s.n & 1) === (x > 0 ? 1 : 0); poe(g, maoRei(1, 'vivo'), CX + x * 74, 132 - (v ? Math.round(s.bat * 16) : 0), x < 0); }
        for (const x of [-12, 12]) luz(g, CX + x, 102, 14 + s.grave * 8, '#ffc53d', .4 + .4 * s.grave);
        for (const [i, x, y] of [[0, 102, 140], [1, 78, 142], [2, 54, 140], [3, 86, 168], [4, 56, 172]]) for (const d of [0, 1]) { const k = i + d * 5, sobe = (s.n + k) & 1; poe(g, tro(k, sobe, k % 3, i < 3 ? .5 : .75), d ? W - x : x, y - (sobe ? Math.round(s.bat * 7) : 0), d); }
        par(g, coluna, 24, 262); for (const [x, d] of [[62, 0], [298, 2]]) poe(g, estandarte((Math.floor(t * 5) + d) % 4), x, 20);
        for (const [x, d] of [[104, 0], [256, 1]]) { const a = Math.sin(t * 1.4 + d) * 5; g.fillStyle = '#c9822e'; for (let y = 0; y < 74; y += 3) g.fillRect(Math.round(x + a * y / 74), y, 1, 2); poe(g, peca('tkLus', 46, 26, 23, 12, e => { e.varre(-20, -6, 20, 6, (x2, y) => { const q2 = Math.hypot(x2 / 20, y / 6); return q2 > 1 || q2 < .7 ? NaN : 4; }, MT.ouro); for (const x2 of [-17, 0, 17]) e.cil(x2 - 2, -8, 4, 9, MT.vela, { z: 6 }); }), x + a, 80); for (const z of [-17, 0, 17]) K.chama(g, x + a + z, 74, .3, t + z); }
      }
      if (N === 3) {
        poe(g, rei('mina', Math.round(Math.sin(t * 5) * 2), ab, bo), CX + Math.round(Math.sin(t * 2.4) * 7), 150 + tr - Math.round(s.bat * 4)); for (const x of [-1, 1]) poe(g, maoRei((s.n + (x > 0 ? 1 : 0)) & 1, 'mina'), CX + x * (76 + Math.sin(t * 2.4 + x) * 5), 104 + Math.round(Math.sin(t * 4.8 + x * 1.6) * 8), x < 0);
        for (const x of [-12, 12]) luz(g, CX + Math.sin(t * 2.4) * 7 + x, 102, 15 + s.grave * 9, '#ff7a2a', .5 + .4 * s.grave);
        for (const [k, x, y, es] of [[1, 92, 180, .55], [2, 270, 178, .55], [0, 38, 236, 1], [1, 326, 238, 1]]) { const on = acesoK(s, k + (x > CX ? 1 : 0)); poe(g, cogu(k, es, on), x, y); luz(g, x, y - 112 * es, 60 * es, COG[k][1], .25 + (on ? .4 : 0)); }
        for (const d of [0, 1]) { const f = ((t * .42 + d * .5) % 1), x = lerp(-30, 150, f), y = lerp(214, 138, f), es = f < .4 ? 1 : f < .7 ? .75 : .5, X = d ? W - x : x; if (es === 1) { poe(g, tro(d + 5, s.n & 1, d + 1, .75), X, y - 26); poe(g, vagao(Math.floor(t * 12) & 1, d), X, y, d); } else poe(g, tro(d + 5, s.n & 1, d + 1, .5), X, y); }
      }
      if (N === 4) {
        g.save(); g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU + t * .12; g.globalAlpha = .1 + .12 * s.bat; g.fillStyle = '#fff0a0'; g.beginPath(); g.moveTo(CX, 84); g.lineTo(CX + Math.cos(a) * 260, 84 + Math.sin(a) * 260); g.lineTo(CX + Math.cos(a + .14) * 260, 84 + Math.sin(a + .14) * 260); g.fill(); } g.restore();
        K.nuvens(g, t, '#c07aa8 #ee9a9c #ffc49a #ffe8b8 #fffbea', [[71, 100, 26, 5], [72, 130, 52, 4], [73, 70, 10, 7], [74, 90, 74, 3]]);
        g.drawImage(K.sprite('tkSol', () => pinta(92, 92, (x, y) => { const d = Math.hypot(x - 45.5, y - 45.5) / 45; return d < 1 ? tom(rampa('#ffd070 #ffe68a #fff6b8 #ffffff'), 1 - d * .8, x, y) : 0; })), CX - 46, 30);
        poe(g, rei('pedra', 0, 0, 0), CX + tr, 152); for (let k = 0; k < 10; k++) { const n = Math.floor(t * 1.1 + h2(k, 31)), f = (t * 1.1 + h2(k, 31)) % 1, x = CX + (h2(k, n & 31) - .5) * 150, z = 2 + (k % 3); g.fillStyle = k & 1 ? '#9a7a72' : '#c4a78d'; g.fillRect(Math.round(x), Math.round(86 + f * f * 56), z, z); }
        poe(g, abeto(1, .35), 100, 142); poe(g, abeto(2, .35), 262, 142); poe(g, tro(1, 1, 9, .5), 92, 156); poe(g, tro(2, 0, 9, .5), 272, 156);
        poe(g, igreja([0, 1, 2, 1][Math.floor((s.n + s.fase) * 2) % 4]), 46, 222); poe(g, cabana(0), 318, 186); poe(g, abeto(0, .62), 350, 216); poe(g, cabana(1), 334, 236);
        if (s.bat > .3) for (const r of [1, 2]) { g.strokeStyle = '#fff4c0'; g.globalAlpha = s.bat * .6; g.lineWidth = 1; g.beginPath(); g.arc(46, 146, r * 12 + (1 - s.bat) * 22, -2.4, -.7); g.stroke(); g.globalAlpha = 1; }
        for (let k = 0; k < 5; k++) poe(g, ave((Math.floor(t * 9) + k * 2) % 6, GAI, 'g'), ((h2(k, 21) * W + t * (16 + k * 4)) % (W + 60)) - 30, 62 + k * 9 + Math.sin(t * 1.4 + k * 2) * 7);
      }
    },
    topoFrente(g, t, s) { // trollzinhos no muro, um de cada lado, pulando em batidas alternadas
      for (const d of [0, 1]) { const u = (s.n + d) & 1, pd = N === 4 ? 9 : d + N; poe(g, tro(d + N, N === 4 ? d : u, pd, 1), d ? 336 : 24, 232 - (N === 4 ? 0 : Math.round(u ? s.bat * 9 : 0)), d); if (N === 4) luz(g, d ? 336 : 24, 204, 30, '#ffd080', .15 + .25 * s.bat); }
    },
    pintaBaixo(g) {
      if (N === 0) { g.drawImage(K.ceu(W, 200, rampa('#081428 #0c2644 #14405e #226a74 #4aa088 #9ad4a4'), { nuvem: .3, s: 5 }), 0, 326); g.drawImage(K.serra(W, 90, rampa('#122a42 #1e4458 #34666e #5a9088 #b4d8c4'), 46, { min: .2, neve: 1 }), 0, 396); for (let i = 0; i < 11; i++) poe(g, abeto(i % 3, .35), i * 36 + 2, 500 + (i % 2) * 6); }
      if (N === 1) { g.drawImage(pano('#140a2a #241444 #3c2268 #5e3892 #8a56bc #bc88dc', 0, 200, 17, { l: .32, c: 1.1, meio: .1 }), 0, 326); g.save(); g.translate(0, 326); g.drawImage(teto('b1', mat('#150c2a #281846 #432a6a #664494 #9268bc', T.pedra), [[40, 90, 18], [84, 60, 14], [124, 40, 12], [240, 50, 14], [284, 96, 16], [322, 70, 16]]), 0, 0); g.restore(); }
      if (N === 2) { g.drawImage(pinta(W, 314, (x, y) => tom(rampa('#1c0e1e #361a26 #5a2e2e #884a36 #b87444 #e0a860'), clamp(.36 + T.tijolo(x, y) * .6 + (1 - Math.abs(x - CX) / 180) * .16 - y * .0006, 0, .99), x, y, .8)), 0, 326); for (const x of [78, 282]) poe(g, peca('tkArcB', 80, 130, 40, 120, e => { e.varre(-34, -112, 34, 4, (x2, y) => { const q = y < -78 ? Math.hypot(x2 / 33, (y + 78) / 33) : Math.abs(x2) / 33, i = y < -78 ? Math.hypot(x2 / 25, (y + 78) / 25) : Math.abs(x2) / 25; return q > 1 || i < 1 ? NaN : 8; }, madG); e.varre(-25, -104, 25, 4, (x2, y) => (y < -78 ? Math.hypot(x2 / 25, (y + 78) / 25) : Math.abs(x2) / 25) > 1 ? NaN : 1, { r: rampa('#5a2024 #a0402a #e07a34 #ffb850 #ffe490'), g: .5, t: (x2, y) => (y + 40) * .006 }); }), x, 500); }
      if (N === 3) { g.drawImage(pano('#071624 #0d2c3c #164a56 #267068 #4a9a80 #8ac8a0', 0, 314, 22, { l: .32, c: 1, meio: .1 }), 0, 326); for (const [k, x, y] of [[1, 128, 470], [2, 232, 474], [0, 40, 478], [1, 326, 476]]) poe(g, cogu(k, .55, 0), x, y); }
      if (N === 4) { g.drawImage(K.ceu(W, 180, rampa('#7a64b0 #b07cb4 #e898a8 #ffb48e #ffd88c #fff2b8'), { nuvem: .3, s: 9, sol: [292, 90, 110, .35] }), 0, 326); g.drawImage(K.serra(W, 110, rampa('#6a5a90 #9a78a0 #cc9c9c #f4c8a0 #fff0d8'), 53, { min: .2, neve: 1, nevoa: .3 }), 0, 388); }
    },
    baixoVivo(g, t, s) {
      const q = K.est(t, s);
      if (N === 0) {
        K.estrelas(g, t, 40, 330, 70, '#ffffff', 7); luz(g, 292, 372, 40, '#d8f0ff', .35); K.cascata(g, 292, 430, 22, 84, t, rampa('#2a6a80 #4aa0a8 #8ad4cc #d0f8ec #ffffff')); poe(g, abeto(0, .62), 318, 520); poe(g, abeto(2, .62), 268, 516); poe(g, abeto(1, .62), 42, 518); poe(g, abeto(0, .62), 84, 514); olhinhos(g, t + 1, [[36, 464], [80, 470], [314, 470], [262, 474]]);
        K.agua(g, 0, 506, W, H - 506, t, rampa('#0a1c38 #103452 #1c5870 #348a8c #78c4ac #d8fff0'), { prof: 60, sol: [70, 34, rampa('#88d8c0 #d0fff0 #ffffff')] });
      }
      if (N === 1) {
        for (const [k, x, y, c, es] of [[7, 46, 506, 1, .7], [8, 88, 500, 2, .5], [9, 312, 508, 0, .7], [10, 272, 502, 1, .5]]) { const on = acesoK(s, k); poe(g, cristal(k, c, es, on), x, y); luz(g, x, y - 36 * es, 52 * es, CRI[c][1], .25 + (on ? .2 : 0)); }
        for (let k = 0; k < 4; k++) poe(g, ave((Math.floor(t * 11) + k * 2) % 6, MOR, 'm'), ((h2(k, 66) * W + t * (22 + k * 6)) % (W + 40)) - 20, 384 + k * 20 + Math.sin(t * 2 + k) * 8);
        K.agua(g, 0, 496, W, H - 496, t, rampa('#1a0e38 #301c60 #543090 #8450bc #c48ce4 #ffe4ff'), { prof: 60, sol: [290, 40, rampa('#c870f0 #f0b8ff #ffffff')] });
      }
      if (N === 2) {
        for (const [i, x, y, es] of [[0, 60, 496, .75], [1, 96, 498, .75], [2, 262, 498, .75], [3, 298, 496, .75], [4, 332, 498, .75], [5, 28, 498, .75]]) { const u = (s.n + i) & 1; poe(g, tro(i, u, i % 3, es), x, y - (u ? Math.round(s.bat * 9) : 0)); }
        poe(g, peca('tkMesa', W, 60, 180, 18, e => { e.cai(-180, -6, 360, 13, MT.tabuas, { p: 14 }); e.cai(-180, 7, 360, 40, REI.vivo.manto, { p: 8 }); for (let i = 0; i < 18; i++) e.pol([[-180 + i * 20, 7], [-160 + i * 20, 7], [-170 + i * 20, 20]], MT.ouro, { z: 12, bis: 1 }); for (const [x, m] of [[-146, 0], [-112, 1], [84, 1], [118, 0], [150, 1]]) { if (m) { e.cil(x - 6, -17, 12, 14, MT.ouro, { z: 20 }); e.esf(x, -17, 6, 3, MT.branco, { z: 24 }); } else { e.esf(x, -8, 15, 5, MT.ferro, { z: 20 }); for (const z of [-7, 0, 7]) e.esf(x + z, -12, 5, 5, [MT.vermelho, MT.laranja, MT.verde][(z / 7) + 1], { z: 24 }); } } }), 180, 506);
        for (const [x, k] of [[20, 0], [340, 1]]) K.chama(g, x, 440, 1.1, t + k); for (const [x, d] of [[118, 0], [248, 2]]) poe(g, estandarte((Math.floor(t * 5) + d) % 4), x, 344);
        g.drawImage(K.sprite('tkTesC', () => pano('#2a1420 #5a3020 #96602a #d09a3c #f8d470 #fff6c0', 0, 110, 9, { l: .42, c: 1.5, ex: .3, ey: .3 })), 0, 530); for (let k = 0; k < 16; k++) { const a = Math.sin(t * 3 + k * 2.3); if (a > .4) { const x = Math.round(h2(k, 91) * W), y = Math.round(540 + h2(k, 92) * 90); g.fillStyle = '#ffffff'; g.fillRect(x - 2, y, 5, 1); g.fillRect(x, y - 2, 1, 5); } }
      }
      if (N === 3) {
        g.drawImage(K.sprite('tkTri', () => pinta(W, 22, (x, y) => y < 4 ? tom(rampa('#1c2430 #42525e #76888a #b8c8be'), .8 - y * .15, x, y) : x % 14 < 7 && y < 12 ? tom(rampa('#22101c #42202a #6c3830 #985a3a'), .7 - y * .04, x, y) : 0)), 0, 494); g.fillStyle = '#0d2c3c';
        for (const d of [0, 1, 2]) { const x = ((t * 92 + d * 140) % 420) - 30, v = Math.floor(t * 12) & 1; poe(g, tro(d + 2, (s.n + d) & 1, d, .75), x, 470 - Math.round(s.bat * 4)); poe(g, vagao(v, d), x, 498); }
        K.cascata(g, 20, 400, 20, 96, t, rampa('#126a78 #28a8a8 #6ae0cc #c8fff0 #ffffff')); for (const [k, x, y] of [[0, 300, 524], [2, 78, 522]]) { const on = acesoK(s, k); poe(g, cogu(k, .55, on), x, y); luz(g, x, y - 62, 40, COG[k][1], .25 + (on ? .4 : 0)); }
        K.agua(g, 0, 514, W, H - 514, t, rampa('#06182a #0c3444 #146068 #2a9a90 #78dcb8 #e8fff0'), { prof: 55, sol: [300, 40, rampa('#48d8c8 #a8fff0 #ffffff')] });
      }
      if (N === 4) {
        K.nuvens(g, t, '#d088a8 #f4a8a0 #ffd0a0 #fff0c8 #fffdf0', [[75, 110, 352, 5], [76, 80, 392, 7]]); K.cascata(g, 50, 428, 20, 74, t, rampa('#8a90c0 #b8c0dc #e4e4f0 #ffffff #ffffff')); poe(g, cabana(0), 86, 506); poe(g, cabana(1), 288, 504); poe(g, cabana(0), 330, 510); poe(g, abeto(1, .62), 256, 512); poe(g, abeto(0, .35), 110, 506); poe(g, tro(3, 1, 9, .75), 330, 461);
        for (let k = 0; k < 4; k++) poe(g, ave((Math.floor(t * 9) + k * 2) % 6, GAI, 'g'), W + 30 - ((h2(k, 23) * W + t * (18 + k * 5)) % (W + 60)), 366 + k * 17 + Math.sin(t * 1.6 + k) * 7);
        K.agua(g, 0, 502, W, H - 502, t, rampa('#4a5a98 #6a80b4 #a09cc0 #e0b0b4 #ffd8a8 #fff8dc'), { prof: 60, sol: [292, 50, rampa('#ffb878 #ffe4a0 #ffffff')] });
      }
    },
    antesDaMao(g, t, s) {
      const q = K.est(t, s), ped = N === 4 && s.fim > .62 ? 1 : 0;                                        // no fim, o sol pega o troll e ele vira pedra
      for (const [x, k] of [[50, 0], [312, 1]]) poe(g, peca('tkPal' + N + k, 156, 74, 78, 24, e => { if (N === 2) { e.cai(-64, -4, 128, 56, madG, { p: 6 }); e.cai(-70, -9, 140, 12, MT.ouro, { p: 12, bis: 3 }); e.cai(-50, 10, 100, 32, REI.vivo.manto, { z: 9, bis: 2 }); for (const z of [-36, -12, 12, 36]) e.esf(z, 26, 5, 5, MT.ouro, { z: 14 }); } else { e.rocha(0, 22, 68, 31, pm, { s: k * 3 + N }); if (N === 0 || N === 4) for (let i = 0; i < 9; i++) { e.moita(-60 + i * 15, 2 + h2(i, k) * 10, 15, 8, N ? MT.musgo : ABE, { z: 20, s: i }); if (N === 4 || i % 3 === 0) e.esf(-58 + i * 15, 4 + h2(i, k + 5) * 16, 3, 3, [MT.rosa, MT.ouro, MT.branco][i % 3], { z: 42 }); } if (N === 1) for (const z of [-58, -48, 50, 60]) e.em(z, 8, z * .006, 1, c => c.pol([[-5, 6], [0, -18 - h2(z + 90, 3) * 8], [5, 6]], mat(CRI[k][0], T.liso, { g: .7 }), { z: 44, f: a => 5 - Math.abs(a) })); if (N === 3) for (const z of [-60, -50, 54, 64]) { e.cap(z, 12, 2.4, z, 0, 2, MT.vela, { z: 42 }); e.esf(z, -2, 8, 5.5, mat(COG[k + 1][0], T.liso, { g: .7 }), { z: 46 }); } } }), x, 618);
      poe(g, tamborileiro(ped ? 1 : q.v, ped ? 0 : q.bo, ped ? 1 : q.pis, ped), 52, 614 - (ped ? 0 : q.pulo)); poe(g, raposa(q.v, q.bo, q.pis, 0), 308, 614 - q.pulo);
      luz(g, 52, 560, 46, BRI, .12 + .2 * s.bat); luz(g, 308, 560, 46, BRI, .12 + .2 * s.bat);
      if (s.grave > .3 && !ped) for (let k = 0; k < 7; k++) { const z = 1 - s.grave; g.fillStyle = k % 2 ? '#ffffff' : '#ffe07a'; g.fillRect(Math.round(52 + (k - 3) * (7 + z * 7)), Math.round(580 - Math.sin(z * 3.1) * (12 + h2(k, 3) * 14)), 2, 2); }
    },
    frente(g, t, s) {
      for (let k = 0; k < 4; k++) { const n = s.n - k, q = (s.n + s.fase - n) / 4; if (q > 1 || q < 0) continue; const x = 290 + h2(n, 51) * 46 + Math.sin(q * 6 + n) * 7, y = 500 - q * 70; g.globalAlpha = q > .7 ? (1 - q) / .3 : 1; poe(g, peca('tkNt' + (n & 3), 18, 22, 8, 18, e => { const m = [MT.ouro, MT.rosa, MT.azul, MT.branco][n & 3]; e.esf(-2, 0, 4, 3, m); e.cai(1, -13, 2, 13, m, { bis: 0 }); e.cap(2, -12, 1.5, 7, -7, 1.5, m); }), x, y); g.globalAlpha = 1; }
      K.brilhos(g, t, ['#d8ff8a', '#f0b0ff', '#ffb040', '#8affe0', '#fff0b0'][N], [24, 24, 34, 28, 26][N], 350, 280, [14, 12, 46, 20, 18][N]);
    }
  });
};
