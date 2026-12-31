// Preset anos 80 (rock e metal): palco de arena com paredes de amplificadores, treliça de holofotes, bateria, labaredas e mascotes amplificadores.
TEMAS_SETAS.rock80 = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs, max } = A;
  const cores = ['#b44dff', '#12b4ff', '#3ee04c', '#ff2a3c'];
  const preto = mat('#141119', { ro: .45, borda: .8 }), tela = mat('#3a3646', { ro: .9 }), cromo = mat('#dfe4f2', { metal: 1, ro: .15 }), ouro = mat('#ffb62e', { metal: .85, ro: .22 }), pele = mat('#f2ead8', { ro: .7 });
  const fogo = [mat('#ff4a12', { brilho: 1.5, sombra: false }), mat('#ff9a1f', { brilho: 1.8, sombra: false }), mat('#ffe45c', { brilho: 2, sombra: false })], casco = mat('#c01830', { metal: .5, ro: .15 });
  function chama(x, y, z, h, t, n) { for (let k = 0; k < 3; k++) { const s = 1 - .27 * k; poe(G.cone, mul(T(x, y, z + .02 * k), RZ(.12 * sin(t * 13 + n + k)), S(.17 * s, h * s * (.9 + .1 * sin(t * 31 + n * 2 + k)), .17 * s), T(0, 0, 0)), fogo[k]); } }
  function amp(M, led) { cubo(0, 0, 0, .72, .66, .36, preto, M); cubo(0, -.02, .19, .62, .5, .02, tela, M); for (const l of [-1, 1]) for (const c of [-1, 1]) poe(G.rosca, mul(M, T(l * .15, -.02 + c * .12, .21), S(.11, .11, .2)), cromo); cubo(0, .27, .2, .6, .05, .02, led, M); }
  return {
    cheio: { formacao: 'alto', pedestal: 'caixa', varal: 'estrelas', publico: 18 },
    cores, sub: 'raise your horns', elogios: ['ROCKIN', 'EPIC', 'LOUD', 'SHRED', 'METAL'], ouroTxt: 'ROCK ON!', fimTxt: 'ENCORE!', topo: ['#120308', '#3a0a14'],
    roupa: { pele: '#e8ad88', olho: ['#0a3a5a', '#4ab0e8'], batom: '#c01840', penteado: 'juba', cabelo: '#f0c040', mecha: '#ffe890', chapeu: 'faixa', corChapeu: '#e0102c', jaqueta: '#1c1826', detalhe: '#b8c0d8', camisa: '#f4f0ff', calca: '#8a1228', tenis: '#201a28', sola: '#e0102c', corAcess: '#c8d0e8', bota: true, luvas: true, manga: 'sem', colar: true, calcaLarga: 1.05 },
    luz: { esq: '#ff2a1f', dir: '#7a4aff', atras: '#ff8a1f', alto: '#ffd0a0', ceu: [.3, .16, .2], chao: [.1, .05, .05] },
    palco: { meio: '#3a0a18', fora: '#0e0408', aros: ['#ff2a3c', '#c8d0e8'], borda: ['#14101a', '#ff2a3c'] },
    fundo(x, w, h) { degrade(x, w, h, ['#08020a', '#2a0612', '#7a1014', '#ff6a1a']); for (const [a, b, r, c] of [[260, 520, 330, '#ff2a1f88'], [780, 480, 330, '#7a3aff77'], [512, 700, 380, '#ffa02088']]) mancha(x, a, b, r, c); x.strokeStyle = '#ffe9c0'; for (let i = 0; i < 5; i++) { let a = 100 + i * 205, b = 0; x.lineWidth = 5; x.beginPath(); x.moveTo(a, b); while (b < 420) { a += (hash(i, b | 0) - .5) * 90; b += 46; x.lineTo(a, b); } x.globalAlpha = .45; x.stroke(); } x.globalAlpha = 1; letra(x, 'ARENA', w / 2, 610, 130, '#ffd0a0', '#e0102c'); x.fillStyle = '#10040a'; for (let i = 0; i < 90; i++) { const a = hash(i, 5) * w, b = 800 + 60 * hash(i, 6); x.beginPath(); x.arc(a, b, 26, 0, TAU); x.fill(); x.fillRect(a - 30, b, 60, 230); x.fillRect(a + 18, b - 60, 12, 70); } },
    chao(x, w, h) { x.fillStyle = '#201820'; x.fillRect(0, 0, w, h); for (let j = 0; j < 16; j++) { x.fillStyle = j % 2 ? '#2a1c20' : '#1a1218'; x.fillRect(0, j * 64, w, 62); for (let i = 0; i < 6; i++) { x.fillStyle = '#000000aa'; x.fillRect((hash(i, j) * w) | 0, j * 64, 4, 62); } } },
    cenario({ t, bat, go, f }) {
      // treliça com holofotes
      for (const y of [6.5, 6.05]) poe(G.cilindro, mul(T(0, y, -4.6), RZ(PI / 2), S(.04, 7.4, .04)), cromo); for (let i = 0; i < 18; i++) poe(G.cilindro, mul(T(-3.4 + i * .4, 6.27, -4.6), RZ(i % 2 ? .75 : -.75), S(.022, .62, .022)), cromo);
      for (let i = 0; i < 6; i++) { const M = mul(T(-2 + i * .8, 5.85, -4.5), RZ(.35 * sin(t * 1.4 + i)), RX(-.5)); poe(G.cilindro, mul(M, S(.17, .3, .17)), preto); poe(G.bola, mul(M, T(0, -.16, 0), S(.14, .06, .14)), (i + floor(f)) % 2 ? fogo[2] : fogo[0]); }
      // paredes de amplificadores
      for (const l of [-1, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) amp(mul(T(l * (2.02 + i * .76), .0 + j * .7, -3.7 - i * .1), RY(-l * .2), S(1 + .03 * bat)), (i + j + floor(f)) % 3 ? tela : fogo[1]);
      // bateria ao fundo, sobre um estrado
      cubo(0, .02, -4.4, 2.8, .7, .8, preto); lampadas(Array.from({ length: 17 }, (_, i) => [-1.36 + i * .17, .38, -3.98]), t, .04);
      for (const [x, y, r] of [[0, .9, .52], [-.72, 1.12, .28], [.72, 1.12, .28], [-.34, 1.46, .22], [.34, 1.46, .22]]) { poe(me.disco, mul(T(x, y, -4.35), RX(PI / 2), S(r, 1.3, r)), casco); poe(me.disco, mul(T(x, y, -4.2), RX(PI / 2), S(r * .88, .1, r * .88)), pele); poe(G.rosca, mul(T(x, y, -4.2), S(r * .95, r * .95, .5)), cromo); }
      for (const l of [-1, 1]) { poe(G.cilindro, mul(T(l * 1.2, 1.1, -4.3), S(.02, 1.5, .02)), cromo); poe(me.disco, mul(T(l * 1.2, 1.88 + .03 * bat, -4.3), RZ(l * .18 * pulso(t, D.beats, 5) * sin(t * 30)), RX(.3), S(.4, .15, .4)), ouro); }
      // labaredas nas batidas e no dourado
      const forte = go < .9 ? 1.6 * (1 - go / .9) : 0, h = .3 + .55 * pulso(t, D.beats, 5) + forte; for (const [x, k] of [[-1.55, 0], [1.55, 1]]) { poe(G.cilindro, mul(T(x, -.1, -2.85), S(.16, .5, .16)), preto); chama(x, .15 + h, -2.85, h, t, k * 3); }
    },
    mascote({ M, corpo, t, on }) { cubo(0, .02, 0, 1.0, .8, .4, preto, M); cubo(0, .05, .21, .86, .58, .02, corpo, M); cubo(0, .46, 0, .5, .08, .14, cromo, M); for (let i = 0; i < 5; i++) poe(G.cilindro, mul(M, T(-.3 + i * .15, .43, .12), S(.04, .07, .04)), cromo); for (const l of [-1, 1]) for (const k of [-1, 1]) poe(G.bolinha, mul(M, T(l * .46, .02 + k * .36, .2), S(.04)), cromo); return { y: .14, z: .24, lx: .53 }; },
    amigos: [
      { pele: { orelha: 'gato', pelo: mat('#e8e2f0', { ro: .7, veludo: '#8a7aa0' }), dentro: mat('#ff8aa4'), barriga: mat('#ffffff'), pata: mat('#ffffff'), olho: mat('#22c0ff', { ro: .08, brilho: .35 }), roupa: preto, gravata: mat('#e0102c'), cauda: true }, enfeite: h => { for (let i = 0; i < 7; i++) poe(G.cone, mul(h, T(0, .34 - .02 * abs(i - 3), .2 - i * .07), RX(-i * .12), S(.05, .16, .05)), mat(i % 2 ? '#ff2a3c' : '#ff8a1f')); } },
      { pele: { orelha: 'urso', pelo: mat('#4a2a1c', { ro: .8, veludo: '#7a4a3a' }), dentro: mat('#c88868'), barriga: mat('#d8a878'), focinho: mat('#d8a878'), nariz: mat('#1a0804'), pata: mat('#d8a878'), roupa: mat('#8a1228'), botao: cromo }, enfeite: h => { poe(G.rosca, mul(h, T(0, .17, -.02), RX(PI / 2 - .15), S(.39, .34, .7)), mat('#e0102c')); for (const l of [-1, 1]) poe(G.estrela, mul(h, T(l * .155, .04, .39), S(.13, .13, .04)), preto); } }],
    frente({ M, n, t, f }) { poe(me.disco, mul(M, T(0, .36, 0), S(.34, 3, .34)), casco); for (const y of [.05, .68]) poe(G.rosca, mul(M, T(0, y, 0), RX(PI / 2), S(.35, .35, .5)), cromo); poe(me.disco, mul(M, T(0, .71, 0), S(.31, .2, .31)), pele); for (const l of [-1, 1]) poe(G.cilindro, mul(M, T(l * .2, .9, .05), RZ(l * (.5 + .4 * (floor(f * 2 + n) % 2 === (l > 0 ? 1 : 0)))), S(.022, .45, .022)), ouro); return { y: .42, z: .33 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(raio, M, c); else if (n % 3 === 1) poe(G.estrela, M, c); else nota(M, c); },
  };
});
