// Além das nuvens em 3D: portão dourado acorrentado no horizonte, anjos torcendo, colunas, arcos e duas mãos de esqueleto.
TEMAS_FAIXAS.alem = K => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, caixa, rosca, torno, barra, osso, extrusao, cantos } = K;
  const bloco = caixa(1, 1, 1, .1), aro = rosca(1, .07, 56, 10);
  const nuvem = mat('#8d90bd', { ro: .95, borda: .25, veludo: '#8c86c8', sombra: false }), marmore = mat('#b7ab98', { ro: .35, borda: .4 }), ouro = mat('#e8a92e', { metal: .85, ro: .25, brilho: .15, borda: .6 });
  const luzQ = mat('#ffe9a8', { brilho: 1.6, sombra: false }), ferro = mat('#4a4658', { metal: .8, ro: .4, borda: .5 }), pena = mat('#f4f2ff', { ro: .7, borda: .6 }), pele = mat('#f0bd97', { ro: .5, pele: .5 });
  const tunicas = ['#7fa8ff', '#ff9fb6', '#b48cff'].map(c => mat(c, { ro: .6, borda: .6 })), olho = mat('#1a1020', { ro: .1 });
  const osso_ = mat('#a8925e', { ro: .55, borda: .25 }), oco = mat('#3a2c1c', { ro: .9, borda: 0 }), brasa = mat('#ff7a2a', { brilho: 1.4 });
  const cores = ['#ff5a6e', '#ffb627', '#35d6a0', '#4f9bff'];
  const atos = [
    { ceu: '#7a78c0', topo: '#2a3a80', nevoa: '#2a2a58', chao: '#1c1830', luz: '#ffd890' },
    { ceu: '#c07a6a', topo: '#7a2a40', nevoa: '#4a1c30', chao: '#2a101a', luz: '#ff9a5a' },
    { ceu: '#4a9ab0', topo: '#0a4a6a', nevoa: '#0c3448', chao: '#061c28', luz: '#9ff0ff' },
    { ceu: '#8a5ac0', topo: '#3a0a6a', nevoa: '#220a40', chao: '#140624', luz: '#d8a0ff' },
    { ceu: '#d8b070', topo: '#8a5a10', nevoa: '#5a3a14', chao: '#2a1a08', luz: '#fff0b0' }];
  const tufo = (M, v, s) => { for (const [x, y, z, r] of [[0, .2, 0, .62], [-.55, .05, .1, .44], [.55, .08, -.1, .48], [.15, .42, -.2, .38], [-.2, .02, .45, .36]]) poe(G.bola, mul(M, T(x * s, y * s, z * s), S(r * s * (1 + .08 * ((v + x * 9) % 3)), r * s * .75, r * s)), nuvem); };
  function anjo(M, v, l, e) {
    const B = mul(M, T(0, .35 + Math.abs(Math.sin(e.fase * Math.PI)) * .2 + .08 * Math.sin(e.t * 2 + v), 0), RY(-l * .45)), c = tunicas[v % 3], bate = .35 * Math.sin(e.fase * Math.PI * 2 + v);
    for (const s of [-1, 1]) { const A = mul(B, T(s * .2, .85, -.2), RY(s * (.25 + bate)), RZ(s * .35)); for (let k = 0; k < 3; k++) poe(G.bola, mul(A, T(s * (.22 + .15 * k), .05 - .15 * k, 0), RZ(s * (.5 - .3 * k)), S(.34 - .04 * k, .1, .05)), pena);
      const a = s * (e.go < 1 ? 2.7 : 1.2 + .9 * Math.sin(e.fase * Math.PI + (s > 0 ? v : 0))), O = [s * .2, .82, 0], Q = [s * .2 + Math.sin(a) * .36, .82 - Math.cos(a) * .36, .1];
      poe(G.cilindro, mul(B, osso(O, Q), T(0, -.18, 0), S(.06, .36, .06)), c); poe(G.bola, mul(B, T(...Q), S(.08)), pele); }
    poe(G.bola, mul(B, T(0, .55, 0), S(.27, .46, .23)), c); poe(G.bola, mul(B, T(0, 1.18, 0), S(.27)), pele);
    for (const s of [-1, 1]) poe(G.bolinha, mul(B, T(s * .1, 1.21, .25), S(.038, .05, .02)), olho);
    poe(G.bola, mul(B, T(0, 1.33, -.05), S(.29, .19, .28)), v % 2 ? ouro : mat0); poe(aro, mul(B, T(0, 1.63 + .03 * e.bat, 0), RX(Math.PI / 2 - .2), S(.2)), luzQ);
  }
  const mat0 = mat('#6a3a22', { ro: .6, borda: .6 });
  function corrente(M, A, B, n) {
    for (let i = 0; i <= n; i++) { const k = i / n; poe(aro, mul(M, T(A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k - Math.sin(k * Math.PI) * .45, A[2]), RZ(Math.atan2(B[1] - A[1], B[0] - A[0])), RX(i % 2 ? 1.2 : 0), S(.3, .2, .3)), ferro); }
  }
  return {
    cores, atos, pista: '#171430', titulo: 'TWO THUMBS', sub: "BEFORE IT'S TOO LATE", ouroTxt: 'ALL FOUR!', elogios: ['DIVINE', 'PERFECT', 'HEAVENLY', 'RISE UP'],
    lateral(M, v, l, e) {
      tufo(mul(M, T(0, -.15, 0)), v, .95);
      if (v % 4 === 3) { poe(G.cilindro, mul(M, T(0, .75, 0), S(.19, 1.3, .19)), marmore); for (const y of [.14, 1.42]) poe(bloco, mul(M, T(0, y, 0), S(.56, .14, .56)), ouro); poe(G.bola, mul(M, T(0, 1.72 + .1 * e.bat, 0), S(.2, .27, .2)), luzQ); }
      else anjo(M, v, l, e);
    },
    marco(M, v, l, e) {
      const h = 1.8 + (v % 4) * .7; tufo(M, v, 1.8);
      poe(G.cilindro, mul(M, T(0, h / 2 + .4, 0), S(.55, h, .55)), marmore); for (const y of [.5, h + .4]) poe(G.cilindro, mul(M, T(0, y, 0), S(.75, .18, .75)), ouro);
      if (v % 2) { poe(G.bola, mul(M, T(0, h + .6, 0), S(.62, .7, .62)), ouro); poe(G.cilindro, mul(M, T(0, h + 1.5, 0), S(.035, .6, .035)), ouro); poe(G.estrela, mul(M, T(0, h + 1.95, 0), RY(e.t), S(.22)), luzQ); }
      else { for (let k = 0; k < 3; k++) poe(bloco, mul(M, T(0, .9 + k * h / 4, .54), S(.2, .34, .06)), luzQ); poe(aro, mul(M, T(0, h + 1, 0), RX(Math.PI / 2), S(.6)), luzQ); }
    },
    portal(M, e) {
      for (const s of [-1, 1]) { poe(G.cilindro, mul(M, T(s * 2.5, 1.3, 0), S(.17, 2.6, .17)), marmore); poe(G.bola, mul(M, T(s * 2.5, 2.7, 0), S(.27)), ouro); tufo(mul(M, T(s * 2.55, -.1, 0)), 1, .6); }
      for (let i = 0; i <= 16; i++) { const a = i / 16 * Math.PI; poe(G.bolinha, mul(M, T(-2.5 * Math.cos(a), 2.7 + .75 * Math.sin(a), 0), S(.13 + .03 * e.bat)), i % 2 ? ouro : luzQ); }
    },
    voador(M, n, e) {
      if (n % 3 === 0) { const b = .5 * Math.sin(e.t * 9 + n); poe(G.bola, mul(M, S(.12, .1, .2)), pena); for (const s of [-1, 1]) poe(G.bola, mul(M, RZ(s * b), T(s * .22, 0, 0), S(.24, .035, .12)), pena); }
      else if (n % 3 === 1) poe(G.estrela, mul(M, RY(e.t * 2 + n), S(.2 + .05 * e.bat)), luzQ);
      else tufo(M, n, .55);
    },
    horizonte(M, e) {
      poe(G.bola, mul(M, T(0, 3.2, -4), S(3.2 + .2 * e.bat, 3.2 + .2 * e.bat, .3)), luzQ);
      for (let k = -6; k <= 6; k++) { const h = 3.6 + 1.7 * Math.cos(k / 6 * Math.PI / 2); poe(G.cilindro, mul(M, T(k * .48, h / 2, 0), S(.07, h, .07)), ouro); poe(G.estrela, mul(M, T(k * .48, h + .15, 0), S(.17)), ouro); }
      for (const y of [1.1, 3.4]) poe(bloco, mul(M, T(0, y, .05), S(6.1, .14, .1)), ouro);
      for (const s of [-1, 1]) { poe(G.cilindro, mul(M, T(s * 3.4, 2.6, 0), S(.4, 5.2, .4)), marmore); poe(G.bola, mul(M, T(s * 3.4, 5.5, 0), S(.55)), ouro); tufo(mul(M, T(s * 4.6, .1, 1)), 2, 2.2); tufo(mul(M, T(s * 2.2, 0, 1.4)), 1, 1.5); }
      corrente(M, [-3.2, 4.4, .4], [3.2, 1.4, .4], 20); corrente(M, [-3.2, 1.4, .5], [3.2, 4.4, .5], 20);
      poe(bloco, mul(M, T(0, 2.45, .8), S(.8, .7, .2)), ferro); poe(aro, mul(M, T(0, 2.9, .8), S(.28, .32, .5)), ferro); poe(G.bolinha, mul(M, T(0, 2.45, .92), S(.11)), e.ouroK > 0 ? luzQ : oco);
    },
    // mão de esqueleto: falanges separadas, nós grossos e uma pulseira de brasa
    mao({ lado, base, junta: j, ponta, largo, desce, P }) {
      const d = (A, B) => Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]), meio = (A, B, k) => A.map((v, i) => v + (B[i] - v) * k);
      const falange = (A, B, r) => { poe(G.cilindro, mul(osso(A, B), T(0, -d(A, B) / 2, 0), S(r * .55, d(A, B) * .86, r * .55)), osso_); for (const q of [meio(A, B, .02), meio(A, B, .98)]) poe(G.bola, mul(T(...q), osso(A, B), S(r, r * .78, r)), osso_); };
      falange(base, j, .25); falange(j, meio(j, ponta, .62), .22);
      const M = mul(T(ponta[0], ponta[1] - .02, ponta[2]), RY(lado * .55 * (1 - .7 * largo)));
      falange(meio(j, ponta, .62), [ponta[0], ponta[1], ponta[2]], .2);
      poe(G.bola, mul(M, S(.23 + .45 * largo, .17 - .02 * desce, .27)), osso_); poe(G.bola, mul(M, T(0, .14, .03), S(.11 + .3 * largo, .05, .15)), oco);
      // punho e começo dos outros dedos
      poe(G.bola, mul(T(base[0] + lado * .24, base[1] - .1, base[2] + .22), RY(lado * .6), S(.4, .28, .44)), osso_);
      poe(aro, mul(T(base[0] + lado * .42, base[1] - .15, base[2] + .5), RY(lado * .65), S(.46)), brasa);
      for (const s of [-1, 1]) falange([base[0] + lado * .5 + s * .14, base[1] - .15, base[2] + .6], [base[0] + lado * 1.2 + s * .16, base[1] - .5, base[2] + 1.5], .19);
    },
  };
};
