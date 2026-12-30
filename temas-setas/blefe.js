// Mesa de pôquer de alto risco: feltro verde, roleta girando ao fundo, fichas em pilhas, cartas voando.
// Quem dança é uma carta viva (a Dama de Copas), de máscara lisa, sem mexer o rosto. Cada coluna é um naipe.
TEMAS_SETAS.blefe = ({ g, W, H, CX, TAU, txt, disco, luz, hash, pulso, sm, clamp, forma, linha }) => {
  const cores = ['#8b5cff', '#26c6ff', '#33f29a', '#ff2d55'];   // espadas, ouros, paus, copas
  function naipe(x, y, s, k, cor) {
    const r = s / 2; g.save(); g.translate(x, y); g.fillStyle = cor; g.beginPath();
    const bola = (cx, cy, q) => { g.moveTo(cx + q, cy); g.arc(cx, cy, q, 0, TAU); };
    const tri = (...p) => { g.moveTo(p[0], p[1]); g.lineTo(p[2], p[3]); g.lineTo(p[4], p[5]); g.closePath(); };
    if (k === 3) { bola(-r * .45, -r * .25, r * .5); bola(r * .45, -r * .25, r * .5); tri(-r * .92, -r * .08, r * .92, -r * .08, 0, r); }
    else if (k === 0) { bola(-r * .45, r * .12, r * .5); bola(r * .45, r * .12, r * .5); tri(-r * .92, -r * .05, 0, -r, r * .92, -r * .05); tri(0, r * .2, r * .38, r, -r * .38, r); }
    else if (k === 1) { g.moveTo(0, -r); g.lineTo(r * .72, 0); g.lineTo(0, r); g.lineTo(-r * .72, 0); }
    else { bola(0, -r * .48, r * .42); bola(-r * .48, r * .14, r * .42); bola(r * .48, r * .14, r * .42); tri(0, -r * .1, r * .38, r, -r * .38, r); }
    g.fill(); g.restore();
  }
  function carta(x, y, w, ang, k, frente = 1) {
    g.save(); g.translate(x, y); g.rotate(ang); g.scale(Math.max(.05, Math.abs(frente)), 1); const h = w * 1.42;
    g.fillStyle = frente > 0 ? '#f6f1e6' : '#7a0c26'; g.strokeStyle = '#d9b24a'; g.lineWidth = Math.max(1.5, w * .05);
    g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, w * .12); g.fill(); g.stroke();
    if (frente > 0) naipe(0, 0, w * .55, k, k === 1 || k === 3 ? '#d4143c' : '#15111c');
    else { g.strokeStyle = '#d9b24a88'; g.strokeRect(-w * .32, -h * .36, w * .64, h * .72); }
    g.restore();
  }
  function ficha(x, y, r, cor, ang = 0) {
    g.save(); g.translate(x, y); g.rotate(ang); disco(0, 0, r, '#f6f1e6'); g.strokeStyle = cor; g.lineWidth = r * .36; g.setLineDash([r * .45, r * .35]);
    g.beginPath(); g.arc(0, 0, r * .8, 0, TAU); g.stroke(); g.setLineDash([]); disco(0, 0, r * .48, cor); g.restore();
  }
  function pilha(x, y, n, cor, r = 16) { for (let i = 0; i < n; i++) { g.fillStyle = '#000'; g.beginPath(); g.ellipse(x, y - i * 6 + 2, r + 2, r * .42 + 2, 0, 0, TAU); g.fill(); g.fillStyle = i % 2 ? '#f6f1e6' : cor; g.beginPath(); g.ellipse(x, y - i * 6, r, r * .42, 0, 0, TAU); g.fill(); } }
  return {
    cores, ouro: '#ffcc33', fundo: ['#07060d', '#12081c'],
    titulo: 'COPY THE MOVES', sub: 'keep a straight face', elogios: ['PERFECT', 'ROYAL', 'FULL HOUSE', 'NICE HAND'], ouroTxt: 'ALL IN!', fimTxt: 'JACKPOT!',
    cenario(t, bat, D) {
      const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#07060d'); q.addColorStop(.55, '#1a0a24'); q.addColorStop(1, '#0a0510'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      // roleta enorme girando atrás das setas
      const rx = CX, ry = 430, R = 300, giro = t * .5 + 1.5 * sm((t % (60 / D.bpm * 8)) / (60 / D.bpm * 8));
      g.save(); g.globalAlpha = .28 + .12 * bat;
      for (let n = 0; n < 37; n++) {
        const a0 = giro + n * TAU / 37, a1 = a0 + TAU / 37;
        g.fillStyle = n === 0 ? '#1f8a4c' : n % 2 ? '#a3122f' : '#151018'; g.beginPath(); g.moveTo(rx, ry); g.arc(rx, ry, R, a0, a1); g.fill();
      }
      disco(rx, ry, R * .62, '#2a1608'); g.strokeStyle = '#d9b24a'; g.lineWidth = 6; g.beginPath(); g.arc(rx, ry, R, 0, TAU); g.stroke(); g.beginPath(); g.arc(rx, ry, R * .62, 0, TAU); g.stroke();
      for (let n = 0; n < 4; n++) { const a = giro * 1.3 + n * TAU / 4; g.lineWidth = 10; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + Math.cos(a) * R * .55, ry + Math.sin(a) * R * .55); g.stroke(); }
      g.restore();
      // letreiro de lâmpadas em volta da tela, piscando no tempo
      const nb = Math.floor(t / (60 / D.bpm * .5));
      for (let i = 0; i < 44; i++) {
        const p = i / 44, [x, y] = p < .25 ? [12 + p * 4 * (W - 24), 12] : p < .5 ? [W - 12, 12 + (p - .25) * 4 * (H * .7)] : p < .75 ? [W - 12 - (p - .5) * 4 * (W - 24), 12 + H * .7] : [12, 12 + H * .7 - (p - .75) * 4 * (H * .7)];
        if (y > H * .7 - 4) continue;
        const aceso = (i + nb) % 3 === 0; disco(x, y, 4.5, aceso ? '#ffe9a0' : '#5a4420'); if (aceso) luz(x, y, 16, '#ffcc33', .6);
      }
      // cartas caindo devagar ao fundo
      for (let n = 0; n < 9; n++) { const y = (hash(n, 1) * 760 + t * (30 + 25 * hash(n, 2))) % 760 - 40; g.globalAlpha = .35; carta(hash(n, 3) * W, y, 30, t * (hash(n, 4) - .5) * 2, n % 4, Math.cos(t * 1.5 + n)); }
      g.globalAlpha = 1;
      // mesa de feltro em perspectiva, com borda de madeira
      g.fillStyle = '#3b1d0c'; g.beginPath(); g.moveTo(-40, 960); g.lineTo(60, 668); g.lineTo(W - 60, 668); g.lineTo(W + 40, 960); g.fill();
      const f = g.createLinearGradient(0, 676, 0, H); f.addColorStop(0, '#0d4a2a'); f.addColorStop(1, '#127a42'); g.fillStyle = f;
      g.beginPath(); g.moveTo(-10, 960); g.lineTo(72, 678); g.lineTo(W - 72, 678); g.lineTo(W + 10, 960); g.fill();
      g.strokeStyle = '#e9d9a6'; g.globalAlpha = .35; g.lineWidth = 2; g.beginPath(); g.ellipse(CX, 830, 200, 70, 0, 0, TAU); g.stroke(); g.globalAlpha = 1;
      pilha(52, 905, 6 + (pulso(t, D.beats, 6) > .5 ? 1 : 0), '#d4143c', 20); pilha(98, 940, 4, '#15111c', 20);
      pilha(W - 52, 910, 5, '#26c6ff', 20); pilha(W - 98, 945, 7, '#ffcc33', 20);
    },
    palco(t, bat) { luz(CX, 880, 220, '#ffcc33', .2 + .3 * bat); g.fillStyle = '#00000066'; g.beginPath(); g.ellipse(CX, 932, 110, 15, 0, 0, TAU); g.fill(); },
    seta(x, y, s, dir, cor, ouro) {
      forma(x, y, s, dir); g.fillStyle = cor; g.fill(); g.lineWidth = 5; g.strokeStyle = ouro ? '#fff' : '#000'; g.stroke();
      forma(x, y, s * .72, dir); g.lineWidth = 2; g.strokeStyle = '#ffffff88'; g.stroke();
      naipe(x, y, s * .3, dir, ouro ? '#7a4a00' : '#ffffffdd');
    },
    particula(x, y, s, k, cor) { naipe(x, y, s * 1.6, Math.floor(k) % 4, cor); },
    dancarino(J, t) {
      const s = J.s; g.lineCap = g.lineJoin = 'round';
      const bE = [J.ombros[0], J.cotovelos[0], J.maos[0]], bD = [J.ombros[1], J.cotovelos[1], J.maos[1]], pE = [J.quadris[0], J.joelhos[0], J.pes[0]], pD = [J.quadris[1], J.joelhos[1], J.pes[1]];
      for (const p of [pE, pD]) { linha(p, 20 * s, '#000'); linha(p, 13 * s, '#15111c'); }
      for (const p of J.pes) { disco(p[0], p[1] - 3 * s, 11 * s, '#000'); disco(p[0], p[1] - 3 * s, 8 * s, '#d4143c'); }
      for (const b of [bE, bD]) { linha(b, 19 * s, '#000'); linha(b, 12 * s, '#f6f1e6'); }
      for (const m of J.maos) { disco(...m, 10 * s, '#000'); disco(...m, 7 * s, '#d4143c'); }
      // o corpo é uma carta: a Dama de Copas
      const [px, py] = J.pescoco, [qx, qy] = J.quadril, ang = Math.atan2(qx - px, py - qy), mx = (px + qx) / 2, my = (py + qy) / 2;
      g.save(); g.translate(mx, my); g.rotate(-ang);
      g.fillStyle = '#000'; g.beginPath(); g.roundRect(-34 * s, -46 * s, 68 * s, 96 * s, 9 * s); g.fill();
      g.fillStyle = '#f6f1e6'; g.beginPath(); g.roundRect(-31 * s, -43 * s, 62 * s, 90 * s, 7 * s); g.fill();
      g.strokeStyle = '#d9b24a'; g.lineWidth = 2 * s; g.strokeRect(-24 * s, -36 * s, 48 * s, 76 * s);
      naipe(0, 2 * s, 30 * s, 3, '#d4143c'); txt('Q', -20 * s, -30 * s, 14 * s, '#d4143c', 0); txt('Q', 20 * s, 36 * s, 14 * s, '#d4143c', 0);
      g.restore();
      // cabeça: máscara lisa e coroa; o rosto nunca muda
      const [hx, hy] = J.cabeca, r = J.r;
      disco(hx, hy, r + 3.5 * s, '#000'); disco(hx, hy, r, '#eef0f6');
      g.fillStyle = '#15111c'; g.beginPath(); g.ellipse(hx - r * .38, hy - r * .05, r * .2, r * .09, 0, 0, TAU); g.ellipse(hx + r * .38, hy - r * .05, r * .2, r * .09, 0, 0, TAU); g.fill();
      linha([[hx - r * .3, hy + r * .45], [hx + r * .3, hy + r * .45]], 2.5 * s, '#15111c');
      g.fillStyle = '#000'; g.beginPath();
      g.moveTo(hx - r * .9, hy - r * .7); g.lineTo(hx - r * .9, hy - r * 1.45); g.lineTo(hx - r * .45, hy - r * 1.05); g.lineTo(hx, hy - r * 1.6); g.lineTo(hx + r * .45, hy - r * 1.05); g.lineTo(hx + r * .9, hy - r * 1.45); g.lineTo(hx + r * .9, hy - r * .7); g.closePath(); g.fill();
      g.fillStyle = '#ffcc33'; g.beginPath();
      g.moveTo(hx - r * .78, hy - r * .78); g.lineTo(hx - r * .78, hy - r * 1.28); g.lineTo(hx - r * .42, hy - r * .92); g.lineTo(hx, hy - r * 1.44); g.lineTo(hx + r * .42, hy - r * .92); g.lineTo(hx + r * .78, hy - r * 1.28); g.lineTo(hx + r * .78, hy - r * .78); g.closePath(); g.fill();
      disco(hx, hy - r * 1.1, 3 * s, '#d4143c'); luz(hx, hy - r * 1.1, 18 * s, '#ffcc33', .25 + .25 * Math.abs(Math.sin(t * 4)));
    },
    final(a, t, D) {
      luz(CX, 420, 620, '#ffcc33', .8 * Math.exp(-a * 2) + .2);
      for (let n = 0; n < 60; n++) {
        const v = 240 + 320 * hash(n, 61), y = -40 - hash(n, 62) * 700 + v * a; if (y < -30 || y > H + 30) continue;
        g.save(); g.translate(hash(n, 63) * W + Math.sin(a * 3 + n) * 14, y); g.scale(Math.max(.15, Math.abs(Math.cos(a * 6 + n))), 1); ficha(0, 0, 13, cores[n % 4]); g.restore();
      }
      [0, 1, 2, 3].forEach(k => { const e = sm((a - .2 - k * .12) / .35); if (e > 0) carta(CX + (k - 1.5) * 92 * e, 560 + 300 * (1 - e), 78, (k - 1.5) * .15 * e, k, -1 + 2 * sm((a - .35 - k * .12) / .3)); });
      const z = sm(a / .35); g.save(); g.translate(CX, 360); g.scale(1 + .5 * (1 - z), 1 + .5 * (1 - z)); g.globalAlpha = z; txt('JACKPOT!', 0, 0, 78, '#ffcc33', 12); g.restore(); g.globalAlpha = 1;
      if (a > .5) txt(`${D.passos.length} MOVES, NO BLINK`, CX, 440, 30, '#fff', 7);
    },
  };
};
