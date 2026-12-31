// Preset anos 90 (rock alternativo e grunge): ensaio na garagem, com pôsteres, portão, fios de luz, caixas e mascotes em forma de tambor.
TEMAS_SETAS.rock90 = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, nota, estrelaT, letra, degrade, mancha, pintura, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs } = A;
  const cores = ['#a05ae0', '#20a8e8', '#7ac82a', '#e8403a'];
  const madeira = mat('#7a4a26', { ro: .7 }), madeiraE = mat('#4a2a14', { ro: .75 }), preto = mat('#17141a', { ro: .4, borda: .8 }), cromo = mat('#c8ccd8', { metal: 1, ro: .24 }), pele = mat('#ece2c8', { ro: .75 }), papelao = mat('#b08250', { ro: .9 }), fita = mat('#d8c090', { ro: .5 }), portao = mat('#7a8496', { metal: .6, ro: .45 });
  const poster = (t1, t2, c1, c2) => pintura(256, 360, (x, w, h) => { x.fillStyle = c1; x.fillRect(0, 0, w, h); x.fillStyle = c2; for (let i = 0; i < 3; i++) { x.beginPath(); x.arc(w / 2, 170, 100 - i * 32, 0, TAU); x.fillStyle = i % 2 ? c1 : c2; x.fill(); } estrelaT(x, w / 2, 170, 34, c2); letra(x, t1, w / 2, 48, 46, '#ffffff', '#ffe0a0'); letra(x, t2, w / 2, 306, 40, '#ffffff', '#ffe0a0'); x.fillStyle = '#ffffff55'; for (const [a, b] of [[4, 4], [w - 40, 4]]) x.fillRect(a, b, 36, 18); });
  const cartazes = [poster('LOUD', 'TONIGHT', '#8a2a3a', '#e8c040'), poster('GARAGE', 'LIVE', '#1a5a5a', '#e87a30'), poster('NOISE', 'CLUB', '#3a2a6a', '#a8d040'), poster('FUZZ', 'FEST', '#a04a1a', '#201428')];
  return {
    cheio: { formacao: 'larga', pedestal: 'disco', varal: 'lanternas', publico: 12 },
    cores, sub: 'turn it up', elogios: ['RAD', 'SICK', 'GNARLY', 'SWEET', 'LOUD'], ouroTxt: 'MOSH!', fimTxt: 'WHATEVER!', topo: ['#140e10', '#2c1c18'],
    roupa: { pele: '#f0bc98', olho: ['#1a3a2a', '#4aa878'], batom: '#8a2040', penteado: 'longo', cabelo: '#5a3418', mecha: '#8a5a2a', chapeu: 'gorro', corChapeu: '#3a5a4a', jaqueta: '#a8202c', xadrez: '#140a10', detalhe: '#2a1a20', camisa: '#c8c4bc', calca: '#4a6a9a', tenis: '#2a2830', sola: '#e8e4dc', corAcess: '#f4f0e8', rasgo: true, calcaLarga: 1.3 },
    luz: { esq: '#ff9a3c', dir: '#4a9a9a', atras: '#ffb860', alto: '#ffe0b0', ceu: [.32, .24, .2], chao: [.11, .08, .06] },
    palco: { meio: '#3a2a22', fora: '#14100e', aros: ['#e8a030', '#4a9a9a'], borda: ['#1c1812', '#e8b030'] },
    fundo(x, w, h) { degrade(x, w, h, ['#140c10', '#2e1c1a', '#4a2c20', '#6a4028']); for (let i = 0; i < 14; i++) { x.fillStyle = '#00000044'; x.fillRect(i * 78, 0, 6, h); x.fillStyle = '#ffffff0a'; x.fillRect(i * 78 + 8, 0, 3, h); } mancha(x, 512, 420, 420, '#ffb86055'); },
    chao(x, w, h) { x.fillStyle = '#4a4442'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16000; i++) { x.fillStyle = hash(i, 2) > .5 ? '#ffffff14' : '#00000030'; x.fillRect(hash(i, 3) * w, hash(i, 4) * h, 3, 2); } for (const [a, b, r] of [[200, 620, 90], [820, 420, 70]]) mancha(x, a, b, r, '#000000aa'); },
    cenario({ t, bat, go, f }) {
      // portão da garagem, que treme no grave
      for (let j = 0; j < 9; j++) cubo(0, .0 + j * .34 + .008 * bat * sin(j * 3), -5.5, 3.3, .31, .08, portao); for (const l of [-1, 1]) cubo(l * 1.74, 1.4, -5.45, .14, 3.5, .16, madeiraE); cubo(0, 3.18, -5.45, 3.6, .18, .16, madeiraE);
      // pôsteres e prateleiras
      [[-2.45, 2.25, -.06], [2.45, 2.25, .07], [-2.45, 1.05, .05], [2.45, 1.05, -.05]].forEach(([x, y, a], i) => poe(G.plano, mul(T(x, y, -5.2), RZ(a), S(.78, 1.05, 1)), cartazes[i]));
      for (const l of [-1, 1]) { cubo(l * 2.55, 3.15, -5.1, 1.1, .08, .4, madeira); for (let i = 0; i < 3; i++) { cubo(l * (2.2 + i * .34), 3.38, -5.1, .26, .36, .26, i % 2 ? preto : papelao); poe(G.rosca, mul(T(l * (2.2 + i * .34), 3.38, -4.95), S(.08, .08, .2)), cromo); } }
      // bateria no meio
      const kick = 1 + .07 * pulso(t, D.beats, 7); for (const [x, y, r, k] of [[0, .45, .55, kick], [-.75, .72, .28, 1], [.75, .72, .28, 1], [-.36, 1.12, .23, 1], [.36, 1.12, .23, 1]]) { poe(me.disco, mul(T(x, y, -4.3), RX(PI / 2), S(r * k, 1.4, r * k)), mat('#1a6a6a', { metal: .4, ro: .2 })); poe(me.disco, mul(T(x, y, -4.14), RX(PI / 2), S(r * .87 * k, .1, r * .87 * k)), pele); poe(G.rosca, mul(T(x, y, -4.14), S(r * .95 * k, r * .95 * k, .5)), cromo); }
      for (const l of [-1, 1]) { poe(G.cilindro, mul(T(l * 1.15, .8, -4.3), S(.018, 1.7, .018)), cromo); poe(me.disco, mul(T(l * 1.15, 1.66, -4.3), RZ(l * .2 * pulso(t, D.beats, 4) * sin(t * 28)), RX(.3), S(.38, .15, .38)), mat('#d8a830', { metal: .8, ro: .3 })); }
      // caixas de papelão e amplificadores velhos
      for (const l of [-1, 1]) for (const [dx, y, s] of [[2.2, .0, .72], [2.85, .0, .66], [2.45, .68, .6]]) { const M = mul(T(l * dx, y, -3.6), RY(l * .2 * hash(dx * 10, s * 10))); cubo(0, 0, 0, s, s, s * .8, papelao, M); cubo(0, s * .28, s * .41, s * .14, s * .45, .01, fita, M); }
      // fios de lâmpadas e lâmpada pendurada balançando
      for (const [y0, z, k] of [[6.4, -4, 0], [4.3, -4.8, 1]]) { const pts = Array.from({ length: 25 }, (_, i) => { const u = i / 24; return [(u - .5) * 6, y0 - .5 * sin(u * PI * 2) ** 2 + .02 * sin(t * 2 + i), z]; }); lampadas(pts, t + k * .2, .06, 3); }
      const pend = mul(T(0, 7, -3.2), RZ(.13 * sin(t * 1.6))); poe(G.cilindro, mul(pend, T(0, -.8, 0), S(.012, 1.6, .012)), preto); poe(G.cone, mul(pend, T(0, -1.55, 0), S(.34, .25, .34)), preto); poe(G.bola, mul(pend, T(0, -1.85, 0), S(.12)), mat('#fff0c0', { brilho: go < .6 ? 3 : 1.6 }));
    },
    mascote({ M, corpo, t }) { const D = mul(M, T(0, .02, 0)); poe(me.disco, mul(D, S(.48, 3.4, .42)), corpo); for (const y of [-.37, .37]) poe(G.rosca, mul(D, T(0, y, 0), RX(PI / 2), S(.49, .43, .6)), cromo); poe(me.disco, mul(D, T(0, .39, 0), S(.45, .18, .39)), pele); for (let i = -2; i <= 2; i++) poe(G.bolinha, mul(D, T(.47 * sin(i * .55), 0, .42 * cos(i * .55)), S(.035, .11, .035)), cromo); return { y: .14, z: .43, s: .74, lx: .5 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#8a8c98', { ro: .75, veludo: '#5a5a6a' }), dentro: mat('#d88a9a'), barriga: mat('#e8e4e0'), focinho: mat('#e8e4e0'), pata: mat('#e8e4e0'), olho: mat('#9ad83a', { ro: .08, brilho: .3 }), roupa: mat('#2a4a3a', { ro: .7 }), cauda: true }, enfeite: h => { poe(G.bola, mul(h, T(0, .22, -.04), S(.4, .2, .37)), mat('#a8202c', { ro: .7 })); poe(G.rosca, mul(h, T(0, .17, -.02), RX(PI / 2 - .12), S(.4, .36, .55)), preto); } },
      { pele: { orelha: 'urso', pelo: mat('#b8804a', { ro: .85, veludo: '#6a4a2a' }), dentro: mat('#e8b890'), barriga: mat('#f0d0a0'), focinho: mat('#f0d0a0'), nariz: mat('#2a1408'), pata: mat('#f0d0a0'), roupa: mat('#4a6a9a', { ro: .8 }), botao: cromo }, enfeite: (h, c) => { for (const l of [-1, 1]) cubo(l * .21, .5, .19, .11, .42, .1, mat('#a8202c', { ro: .7 }), c); for (let i = -4; i <= 4; i++) poe(G.bola, mul(h, T(i * .075, .26 - .006 * i * i, .24), S(.06, .09 + .03 * (i % 2 ? 1 : 0), .06)), mat('#5a3418')); } }],
    frente({ M, n, f }) { const c = n ? '#1a6a6a' : '#a8202c'; cubo(0, .34, 0, .66, .66, .42, mat(c, { ro: .4 }), M); cubo(0, .5, .22, .52, .2, .02, pele, M); cubo(0, .2, .22, .4, .14, .02, preto, M); for (const l of [-1, 1]) poe(G.rosca, mul(M, T(l * .1, .2, .24), RZ(f * 2 * (n ? 1 : -1)), S(.055, .055, .3)), cromo); return { y: .52, z: .25, s: .62 }; },
    voa(n, M, c) { if (n % 4 === 0) poe(G.estrela, M, c); else if (n % 4 === 1) { poe(G.coracao, mul(M, RZ(PI), S(1.1, 1.3, .35)), c); } else nota(M, c); },
  };
});
