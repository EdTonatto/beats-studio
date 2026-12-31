// Preset anos 2010 e 2020 (EDM e pop): festival à noite, com telão de LED, roda-gigante, fogos, público com pulseiras e mascotes cubos de luz.
TEMAS_SETAS.edm = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs, max } = A;
  const cores = ['#9a4aff', '#00bcff', '#30e884', '#ff3c6a'];
  const led = cores.map(c => mat(c, { ro: .3, brilho: 1.1, sombra: false })), apagado = cores.map(c => mat(c, { ro: .5, brilho: .12, sombra: false })), preto = mat('#0e0c1c', { ro: .35, borda: 1 }), ferro = mat('#585478', { metal: .8, ro: .3 }), branco = mat('#f4f6ff', { ro: .3, brilho: .15 }), sombraP = mat('#171030', { ro: .8, sombra: false }), luzB = mat('#ffffff', { brilho: 1.8, sombra: false });
  return {
    cheio: { formacao: 'diagonal', pedestal: 'neon', varal: 'baloes', publico: 12 },
    cores, sub: 'drop the beat', elogios: ['INSANE', 'ON FIRE', 'VIBES', 'PERFECT', 'HYPE'], ouroTxt: 'THE DROP!', fimTxt: 'WHAT A SET!', topo: ['#050418', '#161048'],
    roupa: { pele: '#a86a46', olho: ['#2a1406', '#b87a30'], batom: '#e83a70', penteado: 'curto', cabelo: '#1a1020', mecha: '#30e8ff', chapeu: null, fone: true, jaqueta: '#3a2a8a', detalhe: '#30e884', camisa: '#f4f6ff', calca: '#1c1a30', tenis: '#f4f6ff', sola: '#00bcff', corAcess: '#ff3c6a', fechada: true, oculos: true, calcaLarga: 1.2 },
    luz: { esq: '#a83cff', dir: '#00bcff', atras: '#ff3c8a', alto: '#a0c0ff', ceu: [.22, .22, .42], chao: [.08, .07, .14] },
    palco: { meio: '#241a60', fora: '#08061c', aros: ['#00bcff', '#ff3c6a'], borda: ['#0e0c1c', '#30e884'], pinta: (x, w) => { for (let i = 0; i < 72; i++) { const a = i / 72 * TAU; x.strokeStyle = cores[i % 4] + '88'; x.lineWidth = 9; x.beginPath(); x.moveTo(w / 2 + cos(a) * w * .2, w / 2 + sin(a) * w * .2); x.lineTo(w / 2 + cos(a) * w * (.26 + .13 * hash(i, 3)), w / 2 + sin(a) * w * (.26 + .13 * hash(i, 3))); x.stroke(); } } },
    fundo(x, w, h) { degrade(x, w, h, ['#02020e', '#0e0a38', '#2a1868', '#7a2a8a']); for (let i = 0; i < 300; i++) { x.fillStyle = hash(i, 4) > .8 ? '#ffffffee' : '#ffffff66'; x.fillRect(hash(i, 1) * w, hash(i, 2) * 520, 3, 3); } for (const [a, c] of [[200, '#00bcff66'], [820, '#ff3c8a66'], [512, '#9a4aff77']]) mancha(x, a, 740, 320, c); letra(x, 'MAIN STAGE', w / 2, 420, 92, '#ffffff', '#00bcff'); },
    chao(x, w, h) { x.fillStyle = '#100c26'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { x.fillStyle = cores[i % 4] + '55'; x.fillRect(hash(i, 3) * w, hash(i, 4) * h, 5, 3); } },
    cenario({ t, bat, go, f }) {
      // telão de LED com ondas
      cubo(0, 1.45, -5.6, 3.9, 2.9, .1, preto);
      for (let i = 0; i < 19; i++) for (let j = 0; j < 14; j++) { const x = -1.8 + i * .2, y = .15 + j * .2, d = Math.hypot(x, (y - 1.5) * 1.2), k = floor(d * 2.6 - f * 2 + 4000), on = k % 4 === 0 || go < .25; cubo(x, y, -5.52, .15, .15, .04, on ? led[floor(k / 4) % 4] : apagado[floor(k / 4) % 4]); }
      // torres de treliça com painéis
      for (const l of [-1, 1]) { for (const d of [-.3, .3]) poe(G.cilindro, mul(T(l * 2.45 + d, 3, -4.6), S(.035, 6.8, .035)), ferro); for (let i = 0; i < 12; i++) poe(G.cilindro, mul(T(l * 2.45, -.1 + i * .55, -4.6), RZ(i % 2 ? .83 : -.83), S(.02, .82, .02)), ferro);
        for (let j = 0; j < 8; j++) { const on = j < 2 + floor(5 * pulso(t, D.beats, 4) + 2 * abs(sin(t * 3 + l))); cubo(l * 2.25, .1 + j * .32, -3.8, .46, .22, .12, on ? led[j > 5 ? 3 : j > 3 ? 0 : j > 1 ? 1 : 2] : preto); }
        for (let i = 0; i < 3; i++) poe(G.cilindro, mul(T(l * 2.4, 3.9, -4.4), RZ(l * (.5 + .22 * i + .25 * sin(t * 1.8 + i))), T(0, 2, 0), S(.014 + .012 * bat, 4, .014)), led[(i + floor(f / 4)) % 4]); }
      // roda-gigante ao longe
      const R = mul(T(-1.7, 4.9, -7.8), RZ(t * .25)); poe(G.rosca, mul(R, S(1.35, 1.35, .35)), led[1]); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; poe(G.cilindro, mul(R, RZ(a), T(0, .67, 0), S(.018, 1.35, .018)), ferro); poe(G.bola, mul(R, T(1.35 * cos(a), 1.35 * sin(a), .05), S(.13)), led[i % 4]); }
      // fogos de artifício
      for (let n = 0; n < 3; n++) { const c = t / 1.6 + n * .37, q = c % 1, k = floor(c), x = (hash(k, n + 70) - .5) * 4.6, y = 4.6 + 2 * hash(k, n + 71), r = 1.1 * (1 - (1 - q) ** 3); if (q < .75) for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; poe(G.bolinha, mul(T(x + cos(a) * r, y + sin(a) * r - .6 * q * q, -6.5), S(.065 * (1 - q))), led[(k + n) % 4]); } }
      // público com pulseiras de luz
      for (let i = 0; i < 26; i++) { const x = -3.1 + i * .25, fila = i % 2, z = -4.0 - fila * .5, p = .09 * abs(sin(f * PI + i * .7)); poe(G.bola, mul(T(x, .02 + fila * .3 + p, z), S(.13)), sombraP); poe(G.bola, mul(T(x, -.24 + fila * .3 + p, z), S(.17, .22, .12)), sombraP); const a = .3 * sin(f * PI + i); poe(G.cilindro, mul(T(x + .14, .05 + fila * .3 + p, z), RZ(-a), T(0, .17, 0), S(.028, .36, .028)), sombraP); poe(G.bola, mul(T(x + .14, .05 + fila * .3 + p, z), RZ(-a), T(0, .4, 0), S(.045)), led[i % 4]); }
    },
    mascote({ M, corpo, k, on, t }) { cubo(0, .04, -.04, .84, .8, .4, preto, M); for (const [x, y, w, h] of [[0, .46, .9, .07], [0, -.38, .9, .07], [-.43, .04, .07, .84], [.43, .04, .07, .84]]) cubo(x, y, .16, w, h, .07, on ? led[k] : corpo, M); cubo(0, .04, .17, .78, .76, .02, corpo, M); poe(G.cilindro, mul(M, T(0, .57, 0), S(.018, .18, .018)), ferro); poe(G.bola, mul(M, T(0, .7, 0), S(.07)), led[k]); return { y: .14, z: .21, lx: .47 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#ecebf8', { ro: .65, veludo: '#7a7aa0' }), dentro: mat('#ff6a9a'), barriga: mat('#ffffff'), pata: mat('#ffffff'), olho: mat('#00bcff', { ro: .08, brilho: .6 }), roupa: preto, gravata: led[2], cauda: true }, enfeite: h => { poe(G.rosca, mul(h, T(0, .06, -.02), S(.43, .4, .7)), ferro); for (const l of [-1, 1]) { poe(me.disco, mul(h, T(l * .42, .02, 0), RZ(PI / 2), S(.13, .55, .13)), preto); poe(G.rosca, mul(h, T(l * .485, .02, 0), RY(PI / 2), S(.09, .09, .3)), led[3]); } } },
      { pele: { orelha: 'urso', pelo: mat('#e8804a', { ro: .75, veludo: '#8a4a2a' }), dentro: mat('#ffc0a0'), barriga: mat('#ffe8d0'), focinho: mat('#ffe8d0'), nariz: mat('#2a0c04'), pata: mat('#ffe8d0'), roupa: mat('#3a2a8a', { ro: .5 }), botao: led[2] }, enfeite: h => { cubo(0, .04, .38, .46, .11, .04, led[1], h); cubo(0, .04, .36, .5, .15, .02, preto, h); } }],
    frente({ M, n, t, f, pop }) { poe(me.disco, mul(M, T(0, .36, 0), S(.32, 3.1, .32)), preto); for (const y of [.08, .66]) poe(G.rosca, mul(M, T(0, y, 0), RX(PI / 2), S(.33, .33, .6)), led[(floor(f) + n * 2) % 4]); if (pop > .06) for (let i = 0; i < 12; i++) { const a = i * 2.4; poe(G.plano, mul(M, T(cos(a) * pop * .7, .75 + pop * (1 + hash(i, 2) * 2), sin(a) * pop * .5), RY(t * 6 + i), RZ(t * 4 + i), S(.1, .18, 1)), led[i % 4]); } return { y: .4, z: .32 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.coracao, M, c); else if (n % 3 === 1) poe(G.cubo, mul(M, RX(.6), RZ(.6)), c); else nota(M, c); },
  };
});
