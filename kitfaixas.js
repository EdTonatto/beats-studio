// Kit do modo 4 faixas: peças prontas e variadas para os temas (gente, criaturas, dedões de vários tipos, botões por tipo de som,
// pintores de pista, chão e céu). Tudo aceita os materiais com textura do palco3d.js (mat(cor, { grao: 'couro', cor2 })).
function kitFaixas(K, hash) {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, osso, ap, caixa, rosca, torno, barra, capsula, esferaDe, superficie, extrusao, cantos, tubo, textura, sm } = K;
  const PI = Math.PI, TAU = PI * 2, { sin, cos, abs, floor, min, max, hypot } = Math;
  const memo = new Map(), m = (cor, o = {}) => { const k = cor + JSON.stringify(o); if (!memo.has(k)) memo.set(k, mat(cor, o)); return memo.get(k); };
  const luz = (cor, f = 1.3) => m(cor, { brilho: f, sombra: false });
  const esc = (cor, k) => '#' + [1, 3, 5].map(i => min(255, max(0, Math.round(k <= 1 ? parseInt(cor.slice(i, i + 2), 16) * k : 255 - (255 - parseInt(cor.slice(i, i + 2), 16)) * (2 - k)))).toString(16).padStart(2, '0')).join('');
  const dist = (A, B) => hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), entre = (A, B, k) => A.map((v, i) => v + (B[i] - v) * k);

  // ---------- malhas do kit ----------
  const X = {
    bloco: caixa(1, 1, 1, .1), mole: caixa(1, 1, 1, .26), aro: rosca(1, .07, 40, 8), aroFino: rosca(1, .035, 48, 6), pneu: rosca(1, .34, 40, 12),
    peito: torno([[0, 1], [.4, .99], [.78, .93], [.97, .8], [1, .62], [.93, .4], [.82, .2], [.8, .05], [.74, 0], [0, 0]], 22),
    saia: torno([[0, 1], [.5, 1], [.62, .8], [.8, .45], [1, 0], [.93, .01], [0, .1]], 36, (f, v, r) => v > .3 && v < .9 ? .07 * r * sin(f * 9) : 0),
    cabeca: esferaDe(22, 16, (f, e) => 1 + .06 * cos(f) * cos(e) - (e < 0 ? .1 * abs(sin(f)) * -e : 0)),
    membro: capsula(1, .78, 5), membroLonge: torno([[0, 0], [1, -.3], [.78, -4.7], [0, -5]], 7), prato: torno([[0, .22], [.2, .22], [.26, .12], [.6, .06], [1, -.04], [1, -.08], [.6, 0], [0, .02]], 44, (f, v, r) => 0),
    dente: torno([[0, 1], [.35, .62], [.7, .25], [1, 0], [0, -.02]], 10), garra: superficie(12, 12, (u, v) => { const a = u * TAU, r = (1 - v) ** .8; return [r * sin(a) * .8, v * 1.5 - .25 * v * v, r * cos(a) + 1.1 * v * v]; }),
    lua: extrusao(cantos(Array.from({ length: 22 }, (_, i) => { const a = i < 13 ? -PI / 2 + PI * 1.25 * i / 12 : PI * .75 - PI * 1.25 * (i - 13) / 8; return i < 13 ? [cos(a), sin(a)] : [cos(a) * .72 + .1, sin(a) * .72 + .1]; }), .02, 2), .3, .06),
    raio: extrusao([[.15, 1], [-.5, -.1], [-.05, -.1], [-.2, -1], [.5, .2], [.06, .2], [.4, 1]], .3, .06), gota: torno([[0, 1.5], [.1, 1.2], [.32, .8], [.62, .35], [.8, 0], [.78, -.3], [.55, -.62], [.25, -.78], [0, -.82]], 22),
    cristal: torno([[0, 1.3], [.55, .55], [.55, -.4], [0, -1]], 6), engrenagem: extrusao(Array.from({ length: 48 }, (_, i) => { const a = i / 48 * TAU, r = i % 4 < 2 ? 1 : .8; return [r * cos(a), r * sin(a)]; }), .3, .05),
    octo: torno(barra(1, 1, .08), 8), asa: extrusao(cantos([[0, .2], [.5, .55], [1.1, .6], [1.5, .35], [1.25, .2], [1.3, -.02], [1, -.1], [1, -.32], [.7, -.32], [.6, -.5], [.3, -.4], [0, -.25]], .08, 4), .08, .025),
    crina: superficie(18, 12, (u, v) => { const f = (u - .5) * PI * 1.5 + PI, e = v * 1.0; return [sin(f) * (.9 + .2 * e) * (v < .12 ? v / .12 : 1), 1 - e * 2 + .1 * sin(u * 40), cos(f) * (.9 + .15 * e) * (v < .12 ? v / .12 : 1)]; }),
  };
  // malhas simples para o que está longe (o motor troca sozinho)
  const longe = (a, b, z) => { a.lod = b; a.lodZ = z; }, seis = (r = .04) => extrusao([[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], 1, r, 1), mini = esferaDe(8, 5);
  longe(G.bola, G.bolinha, -7); longe(G.bolinha, mini, -14); longe(X.membro, X.membroLonge, -11); longe(X.mole, seis(.16), -9); longe(X.bloco, seis(.05), -4); longe(X.aro, rosca(1, .07, 16, 4), -8); longe(X.aroFino, rosca(1, .035, 18, 3), -8); longe(X.pneu, rosca(1, .34, 16, 6), -9); longe(G.cilindro, torno(barra(1, 1, .06), 10), -9);
  longe(X.peito, torno([[0, 1], [.6, .97], [1, .66], [.82, .2], [.74, 0]], 9), -9); longe(X.saia, torno([[0, 1], [.5, 1], [.8, .45], [1, 0]], 10), -9); longe(X.cabeca, mini, -13); longe(X.prato, torno([[0, .22], [.6, .06], [1, -.04]], 14), -9);
  const palito = (M, A, B, r, mt, perto = true) => poe(perto ? X.membro : X.membroLonge, mul(M, osso(A, B), S(r, dist(A, B) / 5, r)), mt);
  const DENTES = m('#e6dcc2', { ro: .3, grao: 'osso' }), PRETO = m('#15121a', { ro: .3 }), BRANCO = m('#e9e6ee', { ro: .15, brilho: .15 }), CROMO = m('#a9b0bf', { metal: .85, ro: .22, borda: .5, grao: 'escovado' }), OURO = m('#d79a1c', { metal: .85, ro: .22, borda: .6, grao: 'escovado' });

  // ---------- gente ----------
  const PELES = ['#f0c3a0', '#d79a6e', '#b87548', '#8c5230', '#5e3420', '#e3ae84'], CABELOS = ['#17100e', '#3b2116', '#7a4520', '#c98a2c', '#b3361e', '#2a2a34'];
  // o: { peles, cabelos (cores), roupas, calcas (materiais), estilos [0-6], extras: ['oculos','corrente','fone','celular','bastao','placa','chapeu','bandana','capacete'], asas(M, e), altura, cena(J, M) }
  function gente(M, v, l, e, o = {}) {
    const r = k => hash(v, k + 300), de = (L, k) => L[floor(r(k) * L.length)], perto = e.perto !== false;
    const pele = m(de(o.peles || PELES, 1), { ro: .5, pele: .5, grao: perto ? 'pele' : undefined, esc: 9 }), pelo = m(de(o.cabelos || CABELOS, 2), { ro: .55, borda: .5, grao: perto ? 'pelo' : undefined, esc: 9 });
    const roupa = de(o.roupas, 3), calca = de(o.calcas || o.roupas, 4), sapato = m(de(['#e8e4ea', '#c22b2b', '#20202a', '#2f62c9', '#e0a21c'], 5), { ro: .4 }), est = de(o.estilos || [0, 1, 2, 3, 4, 5, 6], 6), danca = floor(r(7) * 5), larg = .86 + .3 * r(8), saia = o.saia ?? r(9) < .3;
    const extra = o.extras ? de(o.extras, 10) : null, f = e.fase * PI + (r(11) < .3 ? PI / 2 : 0), b = abs(sin(f)), s = sin(f), festa = e.go < 1.3, alto = (o.altura || 1) * (.92 + .2 * r(12));
    const pula = (festa ? .3 : danca === 0 ? .2 : .06) * b, B = mul(M, S(alto), T(0, pula, 0), RY(-l * (.5 + .3 * r(13)) + (danca === 4 ? .4 * s : 0)));
    const q = [.07 * s * (danca === 1 ? 1.8 : 1), .74 - .05 * (1 - b), 0], incl = .09 * s * (danca === 1 ? 2 : 1), tr = mul(B, T(...q), RZ(-incl), RX(.06 * b)), cab = mul(tr, T(.02 * s, .74, .02), RZ(incl * 1.4), RX(.16 * b - .06), RY(.2 * sin(f / 2)));
    for (const k of [-1, 1]) {   // pernas e pés
      const pe = [k * .13 * larg + (danca === 1 ? .05 * k : 0), .06 + (k * s > 0 && danca !== 2 ? .1 * b : 0), 0], h = [q[0] + k * .1 * larg, q[1], 0], j = [(pe[0] + h[0]) / 2 + k * .03, .4, .1 + .06 * (1 - b)];
      palito(B, h, j, .1 * larg, saia ? pele : calca, perto); palito(B, j, pe, .078 * larg, saia ? pele : calca, perto); poe(perto ? G.bola : G.bolinha, mul(B, T(pe[0], pe[1] - .015, .06), S(.09, .065, .16)), sapato);
    }
    if (saia) poe(X.saia, mul(tr, T(0, -.3, 0), RY(.4 * s), S(.32 * larg, .42, .28)), calca); else poe(perto ? G.bola : G.bolinha, mul(tr, T(0, 0, 0), S(.19 * larg, .14, .14)), calca);
    poe(X.peito, mul(tr, T(0, .02, 0), S(.225 * larg, .54, .15)), roupa); poe(X.membroLonge, mul(tr, T(0, .68, .01), S(.055, .03, .055)), pele);
    if (perto && r(14) < .5) for (const k of [-1, 1]) poe(X.bloco, mul(tr, T(k * .1, .32, .13), RX(-.05), S(.09, .4, .04)), m(de(['#2b2b38', '#7a3b1c', '#d8c9a8', '#244a86'], 15), { ro: .5, grao: 'couro' }));   // jaqueta aberta
    const maos = [];
    for (const k of [-1, 1]) {   // braços: um jeito de dançar por pessoa
      const O = [k * .235 * larg, .5, 0]; let a1, a2, fr;
      if (festa || danca === 0) [a1, a2, fr] = [2.3 + .25 * b, 2.9, .1]; else if (danca === 1) [a1, a2, fr] = [2.1 + .3 * s * k, 2.7 + .5 * s, .1]; else if (danca === 2) [a1, a2, fr] = [.5, -.75 * b - .35, .95]; else if (danca === 3) [a1, a2, fr] = k > 0 ? [2.2, 2.6 + .5 * b, .3] : [.6, -.4, .3]; else [a1, a2, fr] = [.9, 1.9 + .5 * s * k, .45];
      const C = [O[0] + k * sin(a1) * .25, O[1] - cos(a1) * .25, .1 * fr], Q = [C[0] + k * sin(a2) * .24, C[1] - cos(a2) * .24, C[2] + .24 * fr];
      palito(tr, O, C, .068, roupa, perto); palito(tr, C, Q, .05, pele, perto); poe(G.bolinha, mul(tr, T(...Q), S(.065, .075, .05)), pele); maos.push(Q);
    }
    poe(perto ? X.cabeca : G.bolinha, mul(cab, T(0, .19, 0), S(.185, .225, .2)), pele);
    if (perto) {   // rosto
      for (const k of [-1, 1]) { poe(G.bolinha, mul(cab, T(k * .07, .215, .172), S(.036, .03, .022)), BRANCO); poe(G.bolinha, mul(cab, T(k * .07 + .006 * s, .213, .19), S(.017)), PRETO); poe(X.bloco, mul(cab, T(k * .072, .272 + .012 * e.bat, .18), RZ(-k * .14), S(.075, .016, .03)), pelo); poe(G.bolinha, mul(cab, T(k * .185, .19, 0), S(.03, .055, .04)), pele); }
      poe(G.bolinha, mul(cab, T(0, .165, .2), S(.026, .034, .036)), pele); poe(G.bolinha, mul(cab, T(0, .09, .172), S(.055, .014 + .03 * e.bat, .02)), m('#6b1420', { ro: .4 })); if (r(16) < .5) poe(X.bloco, mul(cab, T(0, .103 + .01 * e.bat, .188), S(.07, .014, .012)), BRANCO);
    }
    const bl = perto ? G.bola : G.bolinha;   // cabelo
    if (extra === 'capacete') { poe(bl, mul(cab, T(0, .22, -.01), S(.24, .26, .25)), o.casco || roupa); poe(bl, mul(cab, T(0, .21, .06), S(.21, .1, .21)), PRETO); }
    else if (est === 0) { poe(bl, mul(cab, T(0, .33, -.05), S(.29, .25, .26)), pelo); for (const k of [-1, 1]) poe(bl, mul(cab, T(k * .17, .26, -.06), S(.14, .17, .16)), pelo); }
    else if (est === 1) { poe(bl, mul(cab, T(0, .27, -.04), S(.2, .19, .21)), pelo); poe(X.crina, mul(cab, T(0, .12, -.03), RZ(.08 * s), S(.2, .3, .19)), pelo); }
    else if (est === 2) for (let k = 0; k < 5; k++) poe(bl, mul(cab, T(0, .4 - .035 * abs(k - 1.5), .13 - .09 * k), S(.035, .12, .07)), pelo);
    else if (est === 3) { poe(bl, mul(cab, T(0, .27, -.035), S(.195, .185, .205)), pelo); poe(bl, mul(cab, T(0, .47, -.07), S(.1)), pelo); }
    else if (est === 4) poe(bl, mul(cab, T(0, .265, -.03), S(.193, .18, .198)), pelo);
    else if (est === 5) { poe(bl, mul(cab, T(0, .27, -.03), S(.2, .16, .21)), roupa); poe(bl, mul(cab, T(0, .275, .16), S(.15, .02, .13)), roupa); poe(bl, mul(cab, T(0, .13, -.14), S(.15, .12, .08)), pelo); }
    else for (let k = 0; k < 9; k++) poe(bl, mul(cab, RY(k * .7 + 1), T(0, .24 - .03 * (k % 3), -.17), RZ(.1 * s), S(.035, .15, .035)), pelo);
    if (perto && est === 6) poe(bl, mul(cab, T(0, .28, -.02), S(.195, .165, .2)), pelo);
    if (extra === 'oculos') for (const k of [-1, 1]) poe(X.mole, mul(cab, T(k * .075, .212, .195), S(.12, .07, .03)), o.lente || PRETO);
    if (extra === 'corrente') { for (let k = 0; k < 9; k++) { const a = PI * (k / 8); poe(G.bolinha, mul(tr, T(-.12 * cos(a), .56 - .2 * sin(a), .13 + .03 * sin(a)), S(.022)), OURO); } poe(G.estrela, mul(tr, T(0, .33, .19), S(.05)), OURO); }
    if (extra === 'fone') { poe(X.aro, mul(cab, T(0, .23, 0), S(.225, .235, .5)), PRETO); for (const k of [-1, 1]) poe(G.cilindro, mul(cab, T(k * .21, .19, 0), RZ(PI / 2), S(.075, .06, .075)), o.brilho || luz('#ffb02e')); }
    if (extra === 'chapeu') { poe(G.cilindro, mul(cab, T(0, .36, 0), S(.31, .025, .31)), calca); poe(X.mole, mul(cab, T(0, .43, 0), S(.32, .17, .32)), calca); }
    if (extra === 'bandana') { poe(X.aro, mul(cab, T(0, .3, 0), RX(PI / 2 - .1), S(.19, .195, .5)), calca); }
    if (extra === 'celular') { const Q = maos[1]; poe(X.bloco, mul(tr, T(Q[0], Q[1] + .09, Q[2] + .04), S(.1, .18, .025)), PRETO); poe(X.bloco, mul(tr, T(Q[0], Q[1] + .09, Q[2] + .056), S(.085, .16, .01)), luz('#bfe4ff', .9)); }
    if (extra === 'bastao') for (const k of [0, 1]) { const Q = maos[k]; poe(G.cilindro, mul(tr, T(Q[0], Q[1] + .15, Q[2]), RZ((k ? -1 : 1) * .3 * s), S(.028, .34, .028)), o.brilho || luz(['#ff4fa0', '#3cf0c0', '#ffd23c'][v % 3])); }
    if (extra === 'placa') { const Q = maos[1]; poe(G.cilindro, mul(tr, T(Q[0], Q[1] + .12, Q[2]), S(.018, .4, .018)), CROMO); poe(X.mole, mul(tr, T(Q[0], Q[1] + .42, Q[2]), S(.4, .28, .04)), o.placa || luz('#ffe08a', .6)); poe(G.coracao, mul(tr, T(Q[0], Q[1] + .42, Q[2] + .03), S(.08, .08, .04)), luz('#ff3b50', .7)); }
    const J = { corpo: B, tronco: tr, cabeca: cab, maos, perto, s, b }; o.enfeite?.(J, M, v, e); return J;
  }

  // ---------- criaturas ----------
  // o: { pele, barriga, chifre, olho (materiais), forma: 'gordo' | 'alto' | 'gota', olhos 1-4, chifres 'curvo' | 'reto' | 'antena' | '', dentes, bracos 'braco' | 'tentaculo', espinhos, cauda }
  function criatura(M, v, l, e, o) {
    const perto = e.perto !== false, f = e.fase * PI + v, b = abs(sin(f)), s = sin(f), festa = e.go < 1.3, forma = o.forma || ['gordo', 'alto', 'gota'][v % 3], [lx, ly] = { gordo: [.5, .55], alto: [.33, .8], gota: [.44, .66] }[forma];
    const B = mul(M, T(0, (festa ? .35 : .14) * b, 0), RY(-l * .5), RZ(.09 * s), S(1 + .05 * (1 - b), 1 - .06 * (1 - b), 1 + .05 * (1 - b))), bl = perto ? G.bola : G.bolinha, cy = .16 + ly;
    poe(bl, mul(B, T(0, cy, 0), S(lx, ly, lx * .85)), o.pele); if (forma === 'gota') poe(bl, mul(B, T(0, cy + ly * .7, 0), S(lx * .62, ly * .5, lx * .6)), o.pele);
    if (o.barriga) poe(bl, mul(B, T(0, cy - ly * .2, lx * .22), S(lx * .72, ly * .62, lx * .7)), o.barriga);
    for (const k of [-1, 1]) {
      poe(bl, mul(B, T(k * lx * .5, .1, .1), S(.17, .12, .24)), o.pele); if (perto) for (const d of [-1, 0, 1]) poe(X.dente, mul(B, T(k * lx * .5 + d * .08, .06, .3), RX(PI / 2), S(.035, .1, .035)), o.chifre || DENTES);
      const O = [k * lx * .85, cy + ly * .25, .05], a = festa ? 2.6 : 1.2 + .9 * sin(f + (k > 0 ? 1.5 : 0));
      if (o.bracos === 'tentaculo') { let P = O; for (let n = 0; n < 6; n++) { const w = a + .35 * sin(f * 1.3 + n * .8), Q = [P[0] + k * sin(w) * .14, P[1] - cos(w) * .14, P[2] + .03]; palito(B, P, Q, .085 - .011 * n, o.pele, false); if (perto && n % 2) poe(G.bolinha, mul(B, T(Q[0], Q[1], Q[2] + .05), S(.03)), o.barriga || o.pele); P = Q; } }
      else { const C = [O[0] + k * sin(a) * .26, O[1] - cos(a) * .26, .12], Q = [C[0] + k * sin(a + .5) * .25, C[1] - cos(a + .5) * .25, .2]; palito(B, O, C, .1, o.pele, perto); palito(B, C, Q, .085, o.pele, perto); poe(bl, mul(B, T(...Q), S(.12)), o.pele); if (perto) for (const d of [-1, 0, 1]) poe(X.dente, mul(B, T(Q[0] + d * .06, Q[1] + (cos(a + .5) < 0 ? .08 : -.08), Q[2] + .05), RX(cos(a + .5) < 0 ? 0 : PI), S(.03, .11, .03)), o.chifre || DENTES); }
      const ch = o.chifres ?? 'curvo', topo = cy + ly * (forma === 'gota' ? 1.05 : .82);
      if (ch === 'curvo') poe(X.garra, mul(B, T(k * lx * .5, topo, 0), RY(k * 1.35), RX(.15), S(.11, .26, .16)), o.chifre || DENTES); else if (ch === 'reto') poe(X.dente, mul(B, T(k * lx * .42, topo, 0), RZ(-k * .35), S(.08, .38, .08)), o.chifre || DENTES);
      else if (ch === 'antena') { palito(B, [k * lx * .3, topo, 0], [k * lx * .55 + .05 * s, topo + .35, 0], .025, o.pele, false); poe(G.bolinha, mul(B, T(k * lx * .55 + .05 * s, topo + .38, 0), S(.075 + .02 * e.bat)), o.olho || luz('#ffd23c')); }
    }
    const no = o.olhos ?? 1 + v % 3, ey = cy + ly * (forma === 'gota' ? .68 : .42), ez = lx * (forma === 'gota' ? .56 : .76);
    for (let n = 0; n < no; n++) { const x = (n - (no - 1) / 2) * (no === 1 ? 0 : lx * .55), rr = no === 1 ? .19 : .13 - .01 * no; poe(bl, mul(B, T(x, ey - .04 * abs(n - (no - 1) / 2), ez - .3 * x * x), S(rr, rr * (.75 + .3 * e.bat), rr * .6)), BRANCO); if (perto) { poe(G.bola, mul(B, T(x + .02 * s, ey - .04 * abs(n - (no - 1) / 2), ez - .3 * x * x + rr * .45), S(rr * .55, rr * .55, rr * .25)), o.olho || luz('#ffb02e', .7)); poe(G.bolinha, mul(B, T(x + .025 * s, ey - .04 * abs(n - (no - 1) / 2), ez - .3 * x * x + rr * .64), S(rr * .2, rr * .4, rr * .12)), PRETO); } }
    const by = cy + (forma === 'gota' ? ly * .25 : -.02), ab = .05 + (festa ? .13 : .08 * e.bat); poe(bl, mul(B, T(0, by, lx * .8), S(lx * .5, ab, .1)), m('#3a0c18', { ro: .4 }));
    if (perto) { for (let n = 0; n < 5; n++) poe(X.dente, mul(B, T((n - 2) * lx * .19, by + ab * .85, lx * .8 + .08 - .02 * abs(n - 2)), RX(PI), S(.032, .08, .03)), DENTES); poe(G.bolinha, mul(B, T(0, by - ab * .5, lx * .8 + .05), S(lx * .25, ab * .5, .07)), m('#d8506a', { ro: .3 })); }
    if (o.espinhos) for (let n = 0; n < 5; n++) { const a = -.2 + n * .42; poe(X.dente, mul(B, T(0, cy + ly * cos(a), -lx * .85 * sin(a)), RX(-a), S(.07, .2, .07)), o.chifre || DENTES); }
    return { corpo: B, topo: cy + ly };
  }

  // ---------- dedões ----------
  // Esculpido como dedo de verdade: base grossa, nó, polpa e unha. estilo: 'humano', 'monstro', 'animal', 'robo', 'esqueleto', 'zumbi', 'pedra', 'madeira', 'tentaculo'.
  // o: { pele, unha, manga, anel, detalhe, palma (materiais), grosso, unhaLonga, fino, rugas(v, angulo), pulseira(quadro, lado), enfeite(tubo, lado, e) }
  const cr = (P, v) => { const n = P.length - 3, k = min(n - 1, floor(v * n)), t = v * n - k, [a, b, c, d] = [P[k], P[k + 1], P[k + 2], P[k + 3]]; return b.map((_, i) => .5 * (2 * b[i] + (c[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c[i] + d[i]) * t * t * t)); };
  const perfil = (L, v) => { let i = 1; while (i < L.length - 1 && L[i][0] < v) i++; const [a, x] = L[i - 1], [b, y] = L[i]; return x + (y - x) * sm((v - a) / (b - a)); };
  function dedao(estilo, { lado, base, junta, ponta, desce }, o = {}) {
    const gr = .84 * (o.grosso || 1), tw = -lado * .5, dir = ponta.map((p, i) => p - junta[i]), L = hypot(...dir), fim = ponta.map((p, i) => p + dir[i] / L * .2), tras = base.map((p, i) => p + (p - junta[i]) * .9 + [lado * .25, -.1, .35][i]), tras2 = tras.map((p, i) => p + (p - base[i]));
    const P = [tras2, tras, base, junta, fim, fim.map((p, i) => p + dir[i] * .6)], eixo = v => cr(P, v), id = estilo + lado, dobra = abs(junta[1] - (base[1] + ponta[1]) / 2);
    const PERF = o.perfil || (estilo === 'monstro' ? [[0, .74], [.33, .56], [.5, .44], [.64, .53], [.76, .4], [.9, .43], [1, .2]] : estilo === 'animal' ? [[0, .72], [.33, .58], [.6, .5], [.75, .47], [.9, .5], [1, .3]] : estilo === 'tentaculo' ? [[0, .7], [.4, .52], [.7, .4], [.9, .3], [1, .2]] : estilo === 'pedra' ? [[0, .74], [.34, .58], [.5, .42], [.55, .5], [.66, .5], [.7, .36], [.74, .44], [.92, .42], [1, .26]] : [[0, .7], [.33, .52], [.5, .4], [.655, .425], [.76, .345], [.88, .385], [.96, .33], [1, .24]]);
    const cor = v => (v > .94 ? Math.sqrt(max(0, 1 - ((v - .94) / .06) ** 2)) : 1), rug = v => (estilo === 'humano' || estilo === 'zumbi' ? .012 * sin(v * 210) * max(0, 1 - abs(v - .66) / .045) : 0);
    const raio = (v, a) => {
      let r = perfil(PERF, v) * gr; const c = cos(a - tw);
      r *= 1 + (c > 0 ? -.16 * c * c : .06 * c * c * (v > .72 ? 1.6 : 1));                       // achatado em cima, polpa embaixo
      r += rug(v) * max(0, c) * 2;
      if (estilo === 'monstro') r *= 1 + .07 * sin(v * 60 + 2 * sin(a * 2)) * max(0, .3 + c) + .05 * sin(a * 5 + v * 30);
      if (estilo === 'zumbi') r *= 1 + .05 * sin(a * 3 + v * 33) * sin(v * 47);
      if (estilo === 'pedra') r *= 1 + .1 * Math.sign(sin(a * 3.5 + floor(v * 9) * 1.7)) * .6 + .04 * sin(a * 9);
      if (estilo === 'tentaculo') r *= 1 + .035 * sin(v * 120);
      if (o.rugas) r *= 1 + o.rugas(v, Math.atan2(sin(a - tw), c));
      return r * cor(v);
    };
    const pele = o.pele || m('#c98a62', { ro: .5, pele: .6, grao: 'pele', esc: 8, cor2: '#a34f38' });
    const quadroDe = eixo2 => 0;
    if (estilo === 'esqueleto') return dedaoOsso({ lado, base, junta, ponta: fim, desce, tras }, o);
    if (estilo === 'robo') return dedaoRobo({ lado, base, junta, ponta: fim, desce, tras, eixo }, o);
    const t = tubo(id + (o.fino ? 'f' : ''), eixo, raio, o.fino ? { nu: 56, nv: 190 } : { nu: 28, nv: 72 }); poe(t, T(0), { ...pele, guv: [.42, 5] });
    // unha, garra ou almofadinhas
    if (estilo === 'humano' || estilo === 'zumbi' || estilo === 'madeira') {
      const vf = o.unhaLonga ? 1.0 : .972, un = tubo(id + 'u', eixo, (v, a) => (perfil(PERF, min(v, .955)) * gr) * (1 - .16 * cos(a - tw) ** 2) * (1.035 - (v > .955 ? (v - .955) * 3.2 : 0)) + .004, { nu: 14, nv: 14, v: [.82, vf], ang: (u, k) => tw + u * .98 * Math.sqrt(max(0, 1 - max(0, 1 - k * 2.4) ** 2.4)) * (k > .9 ? 1 - (k - .9) * (o.unhaLonga ? 3.5 : 1.6) : 1) });
      poe(un, T(0), o.unha || m('#e8a896', { ro: .16, borda: .6 }));
    } else if (estilo === 'monstro') poe(X.garra, mul(t.pele(.9, tw, .82), RX(PI / 2 - .35), S(.27 * gr, .48, .2)), o.unha || m('#2a1d18', { ro: .25, borda: .7, grao: 'osso', cor2: '#6b4a30' }));
    else if (estilo === 'animal') { for (const a of [-.75, 0, .75]) poe(X.garra, mul(t.pele(.955, a + tw, .78), RX(PI / 2 - .4), S(.1, .3, .09)), o.unha || m('#2a2226', { ro: .2, borda: .6 })); for (let n = 0; n < 26; n++) { const v = .3 + .6 * (n / 26), a = (n * 2.4) % 2.6 - 1.3; poe(X.dente, mul(t.pele(v, a, .93), RX(1.15), S(.055, .2, .03)), pele); } }
    else if (estilo === 'tentaculo') for (let n = 0; n < 12; n++) for (const a of [-1.25, 1.25]) { const v = .36 + n * .05, r = .13 - .006 * n; poe(X.aro, mul(t.pele(v, a, 1.0), RX(PI / 2), S(r * .75)), o.unha || m('#e8a0b8', { ro: .3 })); }
    if (estilo === 'monstro') for (let n = 0; n < 7; n++) poe(X.dente, mul(t.pele(.3 + n * .075, .1 * sin(n * 5), .92), RX(-1), S(.13 - .008 * n, .42 - .03 * n, .13 - .008 * n)), o.detalhe || o.unha || DENTES);
    if (estilo === 'zumbi') { poe(G.bola, mul(t.pele(.55, -lado * .6, .86), S(.13, .09, .24)), m('#7a1822', { ro: .25, grao: 'couro', esc: 14 })); poe(X.membro, mul(t.pele(.62, -lado * .6, .9), RX(-PI / 2), S(.045, .07, .045)), DENTES); for (let n = 0; n < 4; n++) poe(X.bloco, mul(t.pele(.42 + n * .02, lado * .5, 1.0), S(.17, .02, .02)), PRETO); }
    if (estilo === 'madeira') { poe(G.cilindro, mul(t.quadro(.655), RY(PI / 2), RZ(PI / 2), S(.09, .98 * gr, .09)), o.detalhe || OURO); }
    if (o.anel) { const A = t.quadro(.47); poe(rosca2, mul(A, S(.415 * gr, .37 * gr, .42)), o.anel); poe(X.cristal, mul(t.pele(.47, 0, 1.02), S(.12, .1, .12)), o.pedraAnel || luz('#3cc8ff', .5)); }
    if (o.manga) { const mg = tubo(id + 'm', eixo, (v, a) => perfil([[0, .84], [.3, .66], [.39, .62], [.4, .5]], v) * gr * (1 + .035 * sin(v * 90 + 2 * sin(a * 2))), { nu: 24, nv: 26, v: [0, o.mangaAte || .4] }); poe(mg, T(0), { ...o.manga, guv: [.55, 5] }); if (o.punho) poe(rosca3, mul(t.quadro((o.mangaAte || .4) - .015), S(.6 * gr, .55 * gr, .7)), o.punho); }
    // mão por trás: palma e os outros dedos fechados em volta do aparelho
    if (!o.semPalma) for (let n = 0; n < 3; n++) { const A = [base[0] + lado * (.55 + .02 * n), base[1] - .32 - .1 * n, base[2] + .3 + .42 * n], C = [A[0] - lado * .55, A[1] - .1, A[2] + .02]; poe(X.membro, mul(osso(A, C), S(.2 * gr, .1, .2 * gr)), o.palma || pele); }
    o.enfeite?.(t, lado, eixo); return t;
  }
  const rosca2 = rosca(1, .13, 40, 10), rosca3 = rosca(1, .1, 40, 10);
  const falangeM = torno([[0, .06], [.5, .05], [.92, -.02], [1, -.1], [.86, -.2], [.56, -.3], [.46, -.5], [.5, -.68], [.72, -.8], [.86, -.9], [.7, -.99], [0, -1.02]], 22, (f, v, r) => (v < .35 || v > .75) ? .16 * r * cos(f * 2) : 0);
  function dedaoOsso({ lado, base, junta, ponta, desce, tras }, o) {
    const mt = o.pele || m('#b39c66', { ro: .55, borda: .3, grao: 'osso', cor2: '#4a3820' }), f = (A, B, r) => poe(falangeM, mul(osso(A, B), S(r, dist(A, B), r)), mt), tend = o.detalhe || m('#6b1f28', { ro: .35, borda: .5, grao: 'couro', esc: 14 });
    f(tras, entre(base, junta, .02), .4); f(entre(base, junta, .07), entre(base, junta, .97), .33); const M1 = entre(junta, ponta, .52); f(entre(junta, ponta, .04), M1, .26); f(entre(junta, ponta, .56), ponta, .235);
    poe(X.dente, mul(osso(ponta, junta), T(0, -.05, 0), S(.15, .2, .15)), mt);
    for (const s of [-1, 1]) { palito(T(0), [base[0] + s * .18, base[1] + .06, base[2]], [junta[0] + s * .14, junta[1] + .06, junta[2]], .035, tend, false); }
    for (let n = 0; n < 3; n++) { const A = [base[0] + lado * (.5 + .04 * n), base[1] - .2 - .1 * n, base[2] + .4 + .4 * n], C = [A[0] - lado * .5, A[1] - .06, A[2]]; f(A, C, .17); }
    o.enfeite?.(null, lado); return null;
  }
  function dedaoRobo({ lado, base, junta, ponta, desce, tras }, o) {
    const casco = o.pele || m('#6f7a9c', { metal: .6, ro: .34, borda: .5, grao: 'painel', esc: 5, cor2: '#2fd8ff' }), jun = o.detalhe || m('#1d1a28', { metal: .7, ro: .35, borda: .6, grao: 'escovado' }), lz = o.unha || luz('#2fd8ff'), cr1 = CROMO;
    const seg = (A, B, a, b, id) => { const t = tubo(id + lado, v => entre(A, B, v), (v, g) => (a + (b - a) * v) * (1 - .14 * cos(g) ** 2) * (1 + .05 * Math.sign(cos(g * 3))) * (v < .06 ? .72 + v * 4.6 : v > .94 ? 1 - (v - .94) * 5 : 1) * (v <= 0 || v >= 1 ? 0 : 1), { nu: 36, nv: 26 }); poe(t, T(0), { ...casco, guv: [.45, dist(A, B) * 1.2] }); return t; };
    const a = seg(tras, entre(base, junta, -.05), .66, .52, 'ra'), b = seg(entre(base, junta, .1), entre(base, junta, .9), .5, .4, 'rb'), c = seg(entre(junta, ponta, .1), entre(junta, ponta, .6), .37, .33, 'rc'), d = seg(entre(junta, ponta, .66), ponta, .34, .27, 'rd');
    for (const [t, v, r] of [[a, .97, .42], [b, .02, .43], [b, .98, .36], [c, .02, .33], [c, .99, .27], [d, .02, .28]]) poe(rosca3, mul(t.quadro(v), S(r)), jun);
    poe(G.cilindro, mul(T(...junta), RZ(PI / 2), RX(.5), S(.27, .78, .27)), jun); for (const s of [-1, 1]) { poe(G.cilindro, mul(T(junta[0] + s * .4, junta[1], junta[2]), RZ(PI / 2), S(.18, .05, .18)), cr1); poe(X.aro, mul(T(junta[0] + s * .43, junta[1], junta[2]), RY(PI / 2), S(.12)), lz);
      palito(T(0), [base[0] + s * .36, base[1] + .3, base[2] - .1], [junta[0] + s * .26, junta[1] + .24, junta[2] + .1], .05, cr1); }
    for (const v of [.3, .5, .7]) poe(X.mole, mul(b.pele(v, 0, 1.0), S(.3, .05, .1)), v === .5 ? lz : jun);
    poe(X.mole, mul(d.pele(.55, 0, .99), S(.26, .05, .3)), lz); poe(X.mole, mul(c.pele(.5, 0, 1.0), S(.2, .05, .16)), jun);
    for (let n = 0; n < 3; n++) { const A = [base[0] + lado * (.62 + .02 * n), base[1] - .3 - .1 * n, base[2] + .3 + .42 * n]; poe(X.mole, mul(T(A[0] - lado * .25, A[1], A[2]), S(.7, .32, .34)), casco); poe(X.bloco, mul(T(A[0] - lado * .5, A[1] + .02, A[2]), S(.08, .34, .36)), lz); }
    o.enfeite?.(b, lado); return b;
  }

  // ---------- botões por tipo de som (raio 1, base em y = 0). cor = { nota, luz, fosco } da faixa; e.v = 0 ou 1 (qual faixa da mão) ----------
  const couroT = m('#d8c8a4', { ro: .6, grao: 'couro', esc: 6, cor2: '#8a7048' }), grade = m('#b8bcc8', { metal: .8, ro: .3, borda: .6, grao: 'tecido', esc: 9, rel: .03, cor2: '#22242c' }), madeiraT = m('#7a4726', { ro: .5, grao: 'madeira', cor2: '#3a1d0e' });
  const notas = {
    bumbo(M, c, e) {   // tambor grave: casco colorido, aros, afinadores e pele que afunda
      poe(G.cilindro, mul(M, T(0, .42, 0), S(.92, .8, .92)), c.nota); for (const y of [.06, .8]) poe(X.aro, mul(M, T(0, y, 0), RX(PI / 2), S(.95, .95, 1.2)), CROMO);
      for (let k = 0; k < 8; k++) poe(X.mole, mul(M, RY(k * PI / 4), T(0, .43, .95), S(.1, .5, .1)), CROMO);
      poe(G.cilindro, mul(M, T(0, .82, 0), S(.84, .06, .84)), couroT); poe(G.cilindro, mul(M, T(0, .87, 0), S(.4 + .12 * e.bat, .05, .4 + .12 * e.bat)), c.luz);
    },
    baixo(M, c, e) {   // alto-falante: cone que respira
      poe(X.octo, mul(M, T(0, .24, 0), S(1.02, .46, 1.02)), c.fosco); poe(X.pneu, mul(M, T(0, .5, 0), RX(PI / 2), S(.68, .68, .34)), PRETO); for (const r of [.5, .34]) poe(X.aro, mul(M, T(0, .5 + .14 * e.bat, 0), RX(PI / 2), S(r)), c.nota);
      poe(G.bola, mul(M, T(0, .5 + .16 * e.bat, 0), S(.26, .16, .26)), c.luz); for (let k = 0; k < 8; k++) poe(G.bolinha, mul(M, RY(k * PI / 4 + PI / 8), T(0, .48, .88), S(.07)), CROMO);
    },
    caixa(M, c, e) {   // caixa rasa com esteira e baquetas cruzadas
      poe(G.cilindro, mul(M, T(0, .26, 0), S(.95, .46, .95)), CROMO); poe(G.cilindro, mul(M, T(0, .27, 0), S(.97, .22, .97)), c.nota); poe(G.cilindro, mul(M, T(0, .5, 0), S(.86, .05, .86)), BRANCO); poe(X.aro, mul(M, T(0, .5, 0), RX(PI / 2), S(.92)), c.luz);
      for (const s of [-1, 1]) { poe(X.membro, mul(M, T(s * .62, .62, .62), RY(s * PI / 4), RX(PI / 2), S(.075, .34, .075)), madeiraT); poe(G.bolinha, mul(M, T(-s * .55, .62, -.55), S(.12)), madeiraT); }
    },
    prato(M, c, e) {   // prato de bateria balançando
      poe(G.cilindro, mul(M, T(0, .1, 0), S(.5, .18, .5)), c.fosco); poe(X.prato, mul(M, T(0, .42, 0), RX(.16 * sin(e.t * 9)), RZ(.16 * cos(e.t * 9)), S(1.02, 1.1, 1.02)), OURO); for (const r of [.45, .7]) poe(X.aroFino, mul(M, T(0, .47, 0), RX(PI / 2), S(r)), c.nota); poe(G.bola, mul(M, T(0, .72, 0), S(.15)), c.luz);
    },
    melodia(M, c, e) {   // cristal girando com uma nota musical dentro da base
      poe(G.cilindro, mul(M, T(0, .12, 0), S(.86, .22, .86)), c.fosco); poe(X.aro, mul(M, T(0, .24, 0), RX(PI / 2), S(.78)), c.luz); poe(X.cristal, mul(M, T(0, .95 + .06 * sin(e.t * 5), 0), RY(e.t * 2.6), S(.62, .56, .62)), c.nota);
      for (let k = 0; k < 3; k++) poe(G.bolinha, mul(M, RY(e.t * 3 + k * TAU / 3), T(0, .5 + .2 * k, .85), S(.09)), c.luz);
    },
    voz(M, c, e) {   // microfone deitado, com a grade brilhando
      poe(G.cilindro, mul(M, T(0, .1, 0), S(.92, .2, .92)), c.fosco); const B = mul(M, T(0, .5, .1), RX(-.5 + .08 * sin(e.t * 7))); poe(X.membro, mul(B, T(0, 0, .3), RX(-PI / 2), S(.24, .16, .24)), PRETO); poe(G.bola, mul(B, T(0, 0, -.42), S(.42, .4, .44)), grade); poe(X.aro, mul(B, T(0, 0, -.2), S(.4)), c.luz); poe(X.mole, mul(B, T(0, .22, .35), S(.1, .06, .2)), c.nota);
      for (let k = 0; k < 2; k++) poe(X.aroFino, mul(M, T(0, .24, 0), RX(PI / 2), S(.6 + .3 * ((e.t * 1.6 + k / 2) % 1))), c.nota);
    },
    guitarra(M, c, e) {   // guitarra elétrica com cordas que vibram
      poe(G.cilindro, mul(M, T(0, .08, 0), S(.92, .16, .92)), c.fosco); const B = mul(M, T(0, .4, 0), RY(.7 + .1 * sin(e.t * 6)));
      for (const [x, z, r] of [[-.2, .42, .42], [.2, .42, .42], [-.16, 0, .3], [.17, .02, .27]]) poe(G.cilindro, mul(B, T(x, 0, z), S(r, .26, r)), c.nota); poe(X.garra, mul(B, T(.33, 0, -.1), RX(-PI / 2), S(.12, .22, .1)), c.nota); poe(X.mole, mul(B, T(0, .1, -.62), S(.17, .12, 1)), madeiraT); poe(X.mole, mul(B, T(0, .1, -1.15), S(.26, .12, .3)), c.nota);
      for (const z of [.2, .5]) poe(X.mole, mul(B, T(0, .16, z), S(.36, .08, .1)), CROMO); for (let k = 0; k < 4; k++) poe(X.bloco, mul(B, T((k - 1.5) * .04 + .01 * sin(e.t * 40 + k), .2, -.28), S(.012, .012, 1.7)), c.luz);
    },
    teclado(M, c, e) {   // teclas que afundam
      poe(X.mole, mul(M, T(0, .18, 0), S(1.8, .34, 1.4)), c.fosco); for (let k = 0; k < 5; k++) poe(X.mole, mul(M, T((k - 2) * .32, .38 - .08 * (floor(e.t * 8 + e.i) % 5 === k), .08), S(.29, .16, 1.05)), floor(e.t * 8 + e.i) % 5 === k ? c.luz : BRANCO); for (const k of [0, 1, 3]) poe(X.mole, mul(M, T((k - 1.5) * .32, .5, -.14), S(.17, .16, .62)), PRETO); poe(X.mole, mul(M, T(0, .4, -.58), S(1.7, .14, .16)), c.nota);
    },
    ouro(M, c, e) {   // dourado: estrela sobre coroa de raios
      poe(X.engrenagem, mul(M, T(0, .16, 0), RX(-PI / 2), RZ(e.t), S(1.12, 1.12, .8)), OURO); poe(G.cilindro, mul(M, T(0, .3, 0), S(.86, .3, .86)), c.nota); poe(G.estrela, mul(M, T(0, .62 + .06 * e.bat, 0), RX(-PI / 2 + .25), RZ(e.t * 1.4), S(.66, .66, .5)), c.luz);
    },
  };

  // ---------- pintores (canvas 2D) ----------
  const rnd = (n, k = 0) => hash(n + 5000, k + 900);
  // desenha com repetição nas bordas, para o ladrilho não mostrar emenda
  const rep = (x, w, h, f) => { for (const a of [-w, 0, w]) for (const b of [-h, 0, h]) { x.save(); x.translate(a, b); f(x); x.restore(); } };
  const P = {
    base(x, w, h, cor) { x.fillStyle = cor; x.fillRect(0, 0, w, h); },
    manchas(x, w, h, cores, n = 40, r = .2, a = .25, s = 1) { for (let i = 0; i < n; i++) { const X0 = rnd(i, s) * w, Y0 = rnd(i, s + 1) * h, R = w * r * (.3 + rnd(i, s + 2)); rep(x, w, h, g => { const d = g.createRadialGradient(X0, Y0, 0, X0, Y0, R); d.addColorStop(0, cores[i % cores.length]); d.addColorStop(1, cores[i % cores.length] + '00'); g.globalAlpha = a; g.fillStyle = d; g.fillRect(X0 - R, Y0 - R, 2 * R, 2 * R); }); } x.globalAlpha = 1; },
    graos(x, w, h, cores, n = 3000, t = 2, a = .35, s = 9) { for (let i = 0; i < n; i++) { x.globalAlpha = a * rnd(i, s + 3); x.fillStyle = cores[i % cores.length]; const r = t * (.4 + rnd(i, s + 2)); x.fillRect(rnd(i, s) * w, rnd(i, s + 1) * h, r, r); } x.globalAlpha = 1; },
    rachaduras(x, w, h, cor, n = 8, larg = 2, s = 20) { x.lineCap = 'round'; for (let i = 0; i < n; i++) { const X0 = rnd(i, s) * w, Y0 = rnd(i, s + 1) * h; rep(x, w, h, g => { let a = rnd(i, s + 2) * TAU, px = X0, py = Y0; for (let k = 0; k < 14; k++) { a += (rnd(i * 31 + k, s + 3) - .5) * 1.5; const nx = px + cos(a) * w * .035, ny = py + sin(a) * w * .035; g.strokeStyle = cor; g.lineWidth = larg * (1 - k / 15); g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke(); px = nx; py = ny; } }); } },
    tabuas(x, w, h, cores, nx = 8, s = 40) { x.fillStyle = esc(cores[0], .35); x.fillRect(0, 0, w, h); const L = w / nx; for (let i = 0; i < nx; i++) for (let j = 0; j < 3; j++) { const Y = (j / 3 + (i % 2) / 6) * h, c = cores[floor(rnd(i * 7 + j, s) * cores.length)]; rep(x, w, h, g => { g.fillStyle = c; g.fillRect(i * L + 1.5, Y + 1.5, L - 3, h / 3 - 3); g.strokeStyle = '#00000040'; g.lineWidth = 1.4; for (let k = 1; k < 6; k++) { g.beginPath(); for (let q = 0; q <= 8; q++) g[q ? 'lineTo' : 'moveTo'](i * L + L * k / 6 + 2.5 * sin(q * 1.3 + i * 2 + k + j), Y + q / 8 * h / 3); g.stroke(); } for (const d of [6, h / 3 - 8]) { g.fillStyle = '#00000088'; g.beginPath(); g.arc(i * L + L / 2, Y + d, 2.4, 0, TAU); g.fill(); } }); } },
    pedras(x, w, h, cores, nx = 6, ny = 6, s = 60, junta = 5) { x.fillStyle = esc(cores[0], .35); x.fillRect(0, 0, w, h); const L = w / nx, A = h / ny; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const c = cores[floor(rnd(i * 13 + j, s) * cores.length)], X0 = (i + (j % 2) / 2) * L; rep(x, w, h, g => { const d = g.createLinearGradient(X0, j * A, X0 + L * .4, (j + 1) * A); d.addColorStop(0, esc(c, 1.18)); d.addColorStop(.25, c); d.addColorStop(1, esc(c, .62)); g.fillStyle = d; g.beginPath(); g.roundRect(X0 + junta / 2, j * A + junta / 2, L - junta, A - junta, 8 + 8 * rnd(i, j + s)); g.fill(); }); } },
    grade(x, w, h, cor, nx, ny, larg = 2, brilho = 0) { x.strokeStyle = cor; x.lineWidth = larg; x.shadowColor = cor; x.shadowBlur = brilho; for (let i = 0; i <= nx; i++) { x.beginPath(); x.moveTo(i * w / nx, 0); x.lineTo(i * w / nx, h); x.stroke(); } for (let j = 0; j <= ny; j++) { x.beginPath(); x.moveTo(0, j * h / ny); x.lineTo(w, j * h / ny); x.stroke(); } x.shadowBlur = 0; },
    circuito(x, w, h, cor, n = 26, s = 80) { x.lineWidth = 2.4; for (let i = 0; i < n; i++) { const X0 = floor(rnd(i, s) * 16) * w / 16, Y0 = floor(rnd(i, s + 1) * 16) * h / 16, a = (1 + floor(rnd(i, s + 2) * 4)) * h / 16, b = (rnd(i, s + 3) < .5 ? -1 : 1) * w / 16; rep(x, w, h, g => { g.strokeStyle = g.fillStyle = cor; g.globalAlpha = .35 + .5 * rnd(i, s + 4); g.beginPath(); g.moveTo(X0, Y0); g.lineTo(X0, Y0 + a); g.lineTo(X0 + b, Y0 + a + abs(b)); g.lineTo(X0 + b, Y0 + 2 * a + abs(b)); g.stroke(); g.beginPath(); g.arc(X0, Y0, 5, 0, TAU); g.fill(); }); } x.globalAlpha = 1; },
    // céu (sem repetição)
    degrade(x, w, h, paradas) { const d = x.createLinearGradient(0, 0, 0, h); paradas.forEach((c, i) => Array.isArray(c) ? d.addColorStop(c[0], c[1]) : d.addColorStop(i / (paradas.length - 1), c)); x.fillStyle = d; x.fillRect(0, 0, w, h); },
    estrelas(x, w, h, n = 200, cor = '#ffffff', s = 100) { for (let i = 0; i < n; i++) { const X0 = rnd(i, s) * w, Y0 = rnd(i, s + 1) * h, r = .8 + 2.6 * rnd(i, s + 2) ** 4; x.globalAlpha = .3 + .7 * rnd(i, s + 3); x.fillStyle = cor; x.beginPath(); x.arc(X0, Y0, r, 0, TAU); x.fill(); if (r > 2) { x.globalAlpha *= .4; x.fillRect(X0 - r * 5, Y0 - .5, r * 10, 1); x.fillRect(X0 - .5, Y0 - r * 5, 1, r * 10); } } x.globalAlpha = 1; },
    nuvens(x, w, h, cores, n = 14, y0 = .3, y1 = .9, s = 120, a = .5) { for (let i = 0; i < n; i++) { const X0 = rnd(i, s) * w * 1.1 - .05 * w, Y0 = (y0 + (y1 - y0) * i / n) * h, R = w * (.03 + .05 * rnd(i, s + 2)); for (let k = 0; k < 46; k++) { const X1 = X0 + (rnd(i * 50 + k, s + 4) - .5) * R * 7, Y1 = Y0 - R * 1.1 * rnd(i * 50 + k, s + 5) * (1 - abs(X1 - X0) / (R * 3.8)), q = R * (.2 + .5 * rnd(i * 50 + k, s + 6) ** 2) * (1.25 - abs(X1 - X0) / (R * 4)), d = x.createRadialGradient(X1 - q * .2, Y1 - q * .35, 0, X1, Y1, q), c = cores[i % cores.length]; d.addColorStop(0, esc(c, 1.3)); d.addColorStop(.35, c + 'cc'); d.addColorStop(1, c + '00'); x.globalAlpha = a; x.fillStyle = d; x.fillRect(X1 - q, Y1 - q, 2 * q, 2 * q); } } x.globalAlpha = 1; },
    montanhas(x, w, h, cor, y = .7, alt = .25, s = 140, neve) { x.fillStyle = cor; x.beginPath(); x.moveTo(0, h); const L = []; for (let i = 0; i <= 60; i++) { const u = i / 60 * w, v = y * h - alt * h * (.5 * abs(sin(i * .21 + s)) + .3 * abs(sin(i * .53 + s * 2)) + .2 * rnd(i, s)); L.push([u, v]); x.lineTo(u, v); } x.lineTo(w, h); x.fill(); if (neve) { x.strokeStyle = neve; x.lineWidth = 3; x.beginPath(); L.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](a, b)); x.stroke(); } },
    predios(x, w, h, cor, janelas, y = .55, n = 34, s = 160) { for (let i = 0; i < n; i++) { const L = w / n * (1 + rnd(i, s)), X0 = i * w / n - 8, A = h * (1 - y) * (.35 + .9 * rnd(i, s + 1)), Y0 = h - A; const d = x.createLinearGradient(X0, 0, X0 + L, 0); d.addColorStop(0, esc(cor, 1.12)); d.addColorStop(1, esc(cor, .7)); x.fillStyle = d; x.fillRect(X0, Y0, L, A); if (rnd(i, s + 2) < .4) x.fillRect(X0 + L * .45, Y0 - 26, 3, 26); for (let a = Y0 + 8; a < h - 4; a += 11) for (let b = X0 + 5; b < X0 + L - 6; b += 9) if (rnd(floor(a * 7 + b), s + 3) < .42) { x.fillStyle = janelas[floor(rnd(floor(a + b * 3), s + 4) * janelas.length)]; x.globalAlpha = .35 + .65 * rnd(floor(a * 3 + b), s + 5); x.fillRect(b, a, 4.5, 6); } x.globalAlpha = 1; } },
    astro(x, X0, Y0, R, cores, halo) { let d = x.createRadialGradient(X0, Y0, R * .8, X0, Y0, R * 3.4); d.addColorStop(0, halo + 'aa'); d.addColorStop(.4, halo + '33'); d.addColorStop(1, halo + '00'); x.fillStyle = d; x.fillRect(X0 - R * 4, Y0 - R * 4, R * 8, R * 8); d = x.createLinearGradient(0, Y0 - R, 0, Y0 + R); cores.forEach((c, i) => d.addColorStop(i / (cores.length - 1), c)); x.fillStyle = d; x.beginPath(); x.arc(X0, Y0, R, 0, TAU); x.fill(); },
    raios(x, X0, Y0, cor, n = 24, R = 2000, a = .12) { x.save(); x.translate(X0, Y0); x.fillStyle = cor; for (let i = 0; i < n; i++) { x.rotate(TAU / n); x.globalAlpha = a * (.4 + rnd(i, 190)); x.beginPath(); x.moveTo(0, 0); x.lineTo(R, -R * .05); x.lineTo(R, R * .05); x.fill(); } x.restore(); x.globalAlpha = 1; },
    escrever(x, s, X0, Y0, sz, cor, larg) { x.font = `900 ${sz}px Poppins, "Arial Black", system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = cor; x.fillText(s, X0, Y0, larg); },
  };
  return { m, luz, esc, X, palito, entre, dist, gente, criatura, dedao, notas, P, rnd, PRETO, BRANCO, CROMO, OURO, DENTES, PELES, CABELOS };
}
