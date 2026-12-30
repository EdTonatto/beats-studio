// Preset reggae: praia ao entardecer com palmeiras, faixas vermelha, amarela e verde, ondas e mascotes tambores.
TEMAS_SETAS.reggae = ctx => presetSetas(ctx, A => {
  const { mat, poe, mul, T, S, RX, RY, RZ, G, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, lampadas, pulso, D, hash, TAU, PI, sin, cos, floor, abs, max } = A;
  const cores = ['#a855e8', '#1aa8e0', '#2cc850', '#f0382c'];
  const tronco = mat('#8a5a34', { ro: .8 }), folha = mat('#1c9a48', { ro: .5 }), coco = mat('#5a3418', { ro: .6 }), madeira = mat('#a8642c', { ro: .45 }), couro = mat('#f4e4c8', { ro: .7 }), corda = mat('#e8d090', { ro: .8 }), faixas = ['#e83020', '#ffcc20', '#1ca048'].map(c => mat(c, { ro: .35, brilho: .1 }));
  function palmeira(x, z, h, l, t) {
      for (let k = 0; k < 9; k++) { const u = k / 8; poe(G.cilindro, mul(T(x + l * .5 * u * u, -.36 + h * u + h / 18, z), RZ(-l * .2 * u), S(.13 - .05 * u, h / 8.4, .13 - .05 * u)), tronco); }
      const X = x + l * .5, Y = -.36 + h + .1;
      for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + .3, M = mul(T(X, Y, z), RY(a), RZ(-.25 + .06 * sin(t * 2 + k))); for (let j = 1; j < 6; j++) poe(G.bola, mul(M, T(j * .2, -.022 * j * j, 0), S(.17, .035, .14 - .017 * j)), folha); }
      for (let k = 0; k < 3; k++) poe(G.bola, mul(T(X + .13 * (k - 1), Y - .15, z + .1), S(.11)), coco);
    }
  return {
    cheio: { formacao: 'larga', pedestal: 'cubos', varal: 'lanternas', publico: 14 },
    cores, sub: 'feel the vibes', elogios: ['IRIE', 'EASY', 'SUNNY', 'CHILL', 'SWEET'], ouroTxt: 'IRIE!', fimTxt: 'ONE LOVE!', topo: ['#10301c', '#5a5a20'],
    roupa: { pele: '#7a482c', olho: ['#2a1004', '#90541a'], batom: '#b03048', penteado: 'longo', cabelo: '#2a1608', mecha: '#8a5a20', chapeu: 'gorro', corChapeu: '#e83020', jaqueta: '#1ca048', detalhe: '#ffcc20', camisa: '#fff4d8', calca: '#c8a870', tenis: '#8a5a28', sola: '#e83020', corAcess: '#ffcc20', colar: true, manga: 'curta' },
    luz: { esq: '#ff6a2a', dir: '#3ad060', atras: '#ffc23c', alto: '#ffe0a0', ceu: [.32, .28, .2], chao: [.13, .1, .05] },
    palco: { meio: '#1c6a38', fora: '#0c2814', aros: ['#ffcc20', '#e83020'], borda: ['#1ca048', '#ffcc20'] },
    fundo(x, w, h) { degrade(x, w, h, ['#0c2a30', '#2a6a4a', '#d8a030', '#ff7030']); x.fillStyle = '#ffe070'; x.beginPath(); x.arc(512, 700, 190, PI, TAU); x.fill(); x.fillStyle = '#126a78'; x.fillRect(0, 700, w, 324); for (let j = 0; j < 9; j++) { x.strokeStyle = '#a8f0e088'; x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= 64; i++) x.lineTo(i * 16, 730 + j * 32 + 9 * sin(i * .7 + j * 2)); x.stroke(); } letra(x, 'ISLAND VIBES', w / 2, 440, 96, '#ffe45c', '#1ca048', -.03); },
    chao(x, w, h) { degrade(x, w, h, ['#c89850', '#8a6030']); for (let i = 0; i < 1400; i++) { x.fillStyle = i % 2 ? '#ffe8a033' : '#4a301833'; x.fillRect(hash(i, 1) * w, hash(i, 2) * h, 7, 5); } },
    cenario({ t, bat, go, f }) {
      palmeira(-3, -4.1, 5, 1, t * .6); palmeira(3, -3.9, 4.4, -1, t * .6);
      for (let k = 0; k < 3; k++) for (let i = 0; i < 30; i++) { const x = -3.5 + i * .24; cubo(x, 5.9 - k * .2 - .35 * sin(i / 29 * PI) + .05 * sin(f * PI + i * .5), -4.8, .25, .19, .04, faixas[k]); }
      for (const l of [-1, 1]) { for (let j = 0; j < 3; j++) { cubo(l * 2.35, .0 + j * .55, -3.5, .8, .5, .45, faixas[2 - j]); poe(G.rosca, mul(T(l * 2.35, .0 + j * .55, -3.25), S(.18 * (1 + .14 * bat), .18 * (1 + .14 * bat), .35)), couro); } }
    },
    mascote({ M, corpo }) { const D = mul(M, T(0, .02, 0)); poe(G.bola, mul(D, T(0, .14, 0), S(.46, .34, .42)), corpo); poe(G.cone, mul(D, T(0, -.14, 0), RX(PI), S(.4, .5, .36)), corpo); poe(me.disco, mul(D, T(0, .46, 0), S(.4, .3, .36)), couro); for (const y of [.4, .12]) poe(G.rosca, mul(D, T(0, y, 0), RX(PI / 2), S(y > .2 ? .41 : .47, y > .2 ? .37 : .43, .35)), corda); return { y: .16, z: .41, s: .7, lx: .46 }; },
    amigos: [{ pele: { orelha: 'gato', pelo: mat('#e8a040', { ro: .8, veludo: '#6a5a6a' }), dentro: mat('#ff9ab0'), barriga: mat('#ffe8d0'), pata: mat('#ffe8d0'), olho: mat('#2a9ad0', { ro: .08, brilho: .35 }), gravata: mat('#ffd23c', { metal: .8, ro: .25 }), cauda: true, roupa: mat('#1ca048', { ro: .35 }) }, enfeite: h => { poe(G.rosca, mul(h, T(0, .18, -.02), RX(PI / 2 - .15), S(.39, .34, .7)), mat('#e83020'));for (const l of [-1, 1]) poe(G.rosca, mul(h, T(l * .155, .04, .38), S(.11, .09, .2)), mat('#141018')); } }, { pele: { orelha: 'urso', pelo: mat('#6a3c20', { ro: .8, veludo: '#6a5a6a' }), dentro: mat('#ff9ab0'), barriga: mat('#ffe8d0'), pata: mat('#ffe8d0'), focinho: mat('#ffe8d0'), nariz: mat('#3a1408'), botao: mat('#ffd23c', { metal: .8, ro: .25 }), roupa: mat('#ffcc20', { ro: .35 }) }, enfeite: h => { for (const [i, c] of ['#e83020', '#ffcc20', '#1ca048'].entries()) poe(G.bola, mul(h, T(0, .22 + .07 * i, -.03), S(.36 - .07 * i, .09, .32 - .06 * i)), mat(c)); } }],
    frente({ M, n }) { poe(G.bola, mul(M, T(0, .36, 0), S(.4, .36, .38)), mat(n ? '#7a4a1c' : '#5a8a28', { ro: .5 })); poe(me.disco, mul(M, T(0, .72, 0), S(.26, .2, .26)), couro); poe(G.cilindro, mul(M, T(.14, .9, 0), RZ(-.45), S(.028, .5, .028)), mat(n ? '#ffcc20' : '#e83020')); return { y: .42, z: .37, s: .72 }; },
    voa(n, M, c) { if (n % 3 === 0) poe(G.coracao, M, c); else if (n % 3 === 1) poe(G.estrela, M, c); else nota(M, c); },
  };
});
