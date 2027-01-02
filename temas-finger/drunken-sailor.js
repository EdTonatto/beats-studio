// Drunken Sailor, em cinco paradas: cais ao amanhecer, alto-mar, tempestade com kraken, farol ao luar e festa no porto.
// Morsa marinheira, polvo da sanfona, caranguejo, gaivotas e baleia dançam com a batida.
var MUNDOS_FINGER = typeof MUNDOS_FINGER === 'undefined' ? {} : MUNDOS_FINGER;
MUNDOS_FINGER['drunken-sailor'] = (K, fase) => {
  const { W, H, TAU, clamp, lerp, sm, rampa, mat, MT, T, esculpe, sprite, luz, h2, fbm, pinta, tom, tela } = K, N = fase % 5;
  const poe = (g, c, x, y, vira) => { if (vira) { g.save(); g.translate(Math.round(x), 0); g.scale(-1, 1); g.drawImage(c, -Math.round(c.ox), Math.round(y - c.oy)); g.restore(); } else g.drawImage(c, Math.round(x - c.ox), Math.round(y - c.oy)); };
  const LISTRA = (a, b, p = 7) => (x, y) => ((y % p) + p) % p < p / 2 ? a : b;
  const ama = mat('#5d2f2a #8c4a35 #bd6f48 #e09a62 #f7c487 #ffe4b0'), morsaP = mat('#33202a #573339 #80504a #a8705c #cb9574 #e9bf97', T.pelo), focinho = mat('#7d5a55 #b18a78 #dcb99b #f5dcbd #fff3df'), rosaN = mat('#6b2440 #a63e57 #e06d77 #ffa39b #ffd4c4');
  const polvoP = mat('#3b1650 #692a76 #a0439a #d468b0 #f79ac3 #ffd0df'), carP = mat('#4d1526 #8c2230 #cf3f38 #f66f4b #ffa873 #ffdcae'), baleiaP = mat('#0f2148 #1c3c74 #2f65a4 #4f93c9 #86c4e4 #cdeef5'), barriga = mat('#6e8fae #a7c5d6 #dbeef2 #ffffff'), krP = mat('#121a33 #1e3150 #2e5569 #468577 #78b98a #c4e6a4', T.escama), ventosa = mat('#7a4a64 #b67a88 #e7b3ab #ffe2d1');

  // ---------- turma ----------
  const quepe = (e, x, y, s, z) => e.em(x, y, 0, s, q => { q.cil(-13, -9, 26, 9, MT.branco, { z: 2, ach: .6 }); q.esf(0, -10, 15, 7, MT.branco, { z: 3, p: 7 }); q.cai(-13, -4, 26, 4, MT.marinho, { z: 12, bis: 1 }); q.cap(0, -15, 2.6, 0, -15, 2.6, MT.vermelho, { z: 12 }); }, z);
  const caneca = (e, x, y, ang) => e.em(x, y, ang, 1, q => { q.cap(9, -12, 2, 14, -9, 2, MT.ouro); q.cap(14, -9, 2, 9, -3, 2, MT.ouro); q.cil(-9, -17, 18, 18, MT.madeiraV, { z: 2 }); q.cai(-9, -14, 18, 2, MT.ferro, { z: 12, bis: 0 }); q.cai(-9, -4, 18, 2, MT.ferro, { z: 12, bis: 0 }); q.esf(-5, -18, 6, 5, MT.branco, { z: 5 }); q.esf(3, -20, 7, 6, MT.branco, { z: 6 }); q.esf(8, -17, 4, 4, MT.branco, { z: 5 }); }, 18);
  const morsa = (v, boca, pisca) => sprite('morsa' + v + boca + pisca, () => esculpe(150, 150, 72, 142, 1, e => {
    const a = (v - 3) * .055;
    e.esf(-16, -4, 17, 8, morsaP, { z: 6 }); e.esf(18, -4, 17, 8, morsaP, { z: 6 });
    e.em(0, -4, a, 1, q => {
      q.esf(0, -36, 36, 40, LISTRA(MT.branco, MT.azul, 10), { p: 28 });
      q.esf(0, -12, 34, 15, MT.marinho, { p: 26, z: 3 }); q.cai(-33, -24, 66, 5, MT.escura, { z: 27, bis: 1 }); q.cai(-5, -26, 10, 9, MT.ouro, { z: 30, bis: 2 });
      q.cap(-30, -48, 9, -46, -30, 8, LISTRA(MT.branco, MT.azul, 10), { z1: 8, z2: 16 }); q.esf(-47, -27, 8, 7, morsaP, { z: 20 });
      q.em(0, -70, a * .9, 1, c => {
        c.esf(0, -10, 29, 27, morsaP, { p: 24, z: 10 });
        c.esf(-11, 2, 14, 11, focinho, { z: 27, p: 9 }); c.esf(11, 2, 14, 11, focinho, { z: 27, p: 9 });
        if (boca) c.esf(0, 13, 8, 4 + boca * 3, rosaN, { z: 26, p: 3, b: -.3 });
        c.cap(-8, 9, 3.6, -9, 24, 1.8, MT.branco, { z: 34 }); c.cap(8, 9, 3.6, 9, 24, 1.8, MT.branco, { z: 34 });
        c.esf(0, -6, 7, 5, rosaN, { z: 38, p: 4 });
        for (const s of [-1, 1]) { c.olho(s * 12, -15, 3.6, { z: 36, fecha: pisca }); c.esf(s * 20, -6, 5, 3, rosaN, { z: 29, p: 1 }); c.cap(s * 8, -25, 1.5, s * 17, -22, 1.5, MT.escura, { z: 34 }); for (const k of [0, 1, 2]) c.esf(s * (9 + k * 5), 1 + (k & 1) * 4, 1, 1, MT.escura, { z: 38, p: .5 }); }
        quepe(c, 4, -31, 1.15, 16);
      }, 0);
      q.cap(30, -48, 9, 38, -46 + v, 8, LISTRA(MT.branco, MT.azul, 10), { z1: 10, z2: 24 }); q.esf(38, -52 + v, 8, 8, morsaP, { z: 30 }); caneca(q, 38, -54 + v, -.15 + a * 2);
    });
  }));
  const polvo = (v, boca, pisca) => sprite('polvo' + v + boca + pisca, () => esculpe(150, 130, 75, 122, 1, e => {
    const ab = [0, 5, 9, 12, 9, 5][v], on = k => Math.sin(v / 6 * TAU + k) * 5;
    for (const [x, k] of [[-44, 0], [-27, 1], [27, 2], [44, 3]]) { e.cap(x * .4, -26, 10, x * .85, -10 + on(k) * .5, 8, polvoP, { z1: 4, z2: 2 }); e.cap(x * .85, -10 + on(k) * .5, 8, x * 1.2, -8 - on(k), 5, polvoP, { z1: 2 }); e.cap(x * 1.2, -8 - on(k), 5, x * 1.3, -20 - on(k), 3, polvoP, { z1: 2 }); }
    e.esf(0, -66, 32, 34, polvoP, { p: 28 }); e.esf(0, -42, 26, 20, polvoP, { p: 24, liga: 6 });
    for (const [x, y, r] of [[-16, -88, 4], [12, -92, 3], [20, -80, 4]]) e.esf(x, y, r, r, ventosa, { z: 21, p: 1 });
    for (const s of [-1, 1]) { e.esf(s * 11, -60, 8.5, 9.5, MT.branco, { z: 25, p: 4 }); e.olho(s * 10, -59, 4.6, { z: 32, fecha: pisca }); e.esf(s * 20, -49, 5, 3, rosaN, { z: 23, p: 1 }); }
    if (boca) e.esf(0, -47, 5, 2 + boca * 2.5, rosaN, { z: 28, b: -.35, p: 1 }); else e.lin([[-5, -48], [0, -46], [5, -48]], 1, MT.preto || K.PRETO, { z: 28 });
    quepe(e, -3, -94, 1, 20);
    // sanfona: abre e fecha na batida
    const l = 13 + ab; e.varre(-l, -33, l, -9, (x, y) => 6 + Math.abs(((x / l * 4 + 8) % 1) - .5) * 8, { r: MT.vermelho.r, t: T.liso }, { z: 26 });
    e.cai(-l - 9, -35, 10, 28, MT.escura, { z: 33, bis: 2, r: 2 }); e.cai(l - 1, -35, 10, 28, MT.escura, { z: 33, bis: 2, r: 2 });
    for (const y of [-30, -24, -18, -12]) { e.esf(-l - 4, y, 1.6, 1.6, MT.ouro, { z: 37 }); e.esf(l + 4, y, 1.6, 1.6, MT.branco, { z: 37 }); }
    for (const s of [-1, 1]) { e.cap(s * 24, -34, 8, s * (l + 14), -28, 6, polvoP, { z1: 14, z2: 30 }); e.cap(s * (l + 14), -28, 6, s * (l + 8), -17, 4, polvoP, { z1: 30, z2: 36 }); }
  }));
  const caranguejo = (v, k = 1) => sprite('car' + v + k, () => esculpe(80 * k, 56 * k, 40 * k, 50 * k, k, e => {
    const u = v ? -8 : 0; for (const s of [-1, 1]) { for (const q of [0, 1, 2]) e.lin([[s * 12, -10], [s * (22 + q * 2), -12 + q * 4 - (v ? 2 : 0)], [s * (26 + q * 2), -1]], 2, carP, { z: 1 }); e.cap(s * 14, -16, 3.5, s * 25, -22 + u, 3.5, carP, { z: 6 }); e.esf(s * 28, -30 + u, 8, 8, carP, { z: 8 }); e.pol([[s * 28, -31 + u], [s * 24, -41 + u], [s * 33, -41 + u]], K.PRETO, { z: 20 }); e.cap(s * 5, -20, 1.8, s * 6, -28, 1.8, carP, { z: 4 }); e.esf(s * 6, -30, 4.6, 5, MT.branco, { z: 8, p: 3 }); e.olho(s * 6, -30, 2.3, { z: 14 }); }
    e.esf(0, -12, 19, 12, carP, { z: 6 }); e.lin([[-5, -10], [0, -7], [5, -10]], 1, K.PRETO, { z: 20 }); for (const s of [-1, 1]) e.esf(s * 10, -11, 3, 2, rosaN, { z: 17, p: 1 });
  }));
  const gaivota = (v, k = 1) => sprite('gaiv' + v + k, () => esculpe(60 * k, 56 * k, 26 * k, 52 * k, k, e => {
    const b = v === 1 ? 2 : 0; e.lin([[-3, -8], [-3, 0]], 1.2, MT.laranja); e.lin([[4, -8], [4, 0]], 1.2, MT.laranja);
    e.pol([[-22, -14 + b], [-8, -20 + b], [-6, -12 + b]], MT.ferro, { z: 2 }); e.esf(0, -17 + b, 14, 10, MT.branco); e.em(-3, -19 + b, -.25, 1, q => q.esf(-2, 1, 11, 6, mat('#40465e #6d7690 #98a3b8 #c3ccda #e6ebf2'), { z: 9 }));
    e.esf(11, -31 + b * 1.5, 8.5, 8.5, MT.branco, { z: 4 }); if (v === 2) { e.pol([[17, -34], [28, -37], [18, -30]], MT.laranja, { z: 8 }); e.pol([[17, -29], [26, -25], [16, -26]], MT.laranja, { z: 8 }); } else e.pol([[17, -33 + b * 1.5], [28, -29 + b * 1.5], [17, -27 + b * 1.5]], MT.laranja, { z: 8, bis: 1 });
    e.olho(13, -33 + b * 1.5, 2, { z: 14 }); quepe(e, 9, -38 + b * 1.5, .55, 10);
  }));
  const voa = v => sprite('voa' + v, () => esculpe(44, 30, 22, 16, 1, e => { const a = [-9, -4, 3, 7, 3, -4][v]; for (const s of [-1, 1]) { e.cap(0, 0, 2.6, s * 10, a * .7, 2.4, MT.branco); e.cap(s * 10, a * .7, 2.4, s * 19, a, 1, MT.ferro); } e.esf(0, 1, 4, 5, MT.branco, { z: 3 }); e.pol([[-1, 4], [2, 4], [0, 9]], MT.laranja, { z: 8 }); }));
  const baleia = sprite('baleia', () => esculpe(150, 90, 66, 50, 1, e => { e.esf(0, 0, 50, 27, baleiaP, { p: 22 }); e.cap(38, 0, 15, 62, -18, 5, baleiaP, { liga: 8 }); e.em(66, -22, -.5, 1, q => { q.esf(8, -5, 13, 5, baleiaP, { z: 3 }); q.esf(-6, -8, 5, 12, baleiaP, { z: 3 }); }); e.varre(-50, 4, 36, 26, (x, y) => { const q = 1 - (x / 49) ** 2 - ((y) / 26) ** 2; return q < 0 ? NaN : 22 * Math.sqrt(q); }, { r: barriga.r, t: (x, y) => ((y + 90) % 5) < 1.2 ? -.22 : 0 }, { z: .5 }); e.olho(-28, -4, 4, { z: 22 }); e.lin([[-44, 5], [-36, 7], [-26, 4]], 1, K.PRETO, { z: 22 }); e.esf(-19, 4, 5, 3, rosaN, { z: 21, p: 1 }); e.em(6, 14, .5, 1, q => q.esf(0, 8, 7, 14, baleiaP, { z: 20 })); }));
  const navio = (k, v, tipo = 0) => sprite('navio' + k + v + tipo, () => esculpe(150 * k, 160 * k, 75 * k, 140 * k, k, e => {
    const casco = tipo ? mat('#2a1420 #55222e #8a3638 #bb5743 #e28a5c #ffc58d', T.tabuas) : MT.tabuas, pano = tipo ? MT.vermelho : MT.vela, lis = tipo ? LISTRA(MT.branco, MT.vermelho, 12) : pano, inf = 5 + v * 2;
    for (const [x, h] of [[-30, 82], [4, 104], [36, 76]]) { e.cil(x - 2, -h - 18, 4, h, MT.escuraV, { z: 2 }); for (const [a, b, l] of [[.28, .58, 17], [.62, .98, 21]]) { const y0 = -h - 18 + h * a, y1 = -h - 18 + h * b; e.cih(x - l - 2, y0 - 2, l * 2 + 4, 3, MT.escura, { z: 12 }); e.varre(x - l - 1, y0, x + l + 1, y1, (X, Y) => { const q = (Y - y0) / (y1 - y0), lw = l * (.86 + .14 * q) + Math.sin(q * 3.1) * 2, u = (X - x) / lw; return Math.abs(u) > 1 || Y > y1 - 4 * Math.cos(u * 1.5) * .7 ? NaN : Math.sin(q * 3.1) * inf * .7 + (1 - u * u) * 2.2; }, lis, { z: 5 }); } e.pol([[x, -h - 26], [x + 17, -h - 21], [x, -h - 15]], tipo ? MT.ouro : MT.vermelho, { z: 3, f: a => Math.sin((a - x) * .5 + v * 3) * 1.5 }); }
    e.varre(-64, -26, 70, 12, (x, y) => { const q = (y + 26) / 38, topo = x < -36 ? -24 : x > 42 ? -22 : -14; const a = -58 + q * 16, b = 66 - q * 22; return y < topo || x < a || x > b || q > 1 - .12 * Math.cos(x * .03) + .1 ? NaN : 14 - q * 10 - Math.abs(x) * .03; }, casco, { z: 8 });
    for (const [x0, x1, y] of [[-60, -35, -24], [-37, 43, -14], [41, 67, -22]]) e.cih(x0, y - 1, x1 - x0, 4, MT.ouro, { z: 20 });
    for (const x of [-46, -14, 4, 22, 50]) { e.esf(x, -5, 4.5, 4.5, MT.ouro, { z: 21 }); e.esf(x, -5, 3, 3, MT.janela, { z: 24, p: 1 }); }
    e.cap(64, -20, 2.5, 82 > 74 ? 74 : 82, -34, 1.6, MT.escura, { z: 10 });
  }));
  const barquinho = v => sprite('barq' + v, () => esculpe(80, 90, 40, 76, 1, e => {  // barquinho de carinha feliz
    e.cil(-2, -66, 4, 54, MT.escuraV); e.pol([[3, -64], [3, -18], [30, -18]], MT.vela, { f: (x, y) => 4 + Math.sin((y + 64) / 46 * 3) * (4 + v), z: 3 }); e.pol([[-4, -56], [-4, -18], [-24, -18]], MT.vermelho, { f: (x, y) => 4 + Math.sin((y + 64) / 46 * 3) * (4 + v), z: 3 }); e.pol([[0, -74], [15, -69], [0, -64]], MT.azul, { z: 4, f: a => Math.sin(a * .5 + v * 3) * 1.5 });
    e.varre(-34, -15, 34, 8, (x, y) => { const q = (y + 15) / 23; return Math.abs(x) > 33 - q * q * 16 ? NaN : 13 - q * 7 - Math.abs(x) * .08; }, MT.tabuas, { z: 5 }); e.cih(-34, -17, 68, 5, MT.vermelho, { z: 14 });
    for (const s of [-1, 1]) { e.olho(s * 9, -6, 2.8, { z: 22 }); e.esf(s * 16, -2, 3.5, 2, rosaN, { z: 18, p: 1 }); } e.lin([[-4, -2], [0, 0], [4, -2]], 1, K.PRETO, { z: 21 });
  }));
  // ---------- objetos ----------
  const barril = (e, x, y, s = 1, z = 0) => e.em(x, y, 0, s, q => { q.varre(-15, -34, 15, 0, (a, b) => { const r = 13 + Math.sin(-b / 34 * 3.14) * 2.5, d = a / r; return Math.abs(d) > 1 ? NaN : Math.sqrt(1 - d * d) * 12; }, { r: MT.madeiraV.r, t: (a, b) => T.madeiraV(a, b) + (((a + 90) % 6) < 1 ? -.25 : 0) }); for (const b of [-30, -19, -7]) q.varre(-16, b, 16, b + 3, (a) => { const d = a / 15.5; return Math.abs(d) > 1 ? NaN : Math.sqrt(1 - d * d) * 12 + 1.5; }, MT.ferro); q.esf(0, -34, 12, 3.5, MT.escura, { z: 2 }); }, z);
  const caixote = (e, x, y, s = 1, z = 0) => e.em(x, y, 0, s, q => { q.cai(-15, -28, 30, 28, MT.tabuas, { p: 8, bis: 2 }); for (const a of [-15, 11]) q.cai(a, -28, 4, 28, MT.madeiraV, { z: 10, bis: 1 }); q.cap(-11, -25, 2, 11, -3, 2, MT.madeira, { z: 9 }); }, z);
  const casa = (e, x, y, w, h, cor, telha, z = 0, aceso = 1) => e.em(x, y, 0, 1, q => {
    q.cai(-w / 2, -h, w, h, cor, { p: 6, bis: 1.5 }); q.cai(-w / 2, -h, 4, h, MT.escuraV, { z: 6, bis: 1 }); q.cai(w / 2 - 4, -h, 4, h, MT.escuraV, { z: 6, bis: 1 }); q.cai(-w / 2, -h * .52, w, 3, MT.escura, { z: 6, bis: 1 });
    q.pol([[-w / 2 - 6, -h + 2], [0, -h - w * .55], [w / 2 + 6, -h + 2]], telha, { z: 9, f: (a, b) => b * .25 + 10 }); q.cap(-w / 2 - 6, -h + 2, 2, w / 2 + 6, -h + 2, 2, MT.madeira, { z: 15 });
    const nj = Math.max(1, Math.floor((w - 8) / 16)); for (let k = 0; k < nj; k++) for (const v of [-h * .92, -h * .42]) { const a = (k + .5 - nj / 2) * 16; if (v > -h * .5 && k === 0) { q.cai(a - 6, -18, 12, 18, MT.vermelho, { z: 7, bis: 1.5, r: 3 }); q.esf(a + 3, -9, 1.2, 1.2, MT.ouro, { z: 10 }); continue; } q.cai(a - 6, v, 12, 13, MT.madeira, { z: 7, bis: 1 }); q.cai(a - 4, v + 2, 8, 9, aceso ? MT.janela : MT.azul, { z: 9, bis: 0 }); q.cai(a - .5, v + 2, 1, 9, MT.escura, { z: 11, bis: 0 }); q.cai(a - 4, v + 6, 8, 1, MT.escura, { z: 11, bis: 0 }); }
  }, z);
  const farol = sprite('farol', () => esculpe(90, 190, 45, 180, 1, e => {
    e.rocha(-14, 2, 34, 16, MT.pedra, { s: 2 }); e.rocha(20, 4, 26, 13, MT.pedra, { s: 5 });
    e.varre(-20, -130, 20, -4, (x, y) => { const r = 11 + (y + 130) / 126 * 7, d = x / r; return Math.abs(d) > 1 ? NaN : Math.sqrt(1 - d * d) * r; }, (x, y) => ((y + 130) / 126 * 5 | 0) & 1 ? MT.vermelho : MT.branco, { z: 6, t: T.grao });
    e.cai(-16, -136, 32, 7, MT.ferro, { z: 20 }); e.cil(-9, -153, 18, 18, MT.janela, { z: 8 }); for (const x of [-9, -1, 8]) e.cai(x - 1, -153, 2, 18, MT.ferro, { z: 20, bis: 0 }); e.pol([[-14, -152], [0, -168], [14, -152]], MT.vermelho, { z: 18, f: x => 8 - Math.abs(x) * .6 }); e.esf(0, -169, 2.6, 2.6, MT.ouro, { z: 20 });
    for (const y of [-100, -62]) { e.cai(-4, y, 8, 11, MT.escura, { z: 22, r: 3 }); e.cai(-2.5, y + 2, 5, 8, MT.janela, { z: 25, r: 2, bis: 0 }); } e.cai(-6, -24, 12, 20, MT.escuraV, { z: 24, r: 5 });
  }));
  const rocha = (k, w, h) => sprite('rocha' + k + w, () => esculpe(w + 12, h + 12, w / 2 + 6, h + 4, 1, e => { e.rocha(-w * .12, -h * .42, w * .34, h * .44, MT.pedra, { s: k }); e.rocha(w * .22, -h * .25, w * .26, h * .28, MT.pedra, { s: k + 3, z: 4 }); e.rocha(-w * .3, -h * .16, w * .2, h * .2, MT.pedra, { s: k + 7, z: 6 }); for (let i = 0; i < 5; i++) e.moita((h2(k, i) - .5) * w * .5, -h * (.5 + h2(i, k) * .25), 9, 4, MT.musgo, { z: 14, s: i }); }));
  const tentaculo = (v, k) => sprite('tent' + v + k, () => esculpe(110, 150, 45, 145, 1, e => { const pts = []; let a = -1.57 + Math.sin(v / 8 * TAU + k) * .16, x = 0, y = 0; for (let i = 0; i <= 13; i++) { pts.push([x, y, 15 - i * .95]); a += .03 + i * .034 + Math.sin(v / 8 * TAU + k + i * .5) * .05; x += Math.cos(a) * 12.5; y += Math.sin(a) * 12.5; } for (let i = 1; i < pts.length; i++) { const [x0, y0, r0] = pts[i - 1], [x1, y1, r1] = pts[i]; e.cap(x0, y0, r0, x1, y1, r1, krP, { z: 2 }); const d = Math.atan2(y1 - y0, x1 - x0) + 1.3; e.esf(x1 + Math.cos(d) * r1 * .55, y1 + Math.sin(d) * r1 * .55, r1 * .34, r1 * .4, ventosa, { z: r1 * .9 + 2, p: 2 }); } }));
  const lanterna = (v, cor) => sprite('lant' + v + cor, () => esculpe(24, 34, 12, 4, 1, e => { const c = { v: '#8f1f33 #d93a3f #ff7a54 #ffc27a #fff0c0', a: '#95551c #e39a2b #ffc94d #ffe990 #fffbe0', z: '#1c4f86 #2b8fc4 #55cbe0 #a4f0e8 #effff8' }[cor]; e.em(0, 0, (v - 2) * .1, 1, q => { q.cai(-4, 2, 8, 4, MT.escura); q.esf(0, 14, 9, 9, { r: rampa(c), t: (x, y) => (((x + 30) % 4) < 1 ? -.14 : 0) - (x * x + (y - 14) ** 2) / 260, g: .78 }); q.cai(-4, 22, 8, 3, MT.escura, { z: 8 }); q.cai(-1, 24, 2, 6, MT.vermelho, { z: 4 }); }); }));
  const bandeirinhas = (g, x0, y0, x1, y1, cai, t, s, n = 8, lant) => { g.fillStyle = '#3a2130'; const P = u => [lerp(x0, x1, u), lerp(y0, y1, u) + Math.sin(u * Math.PI) * (cai + Math.sin(t * 1.7) * 2)]; for (let x = 0; x <= 60; x++) { const [a, b] = P(x / 60); g.fillRect(Math.round(a), Math.round(b), Math.ceil(Math.abs(x1 - x0) / 60) + 1, 1); } for (let k = 0; k < n; k++) { const [a, b] = P((k + .5) / n), v = Math.round(2 + Math.sin(t * 2.4 + k) * 1.6); if (lant) { const cor = 'vaz'[(k + lant) % 3]; poe(g, lanterna(v, cor), a, b + 2); luz(g, a, b + 16, 26, { v: '#ff6a3a', a: '#ffb43a', z: '#3ab8e0' }[cor], .35 + .4 * s.bat * ((k + s.n) & 1)); } else { const c = sprite('band' + k % 4 + v, () => esculpe(16, 18, 8, 3, 1, e => e.pol([[-6, 0], [6, 0], [(v - 2) * 1.5, 12]], [MT.vermelho, MT.ouro, MT.azul, MT.branco][k % 4], { f: x => x * .2, bis: 1 }))); poe(g, c, a, b + 1); } } };
  const estrelas = (g, t, n, h, cor = '#ffffff') => { for (let k = 0; k < n; k++) { const b = Math.sin(t * (1 + h2(k, 3) * 2) + k * 9), x = h2(k, 1) * W | 0, y = h2(k, 2) * h | 0; g.fillStyle = k % 4 ? cor : '#ffe7a8'; g.globalAlpha = .35 + .5 * Math.max(0, b); g.fillRect(x, y, 1, 1); if (k % 11 === 0 && b > .2) { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } } g.globalAlpha = 1; };
  const nuvens = (g, t, r, o) => o.forEach(([k, w, y, v]) => { const c = K.nuvem(k, w, rampa(r)); const x = ((h2(k, 8) * (W + w) + t * v) % (W + w + 20)) - w - 10; g.drawImage(c, Math.round(x), y); });

  // ---------- as cinco paradas ----------
  const MAR = ['#26335c #3b5480 #5d7f9e #8fabb0 #d6bda0 #ffe3b4', '#0d4a7e #146fa2 #2498bd #4cc3cf #9be8dd #f2fff4', '#0d1730 #172848 #253f60 #3a5c78 #6b8b9c #c4dbe0', '#0d1440 #152460 #21407f #3568a0 #6ba5c6 #d4f0f0', '#2b1a4c #4b2a66 #7d3f74 #b85f73 #ee9a72 #ffdb9a'].map(rampa);
  const SOL = [rampa('#d98a68 #f7b36f #ffd98b #fff4c9'), rampa('#5ccdd8 #b2f2e4 #ffffff'), null, rampa('#6f9fd0 #b9dcf0 #ffffff'), rampa('#ff8d5c #ffbf68 #ffe99b #fffbe0')][N];
  const CEU = [
    () => K.ceu(W, 150, rampa('#39456f #55608a #7f7a9c #b08e9d #dba192 #f6bd88 #ffdc9a #fff2c4'), { sol: [CX, 112, 130, .28], nuvem: .22, pot: .9 }),
    () => K.ceu(W, 150, rampa('#1f74c4 #338fd6 #52ade2 #7cc9ea #abe1ef #d8f4ef'), { nuvem: .12 }),
    () => K.ceu(W, 150, rampa('#0c1126 #141b36 #1e2848 #2c3a5c #42536f #5f7183'), { nuvem: .75, s: 4 }),
    () => K.ceu(W, 150, rampa('#0a0d2c #11174a #1c2767 #2c3f86 #4564a3 #7397bd'), { nuvem: .18, s: 8 }),
    () => K.ceu(W, 150, rampa('#241747 #3e2160 #6b2d6f #a33f70 #dd6166 #ff9660 #ffc873 #ffeaa0'), { sol: [CX, 118, 120, .25], nuvem: .2, s: 3 })
  ][N], CX = 180;
  const casaCor = [mat('#4a3540 #7a5350 #ab7c64 #d7a97e #f3cf9e #ffeec5', T.tijolo), mat('#26344f #3a5674 #57809a #85aebb #bcd8d3 #eef8ea', T.tabuas), mat('#4a2030 #7e3540 #b5544c #dd8062 #f7b184 #ffdcb0', T.tabuas)], telhas = [mat('#31152a #5a2038 #8d3340 #bd5349 #e58261', T.telha), mat('#151c3c #22335e #365485 #5780ab #8cb4cc', T.telha), mat('#1d2c33 #2c4a4b #437062 #6d9b78 #a5c796', T.telha)];
  const cais = (flip, x, base, lista) => sprite('cais' + N + x + flip, () => esculpe(130, 220, 65, 200, 1, e => lista(e)));

  const base = {
    id: 'sailor' + N, nome: ['EARLY MORNING', 'HEAVE HO!', 'THE KRAKEN', 'LIGHTHOUSE BAY', 'PORT PARTY'][N],
    nevoa: ['#f3c08d', '#a9e4e6', '#3b4d68', '#3f5c97', '#f0936a'][N], placa: MT.tabuas,
    piso: { r: ['#22131f #3f2530 #5f3a37 #805340 #a37150 #c69563 #e6bf85', '#150e1a #241826 #382530 #4d3438'].map(s => N === 2 || N === 3 ? s.replace('#a37150 #c69563 #e6bf85', '#8d6a58 #a58a72 #c4b394').replace('#805340', '#6c4c48') : s),
      t: (u, v) => { const k = Math.floor(v * 3), f = v * 3 - k, des = h2(k, 11) * 2 - 1; if (f < .07) return [1, .1]; if (Math.abs(u) > 1.02 && Math.abs(u) < 1.07) return [0, .22]; let l = .42 + (h2(k, 4) - .5) * .22 + (K.ruido(u * 5 + k * 9, v * 34, 256, 136) - .5) * .42 + (K.ruido(u * 22 + k * 5, v * 60, 256, 240) - .5) * .14; if (f < .16) l += .16; if (f > .93) l -= .14; if (Math.abs(u - des) < .008 && f > .07) l -= .28; for (const p of [-.94, .94, des - .05, des + .05]) { const q = Math.hypot((u - p) * 143, (f - .5) * 30); if (q < 2.6) return q < 1.5 && f < .5 ? [0, .9] : [1, .5]; } return [0, l]; } },
    parede: { h: .3, larg: .13, topo: 0, r: ['#2a1620 #4b2b2e #70443a #9a6648 #c48d5c #ebc287', '#5b3a2c #96683f #d0a05a #f5d48d'],
      t: (u, v) => { const f = (u * 2) % 1, c1 = .3 + Math.sin(f * Math.PI) * .16, c2 = .62 + Math.sin(f * Math.PI) * .16; for (const c of [c1, c2]) if (Math.abs(v - c) < .055) return [1, .5 + (((u * 32 + v * 20) % 1 + 1) % 1 < .5 ? .25 : -.15) - (v - c) * 3]; if (f < .1 || f > .9) return [0, .5 + T.madeiraV(f * 60, v * 50)]; if (v < .1) return [0, .6]; if (v > .93) return [0, .25]; return null; } },
    poste: { w: 50, h: 120, fora: 9, luz: 82, raio: 44, cor: N === 3 ? '#ffcf70' : '#ffb045',
      f: (e, a) => { e.cil(-7, -66, 14, 70, MT.madeiraV); e.cai(-9, -70, 18, 6, MT.madeira, { z: 4 }); for (const y of [-40, -36, -32]) e.cih(-8.5, y, 17, 4, MT.corda, { z: 7 }); e.cai(-1.5, -76, 3, 8, MT.ferro, { z: 5 }); e.cai(-7, -94, 14, 20, MT.ferro, { z: 5, r: 2 }); e.cai(-5, -91, 10, 14, { r: MT.janela.r, t: T.liso, g: a ? .95 : .6 }, { z: 8, bis: 0 }); e.cai(-.7, -91, 1.4, 14, MT.ferro, { z: 10, bis: 0 }); e.pol([[-9, -93], [0, -102], [9, -93]], MT.ferro, { z: 8, f: x => 4 - Math.abs(x) * .4 }); e.esf(0, -103, 2, 2, MT.ferro, { z: 9 }); } },
    onda: [['#fff6d8', '#f7c98a', '#7f95a8'], ['#ffffff', '#a8f0e6', '#2498bd'], ['#e6f2f4', '#7c9fb0', '#253f60'], ['#e8fbff', '#6ba5c6', '#21407f'], ['#fff3c0', '#ffad6e', '#7d3f74']][N],
    arco: { r: '#1e1220 #3b222b #5e3a36 #855741 #ae7a50 #d8a869 #f4d492', lado: 150, alt: 64, fim: 205, cone: .28, t: (x, y) => y < 17 ? T.tabuas(x, y + 3) * .8 : T.tabuasV(x + 2, y) * .8 + (((y + 1e3) % 46) < 9 ? (((x + y * 2) % 6) < 2 ? -.12 : .22) : 0),
      pecas: e => { for (const s of [-1, 1]) { const x = CX + s * 169; for (const y of [60, 64, 68, 72]) e.cih(x - 13, y, 26, 5, MT.corda, { z: 6 }); } for (const x of [22, 100, 260, 338]) { e.esf(x, 8, 4, 4, MT.ferro, { z: 3 }); } e.esf(CX, 10, 0.1, 0.1, MT.ouro); } },
    pulseira: e => {                                             // punho de marinheiro com bússola
      e.cil(-47, 6, 94, 66, { r: MT.marinho.r, t: T.pano }, { ach: .5 }); e.cil(-50, 2, 100, 13, MT.branco, { ach: .5, z: 3 }); for (const y of [24, 31]) e.cil(-48, y, 96, 3, MT.ouro, { ach: .5, z: 1.5 });
      e.esf(0, 22, 19, 19, MT.ouro, { z: 24, p: 7 }); e.esf(0, 22, 15, 15, MT.vela, { z: 32, p: 1 }); for (let k = 0; k < 8; k++) e.esf(Math.cos(k * TAU / 8) * 12, 22 + Math.sin(k * TAU / 8) * 12, 1.1, 1.1, MT.escura, { z: 34, p: .5 });
    },
    pulsoVivo: (g, x, y, t, s) => { const v = ((Math.round((s.nota * (s.lane - 1.5) * .9 + Math.sin(t * .9) * .5) * 5) % 32) + 32) % 32, c = sprite('agulha' + v, () => esculpe(30, 30, 15, 15, 1, e => e.em(0, 0, v / 5, 1, q => { q.pol([[-3, 0], [0, -11], [3, 0]], MT.vermelho, { bis: 1 }); q.pol([[-3, 0], [0, 11], [3, 0]], MT.azul, { bis: 1 }); q.esf(0, 0, 2, 2, MT.ouro, { z: 3 }); }), { linha: null })); g.drawImage(c, Math.round(x) - 15, Math.round(y) + 7); },
    topo() {
      const c = tela(W, 336), g = c.getContext('2d'); g.drawImage(CEU(), 0, 0);
      const serra = (r, s, h, y, o) => g.drawImage(K.serra(W, h, rampa(r), s, o), 0, y);
      if (N === 0) { serra('#8e7f9c #b3929f #d9ab9d #f3c79f', 3, 40, 84, { min: .2, nevoa: .6 }); serra('#4f5a80 #6b6f92 #9784a0 #c59ea0', 7.2, 30, 97, { min: .25, nevoa: .5 }); }
      if (N === 1) { serra('#4f9f9c #6fbf9a #a3d99a #e5f0b0', 5, 24, 104, { min: .05, esc: .03, nevoa: .3 }); }
      if (N === 3) { serra('#141b4b #1f2c66 #30477f #4f6f9c', 9, 44, 82, { min: .25 }); serra('#0f143a #182250 #26396b', 2, 26, 101, { min: .3 }); }
      if (N === 4) { serra('#5a2b63 #86396c #bd526c #ec7f69', 4, 40, 84, { min: .2, nevoa: .4 }); }
      return c;
    },
    topoVivo(g, t, s) {
      if (N === 0) { luz(g, CX, 104, 74 + s.grave * 6, '#ffb45c', .7); g.drawImage(sprite('sol0', () => K.pinta(70, 70, (x, y) => { const d = Math.hypot(x - 34.5, y - 34.5) / 33; return d < 1 ? tom(rampa('#ffc46a #ffdb86 #fff0b0 #fffbe0'), .95 - d * .6 - (y > 36 && (y - 36) % 8 < 2 ? .25 : 0), x, y) : 0; })), CX - 35, 62); nuvens(g, t, '#a97f96 #d39a98 #f5bd97 #ffe0ae #fff6d6', [[1, 90, 20, 3], [2, 60, 52, 5], [3, 120, 62, 2], [4, 70, 8, 4]]); }
      if (N === 1) { luz(g, 292, 34, 60, '#fff0a0', .7); g.drawImage(sprite('sol1', () => K.pinta(44, 44, (x, y) => Math.hypot(x - 21.5, y - 21.5) < 20 ? tom(rampa('#ffd75a #ffec8f #fffbd6'), 1 - Math.hypot(x - 17, y - 17) / 34, x, y) : 0)), 270, 12); nuvens(g, t, '#86bfdf #b2def0 #dcf4f8 #ffffff #ffffff', [[5, 120, 30, 5], [6, 84, 66, 8], [7, 150, 52, 3], [8, 64, 14, 7], [9, 100, 78, 4]]); }
      if (N === 2) {
        nuvens(g, t, '#10162e #1b2442 #2b3858 #405270 #63778c', [[10, 170, -12, 14], [11, 130, 20, 20], [12, 190, -30, 10], [13, 150, 38, 17], [14, 120, 4, 24]]);
        const q = s.grave; if (q > .35) { const k = Math.floor(t * 1.7) % 7, x0 = 40 + h2(k, 6) * 280; luz(g, x0, 60, 70, '#9fc4ff', q * .7); g.fillStyle = q > .6 ? '#ffffff' : '#b9d8ff'; let x = x0; for (let y = 26; y < 116; y += 3) { x += (h2(y, k) - .5) * 9; g.fillRect(Math.round(x), y, 2, 4); if (y % 21 === 5) for (let z = 0; z < 12; z += 2) g.fillRect(Math.round(x + z * (h2(y, k + 9) > .5 ? 1 : -1)), y + z, 2, 2); } }
      }
      if (N === 3) { estrelas(g, t, 90, 110); luz(g, 74, 40, 62, '#bcd6ff', .6); g.drawImage(sprite('lua', () => esculpe(60, 60, 30, 30, 1, e => { const l = mat('#8fa0cf #bccbe6 #e4edf5 #ffffff'); e.esf(0, 0, 24, 24, l, { p: 12 }); for (const [x, y, r] of [[-8, -6, 5], [7, 5, 6], [-4, 11, 3], [11, -9, 3]]) e.esf(x, y, r, r, l, { z: 10, p: 1, b: -.25 }); }, { linha: null, amb: .25 })), 44, 10); nuvens(g, t, '#1c2767 #2f4488 #4d6dab #86a9cd', [[15, 100, 62, 3], [16, 130, 76, 2], [17, 70, 36, 4]]); }
      if (N === 4) { luz(g, CX, 108, 80, '#ff9a4a', .7); estrelas(g, t, 40, 50, '#ffd6ea'); nuvens(g, t, '#6b2d6f #a8446f #e0696a #ffa768 #ffdf96', [[18, 120, 46, 3], [19, 90, 70, 4], [20, 70, 26, 5]]);
        for (let k = 0; k < 3; k++) { const n = s.n - k * 2 - 1, b = Math.floor(n / 6) * 6 + k * 2, q = ((s.n + s.fase) - b) / 4; if (q < 0 || q > 1) continue; const x = 40 + h2(b, 3) * 280, y = 22 + h2(b, 4) * 46, cor = ['#ffe07a', '#ff7fb5', '#7fe6ff', '#a8ff9a'][(h2(b, 5) * 4) | 0]; luz(g, x, y, 34, cor, (1 - q) * .6); g.fillStyle = cor; g.globalAlpha = 1 - q; for (let a = 0; a < 18; a++) for (const z of [1, .72]) { const r = sm(Math.min(1, q * 1.8)) * 30 * z, w = TAU * a / 18; g.fillRect(Math.round(x + Math.cos(w) * r), Math.round(y + Math.sin(w) * r + q * q * 12), 2, 2); } g.globalAlpha = 1; } }
      K.agua(g, 0, 118, W, 218, t, MAR[N], { prof: 80, ag: N === 2 ? 2 : 1, con: N === 2 ? 1.5 : 1.1, sol: SOL ? [N === 1 ? 292 : N === 3 ? 74 : CX, N === 3 ? 20 : 46, SOL] : null, base: N === 1 ? .42 : .38 });
      const b = Math.sin(t * 1.6) * 2, b2 = Math.sin(t * 1.3 + 2) * 2;
      if (N === 0) { poe(g, navio(.5, 1), 58, 136 + b * .5); poe(g, navio(.95, 1, 1), 34, 206 + b); poe(g, cais(0, 1, 0, e => { casa(e, 18, 0, 44, 70, casaCor[1], telhas[0]); casa(e, -20, 8, 42, 54, casaCor[0], telhas[1], 12); e.cai(-65, 6, 130, 12, MT.tabuas, { z: 30 }); for (const x of [-44, -6, 32]) e.cil(x, 14, 9, 40, MT.escuraV, { z: 20 }); barril(e, 44, 9, .7, 30); caixote(e, 24, 10, .7, 32); }), 318, 184); }
      if (N === 1) { poe(g, navio(.42, s.n & 1, 1), 84, 128 + b * .4); poe(g, navio(.42, s.n & 1), 268, 127 + b2 * .4);
        poe(g, sprite('ilha', () => esculpe(130, 130, 60, 110, 1, e => { e.esf(0, 2, 52, 13, mat('#8a6a4a #c79a62 #ecc98a #fff0bd', T.grao), { p: 9 }); const pal = (x, y, a, s2) => { let px = x, py = y, q = a; for (let i = 0; i < 8; i++) { const nx = px + Math.cos(q) * 8 * s2, ny = py + Math.sin(q) * 8 * s2; e.cap(px, py, 3.6 - i * .2, nx, ny, 3.4 - i * .2, MT.madeiraV, { z: 8 }); px = nx; py = ny; q += .06; } for (let k = 0; k < 7; k++) { const w = -3.3 + k * .6; e.lin([[px, py], [px + Math.cos(w) * 15, py + Math.sin(w) * 10 - 2], [px + Math.cos(w) * 28, py + Math.sin(w) * 14 + 9]], 3.4, MT.verde, { z: 12 + k % 2 * 3 }); } for (const z of [-3, 3]) e.esf(px + z, py + 4, 3, 3, MT.escura, { z: 20 }); }; pal(-10, 0, -1.75, 1.05); pal(12, 2, -1.25, .85); e.moita(-32, -6, 14, 9, MT.verde, { z: 8 }); e.moita(34, -4, 12, 8, MT.verde, { z: 8, s: 4 }); })), 42, 190);
        const q = ((s.n + s.fase) % 16) / 5; if (q < 1) { const x = 352 - q * 70, y = 190 - Math.sin(q * Math.PI) * 62; g.save(); g.beginPath(); g.rect(0, 0, W, 196); g.clip(); g.translate(Math.round(x), Math.round(y)); g.rotate((q - .5) * -1.1); g.drawImage(baleia, -66, -50); g.restore(); respingo(g, 340, 194, clamp(1 - q * 2)); respingo(g, 290, 194, clamp(q * 2 - 1)); } else { respingo(g, 290, 194, clamp(1 - (q - 1) * 3)); } }
      if (N === 2) { const v = k => ((Math.floor(t * 9) + k) % 8 + 8) % 8; poe(g, tentaculo(v(0), 0), 20, 226 - s.grave * 10); poe(g, tentaculo(v(3), 2), 342, 222 - s.grave * 10, 1); poe(g, tentaculo(v(5), 4), 292, 160 - s.agudo * 7, 1); g.save(); g.translate(78, 142 + b * 2); g.rotate(Math.sin(t * 2) * .13); g.drawImage(navio(.55, 1), -41, -77); g.restore(); }
      if (N === 3) { const a = Math.sin(t * .7), c = farol; g.save(); g.globalCompositeOperation = 'lighter'; for (const d of [0, Math.PI]) { const an = a * .5 + d, L = 230; g.fillStyle = 'rgba(255,220,130,' + (.14 + .12 * s.bat) + ')'; for (const k of [1, .55]) { g.beginPath(); g.moveTo(312, 52); g.lineTo(312 + Math.cos(an - .13 * k) * L, 52 + Math.sin(an - .13 * k) * L); g.lineTo(312 + Math.cos(an + .13 * k) * L, 52 + Math.sin(an + .13 * k) * L); g.fill(); } } g.restore(); poe(g, c, 312, 196); luz(g, 312, 52, 34, '#ffdc80', .7 + .3 * s.bat); poe(g, navio(.5, 1), 46, 138 + b * .5); poe(g, rocha(3, 90, 60), 26, 212); for (let k = 0; k < 3; k++) { const x = [70, 92, 272][k], y = [170, 156, 150][k] + Math.sin(t * 2 + k) * 2; luz(g, x, y, 12, '#ffc060', .5 + .4 * s.bat); } }
      if (N === 4) { poe(g, cais(0, 2, 0, e => { casa(e, -16, 0, 50, 78, casaCor[2], telhas[1]); casa(e, 30, 8, 46, 56, casaCor[0], telhas[0], 12); e.cai(-65, 6, 130, 12, MT.tabuas, { z: 30 }); for (const x of [-44, -6, 32]) e.cil(x, 14, 9, 40, MT.escuraV, { z: 20 }); barril(e, 4, 10, .7, 32); }), 38, 186); poe(g, cais(0, 3, 0, e => { casa(e, 18, 0, 48, 84, casaCor[1], telhas[2]); casa(e, -24, 8, 44, 58, casaCor[2], telhas[0], 12); e.cai(-65, 6, 130, 12, MT.tabuas, { z: 30 }); for (const x of [-44, -6, 32]) e.cil(x, 14, 9, 40, MT.escuraV, { z: 20 }); caixote(e, 6, 10, .7, 32); }), 322, 186); poe(g, navio(.5, 1), 108, 133 + b * .5); poe(g, navio(.5, 1, 1), 254, 133 + b2 * .5); bandeirinhas(g, -8, 92, 150, 86, 20, t, s, 6, 1); bandeirinhas(g, 210, 86, 368, 92, 20, t, s, 6, 2); }
      if (N !== 2) for (let k = 0; k < 4; k++) { const x = ((h2(k, 21) * W + t * (9 + k * 3)) % (W + 60)) - 30, y = 62 + k * 9 + Math.sin(t * 1.4 + k * 2) * 7; if (N !== 3) poe(g, voa((Math.floor(t * 10) + k * 2) % 6), x, y); }
    },
    topoFrente(g, t, s) {                                         // bichinhos em cima do corrimão, pulando na batida
      const p = Math.round(s.bat * 5); if (N !== 2) { poe(g, gaivota(s.boca > .45 ? 2 : s.bat > .5 ? 1 : 0), 24, 226 - p); poe(g, caranguejo(s.n & 1), 332, 226 - Math.round(s.bat * 4)); }
      else { chuva(g, t, 0, 330, 70); }
    },
    baixo() {
      const c = tela(W, 314), g = c.getContext('2d'), sk = CEU(); g.imageSmoothingEnabled = false; g.drawImage(sk, 0, 0, W, 150, 0, -14, W, 150);
      if (N === 0) g.drawImage(K.serra(W, 44, rampa('#4f5a80 #77769a #b193a2 #e6b79f'), 21, { min: .25, nevoa: .5 }), 0, 78);
      if (N === 1) g.drawImage(K.serra(W, 30, rampa('#2f8f92 #55b38d #93d38d #def0a8'), 31, { min: .1, nevoa: .3 }), 0, 92);
      if (N === 3) g.drawImage(K.serra(W, 56, rampa('#0f143a #1a2557 #2b417a #4a6b9b'), 15, { min: .25 }), 0, 66);
      if (N === 4) g.drawImage(K.serra(W, 48, rampa('#4b2457 #7c3668 #b84f6c #ee8568'), 41, { min: .25, nevoa: .4 }), 0, 74);
      return c;
    },
    baixoVivo(g, t, s) {
      const b = Math.sin(t * 1.5) * 2, hz = 326 + 118;
      if (N === 0) { nuvens(g, t, '#a97f96 #d39a98 #f5bd97 #ffe0ae #fff6d6', [[21, 100, 372, 4], [22, 70, 400, 6], [23, 130, 392, 3]]); luz(g, 300, 420, 50, '#ffb45c', .5); }
      if (N === 1) nuvens(g, t, '#86bfdf #b2def0 #dcf4f8 #ffffff #ffffff', [[24, 130, 362, 5], [25, 90, 396, 8], [26, 150, 384, 3]]);
      if (N === 2) nuvens(g, t, '#10162e #1b2442 #2b3858 #405270 #63778c', [[27, 170, 330, 14], [28, 130, 370, 20], [29, 190, 346, 10]]);
      if (N === 3) { g.save(); g.translate(0, 330); estrelas(g, t + 3, 60, 90); g.restore(); nuvens(g, t, '#1c2767 #2f4488 #4d6dab #86a9cd', [[30, 120, 384, 3], [31, 80, 366, 5]]); }
      if (N === 4) { nuvens(g, t, '#6b2d6f #a8446f #e0696a #ffa768 #ffdf96', [[32, 120, 366, 4], [33, 90, 394, 5]]); }
      K.agua(g, 0, hz, W, H - hz, t + 7, MAR[N], { prof: 90, ag: N === 2 ? 2 : 1, con: N === 2 ? 1.5 : 1.1, sol: SOL ? [N === 1 ? 70 : 292, 34, SOL] : null, base: N === 1 ? .44 : .4 });
      if (N === 0) { poe(g, navio(.55, 1), 74, 452 + b); poe(g, barquinho(s.n & 1), 296, 486 - b); }
      if (N === 1) { poe(g, barquinho(s.n & 1), 64, 480 + b); poe(g, navio(.62, s.n & 1, 1), 298, 460 - b);
        for (const [k, x0] of [[0, 292], [1, 40]]) { const q = ((s.n + s.fase + k * 4) % 8) / 2.4; if (q < 1) { const x = x0 + (k ? 1 : -1) * (q - .5) * 60, y = 528 - Math.sin(q * Math.PI) * 50; const c = sprite('golf', () => esculpe(70, 50, 34, 26, 1, e => { e.cap(-14, 0, 9, 12, 2, 7, baleiaP); e.cap(12, 2, 7, 26, -2, 2, baleiaP); e.pol([[-4, -7], [6, -18], [8, -5]], baleiaP, { z: 3 }); e.pol([[24, -3], [33, -12], [30, 0]], baleiaP, { z: 3 }); e.cap(-20, 2, 4, -28, 4, 2.4, baleiaP, { z: 4 }); e.esf(-6, 6, 14, 4, barriga, { z: 7, p: 2 }); e.olho(-17, -2, 2, { z: 14 }); })); g.save(); g.beginPath(); g.rect(0, 320, W, 210); g.clip(); g.translate(Math.round(x), Math.round(y)); if (k) g.scale(-1, 1); g.rotate((q - .5) * -1.6); g.drawImage(c, -34, -26); g.restore(); } } }
      if (N === 2) { const v = k => (Math.floor(t * 9) + k) % 8; poe(g, tentaculo(v(2), 1), 52, 540 - s.grave * 12); poe(g, tentaculo(v(6), 3), 318, 530 - s.grave * 12, 1); g.save(); g.translate(286, 452 + b * 2); g.rotate(Math.sin(t * 1.8) * .15); g.drawImage(navio(.6, 1), -45, -84); g.restore(); }
      if (N === 3) { poe(g, rocha(9, 120, 84), 46, 486); poe(g, sprite('cabana', () => esculpe(70, 80, 35, 70, 1, e => casa(e, 0, 0, 40, 34, casaCor[0], telhas[1]))), 40, 436); luz(g, 40, 424, 34, '#ffb850', .4 + .3 * s.bat); poe(g, navio(.6, 1), 300, 462 + b); for (let k = 0; k < 5; k++) { const y = 500 + h2(k, 31) * 80 + Math.sin(t * .8 + k) * 8, x = (k % 2 ? 262 : 20) + h2(k, 32) * 72; const c = sprite('agv' + k % 3 + (Math.floor(t * 4 + k) % 4), () => { const v = Math.floor(t * 4 + k) % 4; return esculpe(36, 46, 18, 16, 1, e => { const m = mat(['#3c2f86 #5f52c4 #8f86ee #c6c2ff #ffffff', '#1a5b86 #2c96b4 #5fd2d0 #b4f6e6 #ffffff', '#7a2a7c #b94ba6 #ee82c6 #ffc4e2 #ffffff'][k % 3], T.liso, { g: .55 }); e.varre(-12, -11, 12, 3, (a, c2) => { const q = 1 - (a / 12) ** 2 - (c2 / 11) ** 2; return q < 0 || c2 > 2 ? NaN : 8 * Math.sqrt(q); }, { ...m, t: (a, c2) => -c2 * .04 - Math.abs(a) * .02 }); for (const a of [-8, -3, 3, 8]) e.lin([[a, 2], [a + Math.sin(v * 1.57 + a) * 3, 12], [a - Math.sin(v * 1.57 + a) * 2, 23]], 1.2, m, { z: -1 }); e.olho(-4, -3, 1.6, { z: 14 }); e.olho(4, -3, 1.6, { z: 14 }); }, { linha: '#151a4a' }); }); poe(g, c, x, y); luz(g, x, y, 28, ['#6a5cff', '#3cd0d8', '#ff7ac8'][k % 3], .3 + .35 * s.bat); } }
      if (N === 4) { poe(g, cais(0, 4, 0, e => { casa(e, -14, 0, 52, 76, casaCor[0], telhas[0]); casa(e, 32, 6, 40, 52, casaCor[1], telhas[1], 12); e.cai(-65, 4, 130, 9, MT.tabuas, { z: 30 }); }), 44, 470); poe(g, cais(0, 5, 0, e => { casa(e, 16, 0, 52, 80, casaCor[1], telhas[2]); casa(e, -28, 6, 42, 54, casaCor[2], telhas[1], 12); e.cai(-65, 4, 130, 9, MT.tabuas, { z: 30 }); }), 316, 470); poe(g, barquinho(s.n & 1), 184, 462 + b); bandeirinhas(g, 20, 350, 340, 350, 26, t, s, 9, 3); }
    },
    antesDaMao(g, t, s) {
      const r = rampa(['#27365c #3f5b82 #6f8fa6 #b9b9ab #fff0cd', '#0b4778 #1778a6 #35b0c4 #94e6dc #ffffff', '#0b142c #17294a #2c4a69 #5f8396 #e1eff0', '#0c133c #172a66 #2a5290 #5e9cc0 #e2f8fb', '#2c1b4d #5a306c #9a4a75 #e68a70 #ffe6a8'][N]), ag = N === 2 ? 2 : 1;
      const v = Math.round(3 + Math.sin((s.n + s.fase) * Math.PI / 2) * 3), bo = s.boca > .6 ? 2 : s.boca > .22 ? 1 : 0, pis = (t + .7) % 3.1 < .13 ? 1 : 0, pu = Math.round(s.bat * 4);
      K.onda(g, 556 + Math.sin(t) * 2, t, r, { amp: 5 * ag, comp: 58, v: 11 * ag, espuma: 1, ate: 600 });
      // polvo sanfoneiro boiando à esquerda; morsa no cais à direita
      poe(g, polvo(Math.floor((s.n + s.fase) * 3) % 6, bo, pis), 52, 612 - pu + Math.sin(t * 1.4) * 2);
      K.onda(g, 598 + Math.sin(t * 1.2 + 1) * 2, t + 3, r, { amp: 5 * ag, comp: 72, v: -15 * ag });
      poe(g, sprite('tablado', () => esculpe(130, 60, 20, 10, 1, e => { for (const x of [4, 74]) e.cil(x, 6, 12, 54, MT.escuraV, { z: -8 }); e.cai(-16, -3, 130, 12, MT.tabuas, { z: 4 }); for (const y of [20, 24, 28]) e.cih(2, y, 16, 5, MT.corda, { z: 6 }); })), 274, 606);
      poe(g, morsa(v, bo, pis), 300, 608 - pu);
      if (s.grave > .3) for (let k = 0; k < 6; k++) { const q = 1 - s.grave; g.fillStyle = k % 2 ? '#ffffff' : '#ffe9a8'; g.fillRect(Math.round(350 + (h2(k, 41) - .5) * 30 * (1 + q)), Math.round(526 + q * q * 30 - Math.sin(q * 3) * (10 + k * 2)), 2, 2); }
    },
    frente(g, t, s) {
      // notas musicais saindo da sanfona
      for (let k = 0; k < 4; k++) { const n = s.n - k, q = (s.n + s.fase - n) / 4; if (q > 1 || q < 0) continue; const x = 30 + h2(n, 51) * 46 + Math.sin(q * 6 + n) * 7, y = 512 - q * 66, c = sprite('nt' + (n & 3), () => esculpe(18, 22, 8, 18, 1, e => { const m = [MT.ouro, MT.rosa, MT.azul, MT.branco][n & 3]; e.esf(-2, 0, 4, 3, m); e.cai(1, -13, 2, 13, m, { bis: 0 }); e.cap(2, -12, 1.5, 7, -7, 1.5, m); })); g.globalAlpha = q > .7 ? (1 - q) / .3 : 1; poe(g, c, x, y); g.globalAlpha = 1; }
      if (N === 2) chuva(g, t + 5, 330, H, 60);
      if (N === 4) for (let k = 0; k < 34; k++) { const x = (h2(k, 61) * W + Math.sin(t * 2 + k) * 10 + W) % W, y = (h2(k, 62) * H + t * (34 + h2(k, 63) * 30)) % H; g.fillStyle = ['#ffe07a', '#ff7fb5', '#7fe6ff', '#a8ff9a', '#ffffff'][k % 5]; if (y > 70) g.fillRect(Math.round(x), Math.round(y), 2, Math.sin(t * 7 + k) > 0 ? 3 : 1); }
      if (N === 0 || N === 1) for (let k = 0; k < 14; k++) { const q = (t * .25 + h2(k, 71)) % 1; g.globalAlpha = Math.sin(q * 3.14) * .8; g.fillStyle = '#fff6d0'; g.fillRect(Math.round(h2(k, 72) * W + Math.sin(t + k) * 8), Math.round(600 - q * 190), 1 + (k & 1), 1 + (k & 1)); } g.globalAlpha = 1;
    }
  };
  function respingo(g, x, y, a) { if (a <= 0) return; for (let k = 0; k < 16; k++) { const q = 1 - a; g.fillStyle = k % 3 ? '#ffffff' : '#9be8dd'; g.globalAlpha = a; g.fillRect(Math.round(x + (h2(k, 81) - .5) * 46 * (.4 + q)), Math.round(y - Math.sin(q * 3.1) * (10 + h2(k, 82) * 26)), 2, 3); } g.globalAlpha = 1; }
  function chuva(g, t, y0, y1, n) { const h = y1 - y0; for (let k = 0; k < n; k++) { const v = 330 + h2(k, 91) * 160, y = y0 + (h2(k, 92) * h + t * v) % h, x = ((h2(k, 93) * (W + 60) - t * v * .28) % (W + 60) + W + 60) % (W + 60) - 30; g.globalAlpha = .35 + h2(k, 94) * .3; g.fillStyle = '#c2dcec'; for (let z = 0; z < 4; z++) g.fillRect(Math.round(x - z), Math.round(y + z * 3), 1, 3); } g.globalAlpha = 1; }
  return base;
};
