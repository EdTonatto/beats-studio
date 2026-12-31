// Posto da Madrugada: racha de reggaeton numa avenida à beira-mar. Asfalto rachado com faixas gastas, bombas de combustível com carinha,
// lowriders pulando, passistas, mecânicos e pilotos, DJ com parede de som, cachorro de rua, letreiros, tanque gigante que enche com a música.
TEMAS_FAIXAS.posto = K => {
  const { mat, m, luz, esc, poe, mul, T, S, RX, RY, RZ, G, X, osso, palito, gente, criatura, bicho, dedao, P, rnd, rosca, caixa, extrusao, cantos, PRETO, BRANCO, CROMO, OURO, textura } = K;
  const { sin, cos, abs, floor, PI } = Math;
  const cores = ['#ff3b30', '#ffa114', '#17d99a', '#2b97ff'], lz = cores.map(c => luz(c)), aro = X.aro, bloco = X.bloco, mole = X.mole;
  const atos = [
    { ceu: '#1d7f8a', topo: '#0a3a5a', nevoa: '#0a2630', chao: '#141a20', luz: '#ff9a2e' },
    { ceu: '#d0601c', topo: '#5a1430', nevoa: '#3a140c', chao: '#20100a', luz: '#ffb43c' },
    { ceu: '#b02a44', topo: '#300a3a', nevoa: '#2c0818', chao: '#1a060c', luz: '#ff4038' },
    { ceu: '#4a9a3a', topo: '#0c3a30', nevoa: '#0c2a16', chao: '#0c180a', luz: '#b6ff3c' },
    { ceu: '#2a54c0', topo: '#100a50', nevoa: '#0a1036', chao: '#080a1e', luz: '#3cc8ff' }];
  // lataria: tinta com desgaste e ferrugem; borracha, couro, vidro, palha
  const lata = ['#c22a20', '#d97810', '#149470', '#2468c4', '#96267a', '#d8b020'].map(c => mat(c, { metal: .4, ro: .26, borda: .6, grao: 'ferrugem', cor2: '#4a2412', esc: 2.4, forca: .75 }));
  const pintura = ['#a81f3a', '#e08a12', '#0e8a86', '#5a2fb0', '#2f9a44'].map(c => mat(c, { metal: .55, ro: .16, borda: .9, grao: 'purpurina', cor2: '#ffffff', esc: 16, forca: .55 }));
  const borracha = mat('#1b1a1f', { ro: .75, borda: .35, grao: 'couro' }), vidro = mat('#0f1a2c', { ro: .06, borda: .8 }), concreto = mat('#7c7468', { ro: .9, grao: 'pedra', cor2: '#38322c' });
  const tronco = mat('#7a5230', { ro: .8, grao: 'escama', esc: 5, cor2: '#3a2412' }), folha = ['#1c7a42', '#2c9448'].map(c => mat(c, { ro: .6, borda: .7, grao: 'pena', esc: 1.2 })), corda = mat('#2a2630', { ro: .7, grao: 'escovado' });
  const farol = luz('#ffe9a8', 1.2), lanterna = luz('#ff2a20', 1.1), janela = luz('#ffc45a', .9), pelo = ['#b8783c', '#5a4636', '#c9b8a0'].map(c => mat(c, { ro: .8, borda: .5, grao: 'pelo', cor2: esc(c, .4) }));
  const roupas = [m('#e0342c', { grao: 'tecido' }), m('#f2b01c', { grao: 'listras', cor2: '#b0341a' }), m('#1496a0', { grao: 'manchas', cor2: '#f4e08a' }), m('#f0ece4', { grao: 'bolinhas', cor2: '#e0342c' }), m('#7a2fb0', { grao: 'purpurina', cor2: '#ff9af0', ro: .3 }), m('#ef6a3a', { grao: 'manchas', cor2: '#2a9a5a', esc: 6 })];
  const calcas = [m('#2c4a86', { grao: 'tecido', cor2: '#1a2c54' }), m('#1c1a22', { grao: 'couro', ro: .35 }), m('#b8a888', { grao: 'manchas', cor2: '#5a6a3a' }), m('#d83a7a', { grao: 'tecido' })];
  const macacao = [m('#2f5a9a', { grao: 'tecido', cor2: '#1c3660' }), m('#c2521c', { grao: 'tecido' })], corrida = [m('#d8dce6', { grao: 'xadrez', cor2: '#16151c', esc: 5 }), m('#e02c2c', { grao: 'listras', cor2: '#ffffff', esc: 4 })];
  const zebra = ['#d8d4cc', '#c22a20'].map(c => mat(c, { ro: .5, grao: 'ferrugem', cor2: '#3a2a20', esc: 4 })), parede = mat('#8a4a38', { ro: .85, grao: 'tijolo', cor2: '#4a3a34', esc: 3 }), sol = mat('#ff8a2a', { brilho: .9, sombra: false }), corte = mat('#3a1018', { ro: 1, borda: 0, sombra: false });
  // pele pintada à mão: tons, poros, dobras das juntas e cutícula; a unha é natural, sem esmalte
  const poro = { grao: 'pele', esc: 24, rel: .0022, cor2: '#80503c', forca: .22 };
  const palma = mat('#8a5c46', { ro: .66, pele: .3, borda: .25, ...poro });
  const dobras = [[.655, -.012, .05], [.675, .004, .042], [.633, .008, .038], [.698, .02, .022], [.612, -.018, .02], [.818, 0, .012]];   // [altura, curva, força] no dorso
  const gauss = (x, s) => Math.exp(-x * x / (s * s));
  const rugas = (v, a) => {   // relevo: sulcos nas juntas, nó saltado e a borda de pele em volta da unha
    const dorso = gauss(a, 1.1), palm = gauss(PI - abs(a), 1.1);
    let r = .01 * gauss(v - .66, .07) * dorso + .012 * gauss(v - .812, .012) * gauss(a, .9) + .009 * gauss(abs(a) - .98, .16) * gauss(v - .9, .07);
    for (const [y, c, f] of dobras) r -= f * .13 * gauss(v - y - c * a * a - .0022 * sin(a * 9 + y * 90), .0055) * dorso;
    for (const y of [.652, .672, .365]) r -= .007 * gauss(v - y - .008 * sin(a * 2), .006) * palm;
    return r;
  };
  const pintaPele = lado => textura(1024, 1024, (x, w, h) => {
    const topo = ((-lado * .5) / (2 * PI) + 1) % 1, X0 = a => (topo + a / (2 * PI)) * w;
    const volta = f => { for (const d of [-w, 0, w]) { x.save(); x.translate(d, 0); f(); x.restore(); } };
    const mancha = (px, py, rx, ry, cor, a) => volta(() => { x.save(); x.translate(px, py); x.scale(rx, ry); const d = x.createRadialGradient(0, 0, 0, 0, 0, 1); d.addColorStop(0, cor); d.addColorStop(1, cor + '00'); x.globalAlpha = a; x.fillStyle = d; x.fillRect(-1, -1, 2, 2); x.restore(); });
    x.fillStyle = '#90604a'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 520; i++) mancha(rnd(i, 301) * w, rnd(i, 302) * h, 8 + 34 * rnd(i, 303), 6 + 24 * rnd(i, 304), ['#714634', '#a87a60', '#985444', '#82583e'][i % 4], .16 + .2 * rnd(i, 305));
    mancha(X0(PI), h * .78, w * .24, h * .3, '#c98a66', .75);                                    // polpa mais clara e rosada
    mancha(X0(PI), h * .93, w * .17, h * .09, '#c46a58', .5);
    mancha(X0(0), h * .66, w * .2, h * .06, '#8a3e2c', .28); mancha(X0(0), h * .815, w * .17, h * .028, '#b0604c', .6);   // nó e cutícula avermelhados
    for (let i = 0; i < 9000; i++) { x.globalAlpha = .1 + .22 * rnd(i, 311); x.fillStyle = i % 3 ? '#5a2e1c' : '#dca07a'; const s = 1 + 2.2 * rnd(i, 312); x.beginPath(); x.ellipse(rnd(i, 313) * w, rnd(i, 314) * h, s, s * .8, 0, 0, 7); x.fill(); }
    x.lineCap = 'round';
    const risco = (pts, larg, cor, a) => volta(() => { x.globalAlpha = a; x.strokeStyle = cor; x.lineWidth = larg; x.beginPath(); pts.forEach(([px, py], i) => x[i ? 'lineTo' : 'moveTo'](px, py)); x.stroke(); });
    for (let i = 0; i < 700; i++) { const px = rnd(i, 321) * w, py = rnd(i, 322) * h, an = (i % 2 ? .5 : -.5) + .5 * rnd(i, 323), L = 8 + 16 * rnd(i, 324); risco([[px, py], [px + L * cos(an), py + L * sin(an) * .5]], 1.1, '#5c2f1e', .2); }   // linhas finas cruzadas
    const vinco = (y, curva, meia, larg, forte, centro, sem) => {   // dobra afinando nas pontas, com um fio claro logo acima
      for (let q = 0; q < 18; q++) { const u = q / 17 * 2 - 1, u2 = (q + 1) / 17 * 2 - 1; if (q === 17) break;
        const pt = g => { const a = centro + g * meia; return [X0(a), h * (y + curva * (g * meia) ** 2 + .0028 * sin(g * 7 + sem))]; };
        const m = 1 - ((u + u2) / 2) ** 2; risco([pt(u), pt(u2)], larg * (.25 + m), '#55291a', forte * (.25 + .75 * m));
        const c = [pt(u), pt(u2)].map(([px, py]) => [px, py - larg * 1.6]); risco(c, larg * .7, '#d69a76', forte * .4 * m); }
    };
    dobras.slice(0, 5).forEach(([y, c, f], i) => vinco(y, c, .95 - i * .1, 2 + f * 36, .34, 0, i * 2.3));
    for (let i = 0; i < 14; i++) vinco(.6 + .12 * rnd(i, 331), .006 * (rnd(i, 332) - .5), .12 + .22 * rnd(i, 333), 1.4, .2, (rnd(i, 334) - .5) * 1.4, i);
    for (const [y, s] of [[.652, 1], [.672, 4], [.365, 6]]) vinco(y, .002, 1, 3, .28, PI, s);
    for (let i = 1; i < 16; i++) { const pts = []; for (let q = 0; q <= 26; q++) { const g = q / 26 * PI * 2; pts.push([X0(PI) + i * 9 * cos(g), h * .915 + i * 6.5 * sin(g)]); } risco(pts, 1.4, '#8a4a34', .24); }   // digital
    x.globalAlpha = 1;
  });
  const peles = [-1, 1].map(l => mat('#9c6442', { ro: .66, pele: .3, borda: .16, tex: pintaPele(l), ...poro }));
  const tUnha = textura(256, 512, (x, w, h) => {   // unha natural: rosada, meia-lua clara, borda branca e estrias
    const y = v => v * h, V = [[.82, '#b07a68'], [.85, '#a86458'], [.9, '#9c554c'], [.938, '#a46254'], [.952, '#c8a290'], [.975, '#d6bcaa']];
    const d = x.createLinearGradient(0, y(.82), 0, y(.975)); for (const [v, c] of V) d.addColorStop(Math.min(1, (v - .82) / .155), c); x.fillStyle = d; x.fillRect(0, 0, w, h);
    x.fillStyle = '#c49484'; x.beginPath(); x.ellipse(w / 2, y(.815), w * .3, h * .032, 0, 0, 7); x.fill();
    for (let i = 0; i < 44; i++) { x.globalAlpha = .04 + .06 * rnd(i, 341); x.fillStyle = i % 2 ? '#ffe4d4' : '#7a3a30'; x.fillRect(rnd(i, 342) * w, y(.82), 1 + 2 * rnd(i, 343), h * .16); }
    x.globalAlpha = .6; for (const px of [0, w - 9]) { x.fillStyle = '#8a4a38'; x.fillRect(px, 0, 9, h); } x.globalAlpha = 1;
  });
  const unha = mat('#a86a5c', { ro: .42, pele: .35, borda: .14, tex: tUnha }), luva = mat('#2c2228', { ro: .42, borda: .6, grao: 'couro', cor2: '#0e0a0c' });
  const vai = e => sin(e.fase * PI), festa = e => e.go < 1.3;

  function pneu(M, r = 1, mt = CROMO) { poe(X.pneu, mul(M, S(r * .74)), borracha); poe(G.cilindro, mul(M, RX(PI / 2), S(r * .52, r * .3, r * .52)), mt); for (let k = 0; k < 5; k++) poe(bloco, mul(M, RZ(k * PI * .4), T(0, r * .27, r * .16), S(r * .13, r * .42, r * .08)), PRETO); poe(G.bolinha, mul(M, T(0, 0, r * .18), S(r * .12)), OURO); }
  function bomba(M, v, l, e) {
    const c = lata[v % 6], f = vai(e), B = mul(M, T(0, abs(f) * .16, 0), RY(-l * .5), RZ(.13 * f * (v % 2 ? 1 : -1)), S(1.05 + .2 * K.rnd(v, 1)));
    poe(mole, mul(B, T(0, .07, 0), S(.74, .14, .52)), concreto); poe(mole, mul(B, T(0, .72, 0), S(.6, 1.2, .42)), c); poe(mole, mul(B, T(0, 1.4, 0), S(.72, .2, .5)), CROMO);
    if (v % 2) { poe(G.bola, mul(B, T(0, 1.68, 0), S(.23, .23, .14)), BRANCO); poe(X.gota, mul(B, T(0, 1.66, .13), S(.1, .12, .05)), lz[v % 4]); poe(aro, mul(B, T(0, 1.68, 0), S(.235)), OURO); } else { poe(mole, mul(B, T(0, 1.62, 0), S(.62, .24, .16)), lz[v % 4]); }
    poe(mole, mul(B, T(0, 1.06, .2), S(.48, .42, .06)), vidro); poe(aro, mul(B, T(0, .44, .21), S(.13)), CROMO); poe(bloco, mul(B, T(0, .44, .225), RZ(-1 + 2 * e.energia + .3 * f), T(0, .05, 0), S(.02, .11, .02)), lanterna);
    for (const s of [-1, 1]) { poe(G.bola, mul(B, T(s * .115, 1.12, .235), S(.075, .085 + .02 * e.bat, .035)), BRANCO); poe(G.bolinha, mul(B, T(s * .115 + .015 * f, 1.12, .268), S(.034)), PRETO); poe(bloco, mul(B, T(s * .115, 1.225 + .02 * e.bat, .25), RZ(-s * .2), S(.13, .022, .03)), PRETO); }
    poe(G.bola, mul(B, T(0, .95, .235), S(.12, festa(e) ? .075 : .02 + .04 * e.bat, .025)), lanterna);
    for (let k = 0; k < 4; k++) poe(bloco, mul(B, T(-.17 + k * .113, .68, .215), S(.09, .12, .03)), (floor(e.fase * 2) + k) % 4 === 0 ? farol : PRETO);
    const n = e.perto ? 14 : 7; for (let k = 0; k <= n; k++) { const u = k / n; poe(G.bolinha, mul(B, T(l * (.32 + .34 * sin(u * PI)), .45 + .7 * u - .35 * sin(u * PI), .05), S(.05)), borracha); }
    const H = mul(B, T(l * .38, 1.2, .08), RZ(-l * (.6 + .5 * f))); poe(mole, mul(H, S(.12, .3, .1)), lz[(v + 1) % 4]); palito(H, [0, .14, 0], [l * .16, .3, 0], .028, CROMO); poe(aro, mul(H, T(l * .08, -.04, 0), S(.075, .1, .3)), PRETO);
  }
  function carro(M, v, l, e) {   // lowrider com suspensão pulando
    const c = pintura[v % 5], f = vai(e), pula = abs(f) * (festa(e) ? .42 : .2), Z = mul(M, S(1.12), RY(l * -.42)), B = mul(Z, T(0, .16 + pula, 0), RX(-.2 * e.bat * (v % 2 ? 1 : -1)), RZ(.05 * f));
    poe(mole, mul(B, T(0, .3, 0), S(.98, .3, 1.8)), c); poe(mole, mul(B, T(0, .6, -.2), S(.8, .34, .9)), c); poe(mole, mul(B, T(0, .62, .25), RX(-.35), S(.7, .26, .06)), vidro); poe(mole, mul(B, T(0, .47, .62), S(.7, .06, .5)), c);
    for (let k = 0; k < 7; k++) poe(bloco, mul(B, T(-.27 + k * .09, .3, .9), S(.05, .15, .04)), CROMO); poe(mole, mul(B, T(0, .17, .93), S(1.02, .1, .1)), CROMO); poe(mole, mul(B, T(0, .19, .99), S(.3, .09, .02)), BRANCO); poe(G.estrela, mul(B, T(0, .56, .82), RY(e.t), S(.08)), OURO);
    for (const s of [-1, 1]) {
      poe(aro, mul(B, T(s * .37, .33, .9), S(.115)), CROMO); poe(G.bola, mul(B, T(s * .37, .33, .88), S(.105, .105, .06)), farol); poe(bloco, mul(B, T(s * .5, .32, 0), S(.02, .035, 1.6)), CROMO); poe(X.raio, mul(B, T(s * .505, .4, -.1), RY(PI / 2), RZ(PI / 2 * s), S(.13, .6, .05)), OURO);
      for (const z of [-.56, .58]) pneu(mul(Z, T(s * .47, .23, z), RY(PI / 2 * s), RZ(e.t * 3)), .27);
      if (e.perto) palito(Z, [s * .38, .2, .58], [s * .3, .4 + pula, .5], .04, OURO, false);
      for (let k = 0; k < 2; k++) poe(G.bolinha, mul(B, T(s * .06, .72 - .1 * k + .03 * f, .2), S(.05)), k ? lz[1] : BRANCO);
    }
    poe(plano, mul(Z, T(0, .02, 0), RX(-PI / 2), S(1.5, 2.3, 1)), neonChao[v % 4], { alfa: .7 + .7 * e.bat });
  }
  const plano = G.plano, tHalo = textura(128, 128, (x, w) => { const d = x.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#ffffffff'); d.addColorStop(.5, '#ffffff66'); d.addColorStop(1, '#ffffff00'); x.fillStyle = d; x.fillRect(0, 0, w, w); }), neonChao = cores.map(c => mat(c, { soma: true, corte: true, sombra: false, tex: tHalo }));
  function som(M, v, l, e) {   // parede de som com DJ
    const A = mul(M, RY(-l * .4));
    for (const [x, y, s] of [[-.4, .4, .78], [.4, .4, .78], [0, 1.1, .62]]) { const B = mul(A, T(x, y, 0)); poe(mole, mul(B, S(s, s, .52)), borracha); poe(aro, mul(B, T(0, -.04, .27), S(s * .34 + .03 * e.bat)), CROMO); poe(G.bola, mul(B, T(0, -.04, .24), S(s * (.24 + .06 * e.bat), s * (.24 + .06 * e.bat), .1)), pintura[(v + y * 5 | 0) % 5]); for (const k of [-1, 1]) for (const j of [-1, 1]) poe(G.bolinha, mul(B, T(k * s * .42, j * s * .42, .26), S(.03)), OURO); for (let k = 0; k < 5; k++) poe(bloco, mul(B, T((k - 2) * s * .13, s * .4, .27), S(.05, .02 + .1 * abs(sin(e.fase * 2 + k * 1.3 + v)), .02)), lz[k % 4]); }
    if (e.perto) gente(mul(A, T(0, .55, -.45), S(.9)), v, l, e, { roupas, calcas, extras: ['fone'], saia: 0 });
  }
  const dancarina = (M, v, l, e) => gente(M, v, l, e, { roupas, calcas, extras: ['oculos', 'corrente', 'bastao', 'celular', 'chapeu', 'bandana', 'fone'] });
  const mecanico = (M, v, l, e) => gente(M, v + 40, l, e, { roupas: macacao, calcas: macacao, estilos: [5, 4, 2], saia: 0, extras: ['bandana', 'oculos'], enfeite: (J, _, v) => { if (!J.perto) return; const Q = J.maos[1], W = mul(J.tronco, T(Q[0], Q[1], Q[2]), RZ(.5 * J.s)); poe(bloco, mul(W, T(0, .17, 0), S(.06, .4, .035)), CROMO); poe(aro, mul(W, T(0, .4, 0), S(.075)), CROMO); poe(G.bolinha, mul(J.cabeca, T(.08, .13, .17), S(.035, .02, .01)), PRETO); } });
  const piloto = (M, v, l, e) => gente(M, v + 80, l, e, { roupas: corrida, calcas: corrida, saia: 0, extras: ['capacete'], casco: pintura[v % 5], enfeite: (J, _, v, e) => { const Q = J.maos[1], W = mul(J.tronco, T(Q[0], Q[1], Q[2]), RZ(-.4 * J.s)); palito(W, [0, -.1, 0], [0, .55, 0], .02, CROMO, false); poe(mole, mul(W, T(.2, .42, 0), RY(.3 * sin(e.t * 6)), S(.38, .27, .03)), corrida[0]); } });
  function vira(M, v, l, e) {   // vira-lata de óculos
    const f = vai(e); bicho(mul(M, S(1.05)), { pelo: pelo[v % 3], barriga: BRANCO, dentro: m('#e08a90', { ro: .6 }), orelha: ['gato', 'urso'][v % 2], nariz: PRETO, cauda: true, roupa: roupas[v % 6], luva: pelo[v % 3] }, { salto: abs(f) * (festa(e) ? .4 : .18), gira: -l * .5, bracos: festa(e) ? 1 : .5 + .4 * f, inclina: .12 * f, canto: e.bat, orelha: e.bat, fase: e.fase * 3 });
    for (let k = 0; k < 2; k++) poe(mole, mul(M, S(1.05), T(0, abs(f) * (festa(e) ? .4 : .18), 0), RY(-l * .5), RZ(.12 * f), T((k ? 1 : -1) * .155, 1.05, .36), S(.24, .13, .05)), vidro);
  }
  function tambor(M, v, l, e) {   // tambores de óleo com fogo e pilha de pneus
    const B = mul(M, RY(v)); poe(G.cilindro, mul(B, T(0, .5, 0), S(.4, 1, .4)), lata[v % 6]); for (const y of [.18, .5, .82]) poe(aro, mul(B, T(0, y, 0), RX(PI / 2), S(.4)), lata[v % 6]);
    for (let k = 0; k < 6; k++) { const u = (e.t * 1.6 + k / 6) % 1; poe(X.gota, mul(B, T(.16 * sin(k * 2 + e.t * 5) * (1 - u), 1 + .75 * u, .16 * cos(k * 3)), S(.24 * (1 - u) + .02)), k % 2 ? lz[1] : lanterna); }
    for (let k = 0; k < 3; k++) pneu(mul(M, T(-l * .02 + .1 * sin(k * 3 + v), .14 + k * .24, .72), RX(PI / 2)), .42);
  }
  return {
    cores, atos, titulo: 'TWO THUMBS', sub: 'KICK LEFT, SNARE RIGHT', elogios: ['FAST', 'TURBO', 'NITRO', 'ON FIRE'], ouroTxt: 'FULL TANK!', fimTxt: 'FINISH LINE!', ar: { tipo: 'brasa', cor: ['#ffb43c', '#ff6a2a', '#ffe08a'], n: 44 },
    pintaPista(x, w, h) {   // asfalto remendado, marcas de pneu, manchas de óleo e setas gastas
      P.base(x, w, h, '#23222a'); P.manchas(x, w, h, ['#3a3844', '#100f14', '#2c2a38'], 40, .2, .5); P.graos(x, w, h, ['#8a8894', '#000000', '#5a5866'], 16000, 3.4, .5);
      P.manchas(x, w, h, ['#08070c'], 7, .1, .8, 7); P.rachaduras(x, w, h, '#050408', 12, 5); P.rachaduras(x, w, h, '#4a4854', 5, 2, 44);
      for (const [a, b] of [[.09, .02], [.16, -.02], [.6, .015], [.67, .015]]) { x.strokeStyle = '#0a090e'; x.globalAlpha = .55; x.lineWidth = 26; x.setLineDash([16, 7]); x.beginPath(); for (let i = 0; i <= 40; i++) x.lineTo((a + b * sin(i / 40 * PI * 2)) * w, i / 40 * h); x.stroke(); } x.setLineDash([]); x.globalAlpha = 1;
      for (let c = 0; c < 4; c++) { x.save(); x.translate((c + .5) * w / 4, h * (c % 2 ? .3 : .78)); x.globalAlpha = .2; x.fillStyle = '#f4eed8'; x.beginPath(); x.moveTo(0, 90); x.lineTo(62, 10); x.lineTo(20, 10); x.lineTo(20, -90); x.lineTo(-20, -90); x.lineTo(-20, 10); x.lineTo(-62, 10); x.fill(); x.restore(); }
      P.graos(x, w, h, ['#1c1b22'], 5000, 6, .8, 70);
    },
    pintaChao(x, w, h) {   // calçada de pedras com areia e tampas de bueiro
      P.pedras(x, w, h, ['#453e3a', '#51473e', '#3b3738', '#584a3c'], 7, 7, 60, 9); P.graos(x, w, h, ['#c8a870', '#000000', '#e8d0a0'], 9000, 3, .4); P.manchas(x, w, h, ['#c09a5a', '#1a1614'], 22, .18, .4, 5); P.rachaduras(x, w, h, '#1a1410', 9, 3);
      for (const [a, b] of [[.25, .3], [.75, .8]]) { x.fillStyle = '#26262c'; x.beginPath(); x.arc(a * w, b * h, 70, 0, 7); x.fill(); x.strokeStyle = '#6a6a78'; x.lineWidth = 6; for (const r of [64, 40, 18]) { x.beginPath(); x.arc(a * w, b * h, r, 0, 7); x.stroke(); } for (let k = 0; k < 12; k++) { x.beginPath(); x.moveTo(a * w + 22 * cos(k * PI / 6), b * h + 22 * sin(k * PI / 6)); x.lineTo(a * w + 60 * cos(k * PI / 6), b * h + 60 * sin(k * PI / 6)); x.stroke(); } }
    },
    pintaCeu(x, w, h, a, i) {   // pôr do sol na praia, com morro, prédios e fogos
      P.degrade(x, w, h, [[0, a.topo], [.55, a.ceu], [.82, a.luz], [1, a.nevoa]]); P.estrelas(x, w, h * .5, 170, '#fff4d8', 100 + i); P.raios(x, w / 2, h * .82, a.luz, 26, w, .16);
      P.nuvens(x, w, h * .85, [esc(a.ceu, 1.25), esc(a.luz, .85), a.topo], 15, .2, .85, 120 + i * 9, .55); P.montanhas(x, w, h, esc(a.topo, .8), .84, .26, 140 + i); P.predios(x, w, h, esc(a.nevoa, 1.15), ['#ffd98a', '#ffb04a', '#9fe8ff', a.luz], .62, 44, 160 + i);
      for (let k = 0; k < 5; k++) { const X0 = w * (.1 + .8 * rnd(k, i + 60)), Y0 = h * (.12 + .26 * rnd(k, i + 70)), R = 40 + 60 * rnd(k, i + 80); x.strokeStyle = [...cores, '#ffffff'][k]; x.lineWidth = 2.6; for (let q = 0; q < 26; q++) { const g = q * .2417; x.globalAlpha = .7; x.beginPath(); x.moveTo(X0 + R * .4 * cos(g), Y0 + R * .4 * sin(g)); x.lineTo(X0 + R * cos(g), Y0 + R * sin(g) + 6); x.stroke(); } } x.globalAlpha = 1;
    },
    notas: {
      bumbo(M, c, e) { poe(X.pneu, mul(M, T(0, .3, 0), RX(PI / 2), S(.76, .76, 1.05)), borracha); for (let k = 0; k < 14; k++) poe(bloco, mul(M, RY(k * PI / 7), T(0, .32, .99), S(.16, .34, .09)), borracha); poe(G.cilindro, mul(M, T(0, .4, 0), S(.56, .36, .56)), c.nota); for (let k = 0; k < 5; k++) poe(mole, mul(M, RY(k * PI * .4 + e.giro), T(0, .6, .27), S(.15, .08, .46)), CROMO); poe(G.bola, mul(M, T(0, .64, 0), S(.2, .13, .2)), c.luz); },   // pneu
      baixo(M, c, e) { poe(mole, mul(M, T(0, .24, 0), S(1.75, .46, 1.75)), c.fosco); poe(aro, mul(M, T(0, .5, 0), RX(PI / 2), S(.7, .7, 1.5)), CROMO); poe(aro, mul(M, T(0, .5 + .1 * e.bat, 0), RX(PI / 2), S(.46)), c.nota); poe(G.bola, mul(M, T(0, .5 + .12 * e.bat, 0), S(.3, .2, .3)), c.luz); for (const a of [-1, 1]) for (const b of [-1, 1]) poe(G.bolinha, mul(M, T(a * .72, .5, b * .72), S(.09)), OURO); },   // alto-falante de porta-malas
      caixa(M, c, e) { poe(G.cilindro, mul(M, T(0, .22, 0), S(.98, .4, .98)), CROMO); poe(G.cilindro, mul(M, T(0, .42, 0), S(.84, .05, .84)), PRETO); poe(aro, mul(M, T(0, .42, 0), RX(PI / 2), S(.9)), c.nota); for (let k = 0; k < 9; k++) poe(bloco, mul(M, RY(-2.2 + k * .55), T(0, .47, -.66), S(.06, .03, k % 2 ? .12 : .22)), k > 6 ? lanterna : BRANCO); poe(bloco, mul(M, RY(-1.6 + 3.2 * e.bat), T(0, .52, -.28), S(.09, .05, .66)), c.luz); poe(G.bola, mul(M, T(0, .52, 0), S(.17, .12, .17)), c.nota); },   // conta-giros
      prato(M, c, e) { poe(X.prato, mul(M, T(0, .36, 0), S(1, 1.6, 1)), CROMO); for (let k = 0; k < 8; k++) poe(X.gota, mul(M, RY(k * PI / 4 + e.giro * 1.5), T(0, .42, .55), RX(PI / 2), S(.15, .24, .08)), c.nota); poe(G.estrela, mul(M, T(0, .66, 0), RX(-PI / 2), RZ(e.giro), S(.3)), c.luz); poe(aro, mul(M, T(0, .3, 0), RX(PI / 2), S(.98)), OURO); },   // calota
      melodia(M, c, e) { poe(G.cilindro, mul(M, T(0, .1, 0), S(.9, .18, .9)), c.fosco); poe(aro, mul(M, T(0, .2, 0), RX(PI / 2), S(.78)), CROMO); poe(X.gota, mul(M, T(0, .85, 0), RY(e.giro), S(.72, .74, .72)), c.nota); poe(X.gota, mul(M, T(.14, .8, .3), S(.34, .42, .34)), c.luz); for (let k = 0; k < 4; k++) poe(G.bolinha, mul(M, RY(e.giro * 2 + k * PI / 2), T(0, .34, .72), S(.1)), c.luz); },   // gota de gasolina
      ouro(M, c, e) { poe(mole, mul(M, T(0, .3, 0), S(1.5, .56, 1.5)), OURO); poe(G.cilindro, mul(M, T(0, .66, 0), S(.5, .2, .5)), c.nota); poe(X.raio, mul(M, T(0, .72, .1), RX(-PI / 2 + .3), S(.62, .8, .6)), c.luz); for (const a of [-1, 1]) poe(mole, mul(M, T(a * .78, .3, 0), S(.12, .4, 1)), c.luz); },   // galão de nitro
    },
    borda(M, l, k, e) {   // guard-rail: zebra, pneus e cones
      poe(bloco, mul(M, T(0, .03, 0), S(.36, .1, .78)), k % 2 ? zebra[0] : zebra[1]);
      if (k % 4 === 0) { poe(X.dente, mul(M, T(l * .02, .06, 0), S(.13, .42, .13)), lz[1]); poe(G.cilindro, mul(M, T(l * .02, .22, 0), S(.1, .07, .1)), BRANCO); } else if (k % 4 === 2) pneu(mul(M, T(0, .18, 0), RX(PI / 2)), .2);
      else { poe(G.cilindro, mul(M, T(0, .16, 0), S(.035, .3, .035)), CROMO); poe(G.bola, mul(M, T(0, .36, 0), S(.075 + .02 * e.bat)), (k + floor(e.fase)) % 3 === 0 ? lz[l < 0 ? 0 : 3] : farol); }
    },
    elenco: [bomba, dancarina, carro, mecanico, som, vira, piloto, dancarina, tambor],
    multidao: (M, v, l, e) => gente(M, v, l, e, { roupas, calcas, extras: ['bastao', 'chapeu', 'bastao', 'placa'] }),
    marcos: [
      (M, v, l, e) => {   // coqueiro
        const h = 3 + (v % 4) * .5; let p = [0, 0, 0]; for (let k = 0; k < 7; k++) { const q = [p[0] - l * .045 * k, p[1] + h / 7, 0]; poe(X.membroLonge, mul(M, osso(q, p), S(.17 - .012 * k, h / 34, .17 - .012 * k)), tronco); p = q; }
        for (let k = 0; k < 8; k++) { const F = mul(M, T(...p), RY(k * .79 + v), RZ(-.1 - .14 * vai(e))); for (let j = 0; j < 4; j++) poe(G.bola, mul(F, T(.3 + j * .36, -.09 * j * j, 0), RZ(-.25 * j), S(.27, .035, .2 - .035 * j)), folha[(k + j) % 2]); }
        for (let k = 0; k < 4; k++) poe(G.bola, mul(M, T(p[0] + cos(k * 1.6) * .17, p[1] - .16, sin(k * 1.6) * .17), S(.13)), tronco);
        for (let k = 0; k < 9; k++) poe(G.bolinha, mul(M, T(p[0] * k / 9 + .19 * cos(k * 1.2), .4 + k * h / 10, .19 * sin(k * 1.2)), S(.05)), lz[(k + floor(e.fase)) % 4]);
      },
      (M, v, l, e) => {   // letreiro de preços com lâmpadas
        const h = 4 + (v % 3) * .5; for (const s of [-1, 1]) poe(bloco, mul(M, T(s * .5, h * .3, 0), S(.14, h * .6, .14)), CROMO); poe(mole, mul(M, T(0, h * .76, 0), S(1.7, h * .46, .3)), lata[v % 6]); poe(mole, mul(M, T(0, h * .76, .1), S(1.5, h * .41, .16)), PRETO);
        for (let k = 0; k < 4; k++) { poe(bloco, mul(M, T(-.4, h * (.61 + .1 * k), .2), S(.44, .2, .03)), lz[k]); for (let j = 0; j < 3; j++) poe(bloco, mul(M, T(.12 + j * .22, h * (.61 + .1 * k), .2), S(.15, .24, .03)), (k + j + floor(e.fase)) % 5 ? janela : BRANCO); }
        for (let k = 0; k < 10; k++) poe(G.bolinha, mul(M, T(-.81 + k * .18, h * .995, .16), S(.055)), (k + floor(e.fase * 2)) % 2 ? farol : lz[v % 4]); poe(G.estrela, mul(M, T(0, h + .42, 0), RY(e.t * 1.5 + v), S(.4 + .1 * e.bat)), lz[1]);
      },
      (M, v, l, e) => {   // loja de conveniência com toldo
        poe(bloco, mul(M, T(0, 1, 0), S(2.2, 2, 1.6)), parede); poe(mole, mul(M, T(0, 2.1, .05), S(2.5, .3, 1.9)), lata[v % 6]); poe(bloco, mul(M, T(-.3, .85, .82), S(1.2, .9, .03)), janela); for (let k = 0; k < 5; k++) for (let j = 0; j < 2; j++) poe(G.cilindro, mul(M, T(-.75 + k * .22, .6 + j * .42, .87), S(.055, .24, .055)), lz[(k + j) % 4]); poe(bloco, mul(M, T(.72, .75, .82), S(.5, 1.45, .04)), vidro);
        for (let k = 0; k < 7; k++) poe(mole, mul(M, T(-1.05 + k * .35, 1.72, 1.05), RX(.6), S(.34, .06, .6)), k % 2 ? BRANCO : lz[0]); poe(X.gota, mul(M, T(0, 2.9 + .1 * e.bat, 0), RY(e.t), S(.42)), lz[(v + 1) % 4]); for (let k = 0; k < 6; k++) poe(bloco, mul(M, T(-.6 + k * .24, 2.12, 1.01), S(.14, .16 + .06 * ((k * 7) % 3), .04)), farol);
      },
      (M, v, l, e) => {   // outdoor de alto-falantes
        const h = 3.4; for (const s of [-1, 1]) poe(G.cilindro, mul(M, T(s * .7, h / 2, 0), S(.09, h, .09)), CROMO); for (let k = 0; k < 6; k++) palito(M, [-.7, k * .55, 0], [.7, k * .55 + .5, 0], .04, CROMO, false);
        for (let k = 0; k < 3; k++) for (let j = 0; j < 2; j++) { const B = mul(M, T((k - 1) * .72, h + .3 + j * .72, 0)); poe(mole, mul(B, S(.7, .7, .5)), borracha); poe(G.bola, mul(B, T(0, 0, .24), S(.2 + .06 * e.bat, .2 + .06 * e.bat, .1)), lz[(k + j + floor(e.fase)) % 4]); poe(aro, mul(B, T(0, 0, .26), S(.27)), CROMO); }
      }],
    portal(M, e) {   // pórtico de largada com semáforo, treliça e bandeirinhas
      for (const s of [-1, 1]) { for (const x of [-.13, .13]) poe(G.cilindro, mul(M, T(s * 2.62 + x, 1.6, 0), S(.05, 3.2, .05)), CROMO); for (let k = 0; k < 7; k++) palito(M, [s * 2.62 - .13, k * .45, 0], [s * 2.62 + .13, k * .45 + .4, 0], .028, CROMO, false); for (let k = 0; k < 3; k++) pneu(mul(M, T(s * 2.66, .15 + k * .27, .2), RX(PI / 2)), .45, lata[0]); }
      poe(mole, mul(M, T(0, 3.2, 0), S(5.6, .3, .2)), PRETO); for (let k = 0; k < 20; k++) for (let j = 0; j < 2; j++) poe(bloco, mul(M, T(-2.47 + k * .26, 3.4 + j * .08, 0), S(.26, .08, .08)), (k + j) % 2 ? BRANCO : PRETO);
      const n = floor(e.fase) % 4; for (let k = 0; k < 4; k++) { poe(G.cilindro, mul(M, T((k - 1.5) * .6, 3.19, .12), RX(PI / 2), S(.14, .08, .14)), CROMO); poe(G.bola, mul(M, T((k - 1.5) * .6, 3.19, .16), S(.11, .11, .06)), k <= n ? lz[n === 3 ? 2 : 0] : vidro); }
    },
    voadores: [
      (M, n, e) => { poe(X.gota, mul(M, RZ(.2 * sin(e.t * 3 + n)), S(.24 + .03 * e.bat)), lz[1]); poe(G.bolinha, mul(M, T(.05, 0, .16), S(.06)), BRANCO); },
      (M, n, e) => { for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) poe(bloco, mul(M, T(-.3 + a * .12, -.14 + b * .11, sin(e.t * 7 + a) * .07), S(.12, .11, .025)), (a + b) % 2 ? BRANCO : PRETO); poe(G.cilindro, mul(M, T(-.38, -.12, 0), S(.022, .8, .022)), CROMO); },
      (M, n, e) => pneu(mul(M, RY(e.t * 2 + n), RX(.4)), .32, lata[n % 6]),
      (M, n, e) => { const a = .6 * sin(e.t * 9 + n); poe(G.bola, mul(M, S(.09, .08, .24)), BRANCO); for (const s of [-1, 1]) poe(X.asa, mul(M, RY(s > 0 ? 0 : PI), RZ(a), RX(PI / 2), S(.3, .3, .5)), BRANCO); poe(X.dente, mul(M, T(0, 0, .22), RX(PI / 2), S(.03, .1, .03)), lz[1]); }],   // gaivota
    horizonte(M, e) {
      poe(G.bola, mul(M, T(0, 3, -6), S(4.6 + .2 * e.bat, 4.6 + .2 * e.bat, .4)), sol); for (let k = 0; k < 6; k++) poe(bloco, mul(M, T(0, 1.2 + k * .72, -5.4), S(10, .24 - .035 * k, .1)), corte);
      const nivel = Math.min(1, e.t / e.dur), B = mul(M, T(0, 0, 2), S(1.12));   // tanque gigante que enche conforme a música avança
      poe(mole, mul(B, T(0, .2, 0), S(3.4, .5, 1.3)), concreto); poe(mole, mul(B, T(0, 1.85, 0), S(2.5, 3.5, .8)), lata[0]); poe(mole, mul(B, T(0, 3.7, 0), S(2.9, .42, .95)), CROMO); poe(mole, mul(B, T(0, 1.9, .4), S(1.6, 2.7, .08)), PRETO); poe(mole, mul(B, T(0, 4.15, 0), S(1.9, .5, .4)), lz[1]);
      for (let k = 0; k < 11; k++) if (k < 1 + nivel * 10) poe(bloco, mul(B, T(0, .75 + k * .235, .47), S(1.3, .17, .04)), lz[k < 4 ? 0 : k < 8 ? 1 : 2]);
      poe(G.estrela, mul(B, T(0, 4.9 + .15 * e.bat, 0), RY(e.t), S(.45 + .3 * e.ouroK)), lz[1]); for (let k = 0; k < 12; k++) poe(G.bolinha, mul(B, T(-1.32 + k * .24, 3.72, .5), S(.07)), (k + floor(e.fase * 2)) % 2 ? farol : lz[0]);
      for (const s of [-1, 1]) { for (let k = 0; k <= 16; k++) { const u = k / 16; poe(G.bolinha, mul(B, T(s * (1.35 + .85 * sin(u * PI)), .8 + 2 * u - .9 * sin(u * PI), .2), S(.13)), borracha); } poe(mole, mul(B, T(s * 1.5, 2.95, .2), RZ(-s * (.6 + .2 * vai(e))), S(.32, .8, .28)), CROMO); }
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const h = 2.4 + ((k * 7) % 3); poe(bloco, mul(M, T(s * (3.4 + k * 1.7), h / 2, 0), S(1.5, h, 1)), parede); for (let j = 0; j < 4; j++) for (let q = 0; q < 3; q++) if ((j * 3 + q + k) % 4) poe(bloco, mul(M, T(s * (3.4 + k * 1.7) + (q - 1) * .42, .5 + j * h / 5, .52), S(.24, .28, .03)), janela); }
    },
    mao: a => dedao('humano', { ...a, junta: a.junta.map((p, i) => p + (a.base[i] + (a.ponta[i] - a.base[i]) * .55 - p) * .72 + [0, .07, 0][i]) }, {
      perfil: [[0, .7], [.33, .54], [.5, .46], [.655, .435], [.76, .395], [.88, .385], [.96, .33], [1, .24]],   // mão de piloto: pele com poros e dobras, unha natural, luva de couro cortada, anel e corrente de ouro
      pele: peles[a.lado < 0 ? 0 : 1], palma, unha, rugas, fino: true, manga: luva, punho: OURO, mangaAte: .43, anel: OURO, pedraAnel: lz[a.lado < 0 ? 0 : 3],
      enfeite: (t, l) => { for (let k = 0; k < 22; k++) poe(G.bolinha, mul(t.pele(.26, k * .2856, 1.24), S(.075, .05, .075)), OURO); for (let k = 0; k < 5; k++) poe(G.bolinha, mul(t.pele(.31 + k * .022, .55 * (k % 2 ? 1 : -1), 1.27), S(.035)), CROMO); },
    }),
  };
};
