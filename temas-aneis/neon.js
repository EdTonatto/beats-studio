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
