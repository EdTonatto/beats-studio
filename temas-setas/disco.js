// Discoteca pop: globo espelhado, feixes de luz, piso quadriculado que acende no ritmo, dançarina de óculos e roupa dourada.
TEMAS_SETAS.disco = ({ g, W, H, CX, TAU, txt, disco, luz, hash, pulso, sm, boneco }) => {
  const cores = ['#ff4fd8', '#4fc3ff', '#7cff6b', '#ff6a3d'];
  return {
    cores, ouro: '#ffd23c', fundo: ['#12051c', '#3a0b3f'],
    titulo: 'COPY THE MOVES', sub: 'can you keep up?', elogios: ['FABULOUS', 'PERFECT', 'SLAY', 'ICONIC'], ouroTxt: 'SUPERSTAR!', fimTxt: 'DANCE QUEEN!',
    cenario(t, bat, D) {
      const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#12051c'); q.addColorStop(1, '#3a0b3f'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      // feixes saindo do globo, girando
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let n = 0; n < 7; n++) {
        const a = Math.PI / 2 + Math.sin(t * .7 + n * 1.3) * .9; g.globalAlpha = .08 + .1 * bat; g.fillStyle = cores[n % 4];
        g.beginPath(); g.moveTo(CX, 120); g.lineTo(CX + Math.cos(a - .06) * 1100, 120 + Math.sin(a - .06) * 1100); g.lineTo(CX + Math.cos(a + .06) * 1100, 120 + Math.sin(a + .06) * 1100); g.fill();
      }
      g.restore(); g.globalAlpha = 1;
      // globo espelhado
      luz(CX, 120, 160, '#ffffff', .25 + .3 * bat);
      g.save(); g.beginPath(); g.arc(CX, 120, 46, 0, TAU); g.clip(); g.fillStyle = '#8a8fa8'; g.fillRect(CX - 46, 74, 92, 92);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) {
        const b = .5 + .5 * Math.sin(t * 4 + i * 1.7 + j * 2.3); g.fillStyle = `rgba(255,255,255,${.15 + .7 * b * b})`; g.fillRect(CX - 46 + ((i * 11 + t * 30) % 99) - 4, 74 + j * 11, 9, 9);
      }
      g.restore(); g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); g.arc(CX, 120, 46, 0, TAU); g.stroke();
      g.fillStyle = '#000'; g.fillRect(CX - 1.5, 0, 3, 74);
      // brilhos do globo pela sala
      for (let i = 0; i < 26; i++) { const x = (hash(i, 1) * W + t * 60 * (1 + hash(i, 2))) % W, y = 80 + hash(i, 3) * 600; disco(x, y, 1.5 + 2 * hash(i, 4), `rgba(255,255,255,${.3 + .5 * Math.abs(Math.sin(t * 3 + i))})`); }
      // piso quadriculado em perspectiva; as casas acendem a cada batida
      const nb = Math.floor(t / (60 / D.bpm));
      for (let r = 0; r < 6; r++) for (let c = -6; c < 6; c++) {
        const y0 = 705 + 255 * (r / 6) ** 1.4, y1 = 705 + 255 * ((r + 1) / 6) ** 1.4, k0 = .35 + .65 * r / 6, k1 = .35 + .65 * (r + 1) / 6;
        const on = hash(r * 13 + c, nb) > .62;
        g.fillStyle = on ? cores[(r + c + 12) % 4] : (r + c) % 2 ? '#24102e' : '#1a0a22'; g.globalAlpha = on ? .55 + .4 * bat : 1;
        g.beginPath(); g.moveTo(CX + c * 90 * k0, y0); g.lineTo(CX + (c + 1) * 90 * k0, y0); g.lineTo(CX + (c + 1) * 90 * k1, y1); g.lineTo(CX + c * 90 * k1, y1); g.fill();
      }
      g.globalAlpha = 1;
    },
    palco(t, bat) { luz(CX, 860, 210, '#ffe14f', .25 + .3 * bat); g.fillStyle = '#00000070'; g.beginPath(); g.ellipse(CX, 932, 120, 16, 0, 0, TAU); g.fill(); },
    particula(x, y, s, k, cor) { g.save(); g.translate(x, y); g.rotate(k); g.fillStyle = cor; g.beginPath(); for (let n = 0; n < 8; n++) { const r = n % 2 ? s * .35 : s; g.lineTo(Math.cos(n * Math.PI / 4) * r, Math.sin(n * Math.PI / 4) * r); } g.fill(); g.restore(); },
    dancarino(J, t) {
      boneco(J, { corpo: '#f2c29b', roupa: '#ffd23c', calca: '#1a1a1a', sapato: '#ff4fd8', braco: '#f2c29b', contorno: '#000' });
      const [hx, hy] = J.cabeca, r = J.r, s = J.s;
      // cabelo platinado com franja
      g.fillStyle = '#000'; g.beginPath(); g.ellipse(hx, hy - r * .25, r * 1.32, r * 1.08, 0, Math.PI * .95, Math.PI * 2.05); g.fill();
      g.fillStyle = '#fff3c4'; g.beginPath(); g.ellipse(hx, hy - r * .25, r * 1.2, r * .95, 0, Math.PI * .98, Math.PI * 2.02); g.fill();
      g.fillRect(hx - r * 1.2, hy - r * .3, r * .5, r * 1.3); g.fillRect(hx + r * .7, hy - r * .3, r * .5, r * 1.3);
      // óculos escuros com brilho
      g.fillStyle = '#000'; g.beginPath(); g.roundRect(hx - r * .9, hy - r * .1, r * .8, r * .45, 4 * s); g.roundRect(hx + r * .1, hy - r * .1, r * .8, r * .45, 4 * s); g.fill(); g.fillRect(hx - r * .2, hy, r * .4, 3 * s);
      const b = .5 + .5 * Math.sin(t * 6); g.fillStyle = `rgba(255,255,255,${.4 + .5 * b})`; g.fillRect(hx - r * .75, hy - r * .02, r * .25, r * .12); g.fillRect(hx + r * .25, hy - r * .02, r * .25, r * .12);
      // brilho na roupa
      const [px, py] = J.pescoco, [qx, qy] = J.quadril; for (let n = 0; n < 4; n++) { const k = (n + .5) / 4; disco(px + (qx - px) * k + Math.sin(t * 5 + n) * 4 * s, py + (qy - py) * k, 2.5 * s, '#fff'); }
    },
  };
};
