// Neon eletrônico: serve para qualquer música.
TEMAS_ANEIS.neon = ({ g, W, H, CX, CY, TAU, txt, disco, luz, hash, pulso, sm }) => {
  const aro = ['#1fd3f2', '#ff3d9a', '#8cff4d'];
  function poligono(x, y, r, lados, ang, cor, cheio) {
    g.beginPath(); for (let i = 0; i < lados; i++) g[i ? 'lineTo' : 'moveTo'](x + Math.cos(ang + i * TAU / lados) * r, y + Math.sin(ang + i * TAU / lados) * r); g.closePath();
    if (cheio) { g.fillStyle = cor; g.fill(); } else { g.strokeStyle = cor; g.lineWidth = Math.max(2, r * .16); g.stroke(); }
  }
  const orbe = (x, y, r, cor) => { disco(x, y, r, cor); disco(x, y, r * .62, '#fff'); };
  return {
    fundo: ['#050714', '#160a30'], brilho: '#2436c8', clarao: '#bff4ff', aro, preso: '#ff3d9a', livre: '#1fd3f2',
    titulo: 'WILL IT ESCAPE?', sub: n => `${n} rings. one ball.`,
    // atrás dos anéis: sol de listras, estrelas, túnel de polígonos e lasers
    cenario(t, al, bat, D) {
      for (let i = 0; i < 70; i++) { g.globalAlpha = .3 + .6 * Math.abs(Math.sin(t * (1 + hash(i, 91)) + i)); disco(hash(i, 92) * W, 150 + hash(i, 93) * 760, .8 + 1.8 * hash(i, 94), '#fff'); }
      g.globalAlpha = .28 + .3 * al; g.save(); g.beginPath(); g.arc(CX, CY, 250 + 14 * bat, 0, TAU); g.clip(); const q = g.createLinearGradient(0, CY - 250, 0, CY + 250); q.addColorStop(0, '#ffb03a'); q.addColorStop(.5, '#ff3d9a'); q.addColorStop(1, '#5a1ad0'); g.fillStyle = q; g.fillRect(0, CY - 270, W, 540); g.fillStyle = '#160a30'; for (let k = 0; k < 9; k++) g.fillRect(0, CY - 20 + k * 32 + (t * 16) % 32, W, 5 + k * 2); g.restore();
      for (let k = 0; k < 7; k++) { const p = (k / 7 + t * .09 * (1 + al)) % 1; g.globalAlpha = (.16 + .2 * al) * p; poligono(CX, CY, 60 + 620 * p * p, 6, t * .25 + k, aro[k % 3], false); }
      g.save(); g.globalCompositeOperation = 'lighter'; for (let n = 0; n < 8; n++) { const x = n % 2 ? W : 0, a = (n % 2 ? Math.PI : 0) + .75 * Math.sin(t * .9 + n * 1.3); g.globalAlpha = .25 + .5 * bat * (n % 4 === Math.floor(t * D.bpm / 60) % 4 ? 1 : .3); g.strokeStyle = aro[n % 3]; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 260 + (n >> 1) * 150); g.lineTo(x + Math.cos(a) * 900, 260 + (n >> 1) * 150 + Math.sin(a) * 900); g.stroke(); } g.restore();
    },
    // na frente: cidade com equalizador nas janelas, caixas de som e robôs dançando nos cantos
    moldura(t, al, bat, D) {
      const f = t * D.bpm / 60, passo = Math.floor(f * 2);
      for (const l of [-1, 1]) for (let i = 0; i < 6; i++) {
        const larg = 30, x = CX + l * (255 - i * 28) - larg / 2, h = (250 - i * 38) * (.75 + .3 * hash(i, l + 4)); g.fillStyle = '#05030f'; g.fillRect(x - 2, H - h - 3, larg + 4, h + 3); g.fillStyle = ['#241058', '#1a1a5e', '#38104e'][i % 3]; g.fillRect(x, H - h, larg, h);
        const nivel = 2 + Math.floor((h / 15 - 2) * (.3 + .7 * hash(i * 7 + l, passo)) * (.45 + .55 * al)); for (let j = 0; j < h / 15 - 1; j++) for (let k = 0; k < 3; k++) { g.fillStyle = j < nivel ? aro[j > nivel - 3 ? 1 : (i + k) % 2 ? 0 : 2] : '#0f0a2c'; g.fillRect(x + 4 + k * 8, H - 12 - j * 15, 6, 9); }
        g.fillStyle = aro[i % 3]; g.fillRect(x, H - h, larg, 3); if (i % 2 === 0) { g.fillRect(x + 14, H - h - 18, 2, 18); disco(x + 15, H - h - 19, 3.5, passo % 2 ? '#ff3d9a' : '#5a1a3a'); }
      }
      for (const l of [-1, 1]) {   // robô sobre a caixa de som
        const x = CX + l * 222, y = 640 - 18 * Math.abs(Math.sin(f * Math.PI)), c = l < 0 ? '#1fd3f2' : '#ff3d9a', up = Math.sin(f * Math.PI + (l > 0 ? 1.5 : 0));
        g.fillStyle = '#05030f'; g.beginPath(); g.roundRect(x - 40, 676, 80, 96, 10); g.fill(); g.fillStyle = '#2a1a66'; g.beginPath(); g.roundRect(x - 36, 680, 72, 88, 8); g.fill(); for (const [yy, r] of [[738, 22], [700, 13]]) { disco(x, yy, r + 3 * bat, '#05030f'); disco(x, yy, r * .72 + 3 * bat, c); disco(x, yy, r * .32, '#fff'); } luz(x, 730, 70, c, .3 + .5 * bat);
        g.lineCap = 'round'; for (const s of [-1, 1]) { for (const [cor, w] of [['#05030f', 12], ['#c9cfe6', 7]]) { g.strokeStyle = cor; g.lineWidth = w; g.beginPath(); g.moveTo(x + s * 14, y - 4); g.lineTo(x + s * 32, y - 8 - 10 * s * up); g.lineTo(x + s * 34, y - 14 - 30 * s * up); g.stroke(); g.beginPath(); g.moveTo(x + s * 8, y + 18); g.lineTo(x + s * 13, 674); g.stroke(); } disco(x + s * 34, y - 14 - 30 * s * up, 7, c); }
        g.fillStyle = '#05030f'; g.beginPath(); g.roundRect(x - 21, y - 16, 42, 40, 8); g.fill(); g.fillStyle = '#c9cfe6'; g.beginPath(); g.roundRect(x - 17, y - 12, 34, 32, 6); g.fill(); disco(x, y + 4, 8, c); g.fillStyle = '#05030f'; g.beginPath(); g.roundRect(x - 27, y - 58, 54, 42, 11); g.fill(); g.fillStyle = '#e4e8ff'; g.beginPath(); g.roundRect(x - 23, y - 54, 46, 34, 8); g.fill(); g.fillStyle = '#05030f'; g.fillRect(x - 18, y - 46, 36, 18); g.fillStyle = c; for (const s of [-1, 1]) g.fillRect(x + s * 9 - 4, y - 43, 8, bat > .5 ? 4 : 11); g.strokeStyle = '#c9cfe6'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 58); g.lineTo(x, y - 70); g.stroke(); disco(x, y - 72, 5, aro[passo % 3]);
      }
    },
    enfeite: (x, y, s, k) => poligono(x, y, s / 2, 3 + k % 3, k, aro[k % 3], k % 2 === 0),
    voador: (x, y, s, ang, n) => poligono(x, y, s / 2, 3 + n % 4, ang, aro[n % 3], false),
    bola: (x, y, r, al) => orbe(x, y, r, al > .5 ? '#1fd3f2' : '#ff3d9a'),
    final(a, t, D) {
      const b = 60 / D.bpm, p = pulso(t, D.beats, 6);
      luz(CX, CY, 600, '#1fd3f2', .9 * Math.exp(-a * 2.2) + .2 + .2 * p);
      for (let i = 0; i < 27; i++) { const h = (40 + 200 * hash(i, conta(t, D.beats) % 64)) * (.35 + .65 * p) * sm(a / .5); g.fillStyle = aro[i % 3]; g.fillRect(i * 20 + 3, H - h, 14, h); }
      for (let n = 0; n < 9; n++) {   // fogos, um por meia batida
        const e = a - n * b / 2; if (e < 0 || e > 1.1) continue; const x = 80 + hash(n, 71) * 380, y = 200 + hash(n, 72) * 480;
        for (let k = 0; k < 28; k++) { const an = k * TAU / 28, v = 90 + 110 * hash(n, k); g.globalAlpha = 1 - e / 1.1; disco(x + Math.cos(an) * v * e, y + Math.sin(an) * v * e + 90 * e * e, 4, aro[n % 3]); }
        g.globalAlpha = 1;
      }
      const z = sm((a - .1) / .35), esc = 1 + .5 * (1 - z) + .06 * p;
      g.save(); g.translate(CX, 360); g.scale(esc, esc); g.globalAlpha = z; txt('ESCAPED!', 0, 0, 80, '#1fd3f2', 12); g.restore();
      const y = CY + 90 - Math.abs(Math.sin(a * Math.PI / b)) * 70; luz(CX, y, 110, '#ff3d9a', .9); orbe(CX, y, 30, '#ff3d9a');
    },
  };
};
