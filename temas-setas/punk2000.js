// Preset anos 2000 (nu metal e pop punk): pista de skate ao entardecer, com rampas, grade, skates na parede, cones e mascotes latas de spray.
TEMAS_SETAS.punk2000 = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, pintura, superficie, pulso, D, hash, TAU, PI, sin, cos, floor, abs } = A;
  const cores = ['#9a50f0', '#10b0e8', '#8ad020', '#f02848'];
  const concreto = mat('#8a8494', { ro: .85 }), ferro = mat('#2c2834', { metal: .7, ro: .35 }), cromo = mat('#d8dce8', { metal: 1, ro: .18 }), preto = mat('#17121c', { ro: .5, borda: .8 }), branco = mat('#f4f0f8', { ro: .4 }), laranja = mat('#ff6a10', { ro: .4 }), madeira = mat('#a86a30', { ro: .6 });
  const tinta = cores.map(c => mat(c, { ro: .35 })), spray = cores.map(c => mat(c, { ro: .9, alfa: .5, brilho: .5, sombra: false }));
  const rampa = superficie(1, 24, (u, v) => { const a = v * PI / 2; return [(u - .5), 1 - cos(a), 1 - sin(a)]; });
  const mural = pintura(1024, 384, (x, w, h) => { x.fillStyle = '#4a4258'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { x.fillStyle = hash(i, 1) > .5 ? '#ffffff10' : '#00000022'; x.fillRect(hash(i, 2) * w, hash(i, 3) * h, 4, 3); } for (const [a, b, r, c] of [[200, 200, 190, '#f02848'], [820, 210, 190, '#10b0e8'], [512, 180, 220, '#8ad020']]) mancha(x, a, b, r, c + 'bb'); letra(x, 'SKATE', 512, 130, 140, '#e8ff70', '#3aa010', -.05); letra(x, 'OR DANCE', 512, 280, 90, '#ffffff', '#ff5a7a', .03); });
  return {
    cheio: { formacao: 'diagonal', pedestal: 'caixa', varal: 'estrelas', publico: 16 },
    cores, sub: 'drop in and dance', elogios: ['SICK', 'CLEAN', 'STOKED', 'KICKFLIP', 'HARDCORE'], ouroTxt: 'OLLIE!', fimTxt: 'SHREDDED IT!', topo: ['#200c30', '#5a1c48'],
    roupa: { pele: '#d89a72', olho: ['#1a1a2a', '#6a7aa0'], batom: '#4a1030', penteado: 'espetado', cabelo: '#1c1420', mecha: '#f02848', chapeu: null, jaqueta: '#201a2a', detalhe: '#f02848', camisa: '#f4f0f8', calca: '#3a3a44', tenis: '#201a28', sola: '#f4f0f8', corAcess: '#f02848', manga: 'curta', gravata: true, gola: true, short: true, luvas: true, calcaLarga: 1.5 },
    luz: { esq: '#ff4a2a', dir: '#3a8aff', atras: '#ff9a3c', alto: '#ffb8a0', ceu: [.34, .22, .34], chao: [.12, .08, .1] },
    palco: { meio: '#5a5466', fora: '#2a2634', aros: ['#8ad020', '#f02848'], borda: ['#17121c', '#8ad020'] },
    fundo(x, w, h) { degrade(x, w, h, ['#1c0c3a', '#6a1c5a', '#e0484a', '#ffb84a']); mancha(x, 512, 560, 300, '#ffe08088'); x.fillStyle = '#ffe9a0'; x.beginPath(); x.arc(512, 570, 110, 0, TAU); x.fill(); x.fillStyle = '#2a1030'; for (let i = 0; i < 18; i++) { const Y = 640 - 190 * hash(i, 4); x.fillRect(i * 60, Y, 54, h - Y); } for (const a of [110, 900]) { x.fillRect(a - 8, 330, 16, 500); x.strokeStyle = '#2a1030'; x.lineWidth = 17; x.lineCap = 'round'; for (let k = 0; k < 7; k++) { const q = k * TAU / 7; x.beginPath(); x.moveTo(a, 335); x.quadraticCurveTo(a + cos(q) * 70, 300 + sin(q) * 40, a + cos(q) * 115, 350 + sin(q) * 80); x.stroke(); } } },
    chao(x, w, h) { x.fillStyle = '#4c4656'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16000; i++) { x.fillStyle = hash(i, 2) > .5 ? '#ffffff12' : '#00000030'; x.fillRect(hash(i, 3) * w, hash(i, 4) * h, 3, 2); } x.strokeStyle = '#ffffff30'; x.lineWidth = 6; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(hash(i, 6) * w, hash(i, 7) * h, 40 + 90 * hash(i, 8), i, i + 1.6); x.stroke(); } },
    cenario({ t, bat, go, f }) {
      poe(G.plano, mul(T(0, 1.05, -5.6), S(6.8, 2.6, 1)), mural); cubo(0, 2.4, -5.55, 6.9, .14, .2, concreto);
      // rampas nas laterais
      for (const l of [-1, 1]) { const M = mul(T(l * 2.55, -.36, -3.8), RY(-l * .45)); poe(rampa, mul(M, S(1.5, 1.5, 1.4)), concreto); cubo(0, 1.52, -.05, 1.55, .06, .14, cromo, M); cubo(0, .75, -.12, 1.5, 1.5, .1, preto, M);
        // skates pendurados
        for (let i = 0; i < 3; i++) { const B = mul(T(l * (1.95 + i * .42), 3.25 + .06 * sin(t * 2 + i), -4.6), RZ(l * .12 + .05 * sin(f * PI + i))); poe(G.bola, mul(B, S(.15, .62, .05)), tinta[(i + (l > 0 ? 1 : 0)) % 4]); poe(G.estrela, mul(B, T(0, 0, .06), S(.11)), branco); for (const y of [-.36, .36]) { cubo(0, y, .06, .26, .05, .03, cromo, B); for (const d of [-1, 1]) poe(G.bola, mul(B, T(d * .15, y, .07), S(.05)), branco); } } }
      // grade de metal
      for (let i = 0; i < 9; i++) poe(G.cilindro, mul(T(-1.6 + i * .4, .05, -4.2), S(.025, .8, .025)), ferro); for (const y of [.45, .15]) poe(G.cilindro, mul(T(0, y, -4.2), RZ(PI / 2), S(.035, 3.3, .035)), cromo);
      // skatista voando sobre a mureta no compasso
      const q = (f / 8) % 1, x = -3.4 + 6.8 * q, B = mul(T(x, 2.75 + 1.2 * sin(q * PI), -5), RZ(go < .7 ? go / .7 * TAU : .4 - .8 * q)); poe(G.bola, mul(B, S(.55, .06, .16)), tinta[3]); for (const d of [-.34, .34]) poe(G.bola, mul(B, T(d, -.1, .1), S(.08)), branco); poe(G.estrela, mul(B, T(0, .32, 0), S(.22)), mat('#ffd23c', { brilho: .5 }));
      // holofotes da pista
      for (const l of [-1, 1]) { poe(G.cilindro, mul(T(l * 2.0, 3, -5.2), S(.05, 6.6, .05)), ferro); cubo(l * 2.0, 6.35, -5.15, .8, .34, .14, ferro); for (let i = -1; i <= 1; i++) poe(G.bola, mul(T(l * 2.0 + i * .24, 6.35, -5.05), S(.1)), mat('#fff0c8', { brilho: 1 + 1.6 * bat, sombra: false })); }
    },
    mascote({ M, corpo, on, t }) { const D = mul(M, T(0, .02, 0)); poe(me.disco, mul(D, S(.4, 3.5, .36)), corpo); for (const y of [-.38, .36]) poe(G.rosca, mul(D, T(0, y, 0), RX(PI / 2), S(.41, .37, .55)), cromo); poe(G.bola, mul(D, T(0, .39, 0), S(.37, .1, .33)), cromo); poe(G.cilindro, mul(D, T(0, .52, 0), S(.08, .14, .08)), preto); if (on) for (let i = 0; i < 7; i++) { const q = (t * 3 + i / 7) % 1; poe(G.bola, mul(D, T(.14 + q * .5, .55 + .2 * q + .08 * sin(i * 3) * q, 0), S(.04 + .13 * q)), spray[i % 4]); } return { y: .14, z: .37, s: .72, lx: .42 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#22202c', { ro: .7, veludo: '#5a4a7a', borda: 1 }), dentro: mat('#ff5a7a'), barriga: mat('#e8e4f0'), focinho: mat('#e8e4f0'), pata: mat('#e8e4f0'), olho: mat('#8ad020', { ro: .08, brilho: .4 }), roupa: mat('#f02848', { ro: .5 }), cauda: true }, enfeite: h => { for (let i = 0; i < 6; i++) poe(G.cone, mul(h, T(0, .33 - .015 * i, .18 - i * .08), RX(-.1 - i * .15), S(.05, .17, .05)), mat('#8ad020')); } },
      { pele: { orelha: 'urso', pelo: mat('#e8e0d8', { ro: .85, veludo: '#8a8080' }), dentro: mat('#d8a0a0'), barriga: mat('#ffffff'), nariz: mat('#1a0a10'), pata: mat('#ffffff'), roupa: mat('#2a2a34', { ro: .7 }), gravata: mat('#f02848') }, enfeite: h => { for (const l of [-1, 1]) poe(G.bola, mul(h, T(l * .155, .02, .3), RZ(l * .2), S(.13, .11, .06)), preto); poe(G.bola, mul(h, T(0, .2, -.02), S(.41, .22, .38)), mat('#9a50f0')); cubo(0, .2, -.46, .4, .06, .24, mat('#9a50f0'), h); } }],
    frente({ M, n, f }) { cubo(0, .04, 0, .8, .09, .8, preto, M); poe(G.cone, mul(M, T(0, .07, 0), S(.4, 1.05, .4)), laranja); for (const [y, r] of [[.34, .29], [.7, .15]]) poe(G.rosca, mul(M, T(0, y, 0), RX(PI / 2), S(r, r, 1)), branco); return { y: .42, z: .27, s: .66 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(raio, M, c); else if (n % 3 === 1) poe(G.estrela, M, c); else nota(M, c); },
  };
});
