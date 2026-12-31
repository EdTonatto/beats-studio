// Preset anos 90 (dance e eurodance): rave com sol de grade, lasers que varrem, formas neon girando e mascotes bolhas de energia.
TEMAS_SETAS.dance90 = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs, max } = A;
  const cores = ['#c040ff', '#00c8ff', '#40f060', '#ff2a90'];
  const neon = cores.map(c => mat(c, { ro: .3, brilho: 1.3, sombra: false })), preto = mat('#120c24', { ro: .3, borda: 1 }), cromo = mat('#e0e8ff', { metal: 1, ro: .1 });
  return {
    cheio: { formacao: 'alto', pedestal: 'neon', varal: 'estrelas', publico: 18 },
    cores, sub: 'feel the rave', elogios: ['RADICAL', 'HYPER', 'TURBO', 'WICKED', 'MEGA'], ouroTxt: 'HANDS UP!', fimTxt: 'ALL NIGHT!', topo: ['#04021a', '#14084a'],
    roupa: { pele: '#c88a62', olho: ['#3a0a6a', '#b050ff'], batom: '#ff2a90', penteado: 'coques', cabelo: '#ff3aa0', mecha: '#40f0ff', chapeu: 'viseira', corChapeu: '#40f060', jaqueta: '#c8d8ff', brilha: true, detalhe: '#ff2a90', camisa: '#2a1a4a', calca: '#20d0c0', tenis: '#ffffff', sola: '#40f060', corAcess: '#ffe040', plataforma: true, umbigo: true, calcaLarga: 1.45, fechada: false },
    luz: { esq: '#d020ff', dir: '#00d8ff', atras: '#40ff90', alto: '#80a0ff', ceu: [.2, .18, .42], chao: [.05, .09, .12] },
    palco: { meio: '#1a1060', fora: '#060420', aros: ['#40f060', '#ff2a90'], borda: ['#100830', '#00c8ff'], pinta: (x, w) => { x.strokeStyle = '#00c8ff66'; x.lineWidth = 4; for (let i = 1; i < 16; i++) { x.beginPath(); x.moveTo(i * w / 16, 0); x.lineTo(i * w / 16, w); x.moveTo(0, i * w / 16); x.lineTo(w, i * w / 16); x.stroke(); } } },
    fundo(x, w, h) { degrade(x, w, h, ['#02010f', '#12064a', '#4a0a7a', '#c0208a']); for (let i = 0; i < 200; i++) { x.fillStyle = '#ffffff99'; x.fillRect(hash(i, 1) * w, hash(i, 2) * 500, 3, 3); } const q = x.createLinearGradient(0, 300, 0, 800); q.addColorStop(0, '#ffe040'); q.addColorStop(1, '#ff2a90'); x.fillStyle = q; x.beginPath(); x.arc(512, 600, 270, 0, TAU); x.fill(); x.fillStyle = '#4a0a7a'; for (let i = 0; i < 8; i++) x.fillRect(200, 590 + i * 34, 624, 5 + i * 2.4); letra(x, 'RAVE', w / 2, 470, 150, '#e0ffff', '#00c8ff'); },
    chao(x, w, h) { x.fillStyle = '#0a0628'; x.fillRect(0, 0, w, h); x.strokeStyle = '#c040ff'; x.lineWidth = 5; for (let i = 0; i <= 14; i++) { x.beginPath(); x.moveTo(i * w / 14, 0); x.lineTo(i * w / 14, h); x.moveTo(0, i * h / 14); x.lineTo(w, i * h / 14); x.stroke(); } },
    cenario({ t, bat, go, f }) {
      // lasers em leque
      for (const l of [-1, 1]) for (let i = 0; i < 6; i++) { const a = l * (.15 + .19 * i + .22 * sin(t * 1.7 + i * .5)); poe(G.cilindro, mul(T(l * 2.7, -.3, -4.8), RZ(a), T(0, 3.8, 0), S(.012 + .008 * bat, 7.6, .012)), neon[(i + floor(f / 2)) % 4]); }
      // formas neon girando
      const giro = go < .8 ? t * 6 : t * .9;
      for (const [x, y, s, k] of [[-2.35, 3.6, .5, 1], [2.35, 3.6, .5, 3], [-2.1, 6.2, .36, 2], [2.1, 6.2, .36, 0], [0, 5.6, .62, 1]]) { const M = mul(T(x, y + .1 * sin(t * 2 + x), -4.2), RY(giro + x), RX(giro * .6), S(s * (1 + .12 * bat))); poe(G.rosca, M, neon[k]); poe(G.rosca, mul(M, RY(PI / 2), S(.78)), neon[(k + 1) % 4]); poe(G.estrela, mul(M, S(.34)), neon[(k + 2) % 4]); }
      // caixas de som com aros neon
      for (const l of [-1, 1]) { const M = mul(T(l * 2.3, .75, -3.5), RY(-l * .22), S(1 + .03 * bat)); cubo(0, 0, 0, 1.0, 2.3, .6, preto, M); for (const [y, r] of [[.6, .34], [-.25, .42], [-.86, .18]]) { const k = 1 + .14 * pulso(t, D.beats, 8); for (let j = 0; j < 3; j++) poe(G.rosca, mul(M, T(0, y, .32 + .03 * j), S(r * k * (1 - .28 * j))), neon[(floor(f) + j + (l > 0 ? 2 : 0)) % 4]); poe(G.bola, mul(M, T(0, y, .32), S(r * .25, r * .25, .1)), cromo); } }
      // equalizador ao fundo
      for (let i = 0; i < 17; i++) { const n = 2 + floor(3 + 4 * pulso(t, D.beats, 3.5) * hash(i, floor(f)) + 2 * abs(sin(t * 4 + i))); for (let j = 0; j < n; j++) cubo(-2.4 + i * .3, -.2 + j * .2, -5.2, .24, .13, .06, neon[j > 5 ? 3 : j > 3 ? 0 : j > 1 ? 1 : 2]); }
    },
    mascote({ M, corpo, t, k }) { const D = mul(M, T(0, .06, 0)); poe(G.bola, mul(D, S(.46, .43, .4)), corpo); poe(G.rosca, mul(D, RX(1.25), RY(.3 * sin(t * 2 + k)), S(.64, .64, .45)), neon[(k + 1) % 4]); for (const l of [-1, 1]) { poe(G.cilindro, mul(D, T(l * .2, .5, 0), RZ(-l * .35), S(.022, .3, .022)), cromo); poe(G.bola, mul(D, T(l * .26, .66, 0), S(.075)), neon[k]); } return { y: .14, z: .41, lx: .46 }; },
    amigos: [
      { pele: { orelha: 'coelho', pelo: mat('#e8f4ff', { ro: .6, veludo: '#6a7aa0' }), dentro: mat('#ff6ab0'), barriga: mat('#ffffff'), pata: mat('#ffffff'), roupa: mat('#ff2a90', { ro: .2 }), botao: neon[2], gravata: neon[1] }, enfeite: h => { for (const l of [-1, 1]) poe(G.rosca, mul(h, T(l * .15, .04, .38), S(.11, .1, .25)), neon[2]); } },
      { pele: { orelha: 'gato', pelo: mat('#4a2a9a', { ro: .6, veludo: '#8a5ae0' }), dentro: mat('#40f0ff'), barriga: mat('#c8b8ff'), focinho: mat('#c8b8ff'), pata: mat('#c8b8ff'), olho: mat('#40ff90', { ro: .08, brilho: .6 }), roupa: mat('#10a8a0', { ro: .2 }), cauda: true }, enfeite: h => { poe(G.rosca, mul(h, T(0, .06, -.02), S(.42, .4, .7)), preto); for (const l of [-1, 1]) poe(me.disco, mul(h, T(l * .41, .02, 0), RZ(PI / 2), S(.12, .5, .12)), neon[3]); } }],
    frente({ M, n, t, f }) { poe(G.cone, mul(M, T(0, .02, 0), S(.42, .95, .42)), preto); for (const [y, r] of [[.14, .37], [.6, .19], [.82, .1]]) poe(G.rosca, mul(M, T(0, y, 0), RX(PI / 2), S(r, r, .7)), neon[(floor(f) + n * 2) % 4]); poe(G.estrela, mul(M, T(0, 1.12, 0), RY(t * 3), S(.15)), neon[2]); return { y: .36, z: .29, s: .68 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.rosca, mul(M, S(.9, .9, 2.5)), c); else if (n % 3 === 1) poe(raio, M, c); else poe(G.cubo, mul(M, RX(.6), RZ(.6)), c); },
  };
});
