// Cassino em 3D: a Dama de Copas dança sobre uma ficha gigante numa mesa de pôquer. Em volta, os quatro naipes de pelúcia
// (cada um pula quando a sua seta é acertada), um coelho crupiê, um gato da sorte e dados saltitantes; ao fundo, roleta e caça-níqueis.
TEMAS_SETAS.blefe = ({ g, W, H, CX, TAU, hash, pulso, sm, clamp, D, palco3d }) => {
  const K = palco3d(), { mat, poe, mul, T, S, RX, RY, RZ, ap, add, osso, G, superficie, torno, barra, extrusao, cantos, caixa, textura, naipe, rosto, bicho, capsula, rosca, cena } = K;
  const { sin, cos, PI, abs, floor, max, min } = Math, cores = ['#8a44ff', '#0fa8ff', '#12d672', '#ff2148'], beat = 60 / D.bpm;
  const VERM = '#c80f32', CREME = '#fff3df', OURO = '#ffb938';

  // ---------- naipes em 2D, para as texturas ----------
  function np(x, cx, cy, s, k, cor) {
    const r = s / 2; x.save(); x.translate(cx, cy); x.fillStyle = cor; x.beginPath();
    const b = (a, c, q) => { x.moveTo(a + q, c); x.arc(a, c, q, 0, TAU); }, cor2 = v => { x.moveTo(0, v * r * .95); x.bezierCurveTo(-r * 1.5, -v * r * .1, -r * .75, -v * r * 1.15, 0, -v * r * .42); x.bezierCurveTo(r * .75, -v * r * 1.15, r * 1.5, -v * r * .1, 0, v * r * .95); }, pe = () => { x.moveTo(0, 0); x.quadraticCurveTo(0, r * .7, -r * .42, r); x.lineTo(r * .42, r); x.quadraticCurveTo(0, r * .7, 0, 0); };
    if (k === 3) cor2(1); else if (k === 0) { cor2(-1); pe(); } else if (k === 1) { x.moveTo(0, -r); x.quadraticCurveTo(r * .3, -r * .3, r * .74, 0); x.quadraticCurveTo(r * .3, r * .3, 0, r); x.quadraticCurveTo(-r * .3, r * .3, -r * .74, 0); x.quadraticCurveTo(-r * .3, -r * .3, 0, -r); } else { b(0, -r * .5, r * .43); b(-r * .48, r * .16, r * .43); b(r * .48, r * .16, r * .43); b(0, 0, r * .3); pe(); }
    x.fill(); x.restore();
  }
  const setaT = (x, cx, cy, s, d) => { x.save(); x.translate(cx, cy); x.rotate([-PI / 2, PI, 0, PI / 2][d]); x.beginPath(); [[0, -.5], [.5, 0], [.2, 0], [.2, .46], [-.2, .46], [-.2, 0], [-.5, 0]].forEach(p => x.lineTo(p[0] * s, p[1] * s)); x.closePath(); x.fill(); x.restore(); };

  // ---------- rosto da Dama: pintado sobre a cabeça ----------
  function face(x, L, A, { oE = 1, oD = 1, boca = 0, olha = 0 } = {}) {
    const e = L / 2048; x.clearRect(0, 0, L, A); x.fillStyle = '#f0b08c'; x.fillRect(0, 0, L, A); x.save(); x.translate(L / 2, A / 2 + 46 * e); x.scale(e, e); x.lineCap = x.lineJoin = 'round';
    for (const l of [-1, 1]) { const q = x.createRadialGradient(l * 190, 92, 0, l * 190, 92, 74); q.addColorStop(0, '#ff6f86bb'); q.addColorStop(1, '#ff6f8600'); x.fillStyle = q; x.fillRect(l * 190 - 80, 10, 160, 160); }
    for (const [l, ab] of [[-1, oE], [1, oD]]) {
      x.save(); x.translate(l * 124, 0); x.scale(l, 1);
      const q0 = x.createRadialGradient(0, -30, 10, 0, -20, 110); q0.addColorStop(0, '#e0305688'); q0.addColorStop(1, '#e0305600'); x.fillStyle = q0; x.fillRect(-110, -140, 220, 200);   // sombra
      if (ab > .12) {
        const h = 88 * ab, olho = () => { x.beginPath(); x.moveTo(-62, 14); x.bezierCurveTo(-52, -h, 44, -h - 8, 66, -8 * ab); x.bezierCurveTo(52, 74 * ab + 14, -44, 74 * ab + 14, -62, 14); };
        olho(); x.fillStyle = '#ffffff'; x.fill(); x.save(); olho(); x.clip();
        const ix = l * olha * 16 - 2, q = x.createLinearGradient(0, -72, 0, 70); q.addColorStop(0, '#4a0416'); q.addColorStop(.45, '#c0143c'); q.addColorStop(1, '#ff8aa0'); x.fillStyle = q; x.beginPath(); x.ellipse(ix, -4, 47, 66, 0, 0, TAU); x.fill(); x.lineWidth = 6; x.strokeStyle = '#3a0210'; x.stroke();
        np(x, ix, 0, 50, 3, '#25010a'); x.fillStyle = '#ffd0dacc'; x.beginPath(); x.ellipse(ix, 42, 25, 13, 0, 0, TAU); x.fill();
        x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(ix - l * 17, -33, 17, 21, 0, 0, TAU); x.ellipse(ix + l * 20, 20, 8, 10, 0, 0, TAU); x.fill();
        x.fillStyle = '#5a10303a'; x.fillRect(-80, -120, 160, 62); x.restore();
        x.strokeStyle = '#1b0610'; x.lineWidth = 15; x.beginPath(); x.moveTo(-64, 10); x.bezierCurveTo(-52, -h, 44, -h - 8, 70, -10 * ab); x.stroke(); x.lineWidth = 5; x.beginPath(); x.moveTo(-34, 60 * ab + 6); x.quadraticCurveTo(16, 76 * ab + 8, 58, 14); x.stroke();
        x.lineWidth = 9; for (const [a, b, c, d] of [[70, -10, 102, -34], [60, -34, 90, -66], [42, -56, 62, -92]]) { x.beginPath(); x.moveTo(a, b * ab); x.quadraticCurveTo(c - 8, b * ab, c, d * ab); x.stroke(); }
      } else { x.strokeStyle = '#1b0610'; x.lineWidth = 14; x.beginPath(); x.moveTo(-60, 6); x.quadraticCurveTo(0, 46, 68, 2); x.stroke(); x.lineWidth = 9; for (const [a, b, c, d] of [[66, 6, 98, 18], [48, 22, 72, 48], [24, 30, 36, 60]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); } }
      x.strokeStyle = '#2a0c16'; x.lineWidth = 11; x.beginPath(); x.moveTo(-46, -122); x.quadraticCurveTo(18, -146, 70, -116); x.stroke(); x.restore();
    }
    np(x, 178, 78, 34, 3, '#c80f32');                                               // marca de coração na bochecha
    x.fillStyle = '#d07a62'; x.beginPath(); x.ellipse(0, 72, 11, 7, 0, 0, TAU); x.fill();
    if (boca < .5) { x.fillStyle = '#c80f32'; x.beginPath(); x.moveTo(-36, 128); x.quadraticCurveTo(-16, 111, 0, 119); x.quadraticCurveTo(16, 111, 36, 128); x.quadraticCurveTo(0, 154, -36, 128); x.fill(); x.strokeStyle = '#6d0319'; x.lineWidth = 5; x.beginPath(); x.moveTo(-40, 128); x.lineTo(40, 128); x.stroke(); x.fillStyle = '#ff8fa5'; x.beginPath(); x.ellipse(-8, 138, 10, 3.5, 0, 0, TAU); x.fill(); }
    else { x.fillStyle = '#6d0319'; x.beginPath(); x.moveTo(-46, 112); x.quadraticCurveTo(0, 126, 46, 112); x.quadraticCurveTo(32, 176, 0, 176); x.quadraticCurveTo(-32, 176, -46, 112); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-36, 118); x.quadraticCurveTo(0, 128, 36, 118); x.lineTo(30, 132); x.quadraticCurveTo(0, 140, -30, 132); x.fill(); x.fillStyle = '#ff7d95'; x.beginPath(); x.ellipse(0, 164, 20, 10, 0, 0, TAU); x.fill(); x.strokeStyle = '#c80f32'; x.lineWidth = 8; x.beginPath(); x.moveTo(-46, 112); x.quadraticCurveTo(-32, 176, 0, 176); x.quadraticCurveTo(32, 176, 46, 112); x.stroke(); }
    x.restore();
  }
  const FT = Object.fromEntries(Object.entries({ normal: {}, meio: { oE: .5, oD: .5 }, fecha: { oE: 0, oD: 0 }, pisca: { oD: 0, boca: 1 }, sorri: { boca: 1 }, esq: { olha: -1 }, dir: { olha: 1 } }).map(([k, o]) => [k, mat('#f0b08c', { tex: textura(2048, 1024, (x, w, h) => face(x, w, h, o)), ro: .5, pele: .3, borda: .15, reflete: 1 })]));

  // ---------- materiais ----------
  const r1 = { reflete: 1 }, m = {
    pele: mat('#f0b08c', { ro: .45, pele: .5, borda: .35, ...r1 }), cabelo: mat('#1d0b1c', { ro: .24, borda: 1.1, veludo: '#7a1a4a', ...r1 }), cabeloV: mat('#b3103a', { ro: .25, borda: .9, ...r1 }), ouro: mat('#ffb62e', { metal: .85, ro: .22, borda: .6, brilho: .2, ...r1 }), ouroF: mat('#e09a2c', { metal: .85, ro: .3, brilho: .12 }),
    cetim: mat(VERM, { ro: .28, borda: .7, veludo: '#ff4668', ...r1 }), branco: mat(CREME, { ro: .5, borda: .5, ...r1 }), luva: mat('#fffaf2', { ro: .35, borda: .5, ...r1 }), meia: mat('#24121f', { ro: .4, borda: .9, veludo: '#5a2038', ...r1 }), sapato: mat('#e0123c', { ro: .1, borda: .7, ...r1 }), gema: mat('#ff1f4b', { ro: .05, brilho: .5, borda: 1, ...r1 }), preto: mat('#181018', { ro: .25, borda: .7 }),
    madeira: mat('#4a1a10', { ro: .22, borda: .4 }), couro: mat('#5e0d1e', { ro: .38, borda: .4 }), cortina: mat('#8e0a22', { ro: .62, veludo: '#7d1024', borda: .1, sombra: false }), chao: mat('#1c0a18', { ro: .5, sombra: false }),
    lampA: mat('#fff0b8', { brilho: 2.4, emi: '#ffd873', sombra: false }), lampB: mat('#7a5a2a', { brilho: .25, sombra: false }), cromo: mat('#dfe4f2', { metal: 1, ro: .14 }), vidro: mat('#ffffff', { ro: .05, brilho: .9 }), dado: mat('#fff8ee', { ro: .22, borda: .4 }),
    naipe: cores.map(c => mat(c, { ro: .5, borda: .9, pele: .3, veludo: '#4a3a5a' })), naipeOn: cores.map(c => mat(c, { ro: .45, borda: .9, brilho: .55 })), confete: [...cores, OURO].map(c => mat(c, { ro: .3, brilho: .3, sombra: false })),
  };

  // ---------- texturas ----------
  const tx = {
    saia: textura(2048, 512, (x, w, h) => { const n = 12; for (let i = 0; i < n; i++) { const a = i * w / n, cl = i % 2; const q = x.createLinearGradient(0, 0, 0, h); q.addColorStop(0, cl ? '#f1dcc4' : '#9c0a28'); q.addColorStop(.5, cl ? '#fff6e6' : '#d1143a'); q.addColorStop(1, cl ? '#fff9ee' : '#e01a44'); x.fillStyle = q; x.fillRect(a, 0, w / n + 1, h); np(x, a + w / n / 2, h * .62, 84, cl ? 3 : [0, 2, 1][(i / 2) % 3], cl ? '#c80f32' : '#ffcf6a'); np(x, a + w / n / 2, h * .36, 38, cl ? 3 : 1, cl ? '#c80f32' : '#ffcf6a'); } x.fillStyle = '#ffc24a'; x.fillRect(0, h * .87, w, h * .035); x.fillStyle = '#1d0b1c'; x.fillRect(0, h * .935, w, h * .065); for (let i = 0; i < 60; i++) np(x, (i + .5) * w / 60, h * .967, 22, i % 4, '#ffc24a'); }, true),
    feltro: textura(1024, 1024, (x, w, h) => { x.fillStyle = '#0c6a3c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { x.fillStyle = hash(i, 1) > .5 ? '#0f7a4622' : '#04382022'; x.fillRect(hash(i, 2) * w, hash(i, 3) * h, 1 + 3 * hash(i, 4), 1.5); } x.strokeStyle = '#f0cf7a'; x.lineWidth = 5; x.beginPath(); x.ellipse(w / 2, h * .5, w * .37, h * .4, 0, 0, TAU); x.stroke(); x.lineWidth = 2; x.beginPath(); x.ellipse(w / 2, h * .5, w * .385, h * .425, 0, 0, TAU); x.stroke(); for (let i = 0; i < 28; i++) { const a = i / 28 * TAU; np(x, w / 2 + cos(a) * w * .335, h / 2 + sin(a) * h * .35, 26, i % 4, '#f0cf7a88'); } }),
    tampo: textura(1024, 1024, (x, w) => { const c = w / 2; let q = x.createRadialGradient(c, c, 0, c, c, c); q.addColorStop(0, '#5a0a24'); q.addColorStop(.6, '#2c0716'); q.addColorStop(1, '#14040c'); x.fillStyle = q; x.fillRect(0, 0, w, w); x.strokeStyle = '#ffc65a'; for (const [r, l] of [[.97, 12], [.86, 4], [.3, 5]]) { x.lineWidth = l; x.beginPath(); x.arc(c, c, c * r, 0, TAU); x.stroke(); } for (let i = 0; i < 32; i++) { const a = i / 32 * TAU; np(x, c + cos(a) * c * .915, c + sin(a) * c * .915, 36, i % 4, '#ffc65a'); } x.globalAlpha = .5; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; x.fillStyle = '#ffc65a'; x.beginPath(); x.moveTo(c + cos(a) * c * .32, c + sin(a) * c * .32); x.lineTo(c + cos(a - .02) * c * .84, c + sin(a - .02) * c * .84); x.lineTo(c + cos(a + .02) * c * .84, c + sin(a + .02) * c * .84); x.fill(); } x.globalAlpha = 1; np(x, c, c, 190, 3, '#e01a44'); }),
    borda: textura(2048, 64, (x, w, h) => { for (let i = 0; i < 24; i++) { x.fillStyle = i % 2 ? '#fff3df' : '#c80f32'; x.fillRect(i * w / 24, 0, w / 24 + 1, h); if (i % 2) np(x, (i + .5) * w / 24, h / 2, 44, floor(i / 2) % 4, floor(i / 2) % 2 ? '#c80f32' : '#1d0b1c'); } }, true),
    ficha: ['#c80f32', '#1d1420', '#1668d8', '#0f9a55', '#7a35d8'].map(c => textura(512, 64, (x, w, h) => { x.fillStyle = c; x.fillRect(0, 0, w, h); x.fillStyle = '#fff3df'; for (let i = 0; i < 8; i++) x.fillRect(i * w / 8, 0, w / 16, h); }, true)),
    roleta: textura(2048, 2048, (x, w) => { const c = w / 2; x.translate(c, c); for (let n = 0; n < 37; n++) { const a = n * TAU / 37; x.save(); x.rotate(a); x.fillStyle = n === 0 ? '#0f9a55' : n % 2 ? '#c80f32' : '#181018'; x.beginPath(); x.arc(0, 0, c * .97, -PI / 2 - PI / 37, -PI / 2 + PI / 37); x.arc(0, 0, c * .56, -PI / 2 + PI / 37, -PI / 2 - PI / 37, true); x.fill(); x.strokeStyle = '#ffc65a'; x.lineWidth = 7; x.stroke(); x.fillStyle = '#fff3df'; x.font = '800 74px Poppins, sans-serif'; x.textAlign = 'center'; x.fillText(String(n * 17 % 37), 0, -c * .82); x.restore(); } const q = x.createRadialGradient(0, 0, 0, 0, 0, c * .56); q.addColorStop(0, '#a04a1e'); q.addColorStop(1, '#3d140a'); x.fillStyle = q; x.beginPath(); x.arc(0, 0, c * .55, 0, TAU); x.fill(); for (let n = 0; n < 16; n++) { x.rotate(TAU / 16); x.fillStyle = n % 2 ? '#ffc65a' : '#c87a2a'; x.beginPath(); x.moveTo(0, -c * .5); x.lineTo(c * .05, -c * .2); x.lineTo(-c * .05, -c * .2); x.fill(); } }),
    parede: textura(512, 512, (x, w, h) => { x.fillStyle = '#2b0a26'; x.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = (i + (j % 2) * .5) * 128 + 32, Y = j * 128 + 64; np(x, X, Y, 72, (i + j) % 4, '#5a1a4a'); x.strokeStyle = '#7a3a4a'; x.lineWidth = 2; x.strokeRect(X - 45, Y - 45, 90, 90); } }, true),
    rolo: textura(1024, 256, (x, h, w) => { x.translate(h, 0); x.rotate(PI / 2); x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { const y = (i + .5) * h / 8; if (i % 4 === 3) { x.fillStyle = '#ffb21f'; x.font = '900 120px Poppins, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeStyle = '#8a1a00'; x.lineWidth = 10; x.strokeText('7', w / 2, y + 6); x.fillText('7', w / 2, y + 6); } else np(x, w / 2, y, 104, [3, 1, 2, 0, 3, 0, 1][i], ['#e01a44', '#19a0ff', '#13b264', 0, '#e01a44', '#7a35d8', '#19a0ff'][i]); x.fillStyle = '#d8c8a8'; x.fillRect(0, y + h / 16 - 2, w, 4); } }, true),
    cartas: [0, 1, 2, 3].map(k => textura(256, 366, (x, w, h) => { x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, h); const c = k % 2 ? '#d1143a' : '#1d1420'; np(x, w / 2, h / 2, 130, k, c); x.fillStyle = c; x.font = '800 62px Poppins, sans-serif'; x.textAlign = 'center'; x.fillText('AKQJ'[k], 40, 66); np(x, 40, 98, 36, k, c); x.save(); x.translate(w, h); x.rotate(PI); x.fillText('AKQJ'[k], 40, 66); np(x, 40, 98, 36, k, c); x.restore(); })),
    halo: cores.map(c => textura(128, 128, (x, w) => { const q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, '#ffffffff'); q.addColorStop(.25, c + 'dd'); q.addColorStop(1, c + '00'); x.fillStyle = q; x.fillRect(0, 0, w, w); })),
  };
  const painel = textura(2048, 128, null, true);
  Object.assign(m, { saia: mat('#ffffff', { tex: tx.saia, ro: .34, borda: .5, veludo: '#40101c', ...r1 }), feltro: mat('#0c6a3c', { tex: tx.feltro, ro: .95, borda: 0 }), tampo: mat('#2c0716', { tex: tx.tampo, ro: .12, espelho: 1, alfa: .84, borda: 0, sombra: false }), borda: mat('#ffffff', { tex: tx.borda, ro: .3 }), painel: mat('#000000', { tex: painel, ro: .3, brilho: 0 }), roleta: mat('#ffffff', { tex: tx.roleta, ro: .3, brilho: 0, borda: 0, sombra: false }), parede: mat('#2b0a26', { tex: tx.parede, ro: .8, borda: 0, sombra: false }), rolo: mat('#ffffff', { tex: tx.rolo, ro: .4 }), halo: tx.halo.map(q => mat('#ffffff', { tex: q, corte: 1, sombra: false, brilho: 0, borda: 0, ro: 1 })), ficha: tx.ficha.map((q, i) => mat('#ffffff', { tex: q, ro: .35, borda: .4 })), cartas: tx.cartas.map(q => mat('#ffffff', { tex: q, ro: .35, sombra: false })), fichaTopo: ['#c80f32', '#1d1420', '#1668d8', '#0f9a55', '#7a35d8'].map(c => mat(c, { ro: .35 })) });

  // ---------- malhas próprias ----------
  const R = .42, meio = (a, b, k) => a + (b - a) * k, me = {
    cabeca: K.esferaDe(72, 48, (f, e) => R * (1 - .07 * max(0, -e) * (abs(f) < 1.6 ? 1 : .6) + .02 * Math.exp(-((abs(f) - .75) ** 2 + (e + .3) ** 2) * 9))),
    // cabelo: abre no rosto, com franja em mechas; atrás e dos lados desce até o queixo e vira para fora
    cabelo: superficie(160, 84, (u, v) => { const f = (u - .5) * TAU, e = PI / 2 - v * PI * .86, q = abs(f), topo = .56 - .1 * abs(sin(f * 3.2 + .5)) - .1 * q, larg = 1.0 + .06 * sin(e * 6), dentro = Math.max(q / larg, e > -.15 ? (e + .15) / (topo + .15) : 0), k = sm((dentro - .97) / .09), mecha = .010 * sin(f * 26 + 3 * sin(e * 3)) + .006 * sin(f * 57); let r = R * meio(.88, 1.13 + .02 * sin(q * 4), k) + mecha * k; let [x, y, z] = [r * cos(e) * sin(f), r * sin(e), r * cos(e) * cos(f)]; const b = clamp((-e - .05) / .9) * k; const raio = 1 + .55 * b * sm((q - .8) / .3); x *= raio; z *= raio; y = y * (1 + .25 * b) + .02 * k; return [x, y, z - .02]; }),
    mecha: superficie(20, 22, (u, v) => { const a = u * TAU, r = .072 * sin(PI * min(1, v * .93 + .07)) ** .7 * (1 - .35 * v), c = .11 * v * v; return [r * cos(a) + c, -.42 * v, r * sin(a) * .8 + .05 * sin(v * 3)]; }),
    coroa: superficie(100, 8, (u, v) => { const a = u * TAU, p = abs(((u * 7) % 1) - .5) * 2, r = .235 + .055 * v; return [r * sin(a), v * (.1 + .15 * p ** 1.3), r * cos(a)]; }),
    corpete: torno([[0, .5], [.05, .5], [.085, .485], [.15, .455], [.205, .4], [.215, .33], [.198, .25], [.165, .15], [.142, .06], [.15, 0], [.17, -.05], [0, -.06]], 40),
    gola: superficie(120, 10, (u, v) => { const a = u * TAU, r = .085 + .19 * v; return [r * sin(a) * 1.08, .02 + .05 * v + .032 * v * sin(a * 22), r * cos(a)]; }),
    saia: superficie(144, 22, (u, v) => { const a = (u - .5) * TAU, r = .145 + .46 * v ** .72 + .035 * v * cos(a * 12) + .02 * max(0, v - .85) / .15; return [r * sin(a), .03 - .43 * v ** 1.25, r * cos(a)]; }),
    anagua: superficie(120, 14, (u, v) => { const a = u * TAU, r = .14 + .43 * v ** .75 + .035 * v * sin(a * 20); return [r * sin(a), -.02 - .46 * v ** 1.2, r * cos(a)]; }),
    manga: K.esferaDe(48, 26, (f, e) => 1 + .05 * cos(f * 11) * cos(e)), pe: K.esferaDe(30, 20, (f, e) => 1 - .22 * max(0, cos(f)) ** 3 * max(0, sin(e))),
    salto: torno([[0, .02], [.036, .02], [.04, 0], [.024, -.06], [.022, -.1], [0, -.1]], 16), sola: extrusao(cantos([[-.075, -.12], [.075, -.12], [.1, .06], [.05, .19], [-.05, .19], [-.1, .06]], .07, 6), .035, .012),
    palco: torno([[1.4, -.02], [1.425, -.035], [1.43, -.06], [1.43, -.29], [1.425, -.315], [1.4, -.33], [0, -.33]], 96), disco: superficie(96, 3, (u, v) => [1.4 * v * sin(u * TAU), 0, 1.4 * v * cos(u * TAU)], (u, v, q) => [.5 + q[0] / 2.8, .5 + q[2] / 2.8]), fita: torno([[1.436, -.065], [1.436, -.285]], 96), lado: torno([[1, .5], [1, -.5]], 48),
    cortina: superficie(120, 24, (u, v) => { const a = u * 2 - .5, w = 1.5 - .75 * sin(PI * v ** 1.6) * (1 - .3 * v); return [u * w + .02 * sin(v * 9 + u * 20), 9.6 * (1 - v), .16 * sin(u * 40 + .8 * sin(v * 4)) + .1 * sin(u * 17)]; }),
    sanefa: superficie(90, 16, (u, v) => { const n = 3, k = (u * n) % 1, q = sin(PI * k); return [(u - .5) * 8, -v * (.55 + .75 * q), .35 * sin(v * PI) * (.4 + q) + .05 * sin(v * 26) * q]; }),
    aroRol: rosca(1, .075, 96, 16), corpo: caixa(1.25, 2.6, .8, .22), arco: extrusao([...Array.from({ length: 25 }, (_, i) => { const a = i / 24 * PI; return [.62 * cos(a), .5 * sin(a)]; })], .7, .06), visor: caixa(.98, .62, .1, .1), rolo: torno([[.3, .13], [.3, -.13]], 40), moeda: torno(barra(1, .22, .06), 28), mesa: superficie(1, 1, (u, v) => [(u - .5) * 11, 0, -2.75 + v * 7]), almof: (() => { const p = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * PI * 2; p.push([.2 * cos(a), .2 * sin(a)]); } return superficie(1, 12, (u, v) => [(u - .5) * 12, ...p[Math.round(v * 12)]]); })(), parede: superficie(1, 1, (u, v) => [(u - .5) * 16, 12 - v * 14, 0], (u, v) => [u * 7, v * 6]), dedao: capsula(.024, .02, .05),
  };

  // ---------- a Dama de Copas ----------
  const fs = [-.045, -.016, .014, .042];
  function dama(t, P, giro, cara) {
    const J = K.esqueleto(P, { raiz: RY(giro) }), P0 = K.pose(max(0, t - .09)), dx = clamp(.5 + (P[0] - P0[0]) * 1.6) - .5, dy = P[24] - P0[24], C = J.cabeca;
    for (let i = 0; i < 2; i++) {
      const l = i ? 1 : -1, [h, jo, pe] = J.pernas[i]; poe(G.coxa, osso(h, jo), m.meia); poe(G.canela, osso(jo, pe), m.meia); poe(G.rosca, mul(osso(h, jo), T(0, -.2, 0), RX(PI / 2), S(.095, .095, .16)), m.ouro);
      const ar = P[24] > .05 ? .55 : max(0, pe[1] - .1) * 3, F = mul(T(...pe), RY(giro + l * .35), RX(ar)); poe(me.pe, mul(F, T(0, -.025, .07), S(.088, .075, .165)), m.sapato); poe(me.sola, mul(F, T(0, -.082, .055), RX(PI / 2), S(1.02)), m.ouro); poe(me.salto, mul(F, T(0, 0, -.06)), m.ouro); poe(G.rosca, mul(F, T(0, .055, 0), RX(PI / 2), S(.056, .056, .2)), m.ouro); poe(G.coracaoFino, mul(F, T(0, .035, .2), RX(-.7), S(.05)), m.ouro);
    }
    const abre = 1 + clamp(-dy * 1.8) * .35 + (giro ? .22 : 0), Q = mul(J.quadril, RZ(dx * 1.1), RX(-.02)), sh = S(abre, 1 / abre ** 1.6, abre); poe(me.anagua, mul(Q, sh), m.branco); poe(me.saia, mul(Q, sh), m.saia);
    const B = J.tronco; poe(me.corpete, mul(B, S(1, 1, .82)), m.cetim); poe(G.rosca, mul(B, T(0, .045, 0), RX(PI / 2), S(.15, .125, .32)), m.ouro); poe(G.coracaoFino, mul(B, T(0, .05, .14), S(.055)), m.gema);
    for (const l of [-1, 1]) for (let k = 0; k < 4; k++) poe(G.bolinha, mul(B, T(l * (.05 + .028 * k), .12 + .075 * k, .135 + .02 * k - .012 * k * k), S(.011)), m.ouro);
    poe(G.coracaoFino, mul(B, T(0, .33, .178), RX(-.12), S(.072)), m.ouro); poe(G.coracaoFino, mul(B, T(0, .33, .19), RX(-.12), S(.05)), m.gema); poe(G.cilindro, mul(B, T(0, .5, 0), S(.062, .14, .062)), m.pele); poe(me.gola, mul(B, T(0, .475, 0)), m.branco); poe(me.gola, mul(B, T(0, .445, 0), RY(.14), S(.93)), m.ouro);
    J.bracos.forEach(([o, c, p], i) => {
      const l = i ? 1 : -1; poe(me.manga, mul(osso(o, c), T(0, -.03, 0), S(.12, .115, .12)), m.cetim); poe(G.rosca, mul(osso(o, c), T(0, -.13, 0), RX(PI / 2), S(.074, .074, .16)), m.ouro); poe(G.braco, osso(o, c), m.pele); poe(G.antebraco, osso(c, p), m.luva); poe(G.rosca, mul(osso(c, p), T(0, .02, 0), RX(PI / 2), S(.066, .066, .2)), m.ouro);
      const A = osso(p, add(p, K.sub(p, c)), [0, 0, 1]); poe(G.bola, mul(A, T(0, -.055, 0), S(.062, .075, .036)), m.luva); fs.forEach((x, k) => poe(G.dedo, mul(A, T(x, -.105 + abs(k - 1.5) * .006, 0), RZ(x * 5)), m.luva)); poe(me.dedao, mul(A, T(-l * .045, -.05, .015), RZ(-l * 1)), m.luva);
    });
    // cabeça
    const cab = mul(C, T(0, .3, 0)); poe(me.cabeca, cab, FT[cara]); poe(me.cabelo, cab, m.cabelo);
    for (const l of [-1, 1]) {
      for (let k = 0; k < 2; k++) poe(me.mecha, mul(cab, T(l * (.4 - .05 * k), -.06, .16 - .16 * k), RZ(-dx * 1.6 + l * .04), S(l * 1.05, 1.02 - .1 * k, 1.05)), k ? m.cabeloV : m.cabelo);
      const cq = mul(cab, T(l * .34, .37, -.06), RZ(-l * .5 - dx * .5), S(.155 + .006 * pulso(t, D.beats, 6))); poe(G.coracao, cq, m.cabelo); poe(G.rosca, mul(cq, T(0, -.78, 0), RX(PI / 2), S(.42, .42, 1.6)), m.ouro);
      poe(G.bolinha, mul(cab, T(l * .418, -.12, .07), S(.024)), m.ouro); poe(G.coracaoFino, mul(cab, T(l * .425 - dx * .06, -.2, .09), RZ(-dx * 2), S(.045)), m.gema);
    }
    const cr = mul(cab, T(0, .4, .02), RX(-.06), RZ(.04)); poe(me.coroa, cr, m.ouro); poe(G.rosca, mul(cr, T(0, .01, 0), RX(PI / 2), S(.24, .24, .3)), m.ouro); poe(G.bola, mul(cr, T(0, .015, 0), S(.225, .13, .225)), m.cetim);
    for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; poe(G.bolinha, mul(cr, T(.292 * sin(a), .258, .292 * cos(a)), S(.027)), k % 2 ? m.gema : m.ouro); const b = a + PI / 7; poe(G.bolinha, mul(cr, T(.25 * sin(b), .035, .25 * cos(b)), S(.019)), m.gema); }
    poe(G.coracaoFino, mul(cr, T(0, .1, .275), RX(.18), S(.052)), m.gema);
    return J;
  }

  // ---------- figurantes ----------
  const piscar = (t, n) => { const k = (t + n * 1.37) % (2.7 + n * .4); return k < .13 ? sin(k / .13 * PI) : 0; };
  function pilha(x, z, n, y0, k0, r = .4) { for (let i = 0; i < n; i++) { const k = (k0 + i) % 5, M = mul(T(x + .02 * sin(i * 2.4 + k0), y0 + .065 + i * .13, z + .02 * cos(i * 3.1)), RY(i * 1.1 + k0)); poe(G.ficha, mul(M, S(r, .4, r)), m.fichaTopo[k]); poe(me.lado, mul(M, S(r * 1.003, .094, r * 1.003)), m.ficha[k]); } return y0 + n * .13; }
  // naipe de pelúcia: pula quando a seta da sua coluna é acertada
  function pelucia(k, x, y, z, s, t, col, go, n) {
    const e = min(col.e, go), h = e < .5 ? .5 * 4 * (e / .5) * (1 - e / .5) : 0, f = K.fase(t), b = abs(sin(f * PI)), am = e < .5 ? 0 : .09 * (1 - b), gi = go < .5 ? TAU * sm(go / .5) : 0, on = col.e < .35 || col.segura || go < .5;
    const B = mul(T(x, y + h * s, z), RY(gi - x * .13), RZ(.13 * sin(f * PI + n)), S(s * (1 + am * .6), s * (1 - am), s * (1 + am * .6))), c = on ? m.naipeOn[k] : m.naipe[k], M = mul(B, T(0, .66, 0), S(.48));
    naipe(k, M, c); rosto(mul(M, T(0, k === 0 ? -.12 : k === 2 ? -.02 : .06, k === 2 ? .27 : .27)), 1.25, { pisca: on ? 0 : piscar(t, n), canto: on ? 1 : .25 + .3 * b, dist: .24, olha: x > 0 ? -1 : 1 });
    for (const l of [-1, 1]) { const a = l * (on ? 2.5 : 1 + .5 * sin(f * PI * 2 + l)), O = ap(B, [l * .38, .62, .04]), Q = ap(B, [l * .38 + sin(a) * .26, .62 - cos(a) * .26, .12]); poe(G.bracinho, mul(osso(O, Q), S(s * .85)), c); poe(G.bola, mul(T(...Q), S(.075 * s)), m.luva); poe(G.perninha, mul(B, T(l * .14, .4, 0), S(1, 2.1, 1)), c); poe(G.bola, mul(B, T(l * .15, .06, .06), S(.1, .065, .14)), m.preto); }
    if (k === 0) { poe(G.cilindro, mul(M, T(0, 1.1, 0), RZ(.12), S(.42, .06, .42)), m.preto); poe(G.cilindro, mul(M, T(-.03, 1.36, 0), RZ(.12), S(.27, .5, .27)), m.preto); poe(G.cilindro, mul(M, T(-.015, 1.2, 0), RZ(.12), S(.28, .1, .28)), m.cetim); }
    if (k === 2) for (const l of [-1, 1]) poe(G.bola, mul(M, T(l * .17, -.62, .26), RZ(l * .3), S(.16, .11, .07)), m.cetim);
    if (k === 1) { poe(me.coroa, mul(M, T(.1, .82, 0), RZ(-.2), S(1.05)), m.ouro); }
    if (k === 3) { for (const l of [-1, 1]) poe(G.bola, mul(M, T(.45 + l * .16, .88, .1), RZ(l * .35 - .4), S(.17, .12, .08)), m.branco); poe(G.bolinha, mul(M, T(.45, .87, .16), S(.075)), m.ouro); }
  }
  const coelho = { orelha: 'coelho', pelo: mat('#fff5ee', { ro: .8, veludo: '#6a5a60', borda: .6 }), dentro: mat('#ff9db0', { ro: .8 }), barriga: mat('#fffaf4', { ro: .7 }), roupa: mat('#9c0f2e', { ro: .5, veludo: '#8a2038', borda: .5 }), botao: m.ouro, gravata: mat('#181018', { ro: .3, borda: .6 }), nariz: mat('#ff6f8a', { ro: .3 }), luva: m.luva, pata: mat('#fff5ee', { ro: .8, veludo: '#6a5a60' }) };
  const gato = { orelha: 'gato', pelo: mat('#2a2033', { ro: .7, veludo: '#6a4a8a', borda: 1 }), dentro: mat('#ff8aa4', { ro: .8 }), barriga: mat('#f4e6da', { ro: .8, borda: .4 }), focinho: mat('#f4e6da', { ro: .8 }), nariz: mat('#ff8aa4', { ro: .3 }), pata: mat('#f4e6da', { ro: .8 }), olho: mat('#ffc638', { ro: .08, brilho: .35 }), gravata: mat('#ffb938', { metal: .8, ro: .25 }), cauda: true };
  function dado(x, y, z, s, t, n, go, cor) {
    const f = K.fase(t) + n * .5, k = f % 1, h = go < .7 ? 1.1 * 4 * (go / .7) * (1 - go / .7) : .34 * 4 * k * (1 - k), gi = go < .7 ? TAU * sm(go / .7) : (floor(f) % 2 ? 1 : -1) * .3 * (1 - k) + .15, M = mul(T(x, y + s / 2 + h * s, z), RZ(go < .7 ? gi : .1 * sin(f * PI)), RY(gi), RX(go < .7 ? gi : 0), S(s)); poe(G.cubo, M, cor ? m.sapato : m.dado); const p = cor ? m.branco : m.sapato, q = (N, L) => L.forEach(([a, b]) => poe(G.bolinha, mul(N, T(a, b, .485), S(.1, .1, .035)), p));
    q(mul(M, RY(PI / 2)), [[-.24, -.24], [0, 0], [.24, .24]]); q(mul(M, RY(-PI / 2)), [[-.24, .24], [.24, -.24], [-.24, -.24], [.24, .24]]); q(mul(M, RX(-PI / 2)), [[-.24, .26], [-.24, 0], [-.24, -.26], [.24, .26], [.24, 0], [.24, -.26]]); rosto(mul(M, T(0, .06, .49)), .85, { pisca: piscar(t, n + 4), canto: go < .7 ? 1 : .3, dist: .26 });
  }
  function lampadas(pts, t, r = .055, passo = 3) { const n = floor(K.fase(t) * 2 + 1e-3); pts.forEach((p, i) => poe(G.bolinha, mul(T(...p), S(r)), (i + n) % passo === 0 ? m.lampA : m.lampB)); }
  function caca(l, t, go) {   // caça-níqueis: gira sempre, para no 7 no dourado
    const M = mul(T(l * 2.14, 1.0, -3.5), RY(-l * .2)); poe(me.corpo, M, l < 0 ? m.couro : mat0, null); poe(me.arco, mul(M, T(0, 1.24, 0)), m.ouroF); poe(me.arco, mul(M, T(0, 1.26, .06), S(.84, .8, 1)), m.sapato); poe(G.estrela, mul(M, T(0, 1.46, .46), RZ(.1 * sin(t * 3)), S(.17)), m.ouro);
    poe(me.visor, mul(M, T(0, .62, .39), S(1.06, 1.1, 1)), m.ouroF); poe(me.visor, mul(M, T(0, .62, .42), S(.98, .98, 1)), m.preto);
    for (let i = 0; i < 3; i++) { const f = K.fase(t), base = floor(f / 2) + i, giro = (base + sm((f / 2 % 1) * 1.8 - i * .2)) * TAU * 3 / 8, a = go < 1.6 ? TAU * (3.5 / 8) + PI + (go < .35 ? (1 - sm(go / .35)) * 9 : 0) : giro; poe(me.rolo, mul(M, T((i - 1) * .29, .62, .22), RX(a), RZ(PI / 2)), m.rolo); }
    for (const s of [-1, 1]) poe(G.cilindro, mul(M, T(s * .145, .62, .52), S(.012, .58, .012)), m.ouro);
    const L = mul(M, T(l * .7, .35, 0), RX(go < .3 ? 1.1 * sin(go / .3 * PI) : .1)); poe(G.cilindro, mul(L, T(0, .35, 0), S(.035, .75, .035)), m.cromo); poe(G.bola, mul(L, T(0, .76, 0), S(.12)), m.gema); poe(G.cilindro, mul(M, T(l * .66, .33, 0), RZ(PI / 2), S(.12, .14, .12)), m.ouroF);
    lampadas(Array.from({ length: 15 }, (_, i) => { const a = i / 14 * PI; return ap(M, [.58 * cos(a), 1.27 + .45 * sin(a), .42]); }), t, .042);
  }
  const mat0 = mat('#3a1470', { ro: .3, borda: .5 });

  // painel de luz na borda do palco: mostra o passo da vez
  let ultimoPainel = '';
  function pintaPainel(est) {
    const p = est.passo, vivo = p && est.t - p.t < max(.5, p.d + .1), nome = est.capa || !vivo ? (floor(K.fase(est.t) / 2) % 2 ? 'BEATS' : 'TNTT') : p.pose === 4 ? 'JUMP!' : ['LEFT', 'DOWN', 'UP', 'RIGHT'][p.pose], cor = !vivo || p.pose === 4 ? '#ffd24a' : cores[p.pose], ch = nome + (vivo ? p.pose : floor(K.fase(est.t)) % 2); if (ch === ultimoPainel) return; ultimoPainel = ch;
    painel.envia((x, w, h) => { x.fillStyle = '#0a0308'; x.fillRect(0, 0, w, h); x.fillStyle = cor; x.font = '800 104px Poppins, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      for (let i = 0; i <= 4; i++) { x.fillText(nome, i * w / 4, h / 2 + 8, 370); const X = (i + .5) * w / 4; if (vivo && p.pose < 4) setaT(x, X, h / 2, 88, p.pose); else np(x, X, h / 2, 88, i % 4, cor); }
      x.fillStyle = '#0a030855'; for (let i = 0; i < w; i += 7) x.fillRect(i, 0, 2, h); for (let j = 0; j < h; j += 7) x.fillRect(0, j, w, 2); });
  }

  function cena3d(est) {
    const { t, bat, go, colunas, fim, a: aF = 0 } = est, f = K.fase(t), ouro = Math.exp(-go * 3), soco = go < 1 ? .55 * Math.exp(-go * 5) : 0;
    cena.olho = [.38 * sin(t * .42), 3.4 + .12 * sin(t * .31), 11 - soco - .06 * bat]; cena.alvo = [.05 * sin(t * .42), 3.02, 0]; cena.inclina = .009 * sin(t * .55);
    const cv = c => Math.exp(-colunas[c].e * 6) + (colunas[c].segura ? .8 : 0); let forte = 0, cor = OURO; colunas.forEach((_, c) => { if (cv(c) > forte) { forte = cv(c); cor = cores[c]; } });
    cena.luzes = [{ p: [-3.2, 3.4, 1.4], cor: '#ff3f8e', f: 2.2 + 1.3 * bat, q: .3 }, { p: [3.2, 3.2, 1.2], cor: '#4a8cff', f: 2 + 1.3 * bat, q: .3 }, { p: [0, 2.6, -2.6], cor: '#ffb347', f: 3 + 2 * bat, q: .3 }, { p: [0, .5, 2.2], cor: go < .5 ? OURO : cor, f: 1.6 * min(1, forte) + 2.6 * ouro, q: .5 }, { p: [0, 6.5, -5.5], cor: '#ffcf80', f: 6 + 5 * ouro, q: .12 }];
    // fundo
    poe(me.parede, T(0, 0, -9), m.parede, { desl: [0, 0] }); poe(me.parede, mul(T(0, -1.6, -8), RX(PI / 2)), m.chao);
    const RO = mul(T(0, 4.75, -7.6), RX(.1), S(3.35)), giro = t * .45 + .35 * sm(f / 4 % 1) + floor(f / 4) * .35; poe(G.plano, mul(RO, RZ(-giro), S(1.96)), m.roleta, { corte: 1 }); poe(me.aroRol, RO, m.madeira); poe(me.aroRol, mul(RO, T(0, 0, .04), S(.95, .95, .45)), m.ouroF); poe(G.rosca, mul(RO, T(0, 0, .03), S(.55, .55, .5)), m.ouroF);
    for (let k = 0; k < 4; k++) { const q = mul(RO, RZ(-giro * 1.0 + k * PI / 2)); poe(G.cilindro, mul(q, T(.17, 0, .08), RZ(PI / 2), S(.022, .34, .022)), m.ouro); poe(G.bola, mul(q, T(.36, 0, .08), S(.05)), m.ouro); } poe(G.bola, mul(RO, T(0, 0, .08), S(.11, .11, .1)), m.ouro);
    const ab = t * 1.7; poe(G.bola, mul(RO, T(.76 * cos(ab), .76 * sin(ab), .05), S(.04)), m.vidro);
    lampadas(Array.from({ length: 44 }, (_, i) => { const a = i / 44 * TAU; return ap(RO, [1.0 * cos(a), 1.0 * sin(a), .09]); }), t, .1);
    // cortinas, sanefa e cordões
    for (const l of [-1, 1]) { poe(me.cortina, mul(T(l * 3.75, -1.2, -4.9), S(-l * 1.1, 1, 1)), m.cortina); const bx = l * 3.0; poe(G.rosca, mul(T(bx + l * .3, 2.55, -4.75), RX(PI / 2), S(.6, .5, 1)), m.ouroF); poe(G.cone, mul(T(bx - l * .2, 1.75 + .03 * sin(t * 2), -4.4), RZ(.08 * sin(f * PI)), S(.13, .6, .13)), m.ouroF); poe(G.bola, mul(T(bx - l * .2, 2.4, -4.4), S(.12)), m.ouroF); lampadas(Array.from({ length: 15 }, (_, i) => [l * 2.98, 2.9 + i * .42, -4.45]), t + (l > 0 ? beat / 2 : 0), .062); }
    poe(me.sanefa, T(0, 9.25, -4.6), m.cortina); poe(me.sanefa, mul(T(0, 9.24, -4.55), S(1, .12, 1.3)), m.ouroF);
    caca(-1, t, go); caca(1, t, go); dado(-2.14, 2.78, -3.3, .4, t, 0, go, 0); dado(2.14, 2.78, -3.3, .4, t, 1, go, 1);
    // mesa
    poe(me.mesa, T(0, -.36, 0), m.feltro); poe(me.almof, T(0, -.3, -2.8), m.couro); poe(G.cilindro, mul(T(0, -.12, -2.72), RZ(PI / 2), S(.025, 12, .025)), m.ouroF);
    const yA = pilha(-1.24, -1.75, 6, -.36, 0), yB = pilha(1.24, -1.75, 6, -.36, 3), yC = pilha(-2.0, -1.2, 9, -.36, 2, .42), yD = pilha(2.0, -1.2, 9, -.36, 4, .42);
    pelucia(0, -2.0, yC, -1.2, .92, t, colunas[0], go, 0); pelucia(1, -1.24, yA, -1.75, .9, t, colunas[1], go, 1); pelucia(2, 1.24, yB, -1.75, .9, t, colunas[2], go, 2); pelucia(3, 2.0, yD, -1.2, .92, t, colunas[3], go, 3);
    const palma = abs(sin(f * PI)), sal = go < .55 ? .55 * 4 * (go / .55) * (1 - go / .55) : 0;
    const bC = mul(T(-1.74, -.36, .4), RY(.38), S(.84)), bG = mul(T(1.74, -.36, .4), RY(-.38), S(.84)), com = { pisca: 0, amassa: .07 * (1 - palma), salto: sal };
    const c1 = bicho(bC, coelho, { ...com, pisca: piscar(t, 7), bracos: go < .7 ? 1 : .32 + .3 * palma, abana: sin(f * PI * 2), inclina: .1 * sin(f * PI), cabeca: .12 * sin(f * PI + .5), orelha: palma, canto: go < .7 ? 1 : .2 + .4 * palma, nod: .1 * palma });
    const ch = mul(c1.cabeca, T(.02, .32, .02), RZ(-.16)); poe(G.cilindro, mul(ch, S(.2, .035, .2)), m.preto); poe(G.cilindro, mul(ch, T(0, .13, 0), S(.135, .26, .135)), m.preto); poe(G.cilindro, mul(ch, T(0, .05, 0), S(.14, .06, .14)), m.cetim);
    bicho(bG, gato, { ...com, pisca: piscar(t, 9), bracos: go < .7 ? 1 : .5 + .45 * sin(f * PI), abana: cos(f * PI), inclina: -.1 * sin(f * PI), cabeca: -.14 * sin(f * PI + .5), orelha: 1 - palma, canto: go < .7 ? 1 : .15 + .35 * palma, fase: t * 3 });
    // leque de cartas na mão do coelho e fichas pela mesa
    for (let k = 0; k < 4; k++) poe(G.carta, mul(bC, T(.42, .62 + .2 * (go < .7 ? 1 : .3 * palma) + sal, .3), RZ((1.5 - k) * .3), T(0, .16, .004 * k), S(.26)), m.cartas[k]);
    for (const [x, z, n, k] of [[-1.2, 1.55, 2, 1], [1.15, 1.6, 3, 0], [-1.62, 1.25, 3, 4], [1.6, 1.3, 1, 2]]) pilha(x, z, n, -.36, k, .2);
    // palco: ficha gigante, com quatro pisos que acendem sob o pé certo
    poe(me.disco, T(0, 0, 0), m.tampo); poe(me.palco, T(0, 0, 0), m.borda); pintaPainel(est); poe(me.fita, RY(PI * 0), m.painel, { desl: [0, 0], emi: null }); poe(G.rosca, mul(T(0, -.02, 0), RX(PI / 2), S(1.41, 1.41, .4)), m.ouro, { reflete: 0 }); poe(G.rosca, mul(T(0, -.32, 0), RX(PI / 2), S(1.43, 1.43, .4)), m.ouro, { reflete: 0 });
    [[-.72, .1], [0, .74], [0, -.66], [.72, .1]].forEach(([x, z], c) => { const v = min(1, cv(c)); poe(G.seta, mul(T(x, .012, z), RX(-PI / 2), RZ([PI / 2, PI, 0, -PI / 2][c]), S(.4, .4, .06)), { ...m.naipe[c], brilho: .18 + 1.5 * v, sombra: false }); if (v > .04) poe(G.plano, mul(T(x, .03, z), RX(-PI / 2), S(1.2 + .5 * (1 - v))), m.halo[c], { alfa: .9 * v }); });
    // protagonista
    const P = K.pose(t, fim), gi = est.capa ? 0 : K.giroOuro(t), k = (t + 1) % 3.1, u = est.passo; let cara = 'normal'; if (est.capa) cara = 'pisca'; else if (fim) cara = floor(f / 2) % 2 ? 'sorri' : 'pisca'; else if (go > .3 && go < 1) cara = 'pisca'; else if (k < .05 || (k > .1 && k < .15)) cara = 'meio'; else if (k <= .1) cara = 'fecha'; else if (u && t - u.t < .4) cara = u.pose === 0 ? 'esq' : u.pose === 3 ? 'dir' : 'normal';
    if (est.capa) { const q = [0, .02, 0, 0, 0, 0, 0, .08, 0, -.05, -2.2, .1, -2.5, .1, 1.1, .4, 2.5, .6, -.5, .05, 0, .5, .05, 0, .3]; dama(t, q, 0, cara); } else dama(t, P, gi, cara);
    // cartas e naipes flutuando; no dourado, chuva de fichas e confete
    for (let n = 0; n < 14; n++) { const z = -4.2 + 1.6 * hash(n, 21), q = (hash(n, 22) + t * (.035 + .03 * hash(n, 23))) % 1, x = (hash(n, 24) - .5) * 5.4, M = mul(T(x + .3 * sin(t * .7 + n), 9 - q * 9, z), RY(t * (.7 + hash(n, 25)) + n), RZ(sin(t * .8 + n) * .6), RX(.4), S(.5)); if (n % 3) poe(G.carta, M, m.cartas[n % 4]); else naipe(n % 4, mul(M, S(.36)), m.ouroF); }
    const chuva = fim ? aF : go; if (chuva < 2.6 || fim) for (let n = 0; n < (fim ? 90 : 46); n++) { let e = chuva - .3 * hash(n, 31); if (fim) e %= 2.6; if (e < 0) continue; const lado = n % 2 ? 1 : -1, x = fim ? (hash(n, 32) - .5) * 5 : lado * (2.3 - e * (.7 + 1.5 * hash(n, 32))), y = fim ? 8 - e * (2.4 + 1.5 * hash(n, 33)) : -.2 + e * (6 + 3.4 * hash(n, 33)) - 4.1 * e * e, z = -1.6 + 2.8 * hash(n, 34); if (y < -.4) continue; const M = mul(T(x, y, z), RY(e * 7 + n), RX(e * 5 + n * 2)); if (n % 3 === 0) poe(me.moeda, mul(M, S(.12)), m.ouro, { reflete: 0, sombra: false }); else if (n % 3 === 1) poe(G.ficha, mul(M, S(.12, .13, .12)), m.fichaTopo[n % 5], { sombra: false }); else poe(G.plano, mul(M, S(.09, .16, 1)), m.confete[n % 5]); }
  }

  return {
    cores, ouro: '#ffc83a', fundo: ['#0a0410', '#1a0820'], titulo: 'COPY THE MOVES', sub: 'keep a straight face', elogios: ['PERFECT', 'ROYAL', 'FULL HOUSE', 'NICE HAND', 'FLUSH'], ouroTxt: 'ALL IN!', fimTxt: 'JACKPOT!',
    cena3d, icone3d: (dir, M, a) => naipe(dir, M, a), pedaco3d: (n, s, M, a) => n % 4 === 3 ? poe(G.ficha, mul(M, RX(1.2), S(1, .9, 1)), a) : naipe(s.ouro ? n % 4 : s.c, mul(M, S(.85)), a),
    luzes(t, bat, go) {   // canhões de luz e poeira dourada
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 6; n++) { const l = n % 2 ? 1 : -1, x0 = CX + l * (150 + 50 * (n >> 1)), a = PI / 2 + l * (.24 + .1 * (n >> 1)) + .2 * sin(t * .8 + n * 1.9), L = 900, w = .07; const q = g.createRadialGradient(x0, 40, 0, x0, 40, L); q.addColorStop(0, [...cores, '#ffd27a', '#ff7ab0'][n] + 'aa'); q.addColorStop(1, [...cores, '#ffd27a', '#ff7ab0'][n] + '00'); g.fillStyle = q; g.globalAlpha = .13 + .13 * bat; g.beginPath(); g.moveTo(x0 - 6, 40); g.lineTo(x0 + 6, 40); g.lineTo(x0 + cos(a - w) * L, 40 + sin(a - w) * L); g.lineTo(x0 + cos(a + w) * L, 40 + sin(a + w) * L); g.fill(); }
      g.fillStyle = '#ffdf9a'; for (let i = 0; i < 46; i++) { const y = 940 - ((hash(i, 51) * 900 + t * (10 + 22 * hash(i, 52))) % 900), x = hash(i, 53) * W + 14 * sin(t * .8 + i); g.globalAlpha = .55 * abs(sin(t * (1 + hash(i, 54)) + i)); g.beginPath(); g.arc(x, y, .7 + 1.7 * hash(i, 55), 0, TAU); g.fill(); } g.restore(); g.globalAlpha = 1;
    },
  };
};
