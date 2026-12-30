// Racha noturno em 3D: avenida de reggaeton com bombas de combustível dançando, lowriders pulando, palmeiras, caixas de som,
// um semáforo de largada sobre a pista, um tanque gigante que enche com a música e dois dedões de luvas de piloto.
TEMAS_FAIXAS.posto = (K, { D }) => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, caixa, rosca, torno, osso } = K;
  const bloco = caixa(1, 1, 1, .1), mole = caixa(1, 1, 1, .26), aro = rosca(1, .05, 48, 8), aroG = rosca(1, .22, 36, 10), cone = torno([[0, .5], [.5, -.5], [0, -.5]], 20);
  const cores = ['#ff3b30', '#ffa114', '#17d99a', '#2b97ff'];
  const luz = cores.map(c => mat(c, { brilho: 1.3, sombra: false })), lata = ['#b3261e', '#c96a0e', '#0f8a6a', '#1c5fb8', '#8a1f66'].map(c => mat(c, { metal: .45, ro: .24, borda: .65 }));
  const cromo = mat('#9aa0ae', { metal: .85, ro: .25, borda: .4 }), preto = mat('#14121a', { ro: .45, borda: .35 }), vidro = mat('#10182a', { ro: .08, borda: .6 }), ouro = mat('#c98f12', { metal: .8, ro: .25, borda: .5 });
  const farol = mat('#ffe9a8', { brilho: 1.3, sombra: false }), lanterna = mat('#ff2a20', { brilho: 1.2, sombra: false }), branco = mat('#c9ccd6', { ro: .4 }), olho = mat('#f4f4ff', { brilho: .5 });
  const tronco = mat('#6b4526', { ro: .8 }), folha = ['#14603a', '#1d7a42'].map(c => mat(c, { ro: .7, borda: .6 }));
  const couro = mat('#231d24', { metal: .25, ro: .42, borda: .55 }), pele = mat('#8a4f30', { ro: .55, borda: .3 }), unha = mat('#d99a86', { ro: .15, borda: .4 });
  const sol = mat('#ff7a1a', { brilho: 1, sombra: false }), corte = mat('#2a0c10', { ro: 1, borda: 0, sombra: false }), cidade = mat('#1a1428', { ro: .7, borda: .5 }), janela = mat('#ffc45a', { brilho: .9, sombra: false });
  const atos = [
    { ceu: '#1d6f7a', topo: '#063a52', nevoa: '#061a26', chao: '#0c1116', luz: '#ff9a2e' },
    { ceu: '#a04a18', topo: '#701c0c', nevoa: '#2a0c06', chao: '#1a0c06', luz: '#ffb43c' },
    { ceu: '#8a1826', topo: '#4a0614', nevoa: '#22040a', chao: '#160408', luz: '#ff4038' },
    { ceu: '#3d7a22', topo: '#124214', nevoa: '#08200a', chao: '#081406', luz: '#b6ff3c' },
    { ceu: '#1c3f9a', topo: '#0a1660', nevoa: '#060a2a', chao: '#06081a', luz: '#3cc8ff' }];
  const vai = e => Math.sin(e.fase * Math.PI), festa = e => e.go < 1.2;

  function bomba(M, v, l, e) {   // bomba de combustível com carinha, dançando
    const c = lata[v % 4], B = mul(M, T(0, Math.abs(vai(e)) * .14, 0), RY(-l * .5), RZ(.14 * vai(e) * (v % 2 ? 1 : -1)));
    poe(bloco, mul(B, T(0, .06, 0), S(.66, .12, .46)), preto); poe(mole, mul(B, T(0, .72, 0), S(.56, 1.2, .38)), c);
    poe(bloco, mul(B, T(0, 1.42, 0), S(.64, .2, .44)), cromo); poe(G.bola, mul(B, T(0, 1.62, 0), S(.19)), luz[v % 4]);
    poe(mole, mul(B, T(0, .98, .19), S(.42, .42, .05)), vidro);
    for (const s of [-1, 1]) { poe(G.bolinha, mul(B, T(s * .1, 1.04, .225), S(.055, .065 + .02 * e.bat, .03)), olho); poe(G.bolinha, mul(B, T(s * .1, 1.04, .255), S(.024)), preto); }
    poe(G.bola, mul(B, T(0, .9, .22), S(.1, festa(e) ? .07 : .022 + .03 * e.bat, .025)), lanterna);
    for (let k = 0; k < 3; k++) poe(bloco, mul(B, T(0, .55 - k * .13, .2), S(.34, .055, .03)), k === Math.floor(e.fase) % 3 ? janela : preto);
    for (let k = 0; k <= 9; k++) { const u = k / 9; poe(G.bolinha, mul(B, T(l * (.3 + .3 * Math.sin(u * Math.PI)), .5 + .55 * u - .3 * Math.sin(u * Math.PI), .06), S(.05)), preto); }   // mangueira
    poe(bloco, mul(B, T(l * .34, 1.12, .06), RZ(-l * (.5 + .3 * vai(e))), S(.12, .28, .1)), cromo);
  }
  function carro(M, v, l, e) {   // lowrider de frente para a pista, pulando na batida
    const c = lata[v % 5], pula = Math.abs(vai(e)) * (festa(e) ? .34 : .16), B = mul(M, T(0, .12, 0), RY(l * -.35), T(0, pula, 0), RX(-.16 * e.bat * (v % 2 ? 1 : -1)));
    poe(mole, mul(B, T(0, .34, 0), S(.95, .3, 1.7)), c); poe(mole, mul(B, T(0, .6, -.12), S(.8, .3, .85)), c);
    poe(mole, mul(B, T(0, .62, .26), S(.68, .2, .12)), vidro); poe(bloco, mul(B, T(0, .26, .86), S(.8, .09, .07)), cromo);
    for (const s of [-1, 1]) {
      poe(G.bola, mul(B, T(s * .31, .38, .85), S(.11, .085, .05)), farol); poe(bloco, mul(B, T(s * .49, .36, 0), S(.03, .05, 1.5)), ouro);
      for (const z of [-.55, .55]) { const R = mul(M, T(0, .12, 0), RY(l * -.35), T(s * .48, .08, z), RZ(Math.PI / 2)); poe(G.cilindro, mul(R, S(.21, .17, .21)), preto); poe(G.cilindro, mul(R, S(.1, .2, .1)), cromo); }
      poe(G.bola, mul(B, T(s * .3, .12, .3), S(.14, .02, .5)), luz[(v + 2) % 4]);
    }
  }
  function som(M, v, e) {   // parede de caixas de som
    for (let k = 0; k < 2; k++) {
      const B = mul(M, T(0, .42 + k * .82, 0));
      poe(mole, mul(B, S(.8, .78, .5)), preto);
      poe(aro, mul(B, T(0, -.08, .27), S(.25 + .03 * e.bat)), cromo); poe(G.bola, mul(B, T(0, -.08, .25), S(.16 + .05 * e.bat, .16 + .05 * e.bat, .08)), lata[(v + k) % 4]);
      poe(G.bola, mul(B, T(0, .27, .26), S(.08 + .02 * e.bat)), luz[(v + k) % 4]);
    }
  }
  return {
    cores, atos, pista: '#101015', titulo: 'TWO THUMBS', sub: 'KICK LEFT, SNARE RIGHT', elogios: ['FAST', 'TURBO', 'NITRO', 'ON FIRE'], ouroTxt: 'FULL TANK!', fimTxt: 'FINISH LINE!',
    lateral(M, v, l, e) { if (v % 5 < 2) bomba(M, v, l, e); else if (v % 5 < 4) carro(M, v, l, e); else som(M, v, e); },
    marco(M, v, l, e) {
      if (v % 3 < 2) {   // palmeira
        const h = 2.6 + (v % 4) * .45; let x = 0, y = 0;
        for (let k = 0; k < 7; k++) { const nx = x - l * .03 * k, ny = y + h / 7; poe(G.cilindro, mul(M, osso([nx, ny, 0], [x, y, 0]), T(0, -h / 14, 0), S(.15 - .01 * k, h / 7, .15 - .01 * k)), tronco); x = nx; y = ny; }
        for (let k = 0; k < 7; k++) { const F = mul(M, T(x, y, 0), RY(k * .9 + v), RZ(-.3 - .12 * vai(e))); poe(G.bola, mul(F, T(.55, 0, 0), S(.62, .05, .2)), folha[k % 2]); poe(G.bola, mul(F, T(1.2, -.2, 0), RZ(-.5), S(.34, .04, .12)), folha[k % 2]); }
        for (let k = 0; k < 3; k++) poe(G.bola, mul(M, T(x + Math.cos(k * 2.1) * .16, y - .14, Math.sin(k * 2.1) * .16), S(.13)), ouro);
      } else {   // totem de posto
        const h = 3.6 + (v % 3) * .4;
        poe(bloco, mul(M, T(0, h * .3, 0), S(.22, h * .6, .22)), cromo); poe(mole, mul(M, T(0, h * .78, 0), S(1.3, h * .4, .3)), lata[v % 4]);
        for (let k = 0; k < 3; k++) poe(bloco, mul(M, T(0, h * (.67 + .11 * k), .17), S(1, .13, .03)), k === Math.floor(e.fase + v) % 3 ? janela : branco);
        poe(G.estrela, mul(M, T(0, h + .35, 0), RY(e.t * 1.5 + v), S(.34 + .08 * e.bat)), luz[1]);
      }
    },
    portal(M, e) {   // pórtico de largada com semáforo
      for (const s of [-1, 1]) {
        poe(bloco, mul(M, T(s * 2.5, 1.5, 0), S(.2, 3, .2)), cromo);
        for (let k = 0; k < 3; k++) poe(aroG, mul(M, T(s * 2.55, .18 + k * .3, .2), RX(Math.PI / 2), S(.34)), preto);
      }
      poe(mole, mul(M, T(0, 3.05, 0), S(5.2, .26, .18)), preto);
      for (let k = 0; k < 18; k++) for (let j = 0; j < 2; j++) if ((k + j) % 2) poe(bloco, mul(M, T(-2.2 + k * .26, 3.23 + j * .07, 0), S(.26, .07, .06)), cromo);
      const n = Math.floor(e.fase) % 4;
      for (let k = 0; k < 4; k++) poe(G.bola, mul(M, T((k - 1.5) * .6, 3.04, .12), S(.1, .1, .06)), k <= n ? luz[n === 3 ? 2 : 0] : vidro);
    },
    voador(M, n, e) {
      const gira = mul(M, RY(e.t * (1 + n % 3) + n), RZ(.3 * Math.sin(e.t * 2 + n)));
      if (n % 3 === 0) {   // gota de combustível
        poe(G.bola, mul(M, S(.19)), luz[1]); poe(cone, mul(M, T(0, .25, 0), S(.31, .34, .31)), luz[1]);
      } else if (n % 3 === 1) {   // bandeira quadriculada
        poe(G.cilindro, mul(M, T(-.36, -.1, 0), S(.025, .75, .025)), cromo);
        for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) poe(bloco, mul(M, T(-.27 + a * .13, -.14 + b * .11, Math.sin(e.t * 7 + a) * .07), S(.13, .11, .03)), (a + b) % 2 ? branco : preto);
      } else { poe(aroG, mul(gira, S(.27)), preto); poe(aro, mul(gira, S(.16)), cromo); poe(G.bolinha, mul(gira, S(.07)), ouro); }   // roda
    },
    horizonte(M, e) {
      poe(G.bola, mul(M, T(0, 2.4, -3), S(5 + .18 * e.bat, 5 + .18 * e.bat, .5)), sol);
      for (let k = 0; k < 5; k++) poe(bloco, mul(M, T(0, 1.2 + k * .75, -2.3), S(11, .2 - .03 * k, .2)), corte);
      for (let k = -9; k <= 9; k++) if (Math.abs(k) > 2) { const h = .8 + ((k * k * 5) % 9) / 3.4; poe(bloco, mul(M, T(k * .9, h / 2, .4), S(.72, h, .5)), cidade); for (let j = 1; j < h / .45; j++) if ((j + k + 20) % 3) poe(bloco, mul(M, T(k * .9, j * .45, .66), S(.4, .1, .03)), janela); }
      // tanque gigante no fim da avenida: enche conforme a música avança
      const nivel = Math.min(1, e.t / D.dur), B = mul(M, T(0, 0, 2));
      poe(mole, mul(B, T(0, 1.75, 0), S(2.5, 3.5, .7)), lata[0]); poe(mole, mul(B, T(0, 3.65, 0), S(2.8, .4, .8)), cromo);
      poe(mole, mul(B, T(0, 1.8, .36), S(1.5, 2.6, .08)), preto);
      for (let k = 0; k < 10; k++) if (k < 1 + nivel * 9) poe(bloco, mul(B, T(0, .7 + k * .245, .43), S(1.2, .18, .04)), luz[k < 4 ? 0 : k < 7 ? 1 : 2]);
      poe(G.estrela, mul(B, T(0, 4.3 + .15 * e.bat, 0), RY(e.t), S(.45 + .3 * e.ouroK)), luz[1]);
      for (const s of [-1, 1]) { for (let k = 0; k <= 12; k++) { const u = k / 12; poe(G.bolinha, mul(B, T(s * (1.3 + .8 * Math.sin(u * Math.PI)), .8 + 2 * u - .9 * Math.sin(u * Math.PI), .2), S(.13)), preto); }
        poe(bloco, mul(B, T(s * 1.45, 2.85, .2), RZ(-s * .6), S(.3, .75, .25)), cromo); }
    },
    // dedão com luva de piloto sem ponta: couro preto, listra colorida, anel e corrente de ouro
    mao({ lado, base, junta: j, ponta, largo, desce, P }) {
      const seg = (A, B, malha, L, mt, gr = 1) => poe(malha, mul(osso(A, B), S(gr, Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) / L, gr)), mt);
      const cor = lado < 0 ? 0 : 3, meio = j.map((v, i) => v + (ponta[i] - v) * .42);
      poe(G.bola, mul(T(base[0] + lado * .3, base[1] - .12, base[2] + .3), RY(lado * .65), S(.66, .46, .9)), couro);
      for (let k = 0; k < 3; k++) { const Q = mul(T(base[0] + lado * (.62 - .03 * k), base[1] - .3 - .1 * k, base[2] - .1 + .42 * k), RY(lado * .4)); poe(G.bola, mul(Q, S(.42, .2, .2)), couro); poe(G.bola, mul(Q, T(-lado * .36, 0, 0), S(.14, .15, .16)), pele); }
      for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; poe(G.bolinha, mul(T(base[0] + lado * .42, base[1] - .14, base[2] + .62), RY(lado * .65), T(Math.cos(a) * .6, Math.sin(a) * .45, 0), S(.085)), ouro); }
      seg(base, j, P.osso1, 1.35, couro); seg(base.map((v, i) => v + [0, .13, 0][i]), j.map((v, i) => v + [0, .2, 0][i]), P.osso2, 1, luz[cor], .28);
      poe(G.bola, mul(T(...j), S(.37)), couro); poe(G.bola, mul(T(j[0], j[1] + .3, j[2]), S(.12, .08, .12)), cromo);
      seg(j, meio, P.osso2, 1, couro, 1.04); seg(meio, ponta, P.osso2, 1, pele, .92);
      poe(aro, mul(T(...meio), osso(j, ponta), RX(Math.PI / 2), S(.31)), ouro);
      const M = mul(T(ponta[0], ponta[1] - .03, ponta[2]), RY(lado * .55 * (1 - .7 * largo)));
      poe(G.bola, mul(M, S(.28 + .46 * largo, .23 - .03 * desce, .34)), pele);
      poe(G.bola, mul(M, T(0, .17, -.06), S(.17 + .3 * largo, .07, .2)), unha);
    },
  };
};
