// Preset reggaeton e latino: praia tropical no pôr do sol, palmeiras, neon e mascotes maracas.
TEMAS_SETAS.reggaeton = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs, max } = A;
  const cores = ['#a84cff', '#10bce0', '#48dc38', '#ff2e78'];
  const tronco = mat('#8a5a34', { ro: .8 }), folha = mat('#1ea860', { ro: .5 }), coco = mat('#5a3418', { ro: .6 }), madeira = mat('#d09048', { ro: .4 }), couro = mat('#f4e4c8', { ro: .7 }), cromo = mat('#dfe4f2', { metal: 1, ro: .15 }), neon = cores.map(c => mat(c, { ro: .2, brilho: .9, sombra: false })), casca = mat('#ff9a1f', { ro: .3 });
  function palmeira(x, z, h, l, t) {
      for (let k = 0; k < 9; k++) { const u = k / 8; poe(G.cilindro, mul(T(x + l * .5 * u * u, -.36 + h * u + h / 18, z), RZ(-l * .2 * u), S(.13 - .05 * u, h / 8.4, .13 - .05 * u)), tronco); }
      const X = x + l * .5, Y = -.36 + h + .1;
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + .3, M = mul(T(X, Y, z), RY(a), RZ(-.25 + .06 * sin(t * 2 + k))); for (let j = 1; j < 6; j++) poe(G.bola, mul(M, T(j * .2, -.022 * j * j, 0), S(.17, .035, .14 - .017 * j)), folha); }
      for (let k = 0; k < 3; k++) poe(G.bola, mul(T(X + .13 * (k - 1), Y - .15, z + .1), S(.11)), coco);
    }
  return {
    cheio: { formacao: 'arco', pedestal: 'cubos', varal: 'lanternas', publico: 16 },
    cores, sub: 'move your hips', elogios: ['CALIENTE', 'FUEGO', 'SUAVE', 'WEPA', 'SPICY'], ouroTxt: 'FUEGO!', fimTxt: 'QUE FIESTA!', topo: ['#2a0a50', '#a02a70'],
    roupa: { pele: '#c8845a', olho: ['#3a1a08', '#b0701c'], batom: '#e0204a', penteado: 'longo', cabelo: '#2a1008', mecha: '#c8501a', chapeu: 'viseira', corChapeu: '#ff2e78', jaqueta: '#ff5a2a', detalhe: '#ffd23c', camisa: '#fff4e0', calca: '#1a9ab8', tenis: '#ffffff', sola: '#ff2e78', corAcess: '#ffc83a', umbigo: true, short: true, manga: 'sem', colar: true },
    luz: { esq: '#ff3a8a', dir: '#ffa01f', atras: '#ff6a3a', alto: '#ffd8a8', ceu: [.36, .22, .3], chao: [.14, .08, .05] },
    palco: { meio: '#8a2a60', fora: '#2a0a30', aros: ['#ffb21f', '#10d0e0'], borda: ['#c8501a', '#ffd23c'] },
    fundo(x, w, h) { degrade(x, w, h, ['#1a0848', '#6a1a80', '#e0307a', '#ffa030']); x.fillStyle = '#ffe070'; x.beginPath(); x.arc(512, 620, 220, 0, TAU); x.fill(); x.fillStyle = '#e0307a'; for (let i = 0; i < 6; i++) x.fillRect(280, 640 + i * 32, 470, 5 + i * 2.5); x.fillStyle = '#163a70'; x.fillRect(0, 790, w, 240); for (let i = 0; i < 120; i++) { x.fillStyle = i % 3 ? '#ff8ac066' : '#ffe07099'; x.fillRect(hash(i, 1) * w, 800 + hash(i, 2) * 220, 30 + 50 * hash(i, 3), 5); } letra(x, 'FIESTA', w / 2, 440, 130, '#ffe45c', '#ff2e78', -.04); },
    chao(x, w, h) { degrade(x, w, h, ['#c88a50', '#8a5830']); for (let i = 0; i < 1400; i++) { x.fillStyle = i % 2 ? '#ffe0a033' : '#5a301833'; x.fillRect(hash(i, 1) * w, hash(i, 2) * h, 7, 5); } },
    cenario({ t, bat, go, f }) {
      palmeira(-3, -4, 4.6, 1, t); palmeira(3, -4.1, 5.2, -1, t);
      for (const y of [5.6]) lampadas(Array.from({ length: 24 }, (_, i) => [-2.6 + i * .226, y - .5 * sin(i / 23 * PI), -4]), t, .06);
      for (const l of [-1, 1]) { for (let j = 0; j < 3; j++) { const x = l * (2.2 + .25 * (j % 2)), y = .0 + j * .62; cubo(x, y, -3.3, .7, .56, .4, neon[(j + floor(f) + (l > 0)) % 4]); poe(G.rosca, mul(T(x, y, -3.08), S(.2 * (1 + .1 * bat), .2 * (1 + .1 * bat), .3)), cromo); } }
    },
    mascote({ M, corpo, t }) { poe(G.cilindro, mul(M, T(0, -.3, -.12), RZ(.2), S(.09, .34, .09)), madeira); poe(G.bola, mul(M, T(0, .12, 0), S(.45, .52, .38)), corpo); for (const y of [-.2, .46]) poe(G.rosca, mul(M, T(0, y, 0), RX(PI / 2), S(y > 0 ? .3 : .34, y > 0 ? .25 : .29, .5)), casca); return { y: .2, z: .37, s: .72, lx: .46 }; },
    amigos: [{ pele: { orelha: 'gato', pelo: mat('#f0b860', { ro: .8, veludo: '#6a5a6a' }), dentro: mat('#ff9ab0'), barriga: mat('#ffe8d0'), pata: mat('#ffe8d0'), olho: mat('#2a9ad0', { ro: .08, brilho: .35 }), gravata: mat('#ffd23c', { metal: .8, ro: .25 }), cauda: true, roupa: mat('#ff2e78', { ro: .35 }) }, enfeite: h => { poe(me.disco, mul(h, T(0, .28, -.02), S(.46, .2, .4)), mat('#f0d890')); poe(G.bola, mul(h, T(0, .32, -.02), S(.24, .17, .22)), mat('#f0d890')); poe(G.rosca, mul(h, T(0, .32, -.02), RX(PI / 2), S(.24, .22, .5)), mat('#ff2e78')); } }, { pele: { orelha: 'urso', pelo: mat('#8a5430', { ro: .8, veludo: '#6a5a6a' }), dentro: mat('#ff9ab0'), barriga: mat('#ffe8d0'), pata: mat('#ffe8d0'), focinho: mat('#ffe8d0'), nariz: mat('#3a1408'), botao: mat('#ffd23c', { metal: .8, ro: .25 }), roupa: mat('#10bce0', { ro: .35 }) }, enfeite: h => { for (const l of [-1, 1]) poe(G.rosca, mul(h, T(l * .155, .04, .38), S(.11, .09, .2)), mat('#141018'));poe(G.rosca, mul(h, T(0, .18, -.02), RX(PI / 2 - .15), S(.39, .34, .7)), mat('#ffd23c')); } }],
    frente({ M, n }) { for (const [l, r] of [[-1, .24], [1, .3]]) { poe(me.tubo, mul(M, T(l * .24, .32, 0), S(r, .62, r)), madeira); poe(me.disco, mul(M, T(l * .24, .65, 0), S(r * 1.04, .2, r * 1.04)), couro); poe(G.rosca, mul(M, T(l * .24, .6, 0), RX(PI / 2), S(r * 1.05, r * 1.05, .4)), cromo); } return { y: .4, z: .32, s: .7 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.coracao, M, c); else if (n % 3 === 1) poe(G.estrela, M, c); else nota(M, c); },
  };
});
