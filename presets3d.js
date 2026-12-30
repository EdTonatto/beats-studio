// Base comum dos presets 3D do modo setas (por década e gênero). Cada preset em temas-setas/NOME.js chama presetSetas(ctx, A => config)
// e define só o que muda: fundo, cenário, figurino, mascotes das setas, figurantes, objetos da frente, cores e textos.
const presetSetas = (ctx, config) => {
  const { g, W, H, CX, TAU, hash, pulso, sm, clamp, D, palco3d } = ctx;
  const K = palco3d(), { mat, poe, mul, T, S, RX, RY, RZ, ap, add, osso, G, superficie, torno, barra, extrusao, cantos, caixa, textura, rosto, bicho, capsula, rosca, cena } = K;
  const { sin, cos, PI, abs, floor, max, min } = Math, beat = 60 / D.bpm, OURO = '#ffd23c', NOMES = ['LEFT', 'DOWN', 'UP', 'RIGHT'];

  // ---------- desenhos 2D para as texturas ----------
  const setaT = (x, cx, cy, s, d) => { x.save(); x.translate(cx, cy); x.rotate([-PI / 2, PI, 0, PI / 2][d]); x.beginPath(); [[0, -.5], [.5, 0], [.2, 0], [.2, .46], [-.2, .46], [-.2, 0], [-.5, 0]].forEach(p => x.lineTo(p[0] * s, p[1] * s)); x.closePath(); x.fill(); x.restore(); };
  const estrelaT = (x, cx, cy, r, cor) => { x.fillStyle = cor; x.beginPath(); for (let k = 0; k < 10; k++) { const a = k * PI / 5 - PI / 2, q = k % 2 ? r * .45 : r; x.lineTo(cx + cos(a) * q, cy + sin(a) * q); } x.fill(); };
  const letra = (x, s, cx, cy, sz, c1, c2, rot = 0) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.font = `italic 900 ${sz}px Poppins, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = '#140820'; x.lineWidth = sz * .24; x.strokeText(s, 6, 8); x.strokeStyle = '#ffffff'; x.lineWidth = sz * .13; x.strokeText(s, 0, 0); const q = x.createLinearGradient(0, -sz / 2, 0, sz / 2); q.addColorStop(0, c1); q.addColorStop(1, c2); x.fillStyle = q; x.fillText(s, 0, 0); x.restore(); };
  const degrade = (x, w, h, paradas) => { const q = x.createLinearGradient(0, 0, 0, h); paradas.forEach((c, i) => q.addColorStop(i / (paradas.length - 1), c)); x.fillStyle = q; x.fillRect(0, 0, w, h); };
  const mancha = (x, a, b, r, c) => { const q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, c); q.addColorStop(1, c.slice(0, 7) + '00'); x.fillStyle = q; x.fillRect(a - r, b - r, 2 * r, 2 * r); };
  const chapado = (t, o = {}) => mat('#ffffff', { tex: t, ro: .9, borda: 0, pele: 0, sombra: false, ...o });
  const pintura = (w, h, f, o, repete) => chapado(textura(w, h, f, repete), o);   // textura pintada já como material
  const lampA = mat('#fff0b8', { brilho: 2.2, emi: '#ffd873', sombra: false }), lampB = mat('#7a5a2a', { brilho: .25, sombra: false });
  function lampadas(pts, t, r = .055, passo = 3) { const n = floor(K.fase(t) * 2 + 1e-3); pts.forEach((p, i) => poe(G.bolinha, mul(T(...p), S(r)), (i + n) % passo === 0 ? lampA : lampB)); }
  const piscar = (t, n) => { const k = (t + n * 1.37) % (2.7 + n * .4); return k < .13 ? sin(k / .13 * PI) : 0; };
  const me = { bloco: caixa(1, 1, 1, .06), disco: torno(barra(1, .22, .07), 40), tubo: torno([[1, .5], [1, -.5]], 32) };
  const cubo = (x, y, z, sx, sy, sz, m, M) => poe(me.bloco, mul(M || T(0), T(x, y, z), S(sx, sy, sz)), m);
  const raio = extrusao(cantos([[.12, 1], [-.55, -.1], [-.08, -.08], [-.2, -1], [.55, .2], [.06, .18]], .04, 3), .4, .08);
  const nota = (M, c) => { poe(me.disco, mul(M, RX(PI / 2), S(.7, 2, .55)), c); poe(me.bloco, mul(M, T(.6, 1, 0), S(.18, 2, .18)), c); poe(me.bloco, mul(M, T(1, 1.85, 0), RZ(-.45), S(.95, .34, .18)), c); };

  const A = { ...ctx, K, mat, poe, mul, T, S, RX, RY, RZ, ap, add, osso, G, superficie, torno, barra, extrusao, cantos, caixa, textura, rosto, bicho, rosca, capsula, me, cubo, raio, nota, estrelaT, letra, degrade, mancha, chapado, pintura, lampadas, piscar, lampA, lampB, OURO, beat, sin, cos, PI, abs, floor, max, min };
  const C = config(A), cores = C.cores, R0 = C.roupa;

  // ---------- rosto do dançarino (pele, olhos, batom e enfeite vêm do preset) ----------
  function face(x, L, A, { oE = 1, oD = 1, boca = 0, olha = 0 } = {}) {
    const e = L / 2048, PELE = R0.pele; x.clearRect(0, 0, L, A); x.fillStyle = PELE; x.fillRect(0, 0, L, A); x.save(); x.translate(L / 2, A / 2 + 46 * e); x.scale(e, e); x.lineCap = x.lineJoin = 'round';
    for (const l of [-1, 1]) { const q = x.createRadialGradient(l * 190, 92, 0, l * 190, 92, 74); q.addColorStop(0, '#e0506088'); q.addColorStop(1, '#e0506000'); x.fillStyle = q; x.fillRect(l * 190 - 80, 10, 160, 160); }
    for (const [l, ab] of [[-1, oE], [1, oD]]) {
      x.save(); x.translate(l * 124, 0); x.scale(l, 1);
      if (ab > .12) {
        const h = 82 * ab, olho = () => { x.beginPath(); x.moveTo(-60, 10); x.bezierCurveTo(-48, -h, 42, -h - 6, 64, -10 * ab); x.bezierCurveTo(50, 70 * ab + 12, -42, 72 * ab + 12, -60, 10); };
        olho(); x.fillStyle = '#ffffff'; x.fill(); x.save(); olho(); x.clip();
        const ix = l * olha * 16 - 2, q = x.createLinearGradient(0, -66, 0, 66); q.addColorStop(0, '#1d0a04'); q.addColorStop(.5, R0.olho[0]); q.addColorStop(1, R0.olho[1]); x.fillStyle = q; x.beginPath(); x.ellipse(ix, -2, 46, 62, 0, 0, TAU); x.fill(); x.fillStyle = '#120603'; x.beginPath(); x.arc(ix, -2, 22, 0, TAU); x.fill();
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(ix - l * 17, -28, 17, 20, 0, 0, TAU); x.ellipse(ix + l * 19, 22, 8, 9, 0, 0, TAU); x.fill(); x.restore();
        x.strokeStyle = '#170a10'; x.lineWidth = 14; x.beginPath(); x.moveTo(-62, 8); x.bezierCurveTo(-48, -h, 42, -h - 6, 68, -12 * ab); x.lineTo(96, -34 * ab); x.stroke();
      } else { x.strokeStyle = '#170a10'; x.lineWidth = 15; x.beginPath(); x.moveTo(-58, 8); x.quadraticCurveTo(0, 44, 66, 0); x.lineTo(92, 6); x.stroke(); }
      x.strokeStyle = '#2a1208'; x.lineWidth = 17; x.beginPath(); x.moveTo(-50, -112); x.quadraticCurveTo(14, -150, 74, -122); x.stroke(); x.restore();
    }
    R0.marca?.(x);
    x.fillStyle = '#00000033'; x.beginPath(); x.ellipse(0, 70, 13, 8, 0, 0, TAU); x.fill();
    if (boca < .5) { x.strokeStyle = '#6d1030'; x.lineWidth = 9; x.beginPath(); x.moveTo(-38, 126); x.quadraticCurveTo(6, 148, 44, 114); x.stroke(); x.fillStyle = R0.batom || '#c0385a'; x.beginPath(); x.moveTo(-28, 133); x.quadraticCurveTo(4, 168, 32, 128); x.quadraticCurveTo(4, 144, -28, 133); x.fill(); }
    else { x.fillStyle = '#5d0a22'; x.beginPath(); x.moveTo(-52, 110); x.quadraticCurveTo(0, 124, 52, 110); x.quadraticCurveTo(36, 180, 0, 180); x.quadraticCurveTo(-36, 180, -52, 110); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-42, 116); x.quadraticCurveTo(0, 128, 42, 116); x.lineTo(34, 133); x.quadraticCurveTo(0, 142, -34, 133); x.fill(); x.fillStyle = '#ff7d95'; x.beginPath(); x.ellipse(0, 166, 22, 11, 0, 0, TAU); x.fill(); }
    x.restore();
  }
  const FT = Object.fromEntries(Object.entries({ normal: {}, meio: { oE: .5, oD: .5 }, fecha: { oE: 0, oD: 0 }, pisca: { oD: 0, boca: 1 }, sorri: { boca: 1 }, esq: { olha: -1 }, dir: { olha: 1 } }).map(([k, o]) => [k, mat(R0.pele, { tex: textura(2048, 1024, (x, w, h) => face(x, w, h, o)), ro: .55, pele: .25, borda: .2, reflete: 1 })]));

  // ---------- materiais ----------
  const r1 = { reflete: 1 }, pano = (c, o = {}) => mat(c, { ro: .45, borda: .6, ...r1, ...o });
  const xadrez = R0.xadrez && textura(256, 256, (x, w) => { x.fillStyle = R0.jaqueta; x.fillRect(0, 0, w, w); for (let i = 0; i < 8; i++) { x.fillStyle = R0.xadrez + '99'; x.fillRect(i * 32, 0, 14, w); x.fillRect(0, i * 32, w, 14); x.fillStyle = '#ffffff55'; x.fillRect(i * 32 + 22, 0, 2, w); x.fillRect(0, i * 32 + 22, w, 2); } }, true);
  const m = {
    pele: pano(R0.pele, { ro: .48, pele: .4, borda: .4 }), cabelo: pano(R0.cabelo, { ro: .3, borda: 1.1, veludo: '#4a2a5a' }), mecha: pano(R0.mecha, { ro: .25, brilho: .08 }),
    jaqueta: pano(xadrez ? '#ffffff' : R0.jaqueta, { ro: R0.brilha ? .16 : .42, metal: R0.brilha ? .7 : 0, tex: xadrez || undefined }), detalhe: pano(R0.detalhe, { ro: .45 }), camisa: pano(R0.camisa, { ro: .55, borda: .4 }), calca: pano(R0.calca, { ro: .62, borda: .7 }),
    tenis: pano(R0.tenis, { ro: .25 }), sola: pano(R0.sola, { brilho: .15 }), chapeu: pano(R0.corChapeu || R0.detalhe, { borda: .8 }), acess: pano(R0.corAcess || R0.detalhe, { ro: .18, brilho: .12 }),
    preto: mat('#15121c', { ro: .3, borda: .7 }), cromo: mat('#dfe4f2', { metal: 1, ro: .16 }), ouro: mat('#ffb62e', { metal: .85, ro: .22, borda: .6, brilho: .2 }),
    cor: cores.map(c => mat(c, { ro: .3, borda: .9, veludo: '#3a2a5a' })), corOn: cores.map(c => mat(c, { ro: .3, borda: .9, brilho: .6 })), confete: [...cores, OURO].map(c => mat(c, { ro: .3, brilho: .35, sombra: false })),
  };
  Object.assign(A, { m });

  // ---------- texturas do palco e do fundo ----------
  const P0 = C.palco;
  const tx = {
    fundo: pintura(1024, 1024, C.fundo), chao: pintura(1024, 1024, C.chao, { ro: .45 }),
    tampo: textura(1024, 1024, (x, w) => { const c = w / 2; const q = x.createRadialGradient(c, c, 0, c, c, c); q.addColorStop(0, P0.meio); q.addColorStop(1, P0.fora); x.fillStyle = q; x.fillRect(0, 0, w, w); P0.pinta?.(x, w); for (const [r, l, cor] of [[.97, 16, P0.aros[0]], [.87, 7, P0.aros[1]], [.3, 8, OURO]]) { x.strokeStyle = cor; x.lineWidth = l; x.beginPath(); x.arc(c, c, c * r, 0, TAU); x.stroke(); } for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; estrelaT(x, c + cos(a) * c * .92, c + sin(a) * c * .92, 20, cores[i % 4]); } estrelaT(x, c, c, 110, OURO); }),
    borda: textura(2048, 64, (x, w, h) => { x.fillStyle = P0.borda[0]; x.fillRect(0, 0, w, h); x.fillStyle = P0.borda[1]; for (let i = 0; i < 40; i++) { const X = i * w / 40; x.beginPath(); x.moveTo(X, h); x.lineTo(X + 26, 0); x.lineTo(X + 50, 0); x.lineTo(X + 24, h); x.fill(); } }, true),
    halo: cores.map(c => textura(128, 128, (x, w) => { const q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#ffffffff'); q.addColorStop(.25, c + 'dd'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, w, w); })),
  };
  const painel = textura(2048, 128, null, true);
  Object.assign(m, { tampo: mat('#ffffff', { tex: tx.tampo, ro: .12, espelho: 1, alfa: .84, borda: 0, sombra: false }), borda: mat('#ffffff', { tex: tx.borda, ro: .3 }), painel: mat('#000000', { tex: painel, ro: .3 }), halo: tx.halo.map(q => chapado(q, { corte: 1 })) });

  // ---------- malhas ----------
  const R = .42, cab = {
    cabeca: K.esferaDe(72, 48, (f, e) => R * (1 - .07 * max(0, -e) * (abs(f) < 1.6 ? 1 : .6))),
    cabelo: superficie(140, 70, (u, v) => { const f = (u - .5) * TAU, e = PI / 2 - v * PI * .8, q = abs(f), topo = .5 - .14 * sm((f + .2) / 1.2) - .06 * q, dentro = Math.max(q / 1.02, e > -.15 ? (e + .15) / (topo + .15) : 0), k = sm((dentro - .97) / .09), r = R * (.88 + (1.11 + .015 * sin(f * 30) + .02 * sin(f * 7) - .88) * k); return [r * cos(e) * sin(f), r * sin(e) + .015 * k, r * cos(e) * cos(f) - .02]; }),
    bone: superficie(64, 20, (u, v) => { const a = u * TAU, e = v * PI / 2; return [.485 * sin(e) * sin(a), .4 * cos(e), .485 * sin(e) * cos(a)]; }),
    aba: extrusao(cantos([[-.25, 0], [.25, 0], [.19, .28], [-.19, .28]], .12, 8), .045, .016), espeto: superficie(14, 8, (u, v) => { const a = u * TAU, r = .09 * v ** .8; return [r * cos(a), .3 * (1 - v), r * sin(a)]; }),
    jaqueta: torno([[0, .52], [.07, .51], [.16, .47], [.245, .4], [.25, .3], [.22, .2], [.205, .12], [.215, .07], [0, .06]], 36), barriga: torno([[.13, .1], [.135, .02], [.155, -.05], [0, -.07]], 30), cos: torno([[0, .07], [.17, .06], [.19, -.02], [.17, -.1], [0, -.11]], 30),
    boca: torno([[.07, 0], [.085, -.14], [.13, -.3], [.19, -.42], [.17, -.43]], 28),
    palco: torno([[1.4, -.02], [1.425, -.035], [1.43, -.06], [1.43, -.29], [1.425, -.315], [1.4, -.33], [0, -.33]], 96), disco: superficie(96, 3, (u, v) => [1.4 * v * sin(u * TAU), 0, 1.4 * v * cos(u * TAU)], (u, v, q) => [.5 + q[0] / 2.8, .5 + q[2] / 2.8]), fita: torno([[1.436, -.065], [1.436, -.285]], 96),
    chao: superficie(1, 1, (u, v) => [(u - .5) * 11, 0, -5.4 + v * 9.6]),
  };

  // ---------- o dançarino ----------
  const fs = [-.045, -.016, .014, .042];
  function cabelos(t, C0, dx, dy) {
    const tipo = R0.penteado, bola = (p, r, mm = m.cabelo, e = [1, 1, 1]) => poe(G.bola, mul(C0, T(...p), S(r * e[0], r * e[1], r * e[2])), mm);
    if (tipo === 'afro') {   // nuvem de cachos em volta, sem cobrir o rosto
      for (let i = 0; i < 150; i++) { const y = 1 - 2 * (i + .5) / 150, q = Math.sqrt(1 - y * y), a = i * 2.39996, x = q * sin(a), z = q * cos(a); if (z > .25 && y < .62) continue; if (y < -.35) continue; bola([x * .56, y * .5 + .08, z * .5 - .06], .15, i % 9 ? m.cabelo : m.mecha); }
      return;
    }
    poe(cab.cabeca, mul(C0, T(0, 0, 0), S(.5)), m.cabelo); poe(cab.cabelo, C0, m.cabelo);
    if (tipo === 'juba') {   // volumoso e armado, caindo nos ombros
      for (let i = 0; i < 46; i++) { const l = i % 2 ? 1 : -1, u = (i >> 1) / 22, a = 1.25 + 1.7 * hash(i, 5), y = .34 - .72 * u; bola([l * sin(a) * (.45 + .09 * hash(i, 6)) - dx * .2 * u, y - dy * .3 * u, cos(a) * .42 - .04], .14 + .03 * hash(i, 7), i % 7 === 3 ? m.mecha : m.cabelo); }
      for (let i = 0; i < 9; i++) bola([(i - 4) * .09, .42 - .012 * (i - 4) ** 2, .12], .14, i % 4 === 1 ? m.mecha : m.cabelo);
    } else if (tipo === 'longo') {
      for (const l of [-1, 1]) for (let k = 0; k < 9; k++) { const u = k / 8; bola([l * (.43 + .05 * sin(u * 4)) - dx * u * u * .8, -.02 - .5 * u - dy * .4 * u, .04 - .2 * u], .13 - .04 * u, m.cabelo, [.8, 1.25, 1]); }
      for (let k = 0; k < 9; k++) bola([(k - 4) * .1 - dx * .5, -.2 - .018 * (4 - abs(k - 4)) * 3, -.34], .15, m.cabelo, [1, 1.9, .8]);
    } else if (tipo === 'coques') {
      for (const l of [-1, 1]) { bola([l * .34, .4, -.05], .18); poe(G.rosca, mul(C0, T(l * .3, .34, -.04), RZ(-l * .6), RX(PI / 2), S(.13, .13, .6)), m.mecha); }
    } else if (tipo === 'chiquinhas') {
      for (const l of [-1, 1]) { for (let k = 0; k < 7; k++) { const u = k / 6; bola([l * (.46 + .17 * sin(u * 2.4)) - dx * u * u, .2 - .62 * u * u - dy * .6 * u, -.1], .13 * sin(PI * (.2 + .72 * u)) + .025, k > 4 ? m.mecha : m.cabelo); } poe(G.rosca, mul(C0, T(l * .45, .2, -.1), RY(PI / 2), S(.11, .11, .7)), m.acess); }
    } else if (tipo === 'espetado') {
      for (let i = 0; i < 24; i++) { const a = i * 2.39996, r = .42 * Math.sqrt((i + .5) / 24), x = r * sin(a), z = r * cos(a) - .08; poe(cab.espeto, mul(C0, T(x, .4 - r * r * .7, z), RZ(-x * 1.7), RX(z * 1.6), S(1, 1 + .4 * hash(i, 8), 1)), i % 3 ? m.cabelo : m.mecha); }
    } else if (tipo === 'curto') {
      for (let i = 0; i < 9; i++) bola([(i - 4) * .08 - .03, .37 - .006 * (i - 3) ** 2, .22 - .01 * abs(i - 4)], .11, i % 4 === 2 ? m.mecha : m.cabelo, [1, .75, 1]);
    } else {                 // rabo de cavalo
      for (let k = 0; k < 9; k++) { const u = k / 8; bola([.3 + .3 * sin(u * 1.9) - dx * 1.1 * u * u, .12 + .16 * sin(u * 2.4) - .62 * u * u - dy * .7 * u, -.33 - .14 * sin(u * 3)], .14 * sin(PI * (.18 + .76 * u)) + .025, k > 5 ? m.mecha : m.cabelo, [1, 1.12, 1]); }
    }
  }
  function chapeus(C0) {
    const c = R0.chapeu;
    if (c === 'faixa') { poe(G.rosca, mul(C0, T(0, .2, -.02), RX(PI / 2 - .16), S(.45, .45, .9)), m.chapeu); poe(G.estrela, mul(C0, T(0, .27, .44), RX(-.3), S(.07, .07, .05)), m.ouro); }
    else if (c === 'gorro') { const M = mul(C0, T(0, .19, -.05), RX(-.3)); poe(cab.bone, mul(M, S(1.04, 1.2, 1.04)), m.chapeu); poe(G.rosca, mul(M, RX(PI / 2), S(.5, .5, 1)), m.detalhe); }
    else if (c === 'viseira') { poe(G.rosca, mul(C0, T(0, .21, -.02), RX(PI / 2 - .12), S(.475, .475, .6)), m.chapeu); poe(cab.aba, mul(C0, T(0, .22, .41), RX(PI / 2 + .1), S(1.25, 1.1, 1)), m.acess); }
    else if (c === 'vaqueiro' || c === 'palheta') { const v = c === 'vaqueiro', M = mul(C0, T(0, .3, -.04), RX(-.14), RZ(v ? .04 : -.1)); poe(me.disco, mul(M, S(v ? .7 : .6, .24, v ? .6 : .54)), m.chapeu); poe(cab.bone, mul(M, S(v ? .84 : .88, v ? .95 : .7, v ? .84 : .88)), m.chapeu); poe(G.rosca, mul(M, T(0, .07, 0), RX(PI / 2), S(.415, .415, .5)), m.detalhe); if (v) poe(G.estrela, mul(M, T(0, .1, .41), S(.07, .07, .05)), m.ouro); }
    else if (c === 'bone') { const M = mul(C0, T(0, .17, -.03), RX(-.2), RZ(.07)); poe(cab.bone, M, m.chapeu); poe(G.rosca, mul(M, RX(PI / 2), S(.482, .482, .42)), m.detalhe); poe(cab.aba, mul(M, T(0, .02, -.44), RX(-PI / 2 - .12)), m.detalhe); poe(G.estrela, mul(M, T(0, .15, .462), RX(-.42), S(.09, .09, .05)), m.ouro); }
  }
  function dancarino(t, P, giro, cara) {
    const J = K.esqueleto(P, { raiz: RY(giro) }), P1 = K.pose(max(0, t - .09)), dx = clamp(.5 + (P[0] - P1[0]) * 1.6) - .5, dy = P[24] - P1[24];
    for (let i = 0; i < 2; i++) {
      const l = i ? 1 : -1, [h, jo, pe] = J.pernas[i], O1 = osso(h, jo), O2 = osso(jo, pe), L = R0.calcaLarga || 1.25;
      poe(G.coxa, mul(O1, S(L, 1, L)), m.calca); if (R0.short) { poe(G.canela, mul(O2, S(1, 1, 1)), m.pele); poe(G.rosca, mul(O2, T(0, -.34, 0), RX(PI / 2), S(.075, .075, .9)), m.detalhe); } else if (R0.boca) { poe(G.canela, mul(O2, S(1.1, .95, 1.1)), m.calca); poe(cab.boca, mul(O2, T(0, -.02, 0)), m.calca); } else poe(G.canela, mul(O2, S(L * 1.2, .95, L * 1.2)), m.calca);
      if (R0.rasgo) poe(G.bola, mul(O1, T(0, -.4, .09 * L), S(.06, .03, .03)), m.pele);
      const ar = P[24] > .05 ? .55 : max(0, pe[1] - .1) * 3, F = mul(T(...pe), RY(giro + l * .35), RX(ar)), alto = R0.plataforma ? 1.9 : 1;
      poe(G.bola, mul(F, T(0, -.015, .06), S(.115, .1, .19)), m.tenis); poe(G.bola, mul(F, T(0, -.085, .065), S(.13, .045 * alto, .21)), m.sola); poe(G.bola, mul(F, T(0, .03, -.03), S(.098, .09, .09)), R0.bota ? m.tenis : m.sola); if (R0.bota) poe(G.cilindro, mul(F, T(0, .1, -.01), S(.095, .16, .095)), m.tenis);
      for (let k = 0; k < 3; k++) poe(G.bola, mul(F, T(0, .073 - .016 * k, .06 + .045 * k), S(.065, .013, .016)), m.acess);
    }
    const Q = mul(J.quadril, RZ(dx * .8)); poe(cab.cos, mul(Q, S(1, 1, .86)), m.calca); poe(G.rosca, mul(Q, T(0, .045, 0), RX(PI / 2), S(.172, .148, .32)), m.preto); poe(G.estrela, mul(Q, T(0, .04, .165), S(.05)), m.ouro);
    const B = J.tronco, sh = S(1, 1, .82); poe(cab.barriga, mul(B, sh), R0.umbigo ? m.pele : m.camisa); poe(cab.jaqueta, mul(B, sh), m.jaqueta); poe(G.rosca, mul(B, T(0, .085, 0), RX(PI / 2), S(.208, .172, .45)), m.detalhe);
    if (!R0.fechada) { poe(G.bola, mul(B, T(0, .31, .15), S(.095, .17, .07)), m.camisa); poe(G.estrela, mul(B, T(0, .3, .225), S(.055, .055, .03)), m.sola); for (const l of [-1, 1]) poe(G.cilindro, mul(B, T(l * .1, .3, .187), RZ(l * .12), S(.012, .34, .012)), m.cromo); }
    else { for (let k = 0; k < 3; k++) poe(G.bolinha, mul(B, T(0, .2 + .09 * k, .208), S(.018)), m.acess); poe(G.estrela, mul(B, T(.11, .34, .19), RY(.45), S(.05, .05, .03)), m.ouro); }
    if (R0.gola) for (const l of [-1, 1]) poe(cab.aba, mul(B, T(l * .07, .5, .15), RZ(l * .9), RX(.35), S(.6, -.7, 1)), m.camisa);
    poe(G.cilindro, mul(B, T(0, .52, 0), S(.064, .12, .064)), m.pele);
    if (R0.colar) { poe(G.rosca, mul(B, T(0, .46, .07), RX(PI / 2 - .5), S(.14, .14, .25)), m.ouro); poe(G.estrela, mul(B, T(0, .36, .22), S(.055, .055, .04)), m.ouro); }
    if (R0.gravata) { poe(G.ouros, mul(B, T(0, .34, .228), S(.05, .15, .02)), m.acess); poe(G.bolinha, mul(B, T(0, .47, .2), S(.033)), m.acess); }
    if (R0.fone) { poe(G.rosca, mul(B, T(0, .5, -.01), RX(PI / 2 + .22), S(.15, .14, .42)), m.preto); for (const l of [-1, 1]) { const F = mul(B, T(l * .15, .47, .1), RY(l * .5), RZ(l * .25)); poe(G.cilindro, mul(F, RZ(PI / 2), S(.082, .07, .082)), m.acess); poe(G.cilindro, mul(F, T(l * .045, 0, 0), RZ(PI / 2), S(.05, .03, .05)), m.preto); } }
    J.bracos.forEach(([o, c, p], i) => {
      const l = i ? 1 : -1, curta = R0.manga === 'curta', sem = R0.manga === 'sem'; poe(G.bola, mul(T(...o), S(.088)), sem ? m.pele : m.jaqueta); poe(G.braco, mul(osso(o, c), S(curta || sem ? 1 : 1.3, 1, curta || sem ? 1 : 1.3)), sem || curta ? m.pele : m.jaqueta); if (curta) poe(G.braco, mul(osso(o, c), S(1.3, .55, 1.3)), m.jaqueta);
      poe(G.antebraco, mul(osso(c, p), curta || sem ? S(1) : S(1.25, .8, 1.25)), curta || sem ? m.pele : m.jaqueta); poe(G.rosca, mul(osso(c, p), T(0, -.22, 0), RX(PI / 2), S(.066, .066, .5)), m.detalhe);
      const Mo = osso(p, add(p, K.sub(p, c)), [0, 0, 1]), luva = R0.luvas ? m.detalhe : m.pele; poe(G.bola, mul(Mo, T(0, -.05, 0), S(.064, .07, .04)), luva); fs.forEach((x, k) => poe(G.dedo, mul(Mo, T(x, -.098 + abs(k - 1.5) * .006, 0), RZ(x * 5)), m.pele)); poe(G.dedo, mul(Mo, T(-l * .045, -.05, .015), RZ(-l)), m.pele);
    });
    const C0 = mul(J.cabeca, T(0, .3, 0)); poe(cab.cabeca, C0, FT[cara]); cabelos(t, C0, dx, dy); chapeus(C0);
    for (const l of [-1, 1]) { if (R0.penteado !== 'juba' && R0.penteado !== 'longo' && R0.penteado !== 'afro') { poe(G.bola, mul(C0, T(l * .42, -.02, .02), S(.05, .085, .06)), m.pele); poe(G.rosca, mul(C0, T(l * .455 - dx * .05, -.16, .03), RY(PI / 2), S(.06, .06, .14)), m.ouro); }
      if (R0.oculos) poe(G.rosca, mul(C0, T(l * .135, -.035, .435), RY(l * .24), S(.115, .1, .16)), m.acess); }
    if (R0.oculos) poe(G.cilindro, mul(C0, T(0, -.02, .462), RZ(PI / 2), S(.012, .07, .012)), m.acess);
  }

  // mascote de cada seta: o preset desenha o corpo; o rosto, braços, pernas e o pulo são daqui
  function mascote(k, x, y, z, s, t, col, go, n) {
    const e = min(col.e, go), h = e < .5 ? .55 * 4 * (e / .5) * (1 - e / .5) : 0, f = K.fase(t), b = abs(sin(f * PI)), am = e < .5 ? 0 : .09 * (1 - b), gi = go < .5 ? TAU * sm(go / .5) : 0, on = col.e < .35 || col.segura || go < .5;
    const B = mul(T(x, y + h * s, z), RY(gi - x * .14), RZ(.12 * sin(f * PI + n)), S(s * (1 + am * .6), s * (1 - am), s * (1 + am * .6))), M = mul(B, T(0, .56, 0)), corpo = on ? m.corOn[k] : m.cor[k];
    const q = C.mascote({ k, M, corpo, on, t, go }) || {};
    rosto(mul(M, T(0, q.y ?? .12, q.z ?? .24)), q.s ?? .82, { pisca: on ? 0 : piscar(t, n), canto: on ? 1 : .25 + .3 * b, dist: .22, olha: x > 0 ? -1 : 1 });
    poe(me.disco, mul(M, T(0, -.24, (q.z ?? .24) + .04), RX(PI / 2), S(.11, .12, .11)), m.preto); poe(G.seta, mul(M, T(0, -.24, (q.z ?? .24) + .065), RZ([PI / 2, PI, 0, -PI / 2][k]), S(.14)), m.camisaS);
    const lx = q.lx ?? .48;
    for (const l of [-1, 1]) { const a = l * (on ? 2.5 : 1 + .5 * sin(f * PI * 2 + l)), O = ap(B, [l * lx, .56, .04]), Qm = ap(B, [l * lx + sin(a) * .26, .56 - cos(a) * .26, .12]); poe(G.bracinho, mul(osso(O, Qm), S(s * .85)), m.preto); poe(G.bola, mul(T(...Qm), S(.08 * s)), m.camisaS); poe(G.perninha, mul(B, T(l * .2, .22, 0), S(1, 1.2, 1)), m.preto); poe(G.bola, mul(B, T(l * .22, .05, .07), S(.12, .07, .16)), m.tenis); }
  }
  m.camisaS = mat('#ffffff', { ro: .35, borda: .5 });
  // ---------- padrão cheio: o que muda a composição de um preset para outro (C.cheio) ----------
  // formacao: arco | escada | alto | diagonal | larga; pedestal: disco | cubos | caixa | neon; varal: bandeiras | lanternas | baloes | estrelas | discos; publico: 0 a 24 pessoas
  const Q = { formacao: 'arco', pedestal: 'disco', varal: 'estrelas', publico: 16, ...C.cheio };
  const LUGAR = { arco: [[-1.96, -1.2, 1.1], [-1.25, -1.75, .7], [1.25, -1.75, .7], [1.96, -1.2, 1.1]], escada: [[-2, -1, .5], [-1.4, -1.9, 1.5], [1.4, -1.9, 1.5], [2, -1, .5]], alto: [[-1.6, -2, 1.9], [-2, -1, .6], [2, -1, .6], [1.6, -2, 1.9]],
    diagonal: [[-1.98, -1.05, .4], [-1.3, -1.8, .9], [1.3, -1.8, 1.35], [1.98, -1.05, 1.7]], larga: [[-2.05, -.8, .8], [-1.62, -1.9, 1.3], [1.62, -1.9, .8], [2.05, -.8, 1.3]] }[Q.formacao];
  const vivo = [...cores, OURO].map(c => mat(c, { ro: .35, borda: .8, brilho: .12 })), aceso = [...cores, OURO].map(c => mat(c, { ro: .25, brilho: 1, sombra: false })), peles = ['#f2c29b', '#8a5636', '#c98a5c', '#5e3a26'].map(c => mat(c, { ro: .5, borda: .4 })), cabelos3 = ['#22141c', '#e8b84a', '#7a2f1c', '#d05aa8'].map(c => mat(c, { ro: .5, borda: .9 }));
  const anosOuro = t => { let n = 0; for (const o of D.dourados || []) if (o <= t) n++; return n; };
  function pedestal(x, z, h, k, t) {
    const f = floor(K.fase(t)), y0 = -.36;
    if (Q.pedestal === 'cubos') { const n = max(1, Math.round(h / .42)); for (let i = 0; i < n; i++) cubo(x + .03 * (i % 2 ? 1 : -1), y0 + h * (i + .5) / n, z, .56, h / n - .03, .5, (i + f + k) % 4 ? vivo[(i + k) % 5] : aceso[(i + k) % 5], mul(T(0))); }
    else if (Q.pedestal === 'caixa') { cubo(x, y0 + h / 2, z, .64, h, .5, m.preto); const n = max(1, floor(h / .5)), b = pulso(t, D.beats, 7); for (let i = 0; i < n; i++) { const y = y0 + h * (i + .5) / n; poe(me.disco, mul(T(x, y, z + .25), RX(PI / 2), S(.2 + .03 * b, .2, .2 + .03 * b)), vivo[(k + i) % 4]); poe(G.rosca, mul(T(x, y, z + .27), S(.21, .21, .3)), m.cromo); poe(G.bola, mul(T(x, y, z + .27), S(.08, .08, .05)), m.preto); } }
    else if (Q.pedestal === 'neon') { poe(G.cilindro, mul(T(x, y0 + h / 2, z), S(.24, h, .24)), m.preto); for (let i = 0; i < 4; i++) poe(G.rosca, mul(T(x, y0 + h * (i + .7) / 4, z), RX(PI / 2), S(.27, .27, .3)), (i + f) % 4 === 0 ? aceso[4] : aceso[k]); poe(me.disco, mul(T(x, y0 + h, z), S(.36, .2, .36)), vivo[k]); }
    else return false;
    return true;
  }
  function fa(n, x, y, z, s, f, go) {   // pessoa do público
    const up = go < 1 || sin(f * PI + n) > 0, p = (go < .8 ? .35 * sin(go / .8 * PI) : 0) + .1 * abs(sin(f * PI + n * .5)), M = mul(T(x, y + p, z), RZ(.08 * sin(f * PI + n)), S(s)), r = vivo[n % 5], pele = peles[(n * 7) % 4];
    poe(G.bola, mul(M, T(0, .32, 0), S(.2, .3, .15)), r); poe(G.bola, mul(M, T(0, .74, 0), S(.18)), pele); poe(G.bola, mul(M, T(0, .8, -.04), S(.2, n % 3 ? .16 : .24, .19)), cabelos3[(n * 5) % 4]);
    for (const l of [-1, 1]) poe(G.bola, mul(M, T(l * .065, .74, .165), S(.03, .04, .02)), m.preto);
    for (const l of [-1, 1]) { const O = ap(M, [l * .17, .5, 0]), P = ap(M, up ? [l * .3, .95 + .07 * sin(f * PI * 2 + n), .06] : [l * .36, .32, .12]); poe(G.bracinho, mul(osso(O, P), S(s * 1.2)), pele); if (n % 2 && l > 0 && up) poe(G.cilindro, mul(T(...P), T(0, .12 * s, 0), S(.03 * s, .3 * s, .03 * s)), aceso[(n + floor(f)) % 5]); }
  }
  function cheio(t, f, go) {
    // público em duas fileiras, dos dois lados e atrás dos mascotes
    for (let n = 0; n < Q.publico; n++) { const l = n % 2 ? 1 : -1, i = n >> 1, fila = i % 2; fa(n, l * (.62 + (i >> 1) * .52 + fila * .26 + .08 * hash(n, 61)), -.36 + .34 * fila, -2.75 - .55 * fila, .8 + .1 * hash(n, 62), f, go); }
    // varais pendurados nas laterais, balançando
    for (const l of [-1, 1]) for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) {
      const u = i / 5, x = l * (3.1 - 1.75 * u), y = 5.9 - j * .95 - .5 * sin(u * PI) + .05 * sin(t * 2 + i + j), z = -2.6 - j * .5, n = i + j * 2, on = (n + floor(f * 2)) % 3 === 0, B = mul(T(x, y, z), RZ(.18 * sin(t * 1.8 + n)));
      if (Q.varal === 'bandeiras') poe(G.ouros, mul(B, T(0, -.14, 0), S(.14, .2, .03)), vivo[n % 5]);
      else if (Q.varal === 'lanternas') { poe(G.bola, mul(B, T(0, -.18, 0), S(.15, .19, .15)), on ? aceso[n % 5] : vivo[n % 5]); for (const yy of [-.02, -.35]) poe(me.disco, mul(B, T(0, yy, 0), S(.07, .2, .07)), m.ouro); }
      else if (Q.varal === 'baloes') { const S1 = 1 + .06 * pulso(t, D.beats, 6); poe(G.bola, mul(B, T(0, -.1, 0), S(.2 * S1, .25 * S1, .2 * S1)), vivo[n % 5]); poe(G.ouros, mul(B, T(0, -.38, 0), S(.04)), vivo[n % 5]); }
      else if (Q.varal === 'discos') { poe(me.disco, mul(B, T(0, -.18, 0), RX(PI / 2), RY(t + n), S(.19, .15, .19)), m.preto); poe(me.disco, mul(B, T(0, -.18, .02), RX(PI / 2), S(.08, .16, .08)), on ? aceso[n % 5] : vivo[n % 5]); }
      else poe(G.estrela, mul(B, T(0, -.16, 0), RY(t * .9 + n), S(.17)), on ? aceso[n % 5] : vivo[n % 5]);
      if (i < 5) { const v = (i + 1) / 5, A2 = [l * (3.1 - 1.75 * v), 5.9 - j * .95 - .5 * sin(v * PI), z]; poe(G.bracinho, mul(osso([x, y, z], A2), S(.18, Math.hypot(A2[0] - x, A2[1] - y) / .26, .18)), m.preto); }
    }
  }
  function apoio(x, z, altura, k, t) {   // pedestal embaixo de cada mascote
    pedestal(x, z, altura, k, t) || (C.apoio ? C.apoio(x, z, altura) : (poe(me.disco, mul(T(x, -.36 + altura / 2, z), S(.34, altura / .22, .34)), m.preto), poe(G.rosca, mul(T(x, -.36 + altura, z), RX(PI / 2), S(.34, .34, .35)), m.detalhe)));
    return -.36 + altura;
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
    const L = C.luz; cena.ceu = L.ceu; cena.chao = L.chao; cena.nevoa = [.02, .008, .05]; cena.nevD = .018;
    const cv = c => Math.exp(-colunas[c].e * 6) + (colunas[c].segura ? .8 : 0); let forte = 0, cor = OURO; colunas.forEach((_, c) => { if (cv(c) > forte) { forte = cv(c); cor = cores[c]; } });
    const nO = anosOuro(t), LZ = nO ? [cores[nO % 4], cores[(nO + 2) % 4], [L.atras, ...cores][nO % 5]] : [L.esq, L.dir, L.atras];   // o clima da luz muda a cada dourado
    cena.luzes = [{ p: [-3.2, 3.4, 1.4], cor: LZ[0], f: 1.9 + 1.3 * bat, q: .3 }, { p: [3.2, 3.2, 1.2], cor: LZ[1], f: 2 + 1.3 * bat, q: .3 }, { p: [0, 2.8, -3], cor: LZ[2], f: 2.4 + 1.6 * bat, q: .3 }, { p: [0, .5, 2.2], cor: go < .5 ? OURO : cor, f: 1.6 * min(1, forte) + 2.6 * ouro, q: .5 }, { p: [0, 6.5, -4], cor: L.alto, f: 3 + 5 * ouro, q: .12 }];
    const est2 = { ...est, f, ouro };
    poe(G.plano, mul(T(0, 4.6, -9.5), S(13, 13, 1)), tx.fundo); poe(cab.chao, T(0, -.36, 0), tx.chao);
    C.cenario(est2);
    cheio(t, f, go);
    LUGAR.forEach(([x, z, h], k) => mascote(k, x * .985, apoio(x, z, h, k, t), z + .05, z < -1.5 ? .76 : .7, t, colunas[k], go, k));
    // dois amigos na batida e dois objetos com carinha na frente
    const palma = abs(sin(f * PI)), sal = go < .55 ? .55 * 4 * (go / .55) * (1 - go / .55) : 0, com = { amassa: .07 * (1 - palma), salto: sal };
    const [a1, a2] = C.amigos;
    const c1 = bicho(mul(T(-1.72, -.36, .45), RY(.38), S(.84)), a1.pele, { ...com, pisca: piscar(t, 7), bracos: go < .7 ? 1 : .32 + .4 * palma, abana: sin(f * PI * 2), inclina: .11 * sin(f * PI), cabeca: .13 * sin(f * PI + .5), orelha: palma, canto: go < .7 ? 1 : .2 + .4 * palma, nod: .1 * palma, fase: t * 3 });
    const c2 = bicho(mul(T(1.72, -.36, .45), RY(-.38), S(.86)), a2.pele, { ...com, pisca: piscar(t, 9), bracos: go < .7 ? 1 : .5 + .45 * sin(f * PI), abana: cos(f * PI), inclina: -.11 * sin(f * PI), cabeca: -.14 * sin(f * PI + .5), orelha: 1 - palma, canto: go < .7 ? 1 : .15 + .35 * palma, fase: t * 3 });
    a1.enfeite?.(c1.cabeca, c1.corpo); a2.enfeite?.(c2.cabeca, c2.corpo);
    [-1, 1].forEach((l, n) => { const q = (f + n * .5) % 1, pop = go < .7 ? .55 * 4 * (go / .7) * (1 - go / .7) : .16 * max(0, sin(q * PI)) * (floor(f) % 2), B = mul(T(l * 1.3, -.36 + pop * .5, 1.45), RZ(.08 * sin(f * PI + n * 2)), S(.55)); const r = C.frente({ M: B, n, t, go, f, pop }) || {}; rosto(mul(B, T(0, r.y ?? .43, r.z ?? .33)), r.s ?? .78, { pisca: piscar(t, n + 4), canto: go < .7 ? 1 : .3, dist: .24 }); });
    // palco: quatro setas que acendem sob o passo certo
    poe(cab.disco, T(0, 0, 0), m.tampo); poe(cab.palco, T(0, 0, 0), m.borda); pintaPainel(est); poe(cab.fita, T(0), m.painel, { desl: [0, 0] }); poe(G.rosca, mul(T(0, -.02, 0), RX(PI / 2), S(1.41, 1.41, .4)), m.cromo, { reflete: 0 }); poe(G.rosca, mul(T(0, -.32, 0), RX(PI / 2), S(1.43, 1.43, .4)), m.corOn[floor(f) % 4], { reflete: 0 });
    [[-.72, .1], [0, .74], [0, -.66], [.72, .1]].forEach(([x, z], c) => { const v = min(1, cv(c)); poe(G.seta, mul(T(x, .012, z), RX(-PI / 2), RZ([PI / 2, PI, 0, -PI / 2][c]), S(.4, .4, .06)), { ...m.cor[c], brilho: .2 + 1.5 * v, sombra: false }); if (v > .04) poe(G.plano, mul(T(x, .03, z), RX(-PI / 2), S(1.2 + .5 * (1 - v))), m.halo[c], { alfa: .9 * v }); });
    // protagonista
    const P = K.pose(t, fim), gi = est.capa ? 0 : K.giroOuro(t), k = (t + 1) % 3.1, u = est.passo; let cara = 'normal'; if (est.capa) cara = 'pisca'; else if (fim) cara = floor(f / 2) % 2 ? 'sorri' : 'pisca'; else if (go > .3 && go < 1) cara = 'pisca'; else if (k < .05 || (k > .1 && k < .15)) cara = 'meio'; else if (k <= .1) cara = 'fecha'; else if (u && t - u.t < .4) cara = u.pose === 0 ? 'esq' : u.pose === 3 ? 'dir' : 'sorri';
    if (est.capa) { const q = [0, .02, 0, 0, 0, 0, 0, .08, 0, -.05, -2.2, .1, -2.5, .1, 1.1, .4, 2.5, .6, -.5, .05, 0, .5, .05, 0, .3]; dancarino(t, q, 0, cara); } else dancarino(t, P, gi, cara);
    // coisas voando; no dourado, chuva de confete
    for (let n = 0; n < 12; n++) { const z = -3.6 + 1.4 * hash(n, 21), q = (hash(n, 22) + t * (.04 + .03 * hash(n, 23))) % 1, x = (hash(n, 24) - .5) * 5, M = mul(T(x + .3 * sin(t * .9 + n), q * 8.4, z), RY(sin(t + n)), RZ(.3 * sin(t * 1.3 + n)), S(.15)); C.voa(n, M, m.confete[n % 5]); }
    const chuva = fim ? aF : go; if (chuva < 2.6 || fim) for (let n = 0; n < (fim ? 90 : 46); n++) { let e = chuva - .3 * hash(n, 31); if (fim) e %= 2.6; if (e < 0) continue; const lado = n % 2 ? 1 : -1, x = fim ? (hash(n, 32) - .5) * 5 : lado * (2.3 - e * (.7 + 1.5 * hash(n, 32))), y = fim ? 8 - e * (2.4 + 1.5 * hash(n, 33)) : -.2 + e * (6 + 3.4 * hash(n, 33)) - 4.1 * e * e, z = -1.6 + 2.8 * hash(n, 34); if (y < -.4) continue; const M = mul(T(x, y, z), RY(e * 7 + n), RX(e * 5 + n * 2)); if (n % 4 === 0) poe(G.estrela, mul(M, S(.11)), m.ouro, { sombra: false }); else poe(G.plano, mul(M, S(.09, .16, 1)), m.confete[n % 5]); }
  }

  const icone = C.icone || ((dir, M, a) => { if (dir === 0) poe(G.estrela, M, a); else if (dir === 1) { poe(G.rosca, mul(M, S(.85, .85, 2.6)), a); poe(G.bola, mul(M, S(.34, .34, .25)), a); } else if (dir === 2) poe(raio, M, a); else poe(G.coracao, M, a); });

  return {
    cores, ouro: OURO, fundo: C.topo, titulo: 'COPY THE MOVES', sub: C.sub, elogios: C.elogios, ouroTxt: C.ouroTxt, fimTxt: C.fimTxt,
    cena3d, icone3d: icone, pedaco3d: (n, s, M, a) => n % 4 === 3 ? poe(G.estrela, M, a) : icone(s.ouro ? n % 4 : s.c, mul(M, S(.85)), a),
    luzes(t, bat, go) {   // holofotes e poeira no ar
      const F = C.holofotes || [...cores, '#ffb347', '#ff2fa8'];
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 6; n++) { const l = n % 2 ? 1 : -1, x0 = CX + l * (170 + 40 * (n >> 1)), a = PI / 2 + l * (.22 + .1 * (n >> 1)) + .22 * sin(t * .9 + n * 1.9), L = 900, w = .065, c = F[n % F.length]; const q = g.createRadialGradient(x0, 40, 0, x0, 40, L); q.addColorStop(0, c + 'aa'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.globalAlpha = .08 + .11 * bat; g.beginPath(); g.moveTo(x0 - 6, 40); g.lineTo(x0 + 6, 40); g.lineTo(x0 + cos(a - w) * L, 40 + sin(a - w) * L); g.lineTo(x0 + cos(a + w) * L, 40 + sin(a + w) * L); g.fill(); }
      g.fillStyle = '#cfe0ff'; for (let i = 0; i < 40; i++) { const y = 940 - ((hash(i, 51) * 900 + t * (10 + 22 * hash(i, 52))) % 900), x = hash(i, 53) * W + 14 * sin(t * .8 + i); g.globalAlpha = .45 * abs(sin(t * (1 + hash(i, 54)) + i)); g.beginPath(); g.arc(x, y, .7 + 1.6 * hash(i, 55), 0, TAU); g.fill(); } g.restore(); g.globalAlpha = 1;
    },
  };
};
