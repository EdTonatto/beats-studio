// Preset anos 70 (disco e funk): pista de azulejos acesos, globo espelhado, cortina de franjas, discos de vinil e lâmpadas de lava.
TEMAS_SETAS.anos70 = ctx => presetSetas(ctx, A => {
  const { K, mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, nota, estrelaT, letra, degrade, mancha, pintura, lampadas, hash, TAU, PI, sin, cos, floor, abs, m: _ } = A;
  const cores = ['#a64dff', '#14b8ff', '#2ee06a', '#ff3d5a'];
  const franja = cores.concat('#ffb21f').map(c => mat(c, { metal: .7, ro: .22 })), espelho = mat('#e8ecff', { metal: 1, ro: .06, brilho: .12 }), piso = cores.map(c => [mat(c, { ro: .2, brilho: .12 }), mat(c, { ro: .2, brilho: .9 })]);
  const vinil = mat('#141018', { ro: .14, borda: 1.2 }), lava = cores.map(c => mat(c, { ro: .15, brilho: .9 })), vidro = mat('#ffd9a0', { ro: .05, alfa: .35, sombra: false }), metal = mat('#c9a227', { metal: .9, ro: .25 });
  return {
    cheio: { formacao: 'escada', pedestal: 'disco', varal: 'discos', publico: 18 },
    cores, sub: 'get down and groove', elogios: ['GROOVY', 'FUNKY', 'FAR OUT', 'DYNAMITE', 'SMOOTH'], ouroTxt: 'BOOGIE!', fimTxt: 'SO GROOVY!', topo: ['#2a0a18', '#6a1a40'],
    roupa: { pele: '#8a5434', olho: ['#4a200a', '#c87a2a'], batom: '#d0306a', penteado: 'afro', cabelo: '#2a1408', mecha: '#5a2c12', chapeu: 'faixa', corChapeu: '#ffb21f', jaqueta: '#fff1dc', detalhe: '#c8780a', camisa: '#ff5a2a', calca: '#7a2ad0', tenis: '#ffe0a0', sola: '#c8501a', corAcess: '#ffc83a', boca: true, plataforma: true, gola: true, colar: true },
    luz: { esq: '#ff7a1f', dir: '#c83cff', atras: '#ffc23c', alto: '#ffd9a0', ceu: [.34, .2, .26], chao: [.12, .07, .05] },
    palco: { meio: '#5a1a50', fora: '#1c0820', aros: ['#ffb21f', '#ff3d8a'], borda: ['#3a1030', '#ffb21f'] },
    fundo(x, w, h) { degrade(x, w, h, ['#1a0410', '#4a0c3a', '#8a1a4a', '#e0601a']); x.save(); x.translate(w / 2, 660); for (let i = 0; i < 28; i++) { x.rotate(TAU / 28); x.fillStyle = i % 2 ? '#ffb21f55' : '#ff5a1f33'; x.beginPath(); x.moveTo(0, 0); x.lineTo(900, -70); x.lineTo(900, 70); x.fill(); } x.restore(); ['#ffd23c', '#ff8a1f', '#e8307a', '#7a2ad0'].forEach((c, i) => { x.strokeStyle = c; x.lineWidth = 34; x.beginPath(); x.arc(w / 2, 690, 340 - i * 46, PI, TAU); x.stroke(); }); letra(x, 'DISCO', w / 2, 610, 120, '#ffe45c', '#ff5a1f'); for (let i = 0; i < 40; i++) estrelaT(x, hash(i, 1) * w, hash(i, 2) * 500, 6 + 10 * hash(i, 3), '#ffe9b0aa'); },
    chao(x, w, h) { x.fillStyle = '#1c0a18'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = ['#4a1a6a', '#6a1a3a', '#1a3a5a', '#6a3a10'][(i + 3 * j) % 4]; x.fillRect(i * 128 + 6, j * 128 + 6, 116, 116); mancha(x, i * 128 + 64, j * 128 + 64, 60, '#ffffff22'); } },
    cenario({ t, bat, go, f }) {
      // cortina de franjas metálicas
      for (let i = 0; i < 46; i++) { const x = -3.6 + i * .16; poe(me.bloco, mul(T(x, 2.6, -5.6), RZ(.025 * sin(t * 2 + i * .7)), RY(.6 * sin(t * 3 + i)), S(.11, 5.4, .02)), franja[floor(i / 2) % 5], null); }
      // globo espelhado
      const gl = mul(T(0, 5.5, -3.4), RY(t * .7)); poe(G.cilindro, mul(T(0, 6.8, -3.4), S(.025, 1.6, .025)), metal); poe(G.bola, mul(gl, S(.62)), espelho);
      for (let a = 1; a < 7; a++) for (let b = 0; b < 16; b++) { const e = a / 7 * PI, q = b / 16 * TAU; poe(me.bloco, mul(gl, T(.62 * sin(e) * sin(q), .62 * cos(e), .62 * sin(e) * cos(q)), RY(q), RX(e - PI / 2), S(.17, .17, .03)), (a + b + floor(f * 2)) % 7 ? espelho : lava[(a + b) % 4]); }
      // colunas de azulejos que acendem
      for (const l of [-1, 1]) { const M = mul(T(l * 2.35, -.36, -3.5), RY(-l * .25)); for (let j = 0; j < 8; j++) for (let i = 0; i < 2; i++) { const on = (j + i + floor(f) + (l > 0)) % 4 === 0 || go < .5; cubo((i - .5) * .44, .22 + j * .4, 0, .4, .36, .3, piso[(i + j + floor(f / 2)) % 4][on ? 1 : 0], M); } }
      for (const l of [-1, 1]) lampadas(Array.from({ length: 16 }, (_, i) => [l * 2.95, .2 + i * .38, -4.4]), t + (l > 0 ? .2 : 0), .065);
    },
    mascote({ M, corpo, t }) { const D = mul(M, T(0, .04, 0)); poe(me.disco, mul(D, RX(PI / 2), S(.54, .7, .54)), vinil); for (const r of [.44, .36]) poe(G.rosca, mul(D, T(0, 0, .09), S(r, r, .12)), vinil); poe(me.disco, mul(D, T(0, 0, .09), RX(PI / 2), S(.3, .35, .3)), corpo); poe(G.rosca, mul(D, RZ(t * 3), S(.53, .53, .35)), corpo); return { y: .08, z: .15, s: .72, lx: .54 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#2a2033', { ro: .7, veludo: '#6a4a8a', borda: 1 }), dentro: mat('#ff8aa4'), barriga: mat('#f4e6da'), focinho: mat('#f4e6da'), pata: mat('#f4e6da'), olho: mat('#ffc638', { ro: .08, brilho: .35 }), roupa: mat('#e8601a', { ro: .4 }), gravata: mat('#ffd23c', { metal: .8, ro: .25 }), cauda: true }, enfeite: h => { for (let i = 0; i < 40; i++) { const y = 1 - (i + .5) / 40 * .8, q = Math.sqrt(1 - y * y), a = i * 2.39996; if (cos(a) * q > .45 && y < .75) continue; poe(G.bola, mul(h, T(.4 * q * sin(a), .12 + .34 * y, .34 * q * cos(a) - .05), S(.12)), mat('#5a1a8a', { ro: .6 })); } } },
      { pele: { orelha: 'urso', pelo: mat('#d89a4a', { ro: .8, veludo: '#7a5a2a' }), dentro: mat('#ffd0a0'), barriga: mat('#ffe8c0'), focinho: mat('#ffe8c0'), nariz: mat('#3a1408'), pata: mat('#ffe8c0'), roupa: mat('#7a2ad0', { ro: .35 }), botao: metal }, enfeite: h => { for (const l of [-1, 1]) poe(G.rosca, mul(h, T(l * .155, .04, .37), S(.1, .1, .2)), metal); poe(G.cilindro, mul(h, T(0, .05, .38), RZ(PI / 2), S(.012, .09, .012)), metal); } }],
    frente({ M, n, t }) { poe(G.cone, mul(M, T(0, .02, 0), S(.34, -.2, .34)), metal); poe(me.tubo, mul(M, T(0, .46, 0), S(.3, .62, .3)), vidro); for (let i = 0; i < 4; i++) { const q = (t * .18 + i * .27 + n * .4) % 1; poe(G.bola, mul(M, T(.08 * sin(i * 3 + t), .2 + .55 * q, .02), S(.13 + .05 * sin(t + i), .11, .12)), lava[(n * 2 + floor(i / 2)) % 4]); } poe(G.cone, mul(M, T(0, .95, 0), S(.3, .2, .3)), metal); return { y: .5, z: .33, s: .75 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.estrela, M, c); else nota(M, c); },
  };
});
