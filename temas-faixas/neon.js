// Cidade neon em 3D: prédios de luz, robôs torcendo, arcos sobre a pista, um sol digital no horizonte e duas mãos de robô.
TEMAS_FAIXAS.neon = K => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, caixa, rosca, torno, barra, osso, ap } = K;
  const bloco = caixa(1, 1, 1, .1), aro = rosca(1, .045, 64, 8);
  const cores = ['#ff3d8a', '#ffb02e', '#2ee6a6', '#2fa8ff'];
  const luz = cores.map(c => mat(c, { brilho: 1.5, sombra: false })), corpo = ['#2a2456', '#3a1d52', '#14385c'].map(c => mat(c, { metal: .5, ro: .3, borda: .8 }));
  const casca = mat('#e8ecf8', { metal: .55, ro: .22, borda: .7 }), pele = mat('#7d88ad', { metal: .65, ro: .36, borda: .45 }), junta = mat('#23202f', { metal: .7, ro: .35, borda: .5 }), visor = mat('#0b0b18', { ro: .08 }), olho = mat('#7ff6ff', { brilho: 1.8 }), solM = mat('#ff5fa8', { brilho: 1.15, sombra: false }), faixaSol = mat('#1a0530', { ro: 1, borda: 0, sombra: false });
  const atos = [
    { ceu: '#5a3a9a', topo: '#3a1470', nevoa: '#180a36', chao: '#140a24', luz: '#ff5fd0' },
    { ceu: '#1f7a9a', topo: '#06506a', nevoa: '#04202e', chao: '#04161a', luz: '#3ff0ff' },
    { ceu: '#a0402a', topo: '#7a1c10', nevoa: '#2e0a08', chao: '#200806', luz: '#ff9a3c' },
    { ceu: '#2a8a4a', topo: '#0a5a2a', nevoa: '#04230f', chao: '#041608', luz: '#7dff8a' },
    { ceu: '#8a2a8a', topo: '#66105a', nevoa: '#2a0428', chao: '#1a041a', luz: '#ff4fa0' }];
  function robo(M, v, l, e) {
    const pula = Math.abs(Math.sin(e.fase * Math.PI)) * .18, B = mul(M, T(0, pula, 0), RY(-l * .45), RZ(.08 * Math.sin(e.fase * Math.PI + v))), c = corpo[v % 3];
    for (const s of [-1, 1]) { poe(G.cilindro, mul(B, T(s * .14, .2, 0), S(.09, .4, .09)), junta); poe(bloco, mul(B, T(s * .14, .03, .05), S(.2, .1, .3)), casca); }
    poe(bloco, mul(B, T(0, .68, 0), S(.58, .6, .38)), c); poe(G.bola, mul(B, T(0, .72, .19), S(.09, .09, .05)), luz[v % 4]);
    poe(bloco, mul(B, T(0, 1.22, 0), S(.6, .42, .42)), casca); poe(bloco, mul(B, T(0, 1.23, .2), S(.48, .24, .06)), visor);
    for (const s of [-1, 1]) { poe(G.bolinha, mul(B, T(s * .11, 1.24, .235), S(.05, .05 + .02 * e.bat, .025)), olho);
      const a = s * (e.go < 1 || (v % 2 && Math.floor(e.fase) % 2) ? 2.6 : .7 + .4 * Math.sin(e.fase * Math.PI)), O = [s * .36, .92, 0], Q = [s * .36 + Math.sin(a) * .42, .92 - Math.cos(a) * .42, .08];
      poe(G.cilindro, mul(B, osso(O, Q), T(0, -.21, 0), S(.065, .42, .065)), junta); poe(G.bola, mul(B, T(...Q), S(.11)), casca); }
    poe(G.cilindro, mul(B, T(0, 1.52, 0), S(.018, .2, .018)), junta); poe(G.bolinha, mul(B, T(0, 1.66, 0), S(.07)), luz[(v + 1) % 4]);
  }
  return {
    cores, atos, pista: '#0d0a1e', titulo: 'TWO THUMBS', sub: '4 LANES CHALLENGE',
    lateral(M, v, l, e) {
      if (v % 4 === 3) { poe(G.cilindro, mul(M, T(0, .5, 0), S(.3, 1, .3)), corpo[v % 3]); for (let k = 0; k < 3; k++) poe(aro, mul(M, T(0, .3 + k * .3 + .06 * e.bat, 0), RX(Math.PI / 2), S(.34)), luz[(v + k) % 4]); poe(G.bola, mul(M, T(0, 1.2 + .15 * e.bat, 0), S(.2)), luz[v % 4]); }
      else robo(M, v, l, e);
    },
    marco(M, v, l, e) {
      const h = 2.2 + (v % 5) * .8, c = corpo[v % 3];
      poe(bloco, mul(M, T(0, h / 2, 0), S(1.3, h, 1.3)), c);
      for (let k = 1; k < h / .55; k++) if ((k + v) % 3) poe(bloco, mul(M, T(0, k * .55, .66), S(1, .14, .04)), luz[(v + (k % 2)) % 4]);
      if (v % 2) { poe(G.cilindro, mul(M, T(0, h + .4, 0), S(.04, .8, .04)), junta); poe(G.bola, mul(M, T(0, h + .85, 0), S(.14 + .08 * e.bat)), luz[v % 4]); }
      else poe(aro, mul(M, T(0, h + .3, 0), RX(Math.PI / 2), RZ(e.t), S(.7)), luz[(v + 2) % 4]);
    },
    portal(M, e) {
      for (const s of [-1, 1]) { poe(bloco, mul(M, T(s * 2.45, 1.4, 0), S(.22, 2.8, .22)), corpo[0]); poe(bloco, mul(M, T(s * 2.45, 1.4, .12), S(.06, 2.7, .03)), luz[s < 0 ? 0 : 3]); poe(G.bola, mul(M, T(s * 2.45, 2.95, 0), S(.22 + .06 * e.bat)), luz[1]); }
      poe(bloco, mul(M, T(0, 2.85, 0), S(5.1, .18, .2)), corpo[0]); poe(bloco, mul(M, T(0, 2.85, .11), S(4.6, .05, .03)), luz[2]);
    },
    voador(M, n, e) {
      const gira = mul(M, RY(e.t * (1 + n % 3) + n), RX(e.t * .7 + n));
      if (n % 3 === 0) poe(G.cubo, mul(gira, S(.34)), luz[n % 4]);
      else if (n % 3 === 1) { poe(aro, mul(gira, S(.3)), luz[n % 4]); poe(G.bola, mul(M, S(.1)), casca); }
      else { poe(G.bola, mul(M, S(.34, .14, .34)), casca); poe(G.bola, mul(M, T(0, .1, 0), S(.17)), luz[n % 4]); poe(aro, mul(M, RX(Math.PI / 2), S(.36)), luz[(n + 1) % 4]); }
    },
    horizonte(M, e) {
      poe(G.bola, mul(M, T(0, 2.6, -3), S(5.2 + .2 * e.bat, 5.2 + .2 * e.bat, .5)), solM);
      for (let k = 0; k < 5; k++) poe(bloco, mul(M, T(0, 1 + k * 1.05 - (e.t * .25 % 1.05), -2.3), S(11, .12 + .06 * (4 - k), .2)), faixaSol);
      for (let k = 0; k < 2; k++) poe(aro, mul(M, T(0, 2.6, -2), S(6 + k * 1.1 + .5 * e.ouroK)), luz[k * 3]);
      for (let k = -7; k <= 7; k++) if (Math.abs(k) > 1) { const h = .7 + ((k * k * 7) % 11) / 4 + .5 * e.bat * ((k + 8) % 2); poe(bloco, mul(M, T(k * 1.05, h / 2, 1), S(.8, h, .5)), corpo[(k + 9) % 3]); poe(bloco, mul(M, T(k * 1.05, h, 1.27), S(.8, .08, .04)), luz[(k + 8) % 4]); }
    },
    // mão de robô: blocos de carcaça clara, juntas escuras, ponta emborrachada acesa
    mao({ lado, base, junta: j, ponta, largo, desce, P }) {
      const seg = (A, B, malha, L, mt) => poe(malha, mul(osso(A, B), S(1, Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) / L, 1)), mt);
      poe(G.bola, mul(T(base[0] + lado * .3, base[1] - .12, base[2] + .3), RY(lado * .65), S(.66, .46, .9)), pele);
      poe(aro, mul(T(base[0] + lado * .22, base[1] + .3, base[2] + .22), RY(lado * .65), RX(Math.PI / 2), S(.3, .3, .5)), luz[lado < 0 ? 0 : 3]);
      for (let k = 0; k < 3; k++) poe(G.bola, mul(T(base[0] + lado * (.62 - .03 * k), base[1] - .3 - .1 * k, base[2] - .1 + .42 * k), RY(lado * .4), S(.42, .2, .2)), pele);
      poe(G.cilindro, mul(T(base[0] + lado * .72, base[1] - .4, base[2] + 1), RY(lado * .65), RX(Math.PI / 2), S(.6, 1, .5)), junta);
      seg(base, j, P.osso1, 1.35, pele); poe(G.bola, mul(T(...j), S(.38)), junta); poe(aro, mul(T(...j), osso(base, j), RX(Math.PI / 2), S(.4)), luz[lado < 0 ? 0 : 3]);
      seg(j, ponta, P.osso2, 1, pele);
      const M = mul(T(ponta[0], ponta[1] - .03, ponta[2]), RY(lado * .55 * (1 - .7 * largo)));
      poe(G.bola, mul(M, S(.31 + .46 * largo, .24 - .03 * desce, .36)), junta);
      poe(G.bola, mul(M, T(0, .19, .02), S(.18 + .34 * largo, .08, .25)), luz[lado < 0 ? 0 : 3]);
    },
  };
};
