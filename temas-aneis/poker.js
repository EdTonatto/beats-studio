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
    // atrás dos anéis: roleta gigante girando, holofotes e chuva de cartas
    cenario(t, al, bat) {
      g.save(); g.translate(CX, CY); g.rotate(t * .12); g.globalAlpha = .5 + .3 * al;
      for (let n = 0; n < 36; n++) { g.fillStyle = n % 18 === 0 ? '#1f8a4a' : n % 2 ? '#7a1030' : '#1a1024'; g.beginPath(); g.arc(0, 0, 600, n * TAU / 36, (n + 1) * TAU / 36); g.arc(0, 0, 300, (n + 1) * TAU / 36, n * TAU / 36, true); g.fill(); }
      g.strokeStyle = '#ffcd46'; g.lineWidth = 5; for (const r of [300, 450]) { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); } g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; for (let n = 0; n < 6; n++) { const x = n % 2 ? W : 0, a = (n % 2 ? Math.PI * .72 : Math.PI * .28) + .3 * Math.sin(t * .8 + n * 1.7); g.globalAlpha = .1 + .12 * bat; g.fillStyle = aro[n % 3]; g.beginPath(); g.moveTo(x, 150); g.lineTo(x + Math.cos(a - .07) * 1100, 150 + Math.sin(a - .07) * 1100); g.lineTo(x + Math.cos(a + .07) * 1100, 150 + Math.sin(a + .07) * 1100); g.fill(); } g.restore();
      for (let n = 0; n < 16; n++) { const y = (hash(n, 81) * 1100 + t * (34 + 40 * hash(n, 82)) * (1 + al)) % 1100 - 70, x = hash(n, 83) * W + 20 * Math.sin(t + n); g.globalAlpha = .65; n % 3 ? carta(x, y, 30, Math.sin(t * .8 + n), 'AKQJ'[n % 4], n, Math.cos(t * 1.4 + n)) : ficha(x, y, 15, aro[n % 3], t + n); }
    },
    // na frente: letreiro de lâmpadas, pilhas de fichas, caça-níqueis e curingas dançando
    moldura(t, al, bat, D) {
      const f = t * D.bpm / 60, pisca = Math.floor(f * 2);
      for (let n = 0; n < 34; n++) for (const x of [9, W - 9]) { const on = (n + pisca) % 3 === 0; disco(x, 236 + n * 21.5, 5.5, '#2a0a16'); disco(x, 236 + n * 21.5, 4, on ? '#ffe9a0' : '#9a5a20'); if (on) luz(x, 236 + n * 21.5, 20, '#ffcd46', .55); }
      for (const l of [-1, 1]) {
        const X = v => CX + l * v;
        // caça-níqueis
        g.save(); g.translate(X(214), 742 - 4 * bat); g.fillStyle = '#12060c'; g.beginPath(); g.roundRect(-46, -72, 92, 150, 14); g.fill(); g.fillStyle = l < 0 ? '#d81e48' : '#6a3ae0'; g.beginPath(); g.roundRect(-41, -67, 82, 140, 11); g.fill(); g.fillStyle = '#ffcd46'; g.beginPath(); g.roundRect(-34, -58, 68, 20, 6); g.fill(); txt('777', 0, -47, 17, '#8b0f36', 0);
        g.fillStyle = '#fff8e8'; g.fillRect(-34, -30, 68, 44); for (let k = -1; k < 2; k++) { g.save(); g.beginPath(); g.rect(k * 23 - 10, -30, 20, 44); g.clip(); const r = f * (1.5 + k * .3) % 1; for (let j = -1; j < 2; j++) naipe(k * 23, -8 + (j + r) * 32, 17, Math.floor(f * (1.5 + k * .3)) + j * 3 + 40 + k); g.restore(); g.strokeStyle = '#12060c'; g.lineWidth = 2; g.strokeRect(k * 23 - 11, -30, 22, 44); }
        for (let k = 0; k < 4; k++) disco(-24 + k * 16, 30, 5, (k + pisca) % 2 ? '#ffe9a0' : '#5a1a2a'); g.fillStyle = '#12060c'; g.fillRect(-26, 46, 52, 14); g.strokeStyle = '#c8c8d8'; g.lineWidth = 5; g.beginPath(); g.moveTo(l * -44, 0); g.lineTo(l * -56, -26 + 18 * bat); g.stroke(); disco(l * -56, -30 + 18 * bat, 8, '#ff2d55'); g.restore();
        // pilhas de fichas que pulam na batida
        for (let p = 0; p < 4; p++) { const x = X(250 - p * 38), alt = 9 - p * 2 + Math.floor(2 * hash(p, l + 5)); for (let k = 0; k < alt; k++) { const y = 948 - k * 11 - (k === alt - 1 ? 12 * bat : 0); g.fillStyle = '#0b0614'; g.beginPath(); g.ellipse(x, y + 5, 22, 8, 0, 0, TAU); g.fill(); g.fillStyle = aro[(p + k) % 3]; g.beginPath(); g.ellipse(x, y, 21, 7.5, 0, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.setLineDash([7, 7]); g.beginPath(); g.ellipse(x, y, 17, 5.5, 0, 0, TAU); g.stroke(); g.setLineDash([]); } }
        // curinga dançarino no alto do caça-níqueis
        const x = X(214), y = 640 - 16 * Math.abs(Math.sin(f * Math.PI)), c = l < 0 ? ['#7b4dff', '#ffcd46'] : ['#ff2d55', '#46dcff'];
        g.lineCap = 'round'; for (const s of [-1, 1]) { g.strokeStyle = '#0b0614'; g.lineWidth = 10; g.beginPath(); g.moveTo(x + s * 10, y - 2); g.lineTo(x + s * 32, y - 22 - 16 * Math.sin(f * Math.PI + s)); g.stroke(); g.strokeStyle = c[0]; g.lineWidth = 6; g.stroke(); disco(x + s * 32, y - 22 - 16 * Math.sin(f * Math.PI + s), 6, '#fff'); g.fillStyle = '#0b0614'; g.fillRect(x + s * 9 - 5, y + 16, 10, 18); }
        g.fillStyle = '#0b0614'; g.beginPath(); g.roundRect(x - 18, y - 14, 36, 38, 9); g.fill(); g.fillStyle = c[0]; g.fillRect(x - 14, y - 10, 14, 30); g.fillStyle = c[1]; g.fillRect(x, y - 10, 14, 30);
        for (const s of [-1, 0, 1]) { g.fillStyle = '#0b0614'; g.beginPath(); g.moveTo(x + s * 8 - 13, y - 38); g.lineTo(x + s * 27, y - 68 + Math.abs(s) * 14); g.lineTo(x + s * 8 + 13, y - 38); g.fill(); g.fillStyle = c[(s + 2) % 2]; g.beginPath(); g.moveTo(x + s * 8 - 8, y - 40); g.lineTo(x + s * 25, y - 61 + Math.abs(s) * 14); g.lineTo(x + s * 8 + 8, y - 40); g.fill(); disco(x + s * 27, y - 68 + Math.abs(s) * 14, 5, '#ffe9a0'); }
        disco(x, y - 26, 20, '#0b0614'); disco(x, y - 26, 16.5, '#fff3e4'); for (const s of [-1, 1]) { disco(x + s * 6, y - 28, 3, '#0b0614'); disco(x + s * 10, y - 21, 3, '#ff8aa0'); } g.strokeStyle = '#0b0614'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y - 23, 6, .2, Math.PI - .2); g.stroke();
      }
    },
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
