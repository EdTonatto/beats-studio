// Fliperama de dança neon: grade em perspectiva, estrelas, robô dançarino com visor.
TEMAS_SETAS.neon = ({ g, W, H, CX, TAU, txt, disco, luz, hash, sm, clamp, linha }) => {
  const cores = ['#c86bff', '#1fd3f2', '#39ff8f', '#ff9d2e'];
  // cidade cheia: prédios com equalizador, carros voadores, letreiros, fliperamas e robozinhos na pista
  function robo(x, y, k, n, f, bat) {
    const c = cores[n % 4], up = Math.sin(f * Math.PI + n), pulo = 10 * Math.abs(Math.sin(f * Math.PI + n * .5)); g.save(); g.translate(x, y - pulo * k); g.scale(k, k); g.lineCap = g.lineJoin = 'round';
    for (const s of [-1, 1]) { linha([[s * 8, -26], [s * (12 + 4 * up * s), -4]], 11, '#05020f'); linha([[s * 8, -26], [s * (12 + 4 * up * s), -4]], 6, '#8a93b8'); const m = [s * 34, -52 - 32 * up * s]; linha([[s * 16, -50], [s * 30, -52], m], 11, '#05020f'); linha([[s * 16, -50], [s * 30, -52], m], 6, '#8a93b8'); disco(...m, 7, '#05020f'); disco(...m, 5, c); }
    const cx = (w, h, y0, cor, r = 6) => { g.fillStyle = '#05020f'; g.beginPath(); g.roundRect(-w / 2 - 3, y0 - 3, w + 6, h + 6, r + 2); g.fill(); g.fillStyle = cor; g.beginPath(); g.roundRect(-w / 2, y0, w, h, r); g.fill(); };
    cx(34, 34, -58, '#c9cfe6'); disco(0, -40, 8, c); disco(0, -40, 4, '#fff');
    if (n % 3 === 0) { disco(0, -80, 21, '#05020f'); disco(0, -80, 18, '#e4e8ff'); disco(0, -80, 11, '#0b0320'); disco(4 * Math.sin(f), -80, 6, c); } else if (n % 3 === 1) { cx(44, 30, -94, c); g.fillStyle = '#0b0320'; g.fillRect(-17, -88, 34, 16); g.fillStyle = '#fff'; for (const s of [-1, 1]) g.fillRect(s * 9 - 4, -85, 8, bat > .5 ? 3 : 10); } else { cx(38, 34, -96, '#e4e8ff', 16); g.fillStyle = '#0b0320'; g.beginPath(); g.roundRect(-15, -88, 30, 14, 7); g.fill(); g.fillStyle = c; g.fillRect(-12 + 14 * Math.abs(up), -85, 9, 8); for (const s of [-1, 1]) linha([[s * 12, -98], [s * 18, -110]], 4, c); }
    g.restore();
  }
  function cidade(t, bat, D) {
    const f = t * D.bpm / 60, p = Math.floor(f * 2);
    for (let i = 0; i < 16; i++) { const x = i * 35 - 10, meio = Math.abs(x + 16 - CX) / 270, h = 60 + 330 * meio * (.6 + .5 * hash(i, 31)); g.fillStyle = '#05020f'; g.fillRect(x - 2, 700 - h - 3, 36, h + 3); g.fillStyle = ['#1c0f52', '#2a1068', '#14184e'][i % 3]; g.fillRect(x, 700 - h, 32, h); const nivel = Math.floor(h / 16 * (.35 + .65 * hash(i, p + 60))); for (let j = 0; j < h / 16 - 1; j++) for (let k = 0; k < 3; k++) { const on = j < nivel; g.fillStyle = on ? cores[(i + (j >> 2)) % 4] : '#0c0730'; g.globalAlpha = on ? .85 : 1; g.fillRect(x + 4 + k * 9, 700 - 13 - j * 16, 6, 9); } g.globalAlpha = 1; g.fillStyle = cores[i % 4]; g.fillRect(x, 700 - h, 32, 3); }
    for (let n = 0; n < 5; n++) { const d = n % 2 ? 1 : -1, x = ((hash(n, 41) * 700 + t * (50 + 40 * hash(n, 42)) * d) % 700 + 700) % 700 - 80, y = 300 + n * 58, c = cores[n % 4]; luz(x, y + 10, 40, c, .6); g.save(); g.translate(x, y); g.scale(d, 1); g.fillStyle = '#05020f'; g.beginPath(); g.roundRect(-32, -9, 64, 20, 9); g.fill(); g.fillStyle = c; g.beginPath(); g.roundRect(-29, -6, 58, 14, 6); g.fill(); g.fillStyle = '#05020f'; g.beginPath(); g.moveTo(-17, -6); g.lineTo(-9, -20); g.lineTo(12, -20); g.lineTo(20, -6); g.fill(); g.fillStyle = '#b8f4ff'; g.beginPath(); g.moveTo(-11, -7); g.lineTo(-6, -16); g.lineTo(10, -16); g.lineTo(14, -7); g.fill(); disco(30, 1, 4, '#fff'); g.restore(); }
    for (const l of [-1, 1]) {   // fliperamas nas laterais
      const x = CX + l * 232, y = 800; g.fillStyle = '#05020f'; g.beginPath(); g.roundRect(x - 42, y - 158, 84, 160, 8); g.fill(); g.fillStyle = l < 0 ? '#6a2ad8' : '#1a7ad0'; g.beginPath(); g.roundRect(x - 38, y - 154, 76, 152, 6); g.fill(); g.fillStyle = '#ffd23c'; g.fillRect(x - 32, y - 148, 64, 18); txt(l < 0 ? 'DANCE' : 'BEATS', x, y - 138, 14, '#2a0750', 0); g.fillStyle = '#05020f'; g.fillRect(x - 31, y - 124, 62, 56);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) if (hash(i + j * 5, p + l) > .45) { g.fillStyle = cores[(i + j) % 4]; g.fillRect(x - 28 + i * 12, y - 120 + j * 13, 9, 9); } luz(x, y - 96, 70, cores[p % 4], .4); for (let i = 0; i < 3; i++) disco(x - 16 + i * 16, y - 54, 5, cores[(i + p) % 4]);
    }
    for (let n = 0; n < 6; n++) robo(60 + n * 84, 728, .62, n, f, bat);
    for (let n = 0; n < 4; n++) { const l = n % 2 ? 1 : -1; robo(CX + l * (165 + (n >> 1) * 52), 850 + (n >> 1) * 62, 1.05 + .15 * (n >> 1), n + 5, f, bat); }
  }
  return {
    cores, ouro: '#ffd23c', fundo: ['#07031a', '#1d0638'],
    titulo: 'COPY THE MOVES', sub: 'dance with the robot', elogios: ['PERFECT', 'GREAT', 'ELECTRIC', 'NICE MOVE'], ouroTxt: 'POWER JUMP!', fimTxt: 'SYSTEM GROOVED!',
    cenario(t, bat, D) {
      const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#07031a'); q.addColorStop(.62, '#2a0750'); q.addColorStop(1, '#0b0320'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 60; i++) disco(hash(i, 1) * W, hash(i, 2) * 620, .8 + 1.6 * hash(i, 3), `rgba(255,255,255,${.25 + .5 * Math.abs(Math.sin(t * (1 + hash(i, 4) * 2) + i))})`);
      // sol de grade atrás do palco
      luz(CX, 690, 320, '#ff3d9a', .35 + .35 * bat);
      g.save(); g.beginPath(); g.arc(CX, 700, 150, Math.PI, TAU); g.clip();
      const s = g.createLinearGradient(0, 550, 0, 700); s.addColorStop(0, '#ffd23c'); s.addColorStop(1, '#ff3d9a'); g.fillStyle = s; g.fillRect(CX - 150, 550, 300, 150);
      g.fillStyle = '#2a0750'; for (let k = 0; k < 6; k++) g.fillRect(CX - 150, 610 + k * 15, 300, 2 + k * 1.3); g.restore();
      // chão em perspectiva, andando no ritmo
      g.fillStyle = '#0b0320'; g.fillRect(0, 700, W, 260);
      g.strokeStyle = '#ff3d9a'; g.lineWidth = 2; g.globalAlpha = .55 + .4 * bat;
      for (let k = -9; k <= 9; k++) { g.beginPath(); g.moveTo(CX + k * 22, 700); g.lineTo(CX + k * 150, H); g.stroke(); }
      for (let k = 0; k < 9; k++) { const p = ((k + (t * 1.6) % 1) / 9), y = 700 + 260 * p * p; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      g.globalAlpha = 1; cidade(t, bat, D);
    },
    palco(t, bat) { g.fillStyle = '#00000080'; g.beginPath(); g.ellipse(CX, 932, 150, 20, 0, 0, TAU); g.fill(); luz(CX, 930, 170, '#1fd3f2', .3 + .4 * bat); },
    particula(x, y, s, k, cor) { g.strokeStyle = cor; g.lineWidth = 2.5; g.beginPath(); g.moveTo(x - s, y); g.lineTo(x + s, y); g.moveTo(x, y - s); g.lineTo(x, y + s); g.stroke(); },
    dancarino(J, t) {
      const s = J.s; g.lineCap = g.lineJoin = 'round';
      const bE = [J.ombros[0], J.cotovelos[0], J.maos[0]], bD = [J.ombros[1], J.cotovelos[1], J.maos[1]], pE = [J.quadris[0], J.joelhos[0], J.pes[0]], pD = [J.quadris[1], J.joelhos[1], J.pes[1]];
      for (const p of [pE, pD]) { linha(p, 22 * s, '#000'); linha(p, 15 * s, '#8a93b8'); linha(p, 4 * s, '#1fd3f2'); }
      linha([J.quadril, J.pescoco], 40 * s, '#000'); linha([J.quadril, J.pescoco], 32 * s, '#c9cfe6');
      const [px, py] = J.pescoco, [qx, qy] = J.quadril; disco((px + qx) / 2, (py + qy) / 2, 9 * s, '#ff3d9a'); luz((px + qx) / 2, (py + qy) / 2, 30 * s, '#ff3d9a', .6);
      for (const b of [bE, bD]) { linha(b, 20 * s, '#000'); linha(b, 13 * s, '#8a93b8'); linha(b, 4 * s, '#c86bff'); }
      for (const m of J.maos) { disco(...m, 11 * s, '#000'); disco(...m, 8 * s, '#c9cfe6'); }
      for (const p of J.pes) { g.fillStyle = '#000'; g.fillRect(p[0] - 15 * s, p[1] - 12 * s, 30 * s, 14 * s); g.fillStyle = '#39ff8f'; g.fillRect(p[0] - 12 * s, p[1] - 9 * s, 24 * s, 8 * s); }
      const [hx, hy] = J.cabeca, r = J.r;
      g.fillStyle = '#000'; g.beginPath(); g.roundRect(hx - r - 4 * s, hy - r - 4 * s, 2 * r + 8 * s, 2 * r + 8 * s, 10 * s); g.fill();
      g.fillStyle = '#c9cfe6'; g.beginPath(); g.roundRect(hx - r, hy - r, 2 * r, 2 * r, 8 * s); g.fill();
      g.fillStyle = '#0b0320'; g.fillRect(hx - r * .8, hy - r * .35, r * 1.6, r * .6);
      const olho = (Math.sin(t * 3) * .5 + .5) * r * .9; g.fillStyle = '#1fd3f2'; g.fillRect(hx - r * .8 + olho * .9, hy - r * .25, r * .5, r * .4); luz(hx, hy, 40 * s, '#1fd3f2', .5);
      linha([[hx, hy - r], [hx, hy - r - 12 * s]], 3 * s, '#000'); disco(hx, hy - r - 14 * s, 5 * s, '#ff3d9a');
    },
    final(a, t, D, feitos) {
      luz(CX, 400, 520, '#ff3d9a', .5 * Math.exp(-a * 1.5) + .2);
      for (let n = 0; n < 50; n++) { const y = (hash(n, 9) * H + a * (200 + 200 * hash(n, 8))) % H; g.fillStyle = cores[n % 4]; g.fillRect(hash(n, 7) * W, y, 6, 14); }
      const z = sm(a / .35); g.save(); g.translate(CX, 380); g.scale(1 + .4 * (1 - z), 1 + .4 * (1 - z)); g.globalAlpha = z; txt('SYSTEM', 0, -36, 64, '#1fd3f2', 10); txt('GROOVED!', 0, 34, 64, '#ffd23c', 10); g.restore(); g.globalAlpha = 1;
      if (a > .4) txt(`${D.passos.length} MOVES`, CX, 470, 32, '#fff', 7);
    },
  };
};
