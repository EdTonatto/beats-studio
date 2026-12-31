// Beco em 3D: duelo de dança num beco à noite; em vez de briga, todo mundo resolve no passo. A dançarina Faísca dança sobre um palco
// de rua; em volta, quatro rádios com carinha (um por seta), o gato e o urso das turmas rivais e duas latas de lixo que batem a tampa.
TEMAS_SETAS.beco = ({ g, W, H, CX, TAU, hash, pulso, sm, clamp, D, palco3d }) => {
  const K = palco3d(), { mat, poe, mul, T, S, RX, RY, RZ, ap, add, osso, G, superficie, torno, barra, extrusao, cantos, caixa, textura, rosto, bicho, capsula, rosca, cena } = K;
  const { sin, cos, PI, abs, floor, max, min } = Math, cores = ['#9b4dff', '#12bfff', '#4be04c', '#ff2f6d'], beat = 60 / D.bpm;
  const OURO = '#ffd23c', NOMES = ['LEFT', 'DOWN', 'UP', 'RIGHT'];

  // ---------- desenhos 2D para as texturas ----------
  const setaT = (x, cx, cy, s, d) => { x.save(); x.translate(cx, cy); x.rotate([-PI / 2, PI, 0, PI / 2][d]); x.beginPath(); [[0, -.5], [.5, 0], [.2, 0], [.2, .46], [-.2, .46], [-.2, 0], [-.5, 0]].forEach(p => x.lineTo(p[0] * s, p[1] * s)); x.closePath(); x.fill(); x.restore(); };
  const estrelaT = (x, cx, cy, r, cor) => { x.fillStyle = cor; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k * PI / 5 - PI / 2, q = k % 2 ? r * .45 : r; x.lineTo(cx + cos(a) * q, cy + sin(a) * q); } x.fill(); };
  const grafite = (x, s, cx, cy, sz, c1, c2, rot = 0) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.font = `italic 900 ${sz}px Poppins, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = '#140820'; x.lineWidth = sz * .24; x.strokeText(s, 6, 8); x.strokeStyle = '#ffffff'; x.lineWidth = sz * .13; x.strokeText(s, 0, 0); const q = x.createLinearGradient(0, -sz / 2, 0, sz / 2); q.addColorStop(0, c1); q.addColorStop(1, c2); x.fillStyle = q; x.fillText(s, 0, 0); x.restore(); };

  // ---------- rosto da Faísca ----------
  function face(x, L, A, { oE = 1, oD = 1, boca = 0, olha = 0 } = {}) {
    const e = L / 2048, PELE = '#b9744e'; x.clearRect(0, 0, L, A); x.fillStyle = PELE; x.fillRect(0, 0, L, A); x.save(); x.translate(L / 2, A / 2 + 46 * e); x.scale(e, e); x.lineCap = x.lineJoin = 'round';
    for (const l of [-1, 1]) { const q = x.createRadialGradient(l * 190, 92, 0, l * 190, 92, 74); q.addColorStop(0, '#e0506088'); q.addColorStop(1, '#e0506000'); x.fillStyle = q; x.fillRect(l * 190 - 80, 10, 160, 160); }
    for (const [l, ab] of [[-1, oE], [1, oD]]) {
      x.save(); x.translate(l * 124, 0); x.scale(l, 1);
      if (ab > .12) {
        const h = 82 * ab, olho = () => { x.beginPath(); x.moveTo(-60, 10); x.bezierCurveTo(-48, -h, 42, -h - 6, 64, -10 * ab); x.bezierCurveTo(50, 70 * ab + 12, -42, 72 * ab + 12, -60, 10); };
        olho(); x.fillStyle = '#ffffff'; x.fill(); x.save(); olho(); x.clip();
        const ix = l * olha * 16 - 2, q = x.createLinearGradient(0, -66, 0, 66); q.addColorStop(0, '#1d0a04'); q.addColorStop(.5, '#6b3410'); q.addColorStop(1, '#e0902e'); x.fillStyle = q; x.beginPath(); x.ellipse(ix, -2, 46, 62, 0, 0, TAU); x.fill(); x.fillStyle = '#120603'; x.beginPath(); x.arc(ix, -2, 22, 0, TAU); x.fill();
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(ix - l * 17, -28, 17, 20, 0, 0, TAU); x.ellipse(ix + l * 19, 22, 8, 9, 0, 0, TAU); x.fill(); x.restore();
        x.strokeStyle = '#170a10'; x.lineWidth = 14; x.beginPath(); x.moveTo(-62, 8); x.bezierCurveTo(-48, -h, 42, -h - 6, 68, -12 * ab); x.lineTo(96, -34 * ab); x.stroke();
      } else { x.strokeStyle = '#170a10'; x.lineWidth = 15; x.beginPath(); x.moveTo(-58, 8); x.quadraticCurveTo(0, 44, 66, 0); x.lineTo(92, 6); x.stroke(); }
      x.strokeStyle = '#2a1208'; x.lineWidth = 17; x.beginPath(); x.moveTo(-50, -112); x.quadraticCurveTo(14, -150, 74, -122); x.stroke(); x.restore();
    }
    x.fillStyle = '#7a3c22'; for (let i = 0; i < 18; i++) { const l = i % 2 ? 1 : -1; x.beginPath(); x.arc(l * (120 + 90 * hash(i, 61)), 70 + 36 * hash(i, 62), 4, 0, TAU); x.fill(); }
    x.save(); x.translate(-176, 92); x.rotate(-.5); x.fillStyle = '#ffd9a8'; x.fillRect(-32, -11, 64, 22); x.fillStyle = '#e8b27c'; x.fillRect(-11, -11, 22, 22); x.restore();
    x.fillStyle = '#8d4f30'; x.beginPath(); x.ellipse(0, 70, 13, 8, 0, 0, TAU); x.fill();
    if (boca < .5) { x.strokeStyle = '#6d1030'; x.lineWidth = 9; x.beginPath(); x.moveTo(-38, 126); x.quadraticCurveTo(6, 148, 44, 114); x.stroke(); x.fillStyle = '#c0385a'; x.beginPath(); x.moveTo(-28, 133); x.quadraticCurveTo(4, 168, 32, 128); x.quadraticCurveTo(4, 144, -28, 133); x.fill(); }
    else { x.fillStyle = '#5d0a22'; x.beginPath(); x.moveTo(-52, 110); x.quadraticCurveTo(0, 124, 52, 110); x.quadraticCurveTo(36, 180, 0, 180); x.quadraticCurveTo(-36, 180, -52, 110); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-42, 116); x.quadraticCurveTo(0, 128, 42, 116); x.lineTo(34, 133); x.quadraticCurveTo(0, 142, -34, 133); x.fill(); x.fillStyle = '#ff7d95'; x.beginPath(); x.ellipse(0, 166, 22, 11, 0, 0, TAU); x.fill(); }
    x.restore();
  }
  const FT = Object.fromEntries(Object.entries({ normal: {}, meio: { oE: .5, oD: .5 }, fecha: { oE: 0, oD: 0 }, pisca: { oD: 0, boca: 1 }, sorri: { boca: 1 }, esq: { olha: -1 }, dir: { olha: 1 } }).map(([k, o]) => [k, mat('#b9744e', { tex: textura(2048, 1024, (x, w, h) => face(x, w, h, o)), ro: .55, pele: .25, borda: .2, reflete: 1 })]));

  // ---------- materiais ----------
  const r1 = { reflete: 1 }, m = {
    pele: mat('#b9744e', { ro: .48, pele: .4, borda: .4, ...r1 }), cabelo: mat('#24101c', { ro: .3, borda: 1.1, veludo: '#6a2a6a', ...r1 }), mecha: mat('#16d6d0', { ro: .25, borda: .9, brilho: .08, ...r1 }),
    jaqueta: mat('#ffb400', { ro: .36, borda: .6, veludo: '#5a3000', ...r1 }), punho: mat('#5b1fb0', { ro: .5, borda: .6, ...r1 }), camisa: mat('#f6f2ff', { ro: .55, borda: .4, ...r1 }), calca: mat('#27406e', { ro: .66, borda: .7, veludo: '#2a4a8a', ...r1 }), bolso: mat('#1b2c52', { ro: .7, borda: .5 }),
    tenis: mat('#f7f7fb', { ro: .25, borda: .6, ...r1 }), sola: mat('#ff2f6d', { ro: .3, brilho: .15, ...r1 }), cadarco: mat('#12bfff', { ro: .3, brilho: .2 }), bone: mat('#e8246a', { ro: .42, borda: .8, ...r1 }), fone: mat('#20e0d0', { ro: .18, borda: .7, brilho: .1, ...r1 }), preto: mat('#15121c', { ro: .3, borda: .7 }),
    cromo: mat('#dfe4f2', { metal: 1, ro: .16 }), ouro: mat('#ffb62e', { metal: .85, ro: .22, borda: .6, brilho: .2 }), ferro: mat('#2a2638', { metal: .6, ro: .38, borda: .8 }), lata: mat('#8d97ad', { metal: .8, ro: .34, borda: .5 }), lataE: mat('#5c647a', { metal: .8, ro: .4 }),
    janAcesa: mat('#ffb85a', { brilho: .45, sombra: false }), janApaga: mat('#33285a', { brilho: .12, sombra: false }), madeira: mat('#8a4a22', { ro: .6, borda: .4 }), madeiraE: mat('#5a2c12', { ro: .7 }), lampA: mat('#fff0b8', { brilho: 2.4, emi: '#ffd873', sombra: false }), lampB: mat('#7a5a2a', { brilho: .25, sombra: false }),
    radio: cores.map(c => mat(c, { ro: .3, borda: .9, veludo: '#3a2a5a' })), radioOn: cores.map(c => mat(c, { ro: .3, borda: .9, brilho: .6 })), confete: [...cores, OURO].map(c => mat(c, { ro: .3, brilho: .35, sombra: false })),
  };

  // ---------- texturas ----------
  const tx = {
    ceu: textura(1024, 1024, (x, w, h) => { const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#0b0626'); q.addColorStop(.5, '#2a1260'); q.addColorStop(.75, '#8a2a7a'); q.addColorStop(1, '#ff7a4a'); x.fillStyle = q; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.fillStyle = '#ffffff' + (hash(i, 1) > .7 ? 'ee' : '66'); x.fillRect(hash(i, 2) * w, hash(i, 3) * h * .55, 2 + 2 * hash(i, 4), 2 + 2 * hash(i, 4)); }
      const lua = x.createRadialGradient(720, 330, 20, 720, 330, 190); lua.addColorStop(0, '#fff6d8'); lua.addColorStop(.42, '#ffe9b0'); lua.addColorStop(.45, '#ffd08044'); lua.addColorStop(1, '#ffd08000'); x.fillStyle = lua; x.fillRect(500, 110, 440, 440); x.fillStyle = '#e8c88a88'; for (const [a, b, r] of [[690, 300, 18], [748, 350, 26], [724, 290, 10]]) { x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); }
      for (const [cor, base, alt, n, k] of [['#2b1550', 760, 250, 16, 7], ['#150a2e', 860, 210, 12, 19]]) { for (let i = 0; i < n; i++) { const L = w / n, X = i * L, Y = base - alt * hash(i, k); x.fillStyle = cor; x.fillRect(X, Y, L + 2, h - Y); for (let a = 8; a < L - 8; a += 17) for (let b = Y + 12; b < h - 90; b += 25) if (hash(a + i * 97, b | 0) > .66) { x.fillStyle = hash(b | 0, a) > .5 ? '#ffd46a' : '#6ae8ff'; x.fillRect(X + a, b, 8, 12); } } } }),
    muro: textura(1024, 512, (x, w, h) => { x.fillStyle = '#2a1018'; x.fillRect(0, 0, w, h); for (let j = 0; j < 16; j++) for (let i = -1; i < 14; i++) { const X = (i + (j % 2) * .5) * 80, t = hash(i + 3, j); x.fillStyle = `hsl(${350 + 18 * t},${40 + 14 * t}%,${22 + 10 * hash(j, i)}%)`; x.fillRect(X + 3, j * 32 + 3, 74, 26); }
      for (const [a, b, r, c] of [[170, 260, 190, '#12bfff'], [840, 250, 200, '#ff2f6d'], [520, 210, 260, '#9b4dff']]) { const q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, c + 'aa'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(a - r, b - r, 2 * r, 2 * r); }
      grafite(x, 'DANCE IT OUT', 512, 118, 92, '#ffe45c', '#ff6a1f', -.04); grafite(x, 'BEAT', 205, 222, 84, '#7af0ff', '#1668ff', -.12); grafite(x, 'CREW', 820, 226, 84, '#c8ff6a', '#10a060', .11); grafite(x, 'NO FIGHTS', 512, 400, 58, '#ff9ae0', '#b02cff', .03);
      for (let i = 0; i < 22; i++) estrelaT(x, hash(i, 71) * w, 40 + hash(i, 72) * 400, 8 + 16 * hash(i, 73), [...cores, OURO][i % 5]);
      x.strokeStyle = '#ffffff'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(300, 210); x.quadraticCurveTo(512, 170, 720, 214); x.stroke(); }),
    topoMuro: textura(512, 64, (x, w, h) => { x.fillStyle = '#6a5a70'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { x.fillStyle = '#3a2c44'; x.fillRect(i * 64, 0, 4, h); } }, true),
    grade: textura(256, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#aab4d8'; x.lineWidth = 5; for (let i = -w; i <= 2 * w; i += 42.6667) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.moveTo(i, 0); x.lineTo(i - h, h); x.stroke(); } }, true),
    asfalto: textura(1024, 1024, (x, w, h) => { x.fillStyle = '#242038'; x.fillRect(0, 0, w, h); for (let i = 0; i < 22000; i++) { x.fillStyle = hash(i, 81) > .5 ? '#8a80b022' : '#06040e44'; x.fillRect(hash(i, 82) * w, hash(i, 83) * h, 1 + 3 * hash(i, 84), 2); } x.strokeStyle = '#ffd23c88'; x.lineWidth = 12; x.setLineDash([60, 40]); for (const X of [150, 874]) { x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); } x.setLineDash([]); }),
    tampo: textura(1024, 1024, (x, w) => { const c = w / 2; let q = x.createRadialGradient(c, c, 0, c, c, c); q.addColorStop(0, '#3a1a70'); q.addColorStop(.65, '#1c0d3c'); q.addColorStop(1, '#0c0620'); x.fillStyle = q; x.fillRect(0, 0, w, w); for (const [r, l, cor] of [[.97, 16, '#12bfff'], [.87, 7, '#ff2f6d'], [.3, 8, '#ffd23c']]) { x.strokeStyle = cor; x.lineWidth = l; x.beginPath(); x.arc(c, c, c * r, 0, TAU); x.stroke(); } for (let i = 0; i < 40; i++) { x.strokeStyle = '#ffffff18'; x.lineWidth = 3; x.beginPath(); x.arc(c, c, c * (.34 + .5 * i / 40), 0, TAU); x.stroke(); } for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; estrelaT(x, c + cos(a) * c * .92, c + sin(a) * c * .92, 20, cores[i % 4]); } estrelaT(x, c, c, 110, '#ffd23c'); }),
    borda: textura(2048, 64, (x, w, h) => { x.fillStyle = '#15121c'; x.fillRect(0, 0, w, h); x.fillStyle = '#ffd23c'; for (let i = 0; i < 40; i++) { const X = i * w / 40; x.beginPath(); x.moveTo(X, h); x.lineTo(X + 26, 0); x.lineTo(X + 50, 0); x.lineTo(X + 24, h); x.fill(); } }, true),
    falante: textura(256, 256, (x, w) => { x.clearRect(0, 0, w, w); const c = w / 2; for (const [r, cor] of [[126, '#c8d0e8'], [112, '#15121c'], [92, '#2c2740'], [74, '#1b1728'], [56, '#2c2740'], [34, '#8890a8'], [18, '#e8ecf8']]) { x.fillStyle = cor; x.beginPath(); x.arc(c, c, r, 0, TAU); x.fill(); } }),
    halo: cores.map(c => textura(128, 128, (x, w) => { const q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#ffffffff'); q.addColorStop(.25, c + 'dd'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, w, w); })),
    vapor: textura(128, 128, (x, w) => { for (let i = 0; i < 9; i++) { const a = 40 + 48 * hash(i, 91), b = 40 + 48 * hash(i, 92), r = 20 + 18 * hash(i, 93), q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, '#e8e0ff88'); q.addColorStop(1, '#e8e0ff00'); x.fillStyle = q; x.fillRect(0, 0, w, w); } }),
    neon: textura(1024, 256, (x, w, h) => { x.clearRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = 'italic 900 132px Poppins, sans-serif'; x.lineJoin = 'round'; x.shadowColor = '#ff2fa8'; x.shadowBlur = 34; x.strokeStyle = '#ff2fa8'; x.lineWidth = 20; x.strokeText('BATTLE', w / 2, h / 2 + 6); x.shadowBlur = 0; x.strokeStyle = '#ffd8f0'; x.lineWidth = 7; x.strokeText('BATTLE', w / 2, h / 2 + 6); }),
  };
  const painel = textura(2048, 128, null, true);
  const chapado = (t, o = {}) => mat('#ffffff', { tex: t, ro: .9, borda: 0, pele: 0, sombra: false, ...o });
  Object.assign(m, { ceu: chapado(tx.ceu, { brilho: 0 }), muro: chapado(tx.muro), topoMuro: chapado(tx.topoMuro), grade: chapado(tx.grade, { corte: 1 }), asfalto: chapado(tx.asfalto, { ro: .45 }), tampo: mat('#1c0d3c', { tex: tx.tampo, ro: .12, espelho: 1, alfa: .84, borda: 0, sombra: false }), borda: mat('#ffffff', { tex: tx.borda, ro: .3 }), painel: mat('#000000', { tex: painel, ro: .3 }), falante: chapado(tx.falante, { corte: 1, ro: .4 }), halo: tx.halo.map(q => chapado(q, { corte: 1 })), vapor: chapado(tx.vapor, { corte: 1 }), neon: chapado(tx.neon, { corte: 1, brilho: .35, emi: '#ff2fa8' }) });

  // ---------- malhas próprias ----------
  const R = .42, me = {
    cabeca: K.esferaDe(72, 48, (f, e) => R * (1 - .07 * max(0, -e) * (abs(f) < 1.6 ? 1 : .6))),
    cabelo: superficie(140, 70, (u, v) => { const f = (u - .5) * TAU, e = PI / 2 - v * PI * .8, q = abs(f), topo = .5 - .14 * sm((f + .2) / 1.2) - .06 * q, dentro = Math.max(q / 1.02, e > -.15 ? (e + .15) / (topo + .15) : 0), k = sm((dentro - .97) / .09), r = R * (.88 + (1.11 + .015 * sin(f * 30) + .02 * sin(f * 7) - .88) * k); return [r * cos(e) * sin(f), r * sin(e) + .015 * k, r * cos(e) * cos(f) - .02]; }),
    bone: superficie(64, 20, (u, v) => { const a = u * TAU, e = v * PI / 2; return [.485 * sin(e) * sin(a), .4 * cos(e), .485 * sin(e) * cos(a)]; }),
    aba: extrusao(cantos([[-.25, 0], [.25, 0], [.19, .28], [-.19, .28]], .12, 8), .045, .016),
    jaqueta: torno([[0, .52], [.07, .51], [.16, .47], [.245, .4], [.25, .3], [.22, .2], [.205, .12], [.215, .07], [0, .06]], 36), barriga: torno([[.13, .1], [.135, .02], [.155, -.05], [0, -.07]], 30), cos: torno([[0, .07], [.17, .06], [.19, -.02], [.17, -.1], [0, -.11]], 30),
    lataC: torno([[.36, .7], [.37, .66], [.33, .62], [.31, .04], [.29, 0], [0, 0]], 36), tampa: torno([[0, .14], [.12, .13], [.3, .07], [.4, .02], [.39, -.02], [0, -.02]], 36),
    palco: torno([[1.4, -.02], [1.425, -.035], [1.43, -.06], [1.43, -.29], [1.425, -.315], [1.4, -.33], [0, -.33]], 96), disco: superficie(96, 3, (u, v) => [1.4 * v * sin(u * TAU), 0, 1.4 * v * cos(u * TAU)], (u, v, q) => [.5 + q[0] / 2.8, .5 + q[2] / 2.8]), fita: torno([[1.436, -.065], [1.436, -.285]], 96),
    chao: superficie(1, 1, (u, v) => [(u - .5) * 11, 0, -5.4 + v * 9.6]), radio: caixa(1.05, .74, .42, .13), caixaSom: caixa(1.02, 2.3, .62, .12), engradado: caixa(1, 1, 1, .06), nota: torno(barra(1, .5, .2), 20),
    raio: extrusao(cantos([[.12, 1], [-.55, -.1], [-.08, -.08], [-.2, -1], [.55, .2], [.06, .18]], .04, 3), .4, .08),
  };

  // ---------- a Faísca ----------
  const fs = [-.045, -.016, .014, .042];
  function faisca(t, P, giro, cara) {
    const J = K.esqueleto(P, { raiz: RY(giro) }), P0 = K.pose(max(0, t - .09)), dx = clamp(.5 + (P[0] - P0[0]) * 1.6) - .5, dy = P[24] - P0[24], C = J.cabeca;
    for (let i = 0; i < 2; i++) {
      const l = i ? 1 : -1, [h, jo, pe] = J.pernas[i], O1 = osso(h, jo), O2 = osso(jo, pe); poe(G.coxa, mul(O1, S(1.28, 1, 1.28)), m.calca); poe(G.canela, mul(O2, S(1.55, .95, 1.55)), m.calca); poe(G.bola, mul(O1, T(l * .11, -.24, .02), S(.06, .09, .08)), m.bolso); poe(G.rosca, mul(O2, T(0, -.36, 0), RX(PI / 2), S(.105, .105, .42)), m.punho);
      const ar = P[24] > .05 ? .55 : max(0, pe[1] - .1) * 3, F = mul(T(...pe), RY(giro + l * .35), RX(ar)); poe(G.bola, mul(F, T(0, -.015, .06), S(.115, .1, .19)), m.tenis); poe(G.bola, mul(F, T(0, -.085, .065), S(.13, .045, .21)), m.sola); poe(G.bola, mul(F, T(0, .03, -.03), S(.098, .09, .09)), m.sola); for (let k = 0; k < 3; k++) poe(G.bola, mul(F, T(0, .073 - .016 * k, .06 + .045 * k), S(.065, .013, .016)), m.cadarco);
    }
    const Q = mul(J.quadril, RZ(dx * .8)); poe(me.cos, mul(Q, S(1, 1, .86)), m.calca); poe(G.rosca, mul(Q, T(0, .045, 0), RX(PI / 2), S(.172, .148, .32)), m.preto); poe(G.estrela, mul(Q, T(0, .04, .165), S(.05)), m.ouro);
    const B = J.tronco, sh = S(1, 1, .82); poe(me.barriga, mul(B, sh), m.pele); poe(me.jaqueta, mul(B, sh), m.jaqueta); poe(G.rosca, mul(B, T(0, .085, 0), RX(PI / 2), S(.208, .172, .45)), m.punho);
    poe(G.bola, mul(B, T(0, .31, .15), S(.095, .17, .07)), m.camisa); poe(G.estrela, mul(B, T(0, .3, .225), S(.055, .055, .03)), m.sola); for (const l of [-1, 1]) { poe(G.cilindro, mul(B, T(l * .1, .3, .187), RZ(l * .12), S(.012, .34, .012)), m.cromo); poe(G.bola, mul(B, T(l * .17, .26, .17), S(.038, .038, .02)), m.fone); }
    poe(G.cilindro, mul(B, T(0, .52, 0), S(.064, .12, .064)), m.pele);
    // fone no pescoço
    poe(G.rosca, mul(B, T(0, .5, -.01), RX(PI / 2 + .22), S(.15, .14, .42)), m.preto); for (const l of [-1, 1]) { const F = mul(B, T(l * .15, .47, .1), RY(l * .5), RZ(l * .25)); poe(G.cilindro, mul(F, RZ(PI / 2), S(.082, .07, .082)), m.fone); poe(G.cilindro, mul(F, T(l * .045, 0, 0), RZ(PI / 2), S(.05, .03, .05)), m.preto); }
    J.bracos.forEach(([o, c, p], i) => {
      const l = i ? 1 : -1; poe(G.bola, mul(T(...o), S(.088)), m.jaqueta); poe(G.braco, mul(osso(o, c), S(1.3, 1, 1.3)), m.jaqueta); poe(G.antebraco, mul(osso(c, p), S(1.25, .8, 1.25)), m.jaqueta); poe(G.rosca, mul(osso(c, p), T(0, -.22, 0), RX(PI / 2), S(.066, .066, .5)), m.punho);
      const A = osso(p, add(p, K.sub(p, c)), [0, 0, 1]); poe(G.bola, mul(A, T(0, -.05, 0), S(.064, .07, .04)), m.punho); fs.forEach((x, k) => poe(G.dedo, mul(A, T(x, -.098 + abs(k - 1.5) * .006, 0), RZ(x * 5)), m.pele)); poe(G.dedo, mul(A, T(-l * .045, -.05, .015), RZ(-l)), m.pele);
    });
    // cabeça, cabelo, boné virado e rabo de cavalo
    const cab = mul(C, T(0, .3, 0)); poe(me.cabeca, cab, FT[cara]); poe(me.cabelo, cab, m.cabelo);
    const bn = mul(cab, T(0, .17, -.03), RX(-.2), RZ(.07)); poe(me.bone, bn, m.bone); poe(G.rosca, mul(bn, RX(PI / 2), S(.482, .482, .42)), m.punho); poe(me.aba, mul(bn, T(0, .02, -.44), RX(-PI / 2 - .12)), m.punho); poe(G.bolinha, mul(bn, T(0, .4, 0), S(.045)), m.fone); poe(G.estrela, mul(bn, T(.0, .15, .462), RX(-.42), S(.09, .09, .05)), m.ouro);
    let q = [.3, .12, -.33]; for (let k = 0; k < 9; k++) { const u = k / 8, p = [.3 + .3 * sin(u * 1.9) - dx * 1.1 * u * u, .12 + .16 * sin(u * 2.4) - .62 * u * u - dy * .7 * u, -.33 - .14 * sin(u * 3)], r = .14 * sin(PI * (.18 + .76 * u)) + .025; poe(G.bola, mul(cab, T(...p), S(r, r * 1.12, r)), k > 5 ? m.mecha : m.cabelo); q = p; } poe(G.rosca, mul(cab, T(.32, .12, -.34), RY(1.2), S(.1, .1, .5)), m.fone);
    for (const l of [-1, 1]) { poe(G.bola, mul(cab, T(l * .42, -.02, .02), S(.05, .085, .06)), m.pele); poe(G.rosca, mul(cab, T(l * .455 - dx * .05, -.16, .03), RY(PI / 2), S(.06, .06, .14)), m.ouro); }
  }

  // ---------- figurantes ----------
  const piscar = (t, n) => { const k = (t + n * 1.37) % (2.7 + n * .4); return k < .13 ? sin(k / .13 * PI) : 0; };
  function engradado(x, y0, z, s) { const M = mul(T(x, y0 + s / 2, z), S(s)); poe(me.engradado, M, m.madeira); for (const k of [-.32, 0, .32]) poe(me.engradado, mul(M, T(0, k, .5), S(1.02, .2, .04)), m.madeiraE); for (const l of [-1, 1]) poe(me.engradado, mul(M, T(l * .45, 0, .52), S(.09, 1.01, .04)), m.madeira); return y0 + s; }
  // rádio com carinha: pula quando a seta da sua coluna é acertada
  function radio(k, x, y, z, s, t, col, go, n) {
    const e = min(col.e, go), h = e < .5 ? .55 * 4 * (e / .5) * (1 - e / .5) : 0, f = K.fase(t), b = abs(sin(f * PI)), am = e < .5 ? 0 : .09 * (1 - b), gi = go < .5 ? TAU * sm(go / .5) : 0, on = col.e < .35 || col.segura || go < .5;
    const B = mul(T(x, y + h * s, z), RY(gi - x * .14), RZ(.12 * sin(f * PI + n)), S(s * (1 + am * .6), s * (1 - am), s * (1 + am * .6))), c = on ? m.radioOn[k] : m.radio[k], M = mul(B, T(0, .56, 0));
    poe(me.radio, M, c); poe(G.rosca, mul(M, T(0, .4, 0), S(.34, .28, .5)), m.cromo); poe(G.cilindro, mul(M, T(.36, .66, -.1), RZ(-.35), S(.014, .6, .014)), m.cromo); poe(G.bola, mul(M, T(.465, .94, -.1), S(.045)), m.radioOn[k]);
    rosto(mul(M, T(0, .12, .24)), .82, { pisca: on ? 0 : piscar(t, n), canto: on ? 1 : .25 + .3 * b, dist: .22, olha: x > 0 ? -1 : 1 });
    const sp = .25 + .05 * pulso(t, D.beats, 9) + (on ? .03 : 0); for (const l of [-1, 1]) poe(G.plano, mul(M, T(l * .33, -.17, .225), S(sp, sp, 1)), m.falante);
    poe(me.engradado, mul(M, T(0, -.2, .215), S(.3, .14, .02)), m.preto); const d = mul(M, T(0, -.2, .235), S(.13)); poe(G.seta, mul(d, RZ([PI / 2, PI, 0, -PI / 2][k])), m.camisa);
    for (const l of [-1, 1]) { const a = l * (on ? 2.5 : 1 + .5 * sin(f * PI * 2 + l)), O = ap(B, [l * .52, .56, .04]), Qm = ap(B, [l * .52 + sin(a) * .26, .56 - cos(a) * .26, .12]); poe(G.bracinho, mul(osso(O, Qm), S(s * .85)), m.preto); poe(G.bola, mul(T(...Qm), S(.08 * s)), m.camisa); poe(G.perninha, mul(B, T(l * .2, .22, 0), S(1, 1.2, 1)), m.preto); poe(G.bola, mul(B, T(l * .22, .05, .07), S(.12, .07, .16)), m.tenis); }
  }
  const gato = { orelha: 'gato', pelo: mat('#e8842a', { ro: .75, veludo: '#7a4a2a', borda: .8 }), dentro: mat('#ff8aa4', { ro: .8 }), barriga: mat('#fbe6c8', { ro: .8, borda: .4 }), focinho: mat('#fbe6c8', { ro: .8 }), nariz: mat('#ff6f8a', { ro: .3 }), pata: mat('#fbe6c8', { ro: .8 }), olho: mat('#2ad07a', { ro: .08, brilho: .35 }), roupa: mat('#6a2ad0', { ro: .5, veludo: '#4a2a8a', borda: .6 }), gravata: m.sola, cauda: true };
  const urso = { orelha: 'urso', pelo: mat('#8a5434', { ro: .8, veludo: '#6a4a3a', borda: .8 }), dentro: mat('#e8a888', { ro: .8 }), barriga: mat('#e8c49a', { ro: .8, borda: .4 }), focinho: mat('#e8c49a', { ro: .8 }), nariz: mat('#2a1408', { ro: .3 }), pata: mat('#e8c49a', { ro: .8 }), roupa: mat('#0a9a9a', { ro: .5, veludo: '#1a6a6a', borda: .6 }), botao: m.ouro, gravata: mat('#ffd23c', { ro: .3, brilho: .1 }) };
  function lixeira(x, z, s, t, n, go) {
    const f = K.fase(t) + n * .5, k = f % 1, pop = go < .7 ? .55 * 4 * (go / .7) * (1 - go / .7) : .14 * max(0, sin(k * PI)) * (floor(f) % 2), B = mul(T(x, -.36, z), RZ(.06 * sin(f * PI)), S(s));
    poe(me.lataC, B, m.lata); for (const y of [.16, .5]) poe(G.rosca, mul(B, T(0, y, 0), RX(PI / 2), S(.33, .33, .3)), m.lataE);
    poe(me.tampa, mul(B, T(0, .72 + pop, 0), RZ((floor(f) % 4 < 2 ? 1 : -1) * pop * .6)), m.lataE); poe(G.rosca, mul(B, T(0, .88 + pop, 0), S(.09, .09, .4)), m.cromo);
    if (pop > .08) for (const l of [-1, 1]) poe(G.bola, mul(B, T(l * .1, .68, .2), S(.07, .09, .05)), m.camisa);
    rosto(mul(B, T(0, .43, .33)), .78, { pisca: piscar(t, n + 4), canto: go < .7 ? 1 : .3, dist: .24 });
  }
  function lampadas(pts, t, r = .055, passo = 3) { const n = floor(K.fase(t) * 2 + 1e-3); pts.forEach((p, i) => poe(G.bolinha, mul(T(...p), S(r)), (i + n) % passo === 0 ? m.lampA : m.lampB)); }
  function torreSom(l, t, go, bat) {
    const M = mul(T(l * 2.3, .8, -3.4), RY(-l * .22), S(1 + .025 * bat)); poe(me.caixaSom, M, m.preto); const onda = go < .6 ? go / .6 : -1;
    for (const [y, r] of [[.62, .72], [-.18, .88], [-.86, .4]]) { const k = 1 + .09 * bat; poe(G.plano, mul(M, T(0, y, .32), S(r * k, r * k, 1)), m.falante); poe(G.rosca, mul(M, T(0, y, .33), S(r * .5 * k, r * .5 * k, .3)), m.radioOn[(floor(K.fase(t)) + (l > 0 ? 2 : 0) + (y > 0 ? 0 : 1)) % 4]); if (onda >= 0) poe(G.rosca, mul(M, T(0, y, .4 + onda), S(r * (.5 + onda), r * (.5 + onda), .25 * (1 - onda))), m.lampA); }
    lampadas(Array.from({ length: 9 }, (_, i) => ap(M, [-.4 + i * .1, 1.05, .34])), t, .035);
  }
  function escadaIncendio(l, t) {
    const x = l * 2.85, z = -4.7;
    for (const y of [2.5, 4.3, 6.1]) { poe(me.engradado, mul(T(x, y, z), S(1.3, .07, .6)), m.ferro); poe(me.engradado, mul(T(x, y + .52, z + .28), S(1.3, .045, .045)), m.ferro); for (let i = 0; i < 7; i++) poe(me.engradado, mul(T(x - .63 + i * .21, y + .26, z + .28), S(.03, .52, .03)), m.ferro);
      const e = mul(T(x, y - .9, z + .1), RZ(l * .62)); for (const d of [-.17, .17]) poe(me.engradado, mul(e, T(d, 0, 0), S(.04, 2.1, .04)), m.ferro); for (let i = 0; i < 9; i++) poe(me.engradado, mul(e, T(0, -.88 + i * .22, 0), S(.34, .035, .05)), m.ferro);
      const janela = floor(K.fase(t) / 2 + y) % 3; poe(me.engradado, mul(T(x, y + .95, z - .35), S(.7, .85, .05)), janela ? m.janApaga : m.janAcesa); poe(me.engradado, mul(T(x, y + .95, z - .31), S(.05, .85, .03)), m.ferro); poe(me.engradado, mul(T(x, y + .95, z - .31), S(.7, .05, .03)), m.ferro); }
  }

  // painel de luz na borda do palco: mostra o passo da vez
  let ultimoPainel = '';
  function pintaPainel(est) {
    const p = est.passo, vivo = p && est.t - p.t < max(.5, p.d + .1), nome = est.capa || !vivo ? (floor(K.fase(est.t) / 2) % 2 ? 'BEATS' : 'TNTT') : p.pose === 4 ? 'JUMP!' : NOMES[p.pose], cor = !vivo || p.pose === 4 ? OURO : cores[p.pose], ch = nome + (vivo ? p.pose : floor(K.fase(est.t)) % 2); if (ch === ultimoPainel) return; ultimoPainel = ch;
    painel.envia((x, w, h) => { x.fillStyle = '#08060f'; x.fillRect(0, 0, w, h); x.fillStyle = cor; x.font = '800 104px Poppins, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i <= 4; i++) { x.fillText(nome, i * w / 4, h / 2 + 8, 370); const X = (i + .5) * w / 4; if (vivo && p.pose < 4) setaT(x, X, h / 2, 88, p.pose); else estrelaT(x, X, h / 2, 40, cor); }
      x.fillStyle = '#08060f55'; for (let i = 0; i < w; i += 7) x.fillRect(i, 0, 2, h); for (let j = 0; j < h; j += 7) x.fillRect(0, j, w, 2); });
  }

  function cena3d(est) {
    const { t, bat, go, colunas, fim, a: aF = 0 } = est, f = K.fase(t), ouro = Math.exp(-go * 3), soco = go < 1 ? .55 * Math.exp(-go * 5) : 0;
    cena.olho = [.4 * sin(t * .4), 3.4 + .12 * sin(t * .29), 11 - soco - .06 * bat]; cena.alvo = [.05 * sin(t * .4), 3.02, 0]; cena.inclina = .01 * sin(t * .55);
    cena.ceu = [.24, .2, .42]; cena.chao = [.09, .06, .12]; cena.nevoa = [.02, .008, .05]; cena.nevD = .018;
    const cv = c => Math.exp(-colunas[c].e * 6) + (colunas[c].segura ? .8 : 0); let forte = 0, cor = OURO; colunas.forEach((_, c) => { if (cv(c) > forte) { forte = cv(c); cor = cores[c]; } });
    cena.luzes = [{ p: [-3.2, 3.4, 1.4], cor: '#ff2fa8', f: 1.9 + 1.3 * bat, q: .3 }, { p: [3.2, 3.2, 1.2], cor: '#2aa8ff', f: 2 + 1.3 * bat, q: .3 }, { p: [0, 2.8, -3], cor: '#ff9a47', f: 2.4 + 1.6 * bat, q: .3 }, { p: [0, .5, 2.2], cor: go < .5 ? OURO : cor, f: 1.6 * min(1, forte) + 2.6 * ouro, q: .5 }, { p: [0, 6.5, -4], cor: '#b8a0ff', f: 3 + 5 * ouro, q: .12 }];
    // céu, muro pichado, letreiro e escadas de incêndio
    poe(G.plano, mul(T(0, 4.6, -9.5), S(13, 13, 1)), m.ceu);
    poe(G.plano, mul(T(0, 1.34, -5.5), S(7.2, 3.6, 1)), m.muro); poe(me.engradado, mul(T(0, 3.19, -5.45), S(7.3, .13, .2)), m.topoMuro);
    for (let i = 0; i < 6; i++) { const x = -3 + i * 1.2; poe(G.plano, mul(T(x, 3.68, -5.45), S(1.2, .86, 1)), m.grade); poe(G.cilindro, mul(T(x - .6, 3.68, -5.44), S(.03, .9, .03)), m.lata); } poe(G.cilindro, mul(T(0, 4.12, -5.44), RZ(PI / 2), S(.025, 7.2, .025)), m.lata);
    const liga = go < .9 || !(hash(floor(t * 8), 33) > .93); if (liga) poe(G.plano, mul(T(0, 5.55 + .04 * sin(t * 2), -5), RZ(-.04), S(3.4 + .15 * bat, .85 + .04 * bat, 1)), m.neon);
    escadaIncendio(-1, t); escadaIncendio(1, t);
    // caixa-d'água no telhado
    const cx = -1.35; poe(G.cilindro, mul(T(cx, 4.9, -8.2), S(.55, .8, .55)), m.madeiraE); poe(G.cone, mul(T(cx, 5.8, -8.2), S(.64, .5, .64)), m.ferro); for (const d of [-.38, .38]) poe(me.engradado, mul(T(cx + d, 3.7, -8.2), S(.08, 1.7, .08)), m.ferro);
    // postes e varais de lâmpadas
    for (const l of [-1, 1]) { poe(G.cilindro, mul(T(l * 2.25, 2, -4.9), S(.05, 4.8, .05)), m.ferro); poe(G.cone, mul(T(l * 2.12, 4.68, -4.85), S(.24, .26, .24)), m.ferro); poe(G.bola, mul(T(l * 2.12, 4.38, -4.85), S(.13)), m.lampA); }
    for (const [y0, z, k] of [[6.6, -4.2, 0], [4.55, -4.6, 1]]) { const pts = Array.from({ length: 23 }, (_, i) => { const u = i / 22; return [(u - .5) * 5.6, y0 - .45 * sin(u * PI) + .03 * sin(t * 2 + i), z]; }); pts.forEach((p, i) => i && poe(G.dedo, mul(osso(pts[i - 1], p), S(.35, max(1, Math.hypot(...K.sub(p, pts[i - 1])) / .09), .35)), m.preto)); lampadas(pts.map(p => [p[0], p[1] - .09, p[2]]), t + k * beat / 2, .055, 3); }
    torreSom(-1, t, go, bat); torreSom(1, t, go, bat);
    // chão de asfalto e vapor dos bueiros
    poe(me.chao, T(0, -.36, 0), m.asfalto);
    for (let n = 0; n < 10; n++) { const q = (hash(n, 41) + t * .16) % 1, l = n % 2 ? 1 : -1, s = (.35 + 1.1 * q) * sin(q * PI); poe(G.plano, mul(T(l * (1.55 + .7 * hash(n, 42)) + .2 * sin(t + n), -.2 + q * 2.2, -2.3), S(s)), m.vapor, { alfa: .3 * (1 - q) }); }
    // rádios sobre os engradados
    const yA = engradado(-1.3, -.36, -1.75, .72), yB = engradado(1.3, -.36, -1.75, .72), yC = engradado(-2.02, engradado(-2.0, -.36, -1.2, .6), -1.2, .52), yD = engradado(2.02, engradado(2.0, -.36, -1.2, .6), -1.2, .52);
    radio(0, -1.93, yC, -1.15, .7, t, colunas[0], go, 0); radio(1, -1.2, yA, -1.7, .76, t, colunas[1], go, 1); radio(2, 1.2, yB, -1.7, .76, t, colunas[2], go, 2); radio(3, 1.93, yD, -1.15, .7, t, colunas[3], go, 3);
    // as turmas rivais dançando juntas, e as latas de lixo
    const palma = abs(sin(f * PI)), sal = go < .55 ? .55 * 4 * (go / .55) * (1 - go / .55) : 0, com = { amassa: .07 * (1 - palma), salto: sal };
    const c1 = bicho(mul(T(-1.72, -.36, .45), RY(.38), S(.84)), gato, { ...com, pisca: piscar(t, 7), bracos: go < .7 ? 1 : .32 + .4 * palma, abana: sin(f * PI * 2), inclina: .11 * sin(f * PI), cabeca: .13 * sin(f * PI + .5), orelha: palma, canto: go < .7 ? 1 : .2 + .4 * palma, nod: .1 * palma, fase: t * 3 });
    poe(G.rosca, mul(c1.cabeca, T(0, .13, 0), RX(PI / 2), S(.385, .335, .6)), m.sola);
    const c2 = bicho(mul(T(1.72, -.36, .45), RY(-.38), S(.86)), urso, { ...com, pisca: piscar(t, 9), bracos: go < .7 ? 1 : .5 + .45 * sin(f * PI), abana: cos(f * PI), inclina: -.11 * sin(f * PI), cabeca: -.14 * sin(f * PI + .5), canto: go < .7 ? 1 : .15 + .35 * palma });
    const bn = mul(c2.cabeca, T(0, .2, 0), RZ(-.14)); poe(me.bone, mul(bn, S(.72, .5, .7)), m.fone); poe(me.aba, mul(bn, T(0, .03, .3), RX(PI / 2 + .15), S(.8)), m.fone);
    lixeira(-1.3, 1.45, .55, t, 0, go); lixeira(1.3, 1.45, .55, t, 1, go);
    // palco de rua: quatro setas pintadas que acendem sob o passo certo
    poe(me.disco, T(0, 0, 0), m.tampo); poe(me.palco, T(0, 0, 0), m.borda); pintaPainel(est); poe(me.fita, T(0), m.painel, { desl: [0, 0] }); poe(G.rosca, mul(T(0, -.02, 0), RX(PI / 2), S(1.41, 1.41, .4)), m.cromo, { reflete: 0 }); poe(G.rosca, mul(T(0, -.32, 0), RX(PI / 2), S(1.43, 1.43, .4)), m.radioOn[floor(f) % 4], { reflete: 0 });
    [[-.72, .1], [0, .74], [0, -.66], [.72, .1]].forEach(([x, z], c) => { const v = min(1, cv(c)); poe(G.seta, mul(T(x, .012, z), RX(-PI / 2), RZ([PI / 2, PI, 0, -PI / 2][c]), S(.4, .4, .06)), { ...m.radio[c], brilho: .2 + 1.5 * v, sombra: false }); if (v > .04) poe(G.plano, mul(T(x, .03, z), RX(-PI / 2), S(1.2 + .5 * (1 - v))), m.halo[c], { alfa: .9 * v }); });
    // protagonista
    const P = K.pose(t, fim), gi = est.capa ? 0 : K.giroOuro(t), k = (t + 1) % 3.1, u = est.passo; let cara = 'normal'; if (est.capa) cara = 'pisca'; else if (fim) cara = floor(f / 2) % 2 ? 'sorri' : 'pisca'; else if (go > .3 && go < 1) cara = 'pisca'; else if (k < .05 || (k > .1 && k < .15)) cara = 'meio'; else if (k <= .1) cara = 'fecha'; else if (u && t - u.t < .4) cara = u.pose === 0 ? 'esq' : u.pose === 3 ? 'dir' : 'sorri';
    if (est.capa) { const q = [0, .02, 0, 0, 0, 0, 0, .08, 0, -.05, -2.2, .1, -2.5, .1, 1.1, .4, 2.5, .6, -.5, .05, 0, .5, .05, 0, .3]; faisca(t, q, 0, cara); } else faisca(t, P, gi, cara);
    // notas e estrelas subindo; no dourado, chuva de confete
    for (let n = 0; n < 12; n++) { const z = -3.6 + 1.4 * hash(n, 21), q = (hash(n, 22) + t * (.04 + .03 * hash(n, 23))) % 1, x = (hash(n, 24) - .5) * 5, M = mul(T(x + .3 * sin(t * .9 + n), q * 8.4, z), RY(sin(t + n)), RZ(.3 * sin(t * 1.3 + n)), S(.15)), c = m.confete[n % 5];
      if (n % 3 === 0) poe(G.estrela, M, c); else { poe(me.nota, mul(M, RX(PI / 2), RY(.3), S(.7, .7, .55)), c); poe(me.engradado, mul(M, T(.6, 1, 0), S(.18, 2, .18)), c); poe(me.engradado, mul(M, T(1, 1.85, 0), RZ(-.45), S(.95, .34, .18)), c); } }
    const chuva = fim ? aF : go; if (chuva < 2.6 || fim) for (let n = 0; n < (fim ? 90 : 46); n++) { let e = chuva - .3 * hash(n, 31); if (fim) e %= 2.6; if (e < 0) continue; const lado = n % 2 ? 1 : -1, x = fim ? (hash(n, 32) - .5) * 5 : lado * (2.3 - e * (.7 + 1.5 * hash(n, 32))), y = fim ? 8 - e * (2.4 + 1.5 * hash(n, 33)) : -.2 + e * (6 + 3.4 * hash(n, 33)) - 4.1 * e * e, z = -1.6 + 2.8 * hash(n, 34); if (y < -.4) continue; const M = mul(T(x, y, z), RY(e * 7 + n), RX(e * 5 + n * 2)); if (n % 4 === 0) poe(G.estrela, mul(M, S(.11)), m.ouro, { sombra: false }); else poe(G.plano, mul(M, S(.09, .16, 1)), m.confete[n % 5]); }
  }

  const icone = (dir, M, a) => { if (dir === 0) poe(G.estrela, M, a); else if (dir === 1) { poe(G.rosca, mul(M, S(.85, .85, 2.6)), a); poe(G.bola, mul(M, S(.34, .34, .25)), a); } else if (dir === 2) poe(me.raio, M, a); else poe(G.coracao, M, a); };

  return {
    cores, ouro: OURO, fundo: ['#0b0626', '#2a1260'], titulo: 'COPY THE MOVES', sub: 'no fights, just dance', elogios: ['PERFECT', 'SMOOTH', 'FRESH', 'ON FIRE', 'SO COOL'], ouroTxt: 'SHOWDOWN!', fimTxt: 'BATTLE WON!',
    cena3d, icone3d: icone, pedaco3d: (n, s, M, a) => n % 4 === 3 ? poe(G.estrela, M, a) : icone(s.ouro ? n % 4 : s.c, mul(M, S(.85)), a),
    luzes(t, bat, go) {   // holofotes do beco e poeira no ar
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 6; n++) { const l = n % 2 ? 1 : -1, x0 = CX + l * (170 + 40 * (n >> 1)), a = PI / 2 + l * (.22 + .1 * (n >> 1)) + .22 * sin(t * .9 + n * 1.9), L = 900, w = .065, c = [...cores, '#ffb347', '#ff2fa8'][n]; const q = g.createRadialGradient(x0, 40, 0, x0, 40, L); q.addColorStop(0, c + 'aa'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.globalAlpha = .1 + .13 * bat; g.beginPath(); g.moveTo(x0 - 6, 40); g.lineTo(x0 + 6, 40); g.lineTo(x0 + cos(a - w) * L, 40 + sin(a - w) * L); g.lineTo(x0 + cos(a + w) * L, 40 + sin(a + w) * L); g.fill(); }
      g.fillStyle = '#cfe0ff'; for (let i = 0; i < 40; i++) { const y = 940 - ((hash(i, 51) * 900 + t * (10 + 22 * hash(i, 52))) % 900), x = hash(i, 53) * W + 14 * sin(t * .8 + i); g.globalAlpha = .45 * abs(sin(t * (1 + hash(i, 54)) + i)); g.beginPath(); g.arc(x, y, .7 + 1.6 * hash(i, 55), 0, TAU); g.fill(); } g.restore(); g.globalAlpha = 1;
    },
  };
};
