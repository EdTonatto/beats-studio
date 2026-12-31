// Preset anos 2000 (pop e hip hop): estúdio de clipe Y2K, com bolhas, anéis cromados, telões em forma de coração e mascotes CDs.
TEMAS_SETAS.pop2000 = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs } = A;
  const cores = ['#a860ff', '#20b8ff', '#40dc90', '#ff3aa0'];
  const cromo = mat('#eaf0ff', { metal: 1, ro: .07 }), cromoR = mat('#ffb8e0', { metal: .85, ro: .12 }), bolha = mat('#d8f0ff', { ro: .03, alfa: .28, brilho: .3, sombra: false }), branco = mat('#f8f6ff', { ro: .25 }), prata = mat('#c8d4f0', { metal: 1, ro: .18, brilho: .06 });
  const neon = cores.map(c => mat(c, { ro: .2, brilho: .9, sombra: false })), gel = cores.map(c => mat(c, { ro: .06, borda: 1.2, brilho: .15 }));
  return {
    cheio: { formacao: 'arco', pedestal: 'neon', varal: 'baloes', publico: 14 },
    cores, sub: 'strike a pose', elogios: ['FABULOUS', 'ICONIC', 'FRESH', 'SO FLY', 'BLING'], ouroTxt: 'BLING!', fimTxt: 'ICONIC!', topo: ['#1a1a5a', '#4a3a9a'],
    roupa: { pele: '#f2c4a0', olho: ['#0a2a6a', '#3a9aff'], batom: '#ff4aa8', penteado: 'chiquinhas', cabelo: '#f4cc60', mecha: '#ff6ac0', chapeu: null, oculos: true, jaqueta: '#ff6ac0', detalhe: '#f8f6ff', camisa: '#f8f6ff', calca: '#7ab0f0', tenis: '#ffffff', sola: '#c0a0ff', corAcess: '#d8c8ff', boca: true, umbigo: true, manga: 'curta', colar: true, plataforma: true },
    luz: { esq: '#d0409a', dir: '#3098c8', atras: '#8a70c0', alto: '#a0a8c0', ceu: [.2, .18, .32], chao: [.08, .07, .13] },
    palco: { meio: '#8a6ae0', fora: '#2a2078', aros: ['#ff6ac0', '#40d8ff'], borda: ['#c8d4f0', '#ff6ac0'] },
    fundo(x, w, h) { degrade(x, w, h, ['#0c0a30', '#2a1e70', '#62389a', '#a0608e']); for (const [a, b, r, c] of [[220, 420, 280, '#40e0ff44'], [800, 380, 300, '#ff5ac044'], [500, 700, 340, '#ffffff1c']]) mancha(x, a, b, r, c); x.lineWidth = 5; for (let i = 0; i < 14; i++) { x.strokeStyle = '#ffffff44'; x.beginPath(); x.ellipse(512, 560, 60 + i * 55, 25 + i * 22, -.2, 0, TAU); x.stroke(); } for (let i = 0; i < 60; i++) { const a = hash(i, 1) * w, b = hash(i, 2) * 760, r = 6 + 20 * hash(i, 3) ** 2; x.fillStyle = '#ffffffcc'; x.beginPath(); x.moveTo(a, b - r); x.quadraticCurveTo(a, b, a + r, b); x.quadraticCurveTo(a, b, a, b + r); x.quadraticCurveTo(a, b, a - r, b); x.quadraticCurveTo(a, b, a, b - r); x.fill(); } letra(x, 'Y2K POP', w / 2, 610, 110, '#ffffff', '#ff7ac8', -.04); },
    chao(x, w, h) { degrade(x, w, h, ['#221a52', '#4e3c84']); x.strokeStyle = '#ffffff30'; x.lineWidth = 4; for (let i = 0; i <= 10; i++) { x.beginPath(); x.moveTo(i * w / 10, 0); x.lineTo(i * w / 10, h); x.moveTo(0, i * h / 10); x.lineTo(w, i * h / 10); x.stroke(); } },
    cenario({ t, bat, go, f }) {
      // anéis cromados concêntricos girando
      for (let i = 0; i < 3; i++) poe(G.rosca, mul(T(0, 1.7, -5.2), RY(.5 * sin(t * (.6 + .2 * i) + i)), RX(.35 * sin(t * .5 + i * 2)), S((1.25 + .5 * i) * (1 + .03 * bat), (1.25 + .5 * i) * (1 + .03 * bat), .9)), i % 2 ? cromoR : cromo);
      // telões em forma de coração
      for (const l of [-1, 1]) { const M = mul(T(l * 2.4, 2.0, -3.9), RY(-l * .3), S(1 + .08 * pulso(t, D.beats, 7))); poe(G.coracao, mul(M, S(.62, .62, .3)), cromo); poe(G.coracao, mul(M, T(0, 0, .11), S(.5, .5, .12)), gel[(floor(f) + (l > 0 ? 2 : 0)) % 4]); poe(G.estrela, mul(M, T(0, 0, .2), RZ(t * l), S(.19)), branco); poe(G.cilindro, mul(T(l * 2.4, .6, -3.95), S(.07, 2, .07)), cromo); poe(G.estrela, mul(T(l * 2.6, 3.4, -4), RY(t * 2 * l), S(.3)), cromoR); }
      // passarela de luz e pilares
      for (const l of [-1, 1]) lampadas(Array.from({ length: 14 }, (_, i) => [l * (1.5 + i * .02), -.3, -4.6 + i * .42]), t, .05);
      for (let i = 0; i < 15; i++) { const x = -2.45 + i * .35, h = .45 + .35 * abs(sin(i * .9 + f * PI / 2)) + .25 * bat * hash(i, floor(f)); poe(G.cilindro, mul(T(x, -.36 + h / 2, -4.9), S(.11, h, .11)), gel[i % 4]); poe(G.bola, mul(T(x, -.36 + h, -4.9), S(.11)), cromo); }
      // bolhas subindo
      for (let n = 0; n < 16; n++) { const q = (hash(n, 61) + t * (.05 + .04 * hash(n, 62))) % 1, s = .1 + .25 * hash(n, 63); poe(G.bola, mul(T((hash(n, 64) - .5) * 5.6 + .2 * sin(t + n), -.2 + q * 7, -3 - 1.4 * hash(n, 65)), S(s)), bolha); }
    },
    mascote({ M, corpo, t }) { const D = mul(M, T(0, .05, 0)); poe(me.disco, mul(D, RX(PI / 2), S(.53, .5, .53)), prata); poe(G.rosca, mul(D, T(0, 0, .02), S(.53, .53, .7)), corpo); for (const [r, c] of [[.44, 0], [.36, 1]]) poe(G.rosca, mul(D, T(0, 0, .05), RZ(t * 2), S(r, r, .08)), neon[(c + 2) % 4]); poe(me.disco, mul(D, T(0, 0, .06), RX(PI / 2), S(.3, .2, .3)), corpo); return { y: .1, z: .12, s: .72, lx: .53 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#fff4f8', { ro: .7, veludo: '#b08a9a' }), dentro: mat('#ff6ac0'), barriga: mat('#ffffff'), pata: mat('#ffffff'), olho: mat('#3a9aff', { ro: .08, brilho: .35 }), roupa: mat('#c0a0ff', { ro: .3 }), gravata: mat('#ff3aa0'), cauda: true }, enfeite: h => { for (const l of [-1, 1]) { poe(G.coracao, mul(h, T(l * .15, .03, .39), S(.11, .1, .05)), gel[3]); } poe(G.cilindro, mul(h, T(0, .04, .39), RZ(PI / 2), S(.012, .08, .012)), cromo); } },
      { pele: { orelha: 'urso', pelo: mat('#c08a60', { ro: .8, veludo: '#8a6a4a' }), dentro: mat('#f0c0a0'), barriga: mat('#ffe0c0'), focinho: mat('#ffe0c0'), nariz: mat('#3a1408'), pata: mat('#ffe0c0'), roupa: mat('#20b8ff', { ro: .3 }), botao: cromo }, enfeite: h => { poe(G.bola, mul(h, T(0, .24, -.02), S(.37, .2, .34)), branco); poe(G.rosca, mul(h, T(0, .2, -.02), RX(PI / 2 - .1), S(.37, .34, .7)), mat('#ff3aa0')); poe(G.estrela, mul(h, T(0, .31, .31), RX(-.4), S(.08)), mat('#ffd23c', { metal: .8, ro: .2 })); } }],
    frente({ M, n, t, f }) { const s = 1 + .06 * sin(f * PI * 2 + n); poe(G.coracao, mul(M, T(0, .46, 0), S(.46 * s, .46 * s, .5)), n ? gel[1] : gel[3]); poe(G.estrela, mul(M, T(.32, .92, 0), RZ(t * 2), S(.13)), cromo); poe(me.disco, mul(M, T(0, .03, 0), S(.3, .5, .3)), cromo); return { y: .55, z: .27, s: .72 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.coracao, M, c); else if (n % 3 === 1) poe(G.estrela, M, c); else nota(M, c); },
  };
});
