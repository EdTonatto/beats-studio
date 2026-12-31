// Arrancada: noite de racha num posto de gasolina de bairro caribenho. A piloto Chispa dança sobre um pneu gigante; quatro bombas de
// combustível com carinha marcam as setas, um coquí canta, um galão pula e dois lowriders sacodem na suspensão. O tanque gigante ao fundo
// enche até cada pulo dourado: aí o semáforo abre, os escapamentos cospem fogo, chovem moedas e a noite muda de cor.
TEMAS_SETAS.arrancada = ({ g, W, H, CX, TAU, hash, pulso, sm, clamp, D, palco3d }) => {
  const K = palco3d(), { mat, poe, mul, T, S, RX, RY, RZ, ap, add, osso, G, superficie, torno, barra, extrusao, cantos, caixa, textura, rosto, cena } = K;
  const { sin, cos, PI, abs, floor, max, min } = Math, cores = ['#9b5cff', '#14b4ff', '#2fe06a', '#ff2f4f'], beat = 60 / D.bpm;
  const OURO = '#ffd23c', NOMES = ['LEFT', 'DOWN', 'UP', 'RIGHT'];

  // ---------- os quatro climas (um por pulo dourado) ----------
  const ATOS = [   // pôr do sol, noite turquesa, nitro verde, fogo
    { ceu: ['#0e1a44', '#56245a', '#e2502a', '#ffb440'], astro: '#ffe58a', morro: '#2a0e26', luz: ['#ff8a2a', '#2ab0ff', '#ffb347'], amb: [.34, .23, .24] },
    { ceu: ['#02081c', '#06254a', '#0a6a80', '#38d0c0'], astro: '#eafcff', morro: '#04182a', luz: ['#10e0d0', '#3a6aff', '#8af0ff'], amb: [.18, .27, .36] },
    { ceu: ['#02120c', '#073a2c', '#168a4a', '#b8f048'], astro: '#f4ffc0', morro: '#05221a', luz: ['#7aff4a', '#10c8a0', '#e8ff6a'], amb: [.2, .32, .22] },
    { ceu: ['#150204', '#5a060c', '#d01c10', '#ff9a18'], astro: '#fff0b0', morro: '#220406', luz: ['#ff2a1a', '#ffb01a', '#ff6a1a'], amb: [.38, .2, .16] },
  ];
  const atoEm = t => { let n = 0; for (const v of D.dourados) if (v <= t) n++; return n % ATOS.length; };
  // o tanque enche entre um pulo dourado e o próximo
  function tanque(t) {
    let a = 0, b = null; for (const v of D.dourados) { if (v <= t) a = v; else { b = v; break; } }
    if (a && t - a < .5) return 1;
    const k = clamp((t - a - (a ? .5 : 0)) / max(.5, (b ?? D.fim) - a - (a ? .5 : 0)));
    return a && t - a < 1 ? 1 + (k - 1) * sm((t - a - .5) / .5) : k;
  }

  // ---------- desenhos 2D para as texturas ----------
  const setaT = (x, cx, cy, s, d) => { x.save(); x.translate(cx, cy); x.rotate([-PI / 2, PI, 0, PI / 2][d]); x.beginPath(); [[0, -.5], [.5, 0], [.2, 0], [.2, .46], [-.2, .46], [-.2, 0], [-.5, 0]].forEach(p => x.lineTo(p[0] * s, p[1] * s)); x.closePath(); x.fill(); x.restore(); };
  const gotaT = (x, cx, cy, r, cor) => { x.fillStyle = cor; x.beginPath(); x.moveTo(cx, cy - r * 1.5); x.bezierCurveTo(cx + r * .4, cy - r * .8, cx + r, cy - r * .5, cx + r, cy + r * .1); x.arc(cx, cy + r * .1, r, 0, PI); x.bezierCurveTo(cx - r, cy - r * .5, cx - r * .4, cy - r * .8, cx, cy - r * 1.5); x.fill(); };
  const letreiro = (x, s, cx, cy, sz, c1, c2, rot = 0) => { x.save(); x.translate(cx, cy); x.rotate(rot); x.font = `italic 900 ${sz}px Poppins, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.strokeStyle = '#140820'; x.lineWidth = sz * .24; x.strokeText(s, 5, 7); x.strokeStyle = '#ffffff'; x.lineWidth = sz * .12; x.strokeText(s, 0, 0); const q = x.createLinearGradient(0, -sz / 2, 0, sz / 2); q.addColorStop(0, c1); q.addColorStop(1, c2); x.fillStyle = q; x.fillText(s, 0, 0); x.restore(); };
  const xadrezT = (x, X, Y, w, h, n, m, a = '#f4f0e8', b = '#141018') => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { x.fillStyle = (i + j) % 2 ? a : b; x.fillRect(X + i * w / n, Y + j * h / m, w / n + .5, h / m + .5); } };

  // céu com o bairro: morros, casinhas coloridas, palmeiras e letreiros. Cobre x de -4.6 a 4.6 e y de -.6 a 10.4.
  const ceuTex = k => textura(1024, 1224, (x, w, h) => {
    const A = ATOS[k], q = x.createLinearGradient(0, 0, 0, h); [0, .42, .66, .84].forEach((p, i) => q.addColorStop(p, A.ceu[i])); x.fillStyle = q; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 220; i++) { x.fillStyle = '#ffffff' + (hash(i, 1) > .7 ? 'dd' : '55'); x.fillRect(hash(i, 2) * w, hash(i, 3) * h * .45, 2 + 2 * hash(i, 4), 2 + 2 * hash(i, 4)); }
    if (k === 3 || k === 0) { x.save(); x.translate(512, 800); x.globalAlpha = .14; x.fillStyle = A.astro; for (let i = 0; i < 24; i++) { x.rotate(TAU / 24); x.beginPath(); x.moveTo(0, 0); x.lineTo(900, -55); x.lineTo(900, 55); x.fill(); } x.restore(); }
    const sx = k === 1 ? 800 : k === 2 ? 220 : 512, sy = k === 1 || k === 2 ? 640 : 800, sr = k === 1 || k === 2 ? 74 : 190;
    const sol = x.createRadialGradient(sx, sy, 10, sx, sy, sr * 1.9); sol.addColorStop(0, A.astro); sol.addColorStop(.5, A.astro); sol.addColorStop(.54, A.astro + '55'); sol.addColorStop(1, A.astro + '00'); x.fillStyle = sol; x.fillRect(sx - 2 * sr, sy - 2 * sr, 4 * sr, 4 * sr);
    // morros com casinhas
    for (const [base, amp, faixa, n] of [[860, 90, 0, 26], [975, 60, 1, 18]]) {
      const alt = X => base - amp * sin(X / w * PI * (faixa ? 3 : 2) + faixa * 2) - 20 * sin(X / 70);
      x.fillStyle = A.morro; x.beginPath(); x.moveTo(0, h); for (let X = 0; X <= w; X += 16) x.lineTo(X, alt(X)); x.lineTo(w, h); x.fill();
      for (let i = 0; i < n; i++) {
        const L = 38 + 26 * hash(i, 7 + faixa) + faixa * 18, X = i * w / n + 8 * hash(i, 9), Y = alt(X) + 6 + 26 * hash(i, 11 + faixa), A2 = L * (.62 + .25 * hash(i, 12));
        const cor = ['#ff6a5a', '#2ac0c8', '#ffc23c', '#ff8ac0', '#6ad06a', '#5a8aff', '#ffffff'][floor(hash(i, 13 + faixa) * 7)];
        x.fillStyle = cor; x.fillRect(X, Y, L, A2); x.fillStyle = '#00000055'; x.fillRect(X, Y, L, A2); x.fillStyle = cor; x.globalAlpha = .55; x.fillRect(X, Y, L, A2); x.globalAlpha = 1;
        x.fillStyle = '#3a1420'; x.beginPath(); x.moveTo(X - 5, Y); x.lineTo(X + L / 2, Y - L * .28); x.lineTo(X + L + 5, Y); x.fill();
        x.fillStyle = hash(i, 14) > .3 ? '#ffe28a' : '#3a2a4a'; for (let j = 0; j < 2; j++) x.fillRect(X + L * (.16 + .46 * j), Y + A2 * .22, L * .22, A2 * .3);
        x.fillStyle = '#2a0e14'; x.fillRect(X + L * .4, Y + A2 * .62, L * .2, A2 * .38);
      }
    }
    x.fillStyle = A.morro; x.fillRect(0, 1060, w, h - 1060);
    // fios com lampadinhas
    for (const y0 of [720, 770]) { x.strokeStyle = '#00000066'; x.lineWidth = 3; x.beginPath(); for (let X = 0; X <= w; X += 16) x.lineTo(X, y0 + 34 * abs(sin(X / 180))); x.stroke(); for (let X = 12; X < w; X += 30) { x.fillStyle = ['#ffe28a', '#ff6a6a', '#6ae0ff'][floor(X / 30) % 3]; x.beginPath(); x.arc(X, y0 + 34 * abs(sin(X / 180)) + 6, 4, 0, TAU); x.fill(); } }
    letreiro(x, 'GAS', 150, 745, 92, '#ffe45c', '#ff5a1f', -.08); letreiro(x, '24/7', 878, 752, 72, '#8affff', '#1668ff', .08);
  });

  // ---------- rosto da Chispa ----------
  const PELE = '#ab6a42';
  function face(x, L, A, { oE = 1, oD = 1, boca = 0, olha = 0 } = {}) {
    const e = L / 2048; x.clearRect(0, 0, L, A); x.fillStyle = PELE; x.fillRect(0, 0, L, A); x.save(); x.translate(L / 2, A / 2 + 46 * e); x.scale(e, e); x.lineCap = x.lineJoin = 'round';
    for (const l of [-1, 1]) { const q = x.createRadialGradient(l * 190, 92, 0, l * 190, 92, 74); q.addColorStop(0, '#e0485888'); q.addColorStop(1, '#e0485800'); x.fillStyle = q; x.fillRect(l * 190 - 80, 10, 160, 160); }
    for (const [l, ab] of [[-1, oE], [1, oD]]) {
      x.save(); x.translate(l * 124, 0); x.scale(l, 1);
      const q0 = x.createRadialGradient(0, -34, 10, 0, -24, 108); q0.addColorStop(0, '#e8901a77'); q0.addColorStop(1, '#e8901a00'); x.fillStyle = q0; x.fillRect(-110, -140, 220, 200);
      if (ab > .12) {
        const h = 84 * ab, olho = () => { x.beginPath(); x.moveTo(-60, 10); x.bezierCurveTo(-48, -h, 42, -h - 6, 64, -10 * ab); x.bezierCurveTo(50, 70 * ab + 12, -42, 72 * ab + 12, -60, 10); };
        olho(); x.fillStyle = '#ffffff'; x.fill(); x.save(); olho(); x.clip();
        const ix = l * olha * 16 - 2, q = x.createLinearGradient(0, -66, 0, 66); q.addColorStop(0, '#1d0a04'); q.addColorStop(.5, '#7a3c10'); q.addColorStop(1, '#f0a832'); x.fillStyle = q; x.beginPath(); x.ellipse(ix, -2, 46, 62, 0, 0, TAU); x.fill(); x.fillStyle = '#120603'; x.beginPath(); x.arc(ix, -2, 22, 0, TAU); x.fill();
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(ix - l * 17, -28, 17, 20, 0, 0, TAU); x.ellipse(ix + l * 19, 22, 8, 9, 0, 0, TAU); x.fill(); x.restore();
        x.strokeStyle = '#170a10'; x.lineWidth = 15; x.beginPath(); x.moveTo(-62, 8); x.bezierCurveTo(-48, -h, 42, -h - 6, 68, -12 * ab); x.lineTo(102, -38 * ab); x.stroke();
        x.lineWidth = 8; for (const [a, b, c, d] of [[44, -52, 64, -84], [62, -36, 92, -60]]) { x.beginPath(); x.moveTo(a, b * ab); x.lineTo(c, d * ab); x.stroke(); }
      } else { x.strokeStyle = '#170a10'; x.lineWidth = 15; x.beginPath(); x.moveTo(-58, 8); x.quadraticCurveTo(0, 44, 66, 0); x.lineTo(96, 4); x.stroke(); }
      x.strokeStyle = '#2a1208'; x.lineWidth = 16; x.beginPath(); x.moveTo(-50, -114); x.quadraticCurveTo(14, -150, 74, -120); x.stroke(); x.restore();
    }
    x.save(); x.translate(178, 96); x.rotate(-.35); x.fillStyle = '#2a1a1acc'; x.fillRect(-30, -9, 60, 8); x.fillRect(-22, 8, 46, 8); x.restore();   // graxa na bochecha
    x.fillStyle = '#7c3f24'; x.beginPath(); x.ellipse(0, 70, 13, 8, 0, 0, TAU); x.fill();
    if (boca < .5) { x.fillStyle = '#b8183c'; x.beginPath(); x.moveTo(-40, 128); x.quadraticCurveTo(-18, 108, 0, 118); x.quadraticCurveTo(18, 108, 42, 122); x.quadraticCurveTo(2, 166, -40, 128); x.fill(); x.strokeStyle = '#5a0618'; x.lineWidth = 6; x.beginPath(); x.moveTo(-42, 128); x.quadraticCurveTo(4, 138, 44, 120); x.stroke(); x.fillStyle = '#ff9ab0'; x.beginPath(); x.ellipse(-6, 142, 11, 4, 0, 0, TAU); x.fill(); }
    else { x.fillStyle = '#5d0a22'; x.beginPath(); x.moveTo(-52, 110); x.quadraticCurveTo(0, 124, 52, 110); x.quadraticCurveTo(36, 182, 0, 182); x.quadraticCurveTo(-36, 182, -52, 110); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-42, 116); x.quadraticCurveTo(0, 128, 42, 116); x.lineTo(34, 133); x.quadraticCurveTo(0, 142, -34, 133); x.fill(); x.fillStyle = '#ff7d95'; x.beginPath(); x.ellipse(0, 167, 22, 11, 0, 0, TAU); x.fill(); x.strokeStyle = '#b8183c'; x.lineWidth = 9; x.beginPath(); x.moveTo(-52, 110); x.quadraticCurveTo(-36, 182, 0, 182); x.quadraticCurveTo(36, 182, 52, 110); x.stroke(); }
    x.restore();
  }
  const FT = Object.fromEntries(Object.entries({ normal: {}, meio: { oE: .5, oD: .5 }, fecha: { oE: 0, oD: 0 }, pisca: { oD: 0, boca: 1 }, sorri: { boca: 1 }, esq: { olha: -1 }, dir: { olha: 1 } }).map(([k, o]) => [k, mat(PELE, { tex: textura(2048, 1024, (x, w, h) => face(x, w, h, o)), ro: .55, pele: .25, borda: .2, reflete: 1 })]));

  // ---------- materiais ----------
  const r1 = { reflete: 1 }, m = {
    pele: mat(PELE, { ro: .48, pele: .4, borda: .4, ...r1 }), cabelo: mat('#22100c', { ro: .28, borda: 1.1, veludo: '#7a3a14', ...r1 }), mecha: mat('#e06a14', { ro: .25, borda: .9, brilho: .06, ...r1 }),
    jaqueta: mat('#e3152e', { ro: .24, borda: .8, ...r1 }), top: mat('#17131c', { ro: .5, borda: .8, ...r1 }), calca: mat('#efe6d4', { ro: .6, borda: .5, ...r1 }), bolso: mat('#cfc2a8', { ro: .65, ...r1 }), tenis: mat('#f7f7fb', { ro: .22, borda: .6, ...r1 }), sola: mat('#e3152e', { ro: .3, brilho: .15, ...r1 }), luvaP: mat('#1b1620', { ro: .35, borda: .8, ...r1 }),
    ouro: mat('#ffb62e', { metal: .85, ro: .22, borda: .6, brilho: .2, ...r1 }), branco: mat('#fff6e8', { ro: .45, borda: .4, ...r1 }), preto: mat('#15121c', { ro: .35, borda: .6 }), pneu: mat('#1c1a22', { ro: .75, borda: .9, veludo: '#2a2a3a' }), cromo: mat('#dfe4f2', { metal: 1, ro: .16 }), ferro: mat('#3a3648', { metal: .6, ro: .38, borda: .8 }),
    lente: mat('#38e0ff', { ro: .06, brilho: .35, borda: 1, ...r1 }), vidro: mat('#173048', { ro: .08, borda: 1, veludo: '#2a6a9a' }), farol: mat('#fff4c0', { brilho: 1.5, sombra: false }),
    lampA: mat('#fff0b8', { brilho: 2, emi: '#ffd873', sombra: false }), lampB: mat('#6a4e22', { brilho: .2, sombra: false }),
    ambarOn: mat('#ffb018', { brilho: 1.7, sombra: false }), ambarOff: mat('#4a2e08', { ro: .2, sombra: false }), verdeOn: mat('#30ff70', { brilho: 1.5, sombra: false }), verdeOff: mat('#0a3a1a', { ro: .2, sombra: false }), vermOn: mat('#ff2a2a', { brilho: 1.5, sombra: false }), vermOff: mat('#3a0808', { ro: .2, sombra: false }),
    bomba: cores.map(c => mat(c, { ro: .24, borda: .9, veludo: '#3a2a5a' })), bombaOn: cores.map(c => mat(c, { ro: .24, borda: .9, brilho: .55 })), confete: [...cores, OURO].map(c => mat(c, { ro: .3, brilho: .35, sombra: false })),
    carro: [mat('#0fb8a8', { metal: .55, ro: .18, borda: .9 }), mat('#ff7a14', { metal: .55, ro: .18, borda: .9 })],
    sapo: mat('#c8a040', { ro: .4, borda: .8, pele: .5 }), sapoB: mat('#fff0c0', { ro: .5 }), sapoM: mat('#8a6418', { ro: .5 }), galao: mat('#ff9a10', { ro: .3, borda: .8 }), galaoE: mat('#c86a00', { ro: .4 }),
    fogo: mat('#ff7a10', { brilho: 1.6, emi: '#ff5a00', sombra: false }), fogoI: mat('#fff070', { brilho: 1.8, sombra: false }),
  };

  // ---------- texturas ----------
  const chapado = (t, o = {}) => mat('#ffffff', { tex: t, ro: .9, borda: 0, pele: 0, sombra: false, ...o });
  const tx = {
    asfalto: textura(1024, 1024, (x, w, h) => { x.fillStyle = '#26222e'; x.fillRect(0, 0, w, h); for (let i = 0; i < 24000; i++) { x.fillStyle = hash(i, 81) > .5 ? '#9a90a822' : '#06040c44'; x.fillRect(hash(i, 82) * w, hash(i, 83) * h, 1 + 3 * hash(i, 84), 2); }
      x.fillStyle = '#ffd23caa'; for (let j = 0; j < h; j += 96) { x.fillRect(508, j, 8, 54); } x.fillStyle = '#f4f0e8aa'; x.fillRect(232, 0, 9, h); x.fillRect(783, 0, 9, h);
      xadrezT(x, 232, 470, 560, 70, 16, 2); x.strokeStyle = '#06040c88'; x.lineWidth = 20; for (const X of [330, 430, 600, 700]) { x.beginPath(); x.moveTo(X, h); x.bezierCurveTo(X + 30, h * .7, X - 40, h * .62, X + 6, h * .48); x.stroke(); } }),
    tampo: textura(1024, 1024, (x, w) => { const c = w / 2, q = x.createRadialGradient(c, c, 0, c, c, c); q.addColorStop(0, '#4a2014'); q.addColorStop(.6, '#22101a'); q.addColorStop(1, '#0c080e'); x.fillStyle = q; x.fillRect(0, 0, w, w);
      for (let i = 0; i < 48; i++) { x.save(); x.translate(c, c); x.rotate(i / 48 * TAU); x.fillStyle = '#ffffff14'; x.fillRect(c * .83, -10, c * .13, 20); x.restore(); }
      for (const [r, l, cor] of [[.97, 14, '#ff7a14'], [.8, 8, '#14c8c0'], [.3, 8, '#ffd23c']]) { x.strokeStyle = cor; x.lineWidth = l; x.beginPath(); x.arc(c, c, c * r, 0, TAU); x.stroke(); }
      for (let i = 0; i < 6; i++) { x.save(); x.translate(c, c); x.rotate(i / 6 * TAU); x.fillStyle = '#c8cede33'; x.beginPath(); x.moveTo(-34, -c * .3); x.lineTo(34, -c * .3); x.lineTo(58, -c * .76); x.lineTo(-58, -c * .76); x.fill(); x.restore(); }
      gotaT(x, c, c + 20, 92, '#ffd23c'); gotaT(x, c, c + 34, 46, '#ff5a14'); }),
    borda: textura(2048, 64, (x, w, h) => { x.fillStyle = '#15121c'; x.fillRect(0, 0, w, h); xadrezT(x, 0, 0, w, 16, 128, 1); xadrezT(x, 0, 48, w, 16, 128, 1, '#141018', '#f4f0e8'); }, true),
    dial: textura(1024, 1024, (x, w) => { const c = w / 2; x.clearRect(0, 0, w, w); const q = x.createRadialGradient(c, c, 0, c, c, c); q.addColorStop(0, '#fffbe8'); q.addColorStop(.8, '#f4e4bc'); q.addColorStop(1, '#c8a870'); x.fillStyle = q; x.beginPath(); x.arc(c, c, c - 6, 0, TAU); x.fill();
      const P = (f, r) => { const a = (.5 - f) * 3.8; return [c - sin(a) * r, c - cos(a) * r]; };
      for (let i = 0; i < 40; i++) { const f = i / 40, col = f > .78 ? '#e3152e' : f < .18 ? '#8a8070' : f > .45 ? '#ffa010' : '#14a898'; x.strokeStyle = col; x.lineWidth = 64; x.beginPath(); x.moveTo(...P(f, c * .76)); x.lineTo(...P(f + .0265, c * .76)); x.stroke(); }
      x.strokeStyle = '#1a1020'; for (let i = 0; i <= 20; i++) { x.lineWidth = i % 5 ? 6 : 14; x.beginPath(); x.moveTo(...P(i / 20, c * (i % 5 ? .66 : .6))); x.lineTo(...P(i / 20, c * .7)); x.stroke(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '900 130px Poppins, sans-serif'; x.fillStyle = '#1a1020'; x.fillText('E', ...P(.02, c * .47)); x.fillStyle = '#e3152e'; x.fillText('F', ...P(.98, c * .47));
      x.fillStyle = '#1a1020'; x.font = 'italic 900 92px Poppins, sans-serif'; x.fillText('FUEL', c, c * 1.5); gotaT(x, c, c * .62, 40, '#e3152e'); }),
    halo: cores.map(c => textura(128, 128, (x, w) => { const q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#ffffffff'); q.addColorStop(.25, c + 'dd'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, w, w); })),
    fumaca: textura(128, 128, (x, w) => { for (let i = 0; i < 9; i++) { const a = 40 + 48 * hash(i, 91), b = 40 + 48 * hash(i, 92), r = 20 + 18 * hash(i, 93), q = x.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, '#f0e8ffaa'); q.addColorStop(1, '#f0e8ff00'); x.fillStyle = q; x.fillRect(0, 0, w, w); } }),
    xadrez: textura(256, 192, (x, w, h) => xadrezT(x, 0, 0, w, h, 8, 6)),
  };
  const painel = textura(2048, 128, null, true);
  Object.assign(m, { ceu: ATOS.map((_, k) => chapado(ceuTex(k))), asfalto: chapado(tx.asfalto, { ro: .4 }), tampo: mat('#22101a', { tex: tx.tampo, ro: .12, espelho: 1, alfa: .84, borda: 0, sombra: false }), borda: mat('#ffffff', { tex: tx.borda, ro: .3 }), painel: mat('#000000', { tex: painel, ro: .3 }), dial: chapado(tx.dial, { corte: 1, ro: .5 }), halo: tx.halo.map(q => chapado(q, { corte: 1 })), fumaca: chapado(tx.fumaca, { corte: 1 }), xadrez: mat('#ffffff', { tex: tx.xadrez, ro: .5, borda: .2 }) });

  // ---------- malhas próprias ----------
  const R = .42, gota = (() => { const p = [[0, 1.05]]; for (let i = 0; i <= 24; i++) { const a = .55 - i / 24 * (PI + 1.1); p.push([.68 * cos(a), -.32 + .68 * sin(a)]); } return p; })();
  const me = {
    cabeca: K.esferaDe(72, 48, (f, e) => R * (1 - .07 * max(0, -e) * (abs(f) < 1.6 ? 1 : .6))),
    cabelo: superficie(140, 70, (u, v) => { const f = (u - .5) * TAU, e = PI / 2 - v * PI * .8, q = abs(f), topo = .54 - .09 * sm(1 - q * 1.6) * 0 - .05 * q + .02 * cos(f * 9), dentro = Math.max(q / 1.02, e > -.15 ? (e + .15) / (topo + .15) : 0), k = sm((dentro - .97) / .09), r = R * (.88 + (1.11 + .014 * sin(f * 34) - .88) * k); return [r * cos(e) * sin(f), r * sin(e) + .015 * k, r * cos(e) * cos(f) - .02]; }),
    gota: extrusao(gota, .46, .14), gotaF: extrusao(gota, .25, .08),
    jaqueta: torno([[0, .52], [.07, .51], [.16, .47], [.245, .4], [.252, .34], [.225, .24], [.215, .2], [0, .19]], 36), top: torno([[.2, .26], [.218, .2], [.2, .14], [0, .13]], 30), barriga: torno([[0, .34], [.19, .3], [.135, .14], [.132, .04], [.155, -.05], [0, -.07]], 30), cos: torno([[0, .07], [.17, .06], [.195, -.02], [.17, -.11], [0, -.12]], 30),
    palco: torno([[1.4, -.02], [1.425, -.035], [1.43, -.06], [1.43, -.29], [1.425, -.315], [1.4, -.33], [0, -.33]], 96), disco: superficie(96, 3, (u, v) => [1.4 * v * sin(u * TAU), 0, 1.4 * v * cos(u * TAU)], (u, v, q) => [.5 + q[0] / 2.8, .5 + q[2] / 2.8]), fita: torno([[1.436, -.085], [1.436, -.265]], 96),
    chao: superficie(1, 1, (u, v) => [(u - .5) * 12, 0, -9.2 + v * 13.4]), ceu: superficie(1, 1, (u, v) => [(u - .5) * 9.2, 10.4 - v * 11, 0]),
    bomba: caixa(.64, .86, .42, .1), cabecaB: caixa(.52, .26, .34, .11), base: caixa(.78, .12, .52, .04),
    carroC: extrusao(cantos([[-1.15, .14], [-1.17, .46], [-1.04, .56], [1.02, .56], [1.2, .46], [1.18, .14]], .09, 5), .86, .09),
    carroT: extrusao(cantos([[-.58, .52], [-.36, .96], [.34, .96], [.66, .52]], .13, 6), .76, .1),
    janela: extrusao(cantos([[-.44, .6], [-.3, .87], [-.04, .87], [-.04, .6]], .05, 4), .8, .02), janela2: extrusao(cantos([[.04, .6], [.04, .87], [.27, .87], [.46, .6]], .05, 4), .8, .02),
    ponteiro: extrusao([[-.07, -.14], [.07, -.14], [.014, 1], [-.014, 1]], .05, .01), tri: extrusao([[-.5, .5], [.5, .5], [0, -.5]], .06, .012),
    galao: caixa(.56, .68, .34, .11), cx: caixa(1, 1, 1, .08),
  };
  const bloco = (M, x, y, z, sx, sy, sz, mm) => poe(me.cx, mul(M, T(x, y, z), S(sx, sy, sz)), mm);

  // ---------- a Chispa ----------
  const fs = [-.045, -.016, .014, .042];
  function chispa(t, P, giro, cara) {
    const J = K.esqueleto(P, { raiz: RY(giro) }), P0 = K.pose(max(0, t - .09)), dx = clamp(.5 + (P[0] - P0[0]) * 1.6) - .5, dy = P[24] - P0[24], C = J.cabeca;
    for (let i = 0; i < 2; i++) {
      const l = i ? 1 : -1, [h, jo, pe] = J.pernas[i], O1 = osso(h, jo), O2 = osso(jo, pe);
      poe(G.coxa, mul(O1, S(1.34, 1, 1.34)), m.calca); poe(G.canela, mul(O2, S(1.75, .93, 1.75)), m.calca); poe(G.cubo, mul(O1, T(l * .125, -.24, .02), S(.07, .14, .13)), m.bolso); poe(G.rosca, mul(O1, T(l * .125, -.17, .02), RX(PI / 2), S(.06, .075, .2)), m.jaqueta); poe(G.rosca, mul(O2, T(0, -.37, 0), RX(PI / 2), S(.115, .115, .5)), m.jaqueta);
      const ar = P[24] > .05 ? .55 : max(0, pe[1] - .1) * 3, F = mul(T(...pe), RY(giro + l * .35), RX(ar)); poe(G.bola, mul(F, T(0, -.015, .06), S(.118, .102, .192)), m.tenis); poe(G.bola, mul(F, T(0, -.085, .065), S(.134, .046, .214)), m.sola); poe(G.bola, mul(F, T(0, .03, -.03), S(.1, .092, .092)), m.luvaP); for (let k = 0; k < 3; k++) poe(G.bola, mul(F, T(0, .075 - .016 * k, .06 + .045 * k), S(.066, .013, .016)), m.sola);
    }
    const Q = mul(J.quadril, RZ(dx * .9)); poe(me.cos, mul(Q, S(1, 1, .86)), m.calca); poe(G.rosca, mul(Q, T(0, .046, 0), RX(PI / 2), S(.174, .15, .34)), m.preto); poe(me.gotaF, mul(Q, T(0, .035, .17), S(.05)), m.ouro);
    for (let k = 0; k < 9; k++) { const a = -.9 + k * .2; poe(G.bolinha, mul(Q, T(.19 * sin(a) + .02, -.04 - .1 * sin((k / 8) * PI), .165 * cos(a) + .01), S(.014)), m.ouro); }
    const B = J.tronco, sh = S(1, 1, .82); poe(me.barriga, mul(B, sh), m.pele); poe(me.top, mul(B, sh), m.top); poe(me.jaqueta, mul(B, sh), m.jaqueta);
    poe(G.rosca, mul(B, T(0, .205, 0), RX(PI / 2), S(.214, .176, .34)), m.branco); poe(G.bola, mul(B, T(0, .34, .145), S(.085, .16, .075)), m.top);
    for (const l of [-1, 1]) { poe(G.cubo, mul(B, T(l * .085, .36, .198), RZ(l * .3), S(.028, .23, .022)), m.branco); for (let k = 0; k < 4; k++) poe(G.cubo, mul(B, T(l * .165, .29 + .034 * k, .155 - .006 * k), S(.034, .034, .016)), (k + (l > 0 ? 1 : 0)) % 2 ? m.branco : m.preto); }
    poe(G.rosca, mul(B, T(0, .45, .04), RX(PI / 2 - .55), S(.1, .1, .14)), m.ouro); poe(me.gotaF, mul(B, T(0, .355, .222), S(.042)), m.ouro);
    poe(G.cilindro, mul(B, T(0, .52, 0), S(.064, .12, .064)), m.pele);
    J.bracos.forEach(([o, c, p], i) => {
      const l = i ? 1 : -1; poe(G.bola, mul(T(...o), S(.092)), m.jaqueta); poe(G.braco, mul(osso(o, c), S(1.28, 1, 1.28)), m.jaqueta); poe(G.rosca, mul(osso(o, c), T(0, -.14, 0), RX(PI / 2), S(.083, .083, .2)), m.branco); poe(G.rosca, mul(osso(o, c), T(0, -.27, 0), RX(PI / 2), S(.076, .076, .34)), m.branco); poe(G.antebraco, osso(c, p), m.pele); poe(G.rosca, mul(osso(c, p), T(0, -.21, 0), RX(PI / 2), S(.056, .056, .3)), m.ouro);
      const A = osso(p, add(p, K.sub(p, c)), [0, 0, 1]); poe(G.bola, mul(A, T(0, -.05, 0), S(.064, .07, .04)), m.luvaP); fs.forEach((x, k) => poe(G.dedo, mul(A, T(x, -.098 + abs(k - 1.5) * .006, 0), RZ(x * 5)), m.pele)); poe(G.dedo, mul(A, T(-l * .045, -.05, .015), RZ(-l)), m.pele);
    });
    // cabeça: rabo de cavalo alto e cacheado, óculos de corrida na testa, argolas
    const cab = mul(C, T(0, .3, 0)); poe(me.cabeca, cab, FT[cara]); poe(me.cabelo, cab, m.cabelo);
    poe(G.bola, mul(cab, T(0, .43, -.12), S(.17, .13, .17)), m.cabelo); poe(G.rosca, mul(cab, T(0, .44, -.13), RX(PI / 2 - .5), S(.14, .14, .8)), m.sola);
    for (let k = 0; k < 16; k++) { const u = k / 15, p = [.5 * sin(u * 1.75) - dx * 1.2 * u * u + .03 * sin(k * 2.3), .5 + .22 * sin(u * 2.3) - .95 * u * u - dy * .7 * u, -.16 - .2 * sin(u * 3) + .03 * cos(k * 1.9)], r = .175 * sin(PI * (.2 + .72 * u)) + .03; poe(G.bola, mul(cab, T(...p), S(r, r * 1.08, r)), k % 4 === 2 || k > 12 ? m.mecha : m.cabelo); }
    for (const l of [-1, 1]) { for (let k = 0; k < 4; k++) { const u = k / 3; poe(G.bola, mul(cab, T(l * (.4 + .035 * sin(k * 2.6)) - dx * u * u * .5, .1 - .36 * u, .18 - .08 * u), S(.055 - .012 * u, .09, .055 - .012 * u)), k === 3 ? m.mecha : m.cabelo); } }
    const oc = mul(cab, T(0, .285, .335), RX(-.6)); poe(G.rosca, mul(cab, T(0, .24, -.01), RX(PI / 2 - .25), S(.425, .425, .34)), m.preto); for (const l of [-1, 1]) { poe(G.cilindro, mul(oc, T(l * .13, 0, 0), RX(PI / 2), S(.095, .06, .08)), m.cromo); poe(G.bola, mul(oc, T(l * .13, 0, .03), S(.078, .064, .028)), m.lente); }
    for (const l of [-1, 1]) { poe(G.bola, mul(cab, T(l * .42, -.02, .02), S(.05, .085, .06)), m.pele); poe(G.rosca, mul(cab, T(l * .455 - dx * .06, -.19, .04), RY(PI / 2), S(.105, .105, .16)), m.ouro); }
    return J;
  }

  // ---------- figurantes ----------
  const piscar = (t, n) => { const k = (t + n * 1.37) % (2.7 + n * .4); return k < .13 ? sin(k / .13 * PI) : 0; };
  const pulo = (e, h) => e < .5 ? h * 4 * (e / .5) * (1 - e / .5) : 0;
  function pneu(x, y, z, r, mm = m.pneu) { poe(G.rosca, mul(T(x, y, z), RX(PI / 2), S(r, r, r * 2.6)), mm); }
  function pilha(x, z, n, r, k0) { for (let i = 0; i < n; i++) { const X = x + .025 * sin(i * 2.4 + k0), Y = -.36 + .085 + i * .17; pneu(X, Y, z, r); poe(G.rosca, mul(T(X, Y + .08, z), RX(PI / 2), S(r * .72, r * .72, .12)), i % 2 ? m.cromo : m.branco); } return -.36 + n * .17; }
  // bomba de gasolina com carinha: pula quando a seta da sua coluna é acertada
  function bomba(k, x, y, z, s, t, col, go, n) {
    const e = min(col.e, go), h = pulo(e, .55), f = K.fase(t), b = abs(sin(f * PI)), am = e < .5 ? 0 : .08 * (1 - b), gi = go < .5 ? TAU * sm(go / .5) : 0, on = col.e < .35 || col.segura || go < .5;
    const B = mul(T(x, y + h * s, z), RY(gi - x * .14), RZ(.11 * sin(f * PI + n)), S(s * (1 + am * .6), s * (1 - am), s * (1 + am * .6))), c = on ? m.bombaOn[k] : m.bomba[k], M = mul(B, T(0, .67, 0));
    poe(me.base, mul(B, T(0, .2, 0)), m.cromo); poe(me.bomba, M, c); poe(me.cabecaB, mul(B, T(0, 1.22, 0)), m.branco); poe(me.gotaF, mul(B, T(0, 1.23, .185), S(.09)), c);
    rosto(mul(M, T(0, .17, .235)), .84, { pisca: on ? 0 : piscar(t, n), canto: on ? .5 : .2 + .2 * b, dist: .23, olha: x > 0 ? -1 : 1 });
    poe(G.cubo, mul(M, T(0, -.22, .2), S(.4, .25, .06)), m.preto); poe(G.seta, mul(M, T(0, -.22, .245), RZ([PI / 2, PI, 0, -PI / 2][k]), S(.19)), on ? m.farol : m.branco);
    // mangueira e bico na mão de fora
    const lado = x > 0 ? 1 : -1, O = ap(B, [lado * .33, .5, 0]), F = ap(B, [lado * (.6 + .04 * sin(f * PI)), on ? 1.22 : .78 + .08 * b, .16]);
    for (let i = 0; i <= 12; i++) { const u = i / 12, p = [O[0] + (F[0] - O[0]) * u + lado * .16 * s * sin(u * PI), O[1] + (F[1] - O[1]) * u - .34 * s * sin(u * PI), O[2] + (F[2] - O[2]) * u]; poe(G.bolinha, mul(T(...p), S(.042 * s)), m.preto); }
    poe(G.cubo, mul(T(...F), S(.11 * s, .17 * s, .1 * s)), m.ferro); poe(G.cilindro, mul(T(F[0], F[1] + .13 * s, F[2]), RZ(-lado * .7), T(0, .03 * s, 0), S(.028 * s, .16 * s, .028 * s)), m.cromo);
    for (const l of [-1, 1]) { if (l !== lado) { const a = l * (on ? 2.5 : 1 + .5 * sin(f * PI * 2 + l)), A = ap(B, [l * .33, .68, .04]), Qm = ap(B, [l * .33 + sin(a) * .27, .68 - cos(a) * .27, .12]); poe(G.bracinho, mul(osso(A, Qm), S(s * .85)), m.preto); poe(G.bola, mul(T(...Qm), S(.075 * s)), m.branco); } else poe(G.bola, mul(T(F[0], F[1] - .04 * s, F[2] + .06 * s), S(.07 * s)), m.branco); poe(G.perninha, mul(B, T(l * .17, .16, 0), S(1, 1, 1)), m.preto); poe(G.bola, mul(B, T(l * .19, .04, .08), S(.12, .07, .16)), m.tenis); }
  }
  // coquí: o sapinho que canta, com o papo que enche na batida
  function coqui(x, z, s, t, go, bat) {
    const f = K.fase(t), h = pulo(go, .9) || .12 * max(0, sin(f * PI)) * (floor(f) % 2), B = mul(T(x, -.36 + h, z), RY(.34), S(s));
    for (const l of [-1, 1]) { poe(G.bola, mul(B, T(l * .3, .16, -.05), RZ(l * .5), S(.14, .22, .2)), m.sapo); for (let k = -1; k <= 1; k++) { poe(G.bola, mul(B, T(l * .34 + k * .075, .04, .2 + .02 * (1 - abs(k))), S(.04, .03, .07)), m.sapo); poe(G.bolinha, mul(B, T(l * .34 + k * .09, .04, .29), S(.035)), m.sapoB); } }
    poe(G.bola, mul(B, T(0, .36, 0), S(.34, .3, .28)), m.sapo); poe(G.bola, mul(B, T(0, .3, .1), S(.25, .2, .22)), m.sapoB);
    const H2 = mul(B, T(0, .68, .04), RZ(.12 * sin(f * PI))); poe(G.bola, mul(H2, S(.38, .25, .28)), m.sapo);
    poe(G.bola, mul(H2, T(0, -.2, .12), S(.11 + .08 * bat, .08 + .07 * bat, .11 + .06 * bat)), m.sapoB);
    for (const l of [-1, 1]) { const O = mul(H2, T(l * .19, .2, .08)); poe(G.bola, mul(O, S(.15)), m.sapo); poe(G.bola, mul(O, T(0, .01, .09), S(.108, .108 * max(.1, 1 - piscar(t, 6)), .07)), m.branco); poe(G.bola, mul(O, T(-l * .012, .01, .155), S(.064, .072 * max(.1, 1 - piscar(t, 6)), .03)), m.preto); poe(G.bolinha, mul(O, T(-.035, .045, .18), S(.022)), m.farol); poe(G.bola, mul(H2, T(l * .25, -.06, .2), S(.07, .04, .03)), m.jaqueta);
      const a = l * (go < .7 ? 2.6 : .9 + .5 * sin(f * PI * 2 + l)), A = ap(B, [l * .28, .48, .1]), Qm = ap(B, [l * .28 + sin(a) * .24, .48 - cos(a) * .24, .2]); poe(G.bracinho, mul(osso(A, Qm), S(s * .9)), m.sapo); poe(G.bola, mul(T(...Qm), S(.07 * s)), m.sapoB); }
    poe(G.bola, mul(H2, T(0, -.075, .265), S(.15, .012 + .03 * bat, .025)), m.sapoM);
    // bonezinho
    poe(G.bola, mul(H2, T(0, .24, -.04), S(.17, .1, .17)), m.jaqueta); poe(G.bola, mul(H2, T(0, .22, -.2), S(.13, .025, .1)), m.jaqueta);
  }
  function galao(x, z, s, t, go) {
    const f = K.fase(t) + .5, k = f % 1, h = pulo(go, 1) || .26 * 4 * k * (1 - k), gi = go < .6 ? TAU * sm(go / .6) : 0, B = mul(T(x, -.36 + h, z), RY(-.34 + gi), RZ(.14 * sin(f * PI)), S(s)), M = mul(B, T(0, .54, 0));
    poe(me.galao, M, m.galao); for (const l of [-1, 1]) poe(G.cubo, mul(M, T(0, -.17, .172), RZ(l * .75), S(.46, .055, .02)), m.galaoE);
    poe(G.rosca, mul(M, T(-.07, .36, 0), S(.14, .1, .5)), m.galaoE); poe(G.cilindro, mul(M, T(.2, .41, 0), RZ(-.45), S(.055, .17, .055)), m.galaoE); poe(G.cilindro, mul(M, T(.245, .505, 0), RZ(-.45), S(.07, .06, .07)), m.preto);
    rosto(mul(M, T(0, .11, .19)), .8, { pisca: piscar(t, 4), canto: go < .7 ? 1 : .3, dist: .23 });
    for (const l of [-1, 1]) { const a = l * (go < .7 ? 2.6 : 1.1 + .7 * sin(f * PI + l)), A = ap(B, [l * .3, .52, 0]), Qm = ap(B, [l * .3 + sin(a) * .25, .52 - cos(a) * .25, .1]); poe(G.bracinho, mul(osso(A, Qm), S(s * .85)), m.preto); poe(G.bola, mul(T(...Qm), S(.075 * s)), m.branco); poe(G.perninha, mul(B, T(l * .14, .2, 0)), m.preto); poe(G.bola, mul(B, T(l * .16, .05, .07), S(.11, .065, .15)), m.sola); }
  }
  // lowrider com carinha, em cima de um elevador; a suspensão pula na batida e o escapamento cospe fogo no dourado
  function carro(l, t, go, bat) {
    const f = K.fase(t), lado = l < 0 ? 0 : 1, frente = sin(f * PI + lado * PI), sobe = pulo(go, .7) + .11 * bat, M = mul(T(l * 1.93, 1.62 + sobe, -4.1), RY(-l * .42), S(-l * .8, .8, .8), RZ(.13 * frente * (go < .5 ? 2 : 1)));
    // x+ do carro aponta para o centro
    poe(me.carroC, M, m.carro[lado]); poe(me.carroT, M, m.carro[lado]); poe(me.janela, M, m.vidro); poe(me.janela2, M, m.vidro);
    for (const y of [.2, .47]) for (const z of [.44, -.44]) bloco(M, 0, y, z, 2.25, .045, .03, m.cromo);
    bloco(M, 1.19, .2, 0, .1, .13, .9, m.cromo); bloco(M, -1.17, .2, 0, .1, .13, .9, m.cromo);
    for (const z of [-.28, .28]) { poe(G.bola, mul(M, T(1.18, .4, z), S(.07, .09, .11)), m.farol); poe(G.bola, mul(M, T(-1.16, .42, z), S(.05, .08, .09)), m.vermOn); }
    for (const x of [-.7, .72]) for (const z of [-.45, .45]) { const W2 = mul(T(l * 1.93, 1.62 + sobe * .35, -4.1), RY(-l * .42), S(-l * .8, .8, .8), T(x, .14, z)); poe(G.rosca, mul(W2, S(.21, .21, .9)), m.pneu); poe(G.cilindro, mul(W2, RX(PI / 2), S(.15, .1, .15)), m.cromo); for (let k = 0; k < 4; k++) poe(G.cubo, mul(W2, T(0, 0, z > 0 ? .055 : -.055), RZ(t * 3 * (x > 0 ? 1 : 1) + k * PI / 4), S(.26, .025, .02)), m.ferro); }
    rosto(mul(M, T(.3, .39, .47)), .8, { pisca: piscar(t, 8 + lado), canto: go < .8 ? 1 : .3, dist: .27 });
    // escapamento
    for (const z of [.2, -.2]) { poe(G.cilindro, mul(M, T(-1.24, .16, z), RZ(PI / 2), S(.06, .18, .06)), m.cromo); const fogo = go < 1.1 ? 1 - go / 1.1 : .22 * bat; if (fogo > .03) { const tre = 1 + .25 * sin(t * 47 + z * 9); poe(G.cone, mul(M, T(-1.32, .16, z), RZ(PI / 2), S(.13 * fogo + .04, .9 * fogo * tre, .13 * fogo + .04)), m.fogo); poe(G.cone, mul(M, T(-1.32, .16, z + .02), RZ(PI / 2), S(.07 * fogo + .02, .5 * fogo * tre, .07 * fogo + .02)), m.fogoI); } }
    // elevador hidráulico
    const Bx = l * 1.93; poe(G.cilindro, mul(T(Bx, .6, -4.15), S(.09, 1.95 + sobe, .09)), m.cromo); poe(me.cx, mul(T(Bx, 1.62 + sobe * .5, -4.15), RY(-l * .42), S(1.5, .07, .5)), m.ferro); poe(me.cx, mul(T(Bx, -.22, -4.15), S(.9, .26, .6)), m.ferro);
  }
  // semáforo de largada: acende um nível por tempo; no dourado, tudo verde
  function semaforo(l, t, go) {
    const x = l * 2.3, z = -2.6, passo = floor(K.fase(t)) % 4;
    poe(G.cilindro, mul(T(x, 1.4, z), S(.055, 3.5, .055)), m.ferro); poe(me.cx, mul(T(x, -.28, z), S(.5, .16, .4)), m.ferro);
    poe(me.cx, mul(T(x, 3.6, z), RY(-l * .2), S(.52, 1.55, .22)), m.preto);
    for (let i = 0; i < 5; i++) for (const c of [-1, 1]) {
      const verde = i === 3, verm = i === 4, on = go < 1.4 ? verde || floor(go * 10) % 5 === i : verde ? passo === 3 : verm ? false : i <= passo && passo < 3;
      const mm = verde ? (on ? m.verdeOn : m.verdeOff) : verm ? (on ? m.vermOn : m.vermOff) : on ? m.ambarOn : m.ambarOff, P = mul(T(x, 3.6, z), RY(-l * .2), T(c * .12, .57 - i * .28, .12));
      poe(G.rosca, mul(P, S(.1, .1, .4)), m.cromo); poe(G.bola, mul(P, S(.088, .088, .05)), mm);
    }
    poe(G.bola, mul(T(x, 4.45, z), S(.1)), m.ouro);
  }
  function pessoa(x, y, z, n, t, go) {
    const f = K.fase(t) + (n % 2) * .5, k = f % 1, h = pulo(go, .45) || .09 * 4 * k * (1 - k), B = mul(T(x, y + h, z), RZ(.1 * sin(f * PI + n)));
    const roupa = [m.bomba[n % 4], m.galao, m.branco, m.carro[n % 2], m.jaqueta][n % 5], pele = [m.pele, m.sapoM, m.bolso][n % 3];
    poe(G.bola, mul(B, T(0, .3, 0), S(.17, .27, .13)), roupa); poe(G.bola, mul(B, T(0, .68, 0), S(.13)), pele);
    if (n % 3 === 0) { poe(G.bola, mul(B, T(0, .77, -.02), S(.14, .08, .14)), m.bomba[(n + 1) % 4]); poe(G.bola, mul(B, T(0, .75, .12), S(.09, .022, .07)), m.bomba[(n + 1) % 4]); } else poe(G.bola, mul(B, T(0, .75, -.04), S(.15, .12, .14)), n % 3 === 1 ? m.cabelo : m.mecha);
    for (const l of [-1, 1]) { const a = l * (go < 1 ? 2.8 : 1.6 + 1.1 * sin(f * PI + n + l)), A = ap(B, [l * .16, .44, 0]), Qm = ap(B, [l * .16 + sin(a) * .24, .44 - cos(a) * .24, .05]); poe(G.bracinho, osso(A, Qm), roupa); poe(G.bola, mul(T(...Qm), S(.055)), pele); poe(G.bolinha, mul(B, T(l * .045, .69, .125), S(.022)), m.preto); }
  }
  function palmeira(x, z, h, l, t) {
    for (let k = 0; k < 10; k++) { const u = k / 9; poe(G.cilindro, mul(T(x + l * .55 * u * u, -.36 + h * u + h / 20, z), RZ(-l * .2 * u), S(.14 - .06 * u, h / 9.4, .14 - .06 * u)), m.sapoM); }
    const X = x + l * .55, Y = -.36 + h + .1;
    for (let k = 0; k < 8; k++) { const a = k / 8 * TAU + .3, M = mul(T(X, Y, z), RY(a), RZ(-.2 + .07 * sin(t * 2 + k))); for (let j = 1; j < 6; j++) poe(G.bola, mul(M, T(j * .2, -.024 * j * j, 0), S(.18, .032, .14 - .018 * j)), m.verdeOff); }
    for (let k = 0; k < 3; k++) poe(G.bola, mul(T(X + .13 * (k - 1), Y - .15, z + .1), S(.11)), m.galaoE);
  }
  // motoqueiro que cruza o fundo empinando
  function moto(t, go) {
    const volta = 16 * beat, k = (t % volta) / volta; if (k > .45) return;
    const dir = floor(t / volta) % 2 ? -1 : 1, x = dir * (-4.4 + 8.8 * k / .45), M = mul(T(x, 2.75 + .06 * sin(t * 19), -5.4), S(dir * .7, .7, .7), RZ(.32 + .1 * sin(t * 4)));
    for (const X of [-.5, .55]) { poe(G.rosca, mul(M, T(X, 0, 0), S(.3, .3, 1.1)), m.pneu); poe(G.cilindro, mul(M, T(X, 0, 0), RX(PI / 2), S(.18, .09, .18)), m.cromo); }
    bloco(M, .02, .2, 0, .85, .26, .24, m.jaqueta); bloco(M, .22, .4, 0, .4, .2, .22, m.jaqueta); poe(G.cilindro, mul(M, T(.52, .3, 0), RZ(.45), S(.04, .72, .04)), m.cromo); poe(G.bola, mul(M, T(.72, .5, 0), S(.09)), m.farol);
    poe(G.bola, mul(M, T(-.14, .7, 0), RZ(-.5), S(.17, .3, .17)), m.branco); poe(G.bola, mul(M, T(.08, 1.04, 0), S(.19)), m.bomba[1]); poe(G.bola, mul(M, T(.19, 1.04, 0), S(.12, .09, .17)), m.vidro);
    for (let i = 1; i < 8; i++) poe(G.plano, mul(T(x - dir * (.45 + .28 * i), 2.55 + .12 * sin(i * 2 + t * 6), -5.45), S(.22 + .07 * i)), m.fumaca, { alfa: .7 * (1 - i / 8) });
  }
  function lampadas(pts, t, r = .055, passo = 3) { const n = floor(K.fase(t) * 2 + 1e-3); pts.forEach((p, i) => poe(G.bolinha, mul(T(...p), S(r)), (i + n) % passo === 0 ? m.lampA : m.lampB)); }

  // painel de luz na borda do pneu: mostra o passo da vez
  let ultimoPainel = '';
  function pintaPainel(est) {
    const p = est.passo, vivo = p && est.t - p.t < max(.5, p.d + .1), nome = est.capa || !vivo ? (floor(K.fase(est.t) / 2) % 2 ? 'BEATS' : 'TNTT') : p.pose === 4 ? 'JUMP!' : NOMES[p.pose], cor = !vivo || p.pose === 4 ? OURO : cores[p.pose], ch = nome + (vivo ? p.pose : floor(K.fase(est.t)) % 2); if (ch === ultimoPainel) return; ultimoPainel = ch;
    painel.envia((x, w, h) => { x.fillStyle = '#0a0308'; x.fillRect(0, 0, w, h); x.fillStyle = cor; x.font = '800 100px Poppins, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i <= 4; i++) { x.fillText(nome, i * w / 4, h / 2 + 8, 370); const X = (i + .5) * w / 4; if (vivo && p.pose < 4) setaT(x, X, h / 2, 88, p.pose); else gotaT(x, X, h / 2 + 10, 30, cor); }
      x.fillStyle = '#0a030855'; for (let i = 0; i < w; i += 7) x.fillRect(i, 0, 2, h); for (let j = 0; j < h; j += 7) x.fillRect(0, j, w, 2); });
  }

  function cena3d(est) {
    const { t, bat, go, colunas, fim, a: aF = 0 } = est, f = K.fase(t), ouro = Math.exp(-go * 3), soco = go < 1 ? .55 * Math.exp(-go * 5) : 0, k = est.capa ? 0 : atoEm(t), A = ATOS[k];
    cena.olho = [.36 * sin(t * .4), 3.4 + .12 * sin(t * .31), 11 - soco - .06 * bat]; cena.alvo = [.05 * sin(t * .4), 3.02, 0]; cena.inclina = .009 * sin(t * .53);
    cena.ceu = A.amb; cena.chao = [.09, .06, .07]; cena.nevoa = [.04, .015, .02]; cena.nevD = .012; cena.solCor = [1.7, 1.55, 1.42];
    const cv = c => Math.exp(-colunas[c].e * 6) + (colunas[c].segura ? .8 : 0); let forte = 0, cor = OURO; colunas.forEach((_, c) => { if (cv(c) > forte) { forte = cv(c); cor = cores[c]; } });
    cena.luzes = [{ p: [-3.2, 3.4, 1.4], cor: A.luz[0], f: 2.2 + 1.3 * bat, q: .3 }, { p: [3.2, 3.2, 1.2], cor: A.luz[1], f: 2 + 1.3 * bat, q: .3 }, { p: [0, 2.8, -2.8], cor: A.luz[2], f: 2.6 + 2 * bat, q: .3 }, { p: [0, .5, 2.2], cor: go < .5 ? OURO : cor, f: 1.6 * min(1, forte) + 2.4 * ouro, q: .5 }, { p: [0, 5.5, -5.8], cor: '#ffd9a0', f: 4 + 5 * ouro, q: .14 }];
    // céu, bairro e chão
    poe(me.ceu, T(0, 0, -9.2), m.ceu[k]); poe(me.chao, T(0, -.36, 0), m.asfalto);
    // tanque gigante: o ponteiro sobe até o próximo pulo dourado
    const cheio = est.capa ? .92 : fim ? 1 : tanque(t), RO = mul(T(0, 3.75, -7.6), S(1.7 * (1 + .025 * bat + .12 * ouro)));
    poe(G.plano, mul(RO, S(2)), m.dial); poe(G.rosca, mul(RO, T(0, 0, .02), S(1, 1, 1.4)), m.cromo); poe(G.rosca, mul(RO, T(0, 0, 0), S(1.12, 1.12, 1)), m.jaqueta);
    poe(me.ponteiro, mul(RO, T(0, 0, .12), RZ((.5 - cheio - (cheio > .02 ? .006 * sin(t * 23) * bat : 0)) * 3.8), S(.76, .76, 1)), m.vermOn); poe(G.bola, mul(RO, T(0, 0, .15), S(.12, .12, .07)), m.ouro);
    lampadas(Array.from({ length: 34 }, (_, i) => { const a = i / 34 * TAU; return ap(RO, [1.12 * cos(a), 1.12 * sin(a), .14]); }), t, .085, cheio > .8 ? 2 : 3);
    for (const l of [-1, 1]) poe(G.cilindro, mul(T(l * .9, 1.1, -7.7), S(.09, 3, .09)), m.ferro);
    // palmeiras, moto, varais de bandeirinhas
    palmeira(-3.05, -5.6, 4.9, 1, t); palmeira(3.05, -5.8, 5.6, -1, t); moto(t, go);
    for (const [y, z, cai, n, fase] of [[7.05, -4, .5, 17, 0], [8.0, -4.6, .75, 19, 2]]) for (let i = 0; i < n; i++) { const u = i / (n - 1), x = -3.2 + 6.4 * u, Y = y - cai * sin(u * PI), M = mul(T(x, Y - .17, z), RZ(.16 * sin(t * 3 + i)), RY(.3 * sin(t * 2 + i))); poe(me.tri, mul(M, S(.26, .34, 1)), i % 2 ? m.bomba[(i + fase) % 4] : m.branco); poe(G.bolinha, mul(T(x, Y, z), S(.035)), m.ferro); }
    semaforo(-1, t, go); semaforo(1, t, go);
    // arquibancada de pneus com a galera
    for (const [y, z, n, off] of [[-.36, -3.7, 9, 0], [.08, -5.0, 10, 20]]) { poe(me.cx, mul(T(0, y - .05, z), S(5.6, .12 + (off ? .7 : .1), .5)), m.ferro); for (let i = 0; i < n; i++) { const x = -2.5 + 5 * i / (n - 1) + .08 * sin(i * 3 + off); if (abs(x) < .35 && !off) continue; pessoa(x, y + (off ? .36 : .06), z + .05, i + off, t, go); } }
    carro(-1, t, go, bat); carro(1, t, go, bat);
    // no dourado, jatos de fogo sobem dos dois lados
    if (go < 1.2 && !est.capa) { const q = sm(go / .12) * (1 - sm((go - .7) / .5)); if (q > .02) for (const l of [-1, 1]) for (const [x, z, alt, n] of [[1.58, -2.9, 3.6, 0], [2.3, -3.3, 2.8, 1]]) { const tre = 1 + .12 * sin(t * 41 + n * 2 + l), h = alt * q * tre; poe(G.cone, mul(T(l * x, -.3, z), S(.3 * q, h, .3 * q)), m.fogo); poe(G.cone, mul(T(l * x, -.3, z + .12), S(.17 * q, h * .7, .17 * q)), m.fogoI); } }
    // bombas das setas sobre pilhas de pneus
    const yA = pilha(-1.22, -1.75, 2, .34, 1), yB = pilha(1.22, -1.75, 2, .34, 3), yC = pilha(-1.93, -1.05, 3, .34, 2), yD = pilha(1.93, -1.05, 3, .34, 4);
    bomba(0, -1.93, yC, -1.05, .83, t, colunas[0], go, 0); bomba(1, -1.22, yA, -1.75, .82, t, colunas[1], go, 1); bomba(2, 1.22, yB, -1.75, .82, t, colunas[2], go, 2); bomba(3, 1.93, yD, -1.05, .83, t, colunas[3], go, 3);
    coqui(-1.68, .5, .84, t, go, bat); galao(1.68, .5, .84, t, go);
    // cones e pneus na frente
    for (const l of [-1, 1]) { for (const [x, z] of [[l * 1.3, 1.55], [l * 1.78, 1.9]]) { poe(me.cx, mul(T(x, -.34, z), S(.3, .05, .3)), m.galao); poe(G.cone, mul(T(x, -.32, z), S(.12, .4, .12)), m.galao); poe(G.rosca, mul(T(x, -.14, z), RX(PI / 2), S(.072, .072, .3)), m.branco); } }
    // palco: pneu gigante com calota; quatro pisos acendem sob o pé certo
    poe(me.disco, T(0, 0, 0), m.tampo); poe(me.palco, T(0, 0, 0), m.borda); pintaPainel(est); poe(me.fita, T(0, 0, 0), m.painel);
    poe(G.rosca, mul(T(0, -.035, 0), RX(PI / 2), S(1.42, 1.42, .55)), m.cromo); poe(G.rosca, mul(T(0, -.315, 0), RX(PI / 2), S(1.45, 1.45, 1)), m.pneu);
    [[-.72, .1], [0, .74], [0, -.66], [.72, .1]].forEach(([x, z], c) => { const v = min(1, cv(c)); poe(G.seta, mul(T(x, .012, z), RX(-PI / 2), RZ([PI / 2, PI, 0, -PI / 2][c]), S(.4, .4, .06)), { ...m.bomba[c], brilho: .18 + 1.5 * v, sombra: false }); if (v > .04) poe(G.plano, mul(T(x, .03, z), RX(-PI / 2), S(1.2 + .5 * (1 - v))), m.halo[c], { alfa: .9 * v }); });
    // protagonista
    const gi = est.capa ? 0 : K.giroOuro(t), kk = (t + 1) % 3.1, u = est.passo; let cara = 'normal'; if (est.capa) cara = 'pisca'; else if (fim) cara = floor(f / 2) % 2 ? 'sorri' : 'pisca'; else if (go > .3 && go < 1) cara = 'pisca'; else if (kk < .05 || (kk > .1 && kk < .15)) cara = 'meio'; else if (kk <= .1) cara = 'fecha'; else if (u && t - u.t < .4) cara = u.pose === 0 ? 'esq' : u.pose === 3 ? 'dir' : 'normal';
    if (est.capa) chispa(t, [0, .02, 0, 0, 0, 0, 0, .08, 0, -.05, -2.2, .1, -2.5, .1, 1.1, .4, 2.5, .6, -.5, .05, 0, .5, .05, 0, .3], 0, cara); else chispa(t, K.pose(t, fim), gi, cara);
    // no ar: bandeiras quadriculadas cruzando, gotas subindo e porcas caindo
    for (let n = 0; n < 4; n++) { const q = (hash(n, 41) + t * (.045 + .02 * hash(n, 42))) % 1, l = n % 2 ? 1 : -1, x = l * (-3.6 + 7.2 * q), y = 5.3 + 2.4 * hash(n, 43) + .25 * sin(t * 2 + n), M = mul(T(x, y, -3.6), RY(.5 * sin(t * 3 + n)), RZ(.14 * sin(t * 2.3 + n))); poe(G.plano, mul(M, S(.55, .4, 1)), m.xadrez); poe(G.cilindro, mul(M, T(-l * .29, -.1, 0), S(.018, .66, .018)), m.cromo); }
    for (let n = 0; n < 10; n++) { const q = (hash(n, 22) + t * (.05 + .04 * hash(n, 23))) % 1, l = n % 2 ? 1 : -1, x = l * (1.0 + 1.5 * hash(n, 24)) + .15 * sin(t + n), M = mul(T(x, 1.5 + q * 6.5, -3 - hash(n, 25)), RY(t * 1.4 + n), S(.13 * sm(q * 6) * sm((1 - q) * 4))); poe(me.gota, M, m.confete[n % 5]); }
    for (let n = 0; n < 7; n++) { const q = (hash(n, 26) + t * (.07 + .03 * hash(n, 27))) % 1, M = mul(T((hash(n, 28) - .5) * 5, 8.6 - q * 6, -4.4), RY(t * 2 + n), RX(t * 1.3 + n), S(.14)); poe(G.rosca, mul(M, S(1, 1, 3.2)), m.cromo); }
    // fumaça de pneu e, no dourado, chuva de moedas, gotas e confete
    if (go < 1.3) for (let n = 0; n < 14; n++) { const l = n % 2 ? 1 : -1, e = go / 1.3, x = l * (1.45 + e * (.3 + .9 * hash(n, 61))), y = -.25 + e * 1.1 * hash(n, 62), z = .9 + .8 * hash(n, 63); poe(G.plano, mul(T(x, y, z), S(.3 + .9 * e)), m.fumaca, { alfa: .75 * (1 - e) }); }
    const chuva = fim ? aF : go; if (chuva < 2.6 || fim) for (let n = 0; n < (fim ? 90 : 46); n++) { let e = chuva - .3 * hash(n, 31); if (fim) e %= 2.6; if (e < 0) continue; const lado = n % 2 ? 1 : -1, x = fim ? (hash(n, 32) - .5) * 5 : lado * (2.3 - e * (.7 + 1.5 * hash(n, 32))), y = fim ? 8 - e * (2.4 + 1.5 * hash(n, 33)) : -.2 + e * (6 + 3.4 * hash(n, 33)) - 4.1 * e * e, z = -1.6 + 2.8 * hash(n, 34); if (y < -.4) continue; const M = mul(T(x, y, z), RY(e * 7 + n), RX(e * 5 + n * 2)); if (n % 3 === 0) poe(G.ficha, mul(M, S(.11, .11, .11)), m.ouro, { reflete: 0, sombra: false }); else if (n % 3 === 1) poe(me.gota, mul(M, S(.11)), m.confete[n % 5]); else poe(G.plano, mul(M, S(.09, .16, 1)), m.confete[n % 5]); }
  }

  return {
    cores, ouro: OURO, fundo: ['#12060a', '#2a0e08'], titulo: 'COPY THE MOVES', sub: 'fill up the tank', elogios: ['TURBO', 'NITRO', 'SMOKIN', 'FIRE', 'HOT LAP'], ouroTxt: 'FULL TANK!', fimTxt: 'FINISH LINE!',
    cena3d, icone3d: (dir, M, a) => poe(me.gota, M, a),
    pedaco3d: (n, s, M, a) => n % 4 === 3 ? poe(G.rosca, mul(M, S(.9, .9, 3)), a) : n % 4 === 2 ? poe(G.estrela, mul(M, S(.9)), a) : poe(me.gota, M, a),
    luzes(t, bat, go) {   // canhões de luz e faíscas de largada
      const A = ATOS[go > 98 ? 0 : atoEm(t)];
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 4; n++) { const l = n % 2 ? 1 : -1, x0 = CX + l * (240 - 30 * (n >> 1)), a = -PI / 2 - l * (.22 + .2 * (n >> 1)) + .22 * sin(t * .9 + n * 1.9), L = 820, w = .055, c = A.luz[n % 3]; const q = g.createRadialGradient(x0, 900, 0, x0, 900, L); q.addColorStop(0, c + '99'); q.addColorStop(1, c + '00'); g.fillStyle = q; g.globalAlpha = .1 + .11 * bat; g.beginPath(); g.moveTo(x0 - 7, 900); g.lineTo(x0 + 7, 900); g.lineTo(x0 + cos(a + w) * L, 900 + sin(a + w) * L); g.lineTo(x0 + cos(a - w) * L, 900 + sin(a - w) * L); g.fill(); }
      g.strokeStyle = '#ffcf6a'; g.lineCap = 'round';
      for (let i = 0; i < 34; i++) { const v = 30 + 50 * hash(i, 52), y = 950 - ((hash(i, 51) * 420 + t * v) % 420), x = (i % 2 ? W - 8 - hash(i, 53) * 120 : 8 + hash(i, 53) * 120) + 10 * sin(t * 1.3 + i); g.globalAlpha = .7 * clamp((y - 530) / 140) * abs(sin(t * (2 + hash(i, 54)) + i)); g.lineWidth = 1 + 2 * hash(i, 55); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + 7); g.stroke(); }
      g.restore(); g.globalAlpha = 1;
    },
  };
};
