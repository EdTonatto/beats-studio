// Cassino neon: fichas, naipes, cartas voando e royal flush no final.
TEMAS_ANEIS.poker = ({ g, W, H, CX, CY, TAU, txt, disco, luz, hash, pulso, sm }) => {
  function naipe(x, y, s, k, cor) {
    const r = s / 2; g.save(); g.translate(x, y); g.fillStyle = cor || (k % 2 ? '#f5f5fa' : '#ff2d55'); g.beginPath();
    const bolinha = (cx, cy, q) => { g.moveTo(cx + q, cy); g.arc(cx, cy, q, 0, TAU); };
    const tri = (...p) => { g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.closePath(); };
    k %= 4;
    if (k === 0) { bolinha(-r * .45, -r * .25, r * .5); bolinha(r * .45, -r * .25, r * .5); tri(-r * .92, -r * .08, r * .92, -r * .08, 0, r); }
    else if (k === 1) { bolinha(-r * .45, r * .12, r * .5); bolinha(r * .45, r * .12, r * .5); tri(-r * .92, -r * .05, 0, -r, r * .92, -r * .05); tri(0, r * .2, r * .38, r, -r * .38, r); }
    else if (k === 2) { g.moveTo(0, -r); g.lineTo(r * .72, 0); g.lineTo(0, r); g.lineTo(-r * .72, 0); }
    else { bolinha(0, -r * .48, r * .42); bolinha(-r * .48, r * .14, r * .42); bolinha(r * .48, r * .14, r * .42); tri(0, -r * .1, r * .38, r, -r * .38, r); }
    g.fill('nonzero'); g.restore();
  }
  function carta(x, y, w, ang, valor, k, virada = 1) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(Math.max(.04, Math.abs(virada)), 1); const h = w * 1.45;
    g.fillStyle = virada > 0 ? '#f7f4fb' : '#8b0f36'; g.strokeStyle = '#ffcd46'; g.lineWidth = Math.max(2, w * .04); g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * .12); g.fill(); g.stroke();
    if (virada > 0) { const c = k % 2 ? '#14101c' : '#e0163f'; txt(valor, -w * .24, -h * .34, w * .28, c, 0); naipe(0, h * .06, w * .62, k, c); } else naipe(0, 0, w * .5, 1, '#ffcd46');
    g.restore();
  }
  function ficha(x, y, r, cor, ang) {
    g.save(); g.translate(x, y); g.rotate(ang); disco(0, 0, r, '#f7f4fb'); g.strokeStyle = cor; g.lineWidth = r * .34; g.setLineDash([r * .42, r * .36]);
    g.beginPath(); g.arc(0, 0, r * .8, 0, TAU); g.stroke(); g.setLineDash([]); naipe(0, 0, r, 1, '#14101c'); g.restore();
  }
  const aro = ['#ff2d55', '#7b4dff', '#ffcd46'];
  return {
    fundo: ['#0b0614', '#2a0726'], brilho: '#c01468', clarao: '#ffe1a0', aro, preso: '#46dcff', livre: '#ffcd46',
    titulo: 'WILL IT ESCAPE?', sub: n => `${n} rings. one ball.`,
    enfeite: (x, y, s, k) => naipe(x, y, s, k),
    voador: (x, y, s, ang, n) => carta(x, y, s, ang, 'AKQJ'[n % 4], n),
    bola: (x, y, r, al, ang) => ficha(x, y, r, al > .5 ? '#ff2d55' : '#7b4dff', ang),
    final(a, t, D) {
      const b = 60 / D.bpm;
      luz(CX, CY, 600, '#ffd36b', .95 * Math.exp(-a * 2.2) + .25);
      g.save(); g.translate(CX, CY); g.rotate(a * .35); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .11 * sm(a);
      for (let n = 0; n < 18; n++) { g.rotate(TAU / 18); g.fillStyle = '#ffcd46'; g.beginPath(); g.moveTo(0, 0); g.lineTo(640, -42); g.lineTo(640, 42); g.fill(); } g.restore();
      for (let r = 0; r < 3; r++) { const p = a * 1.6 - r * .18; if (p > 0 && p < 1) { g.strokeStyle = aro[r]; g.lineWidth = 18 * (1 - p); g.beginPath(); g.arc(CX, CY, p * 600, 0, TAU); g.stroke(); } }
      for (let n = 0; n < 70; n++) {
        const v = 260 + 360 * hash(n, 61), y = -60 - hash(n, 62) * 700 + v * a, x = hash(n, 63) * W + Math.sin(a * 3 + n) * 16; if (y < -30 || y > H + 30) continue;
        g.save(); g.translate(x, y); g.scale(Math.max(.15, Math.abs(Math.cos(a * 6 + n))), 1); ficha(0, 0, 13, aro[n % 3], 0); g.restore();
      }
      ['10', 'J', 'Q', 'K', 'A'].forEach((v, n) => {
        const e = a - .25 - n * b / 2; if (e < 0) return; const p = sm(e / .35), an = (n - 2) * .23;
        carta(CX + Math.sin(an) * 270 * p, 610 - Math.cos(an) * 120 * p + 420 * (1 - p) - 10 * pulso(t, D.beats, 7), 104, an * p, v, 1, -1 + 2 * sm((e - .12) / .3));
      });
      const z = sm((a - .1) / .35), esc = 1 + .5 * (1 - z) + .05 * pulso(t, D.beats, 7);
      g.save(); g.translate(CX, 270); g.scale(esc, esc); g.globalAlpha = z; txt('ESCAPED!', 0, 0, 76, '#ffcd46', 12); g.restore();
      if (a > .25 + b * 2.5) txt('ROYAL FLUSH', CX, 350, 38, '#fff', 8);
      const q = sm(a / .8), y = CY + (800 - CY) * q - Math.abs(Math.sin(a * Math.PI / b)) * 60 * q;
      luz(CX, y, 80, '#ffcd46', .8); ficha(CX, y, 26, '#ff2d55', a * 5);
    },
  };
};
