// Ateliê do modo Finger: pixel art desenhada por código, sem imagens externas.
// Cada peça é "esculpida" num mapa de relevo (esferas, cápsulas, caixas...), iluminada pixel a pixel e
// reduzida a uma paleta curta com pontilhado. Serve à página e ao gerador em Python.
function fingerArte(doc) {
  const W = 360, H = 640, TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, x) => a + (b - a) * x, sm = x => (x = clamp(x), x * x * (3 - 2 * x));
  const tela = (w, h) => { const c = doc.createElement('canvas'); c.width = w; c.height = h; return c; };
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const pack = ([r, g, b], a = 255) => ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
  const rampas = {};
  // rampa: cores do escuro ao claro, separadas por espaço
  const rampa = s => rampas[s] ||= (v => Object.assign(Uint32Array.from(v.map(c => pack(c))), { rgb: v }))(s.split(' ').map(hex));
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
  const bay = (x, y) => BAYER[((y & 3) << 2) | (x & 3)];
  const tom = (r, l, x, y, d = .85) => { const n = r.length, i = Math.floor(l * n + bay(x, y) * d); return r[i < 0 ? 0 : i >= n ? n - 1 : i]; };

  // ---------- ruído (determinístico e periódico em 256) ----------
  const RN = new Float32Array(65536); { let s = 20270102; for (let i = 0; i < 65536; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; RN[i] = s / 4294967296; } }
  const h2 = (x, y) => RN[((y & 255) << 8) | (x & 255)];
  const ruido = (x, y, px = 256, py = 256) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    const m = (a, p) => ((a % p) + p) % p, x0 = m(xi, px), x1 = m(xi + 1, px), y0 = m(yi, py), y1 = m(yi + 1, py);
    return lerp(lerp(h2(x0, y0), h2(x1, y0), u), lerp(h2(x0, y1), h2(x1, y1), u), v);
  };
  const fbm = (x, y, o = 3) => { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * ruido(x, y); n += a; x = x * 2 + 17.3; y = y * 2 + 9.1; a *= .5; } return s / n; };
  const semente = s => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);

  // pintura por pixel: f(x, y) devolve cor empacotada (0 = transparente)
  function pinta(w, h, f) {
    const c = tela(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = new Uint32Array(im.data.buffer);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) d[i] = f(x, y);
    g.putImageData(im, 0, 0); return c;
  }

  // ---------- texturas de material: devolvem um acréscimo de luz ----------
  const T = {
    liso: () => 0,
    grao: (x, y) => (ruido(x * .7, y * .7) - .5) * .16,
    madeira: (x, y) => (ruido(x * .09, y * .9) - .5) * .34 + (ruido(x * .25, y * 2.1) - .5) * .12,
    madeiraV: (x, y) => T.madeira(y, x),
    tabuas: (x, y) => { const a = Math.floor(y / 7), f = y - a * 7; return f < 1 ? -.34 : (f < 2 ? .1 : 0) + T.madeira(x + a * 37, y); },
    tabuasV: (x, y) => T.tabuas(y, x),
    pedra: (x, y) => (fbm(x * .13, y * .13) - .5) * .42 + (ruido(x * .8, y * .8) - .5) * .14,
    tijolo: (x, y) => { const l = Math.floor(y / 8), xx = x + (l & 1) * 7, fx = ((xx % 14) + 14) % 14, fy = y - l * 8; return (fx < 1 || fy < 1) ? -.34 : ((fx < 2 || fy < 2) ? .12 : 0) + (h2(Math.floor(xx / 14), l) - .5) * .24 + T.grao(x, y); },
    telha: (x, y) => { const l = Math.floor(y / 5), xx = x + (l & 1) * 3, fx = ((xx % 6) + 6) % 6, fy = y - l * 5; return fy < 1 ? -.28 : Math.abs(fx - 3) < 2 ? .08 + (h2(Math.floor(xx / 6), l) - .5) * .2 : -.1; },
    folha: (x, y) => { const a = Math.floor(x / 4), l = Math.floor((y + (a & 1) * 2) / 4), v = h2(a + 31, l + 7), fx = x - a * 4, fy = ((y + (a & 1) * 2) % 4 + 4) % 4; return (v - .5) * .5 + (fy < 1.4 && fx < 2.6 ? .14 : fy > 2.8 ? -.16 : 0); },
    pelo: (x, y) => (ruido(x * .9, y * .3) - .5) * .2,
    pano: (x, y) => (ruido(x * .12, y * .05) - .5) * .18 + ((x + y & 3) === 0 ? .03 : 0),
    metal: (x, y) => (ruido(x * .05, y * .6) - .5) * .18,
    escama: (x, y) => { const l = Math.floor(y / 4), fx = (((x + (l & 1) * 2.5) % 5) + 5) % 5, fy = y - l * 4; return Math.hypot(fx - 2.5, fy) > 2.6 ? -.15 : .05; }
  };

  // ---------- escultura ----------
  const LZ = [-.45, -.6, .66], LINHA = '#1b1226';
  function esculpe(w, h, ox, oy, k, fn, op = {}) {
    w = Math.ceil(w); h = Math.ceil(h);
    const n = w * h, Z = new Float32Array(n).fill(-1e9), D = new Float32Array(n), M = new Uint8Array(n), mats = [null];
    let ca = k, sa = 0, tx = ox, ty = oy, es = k, zb = 0;              // transformação: gira + escala + desloca
    const mid = m => { let i = mats.indexOf(m); if (i < 0) i = mats.push(m) - 1; return i; };
    const P = (x, y) => [x * ca - y * sa + tx, x * sa + y * ca + ty];
    function varre(x0, y0, x1, y1, f, m, o = {}) {
      let ax = 1e9, ay = 1e9, bx = -1e9, by = -1e9;
      for (const [x, y] of [P(x0, y0), P(x1, y0), P(x0, y1), P(x1, y1)]) { ax = Math.min(ax, x); ay = Math.min(ay, y); bx = Math.max(bx, x); by = Math.max(by, y); }
      ax = Math.max(0, Math.floor(ax)); ay = Math.max(0, Math.floor(ay)); bx = Math.min(w - 1, Math.ceil(bx)); by = Math.min(h - 1, Math.ceil(by));
      const q = 1 / (es * es), dz = (o.z || 0) + zb, func = typeof m === 'function', fixo = func ? 0 : mid(m), liga = o.liga || 0;
      for (let py = ay; py <= by; py++) for (let px = ax; px <= bx; px++) {
        const rx = px + .5 - tx, ry = py + .5 - ty, lx = (rx * ca + ry * sa) * q, ly = (ry * ca - rx * sa) * q;
        let z = f(lx, ly); if (z !== z || z < -1e8) continue;
        z = (z + dz) * es; const i = py * w + px, a = Z[i];
        if (liga && a > -1e8) { const s = liga * es, d = Math.abs(a - z); if (d < s) { const e = (s - d) ** 2 / (4 * s); if (z >= a) { const mm = func ? mid(m(lx, ly)) : fixo; if (!o.soLiga) { M[i] = mm; } D[i] = lerp(D[i], (o.t || mats[mm].t || T.liso)(lx, ly) + (o.b || 0), .5 + .5 * (z - a) / s); } Z[i] = Math.max(a, z) + e; continue; } }
        if (z <= a) continue;
        const mm = func ? m(lx, ly) : m; if (!mm) continue;
        Z[i] = z; M[i] = func ? mid(mm) : fixo; D[i] = (o.t || mm.t || T.liso)(lx, ly) + (mm.b || 0) + (o.b || 0);
      }
    }
    const e = {
      varre,
      esf(x, y, rx, ry, m, o = {}) { const p = o.p ?? Math.min(rx, ry); varre(x - rx, y - ry, x + rx, y + ry, (a, b) => { const q = 1 - ((a - x) / rx) ** 2 - ((b - y) / ry) ** 2; return q < 0 ? NaN : p * Math.sqrt(q); }, m, o); return e; },
      cap(x1, y1, r1, x2, y2, r2, m, o = {}) {
        const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1e-6, R = Math.max(r1, r2), z1 = o.z1 || 0, z2 = o.z2 ?? z1, ach = o.ach || 1;
        varre(Math.min(x1, x2) - R, Math.min(y1, y2) - R, Math.max(x1, x2) + R, Math.max(y1, y2) + R, (a, b) => { const t = clamp(((a - x1) * dx + (b - y1) * dy) / L), r = lerp(r1, r2, t), d = (a - x1 - dx * t) ** 2 + (b - y1 - dy * t) ** 2, q = r * r - d; return q < 0 ? NaN : Math.sqrt(q) * ach + lerp(z1, z2, t); }, m, o); return e;
      },
      cai(x, y, lw, lh, m, o = {}) {                                   // caixa com bisel (bis) e cantos redondos (r)
        const b = o.bis ?? 1.5, r = o.r || 0;
        varre(x, y, x + lw, y + lh, (a, c) => { let d = Math.min(a - x, x + lw - a, c - y, y + lh - c); if (d < 0) return NaN; if (r) { const qx = Math.max(x + r - a, a - x - lw + r, 0), qy = Math.max(y + r - c, c - y - lh + r, 0); if (qx && qy) { d = r - Math.hypot(qx, qy); if (d < 0) return NaN; } } return (o.p || 2) + (d < b ? (d - b) * .9 : 0) + (o.sx || 0) * (a - x) + (o.sy || 0) * (c - y); }, m, o); return e;
      },
      cil(x, y, lw, lh, m, o = {}) { const r = lw / 2; varre(x, y, x + lw, y + lh, (a, c) => { const d = (a - x - r) / r; return Math.sqrt(Math.max(0, 1 - d * d)) * r * (o.ach || 1); }, m, o); return e; },
      cih(x, y, lw, lh, m, o = {}) { const r = lh / 2; varre(x, y, x + lw, y + lh, (a, c) => { const d = (c - y - r) / r; return Math.sqrt(Math.max(0, 1 - d * d)) * r * (o.ach || 1); }, m, o); return e; },
      pol(pts, m, o = {}) {                                            // polígono; f(x,y) dá a curvatura da face
        const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), b = o.bis || 0, N = pts.length, f = o.f || ((x, y) => (o.sx || 0) * x + (o.sy || 0) * y);
        varre(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y) => {
          let d = false, perto = 1e9;
          for (let i = 0, j = N - 1; i < N; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d; if (b) { const dx = xj - xi, dy = yj - yi, t = clamp(((x - xi) * dx + (y - yi) * dy) / (dx * dx + dy * dy || 1)); perto = Math.min(perto, Math.hypot(x - xi - dx * t, y - yi - dy * t)); } }
          return d ? f(x, y) + (perto < b ? (perto - b) * .9 : 0) : NaN;
        }, m, o); return e;
      },
      lin(pts, r, m, o = {}) { for (let i = 1; i < pts.length; i++) e.cap(pts[i - 1][0], pts[i - 1][1], r, pts[i][0], pts[i][1], r, m, o); return e; },
      moita(x, y, rx, ry, m, o = {}) {                                 // copa de folhas, com borda recortada
        const s = o.s || 0; varre(x - rx * 1.2, y - ry * 1.2, x + rx * 1.2, y + ry * 1.2, (a, c) => { const dx = (a - x) / rx, dy = (c - y) / ry, k2 = 1 + (ruido(a * .35 + s, c * .35 + s) - .5) * .5, q = k2 - dx * dx - dy * dy; return q < 0 ? NaN : Math.sqrt(q) * Math.min(rx, ry) * .8; }, m, { t: T.folha, ...o }); return e;
      },
      rocha(x, y, rx, ry, m, o = {}) { const s = o.s || 0; varre(x - rx * 1.2, y - ry * 1.2, x + rx * 1.2, y + ry * 1.2, (a, c) => { const dx = (a - x) / rx, dy = (c - y) / ry, n1 = fbm(a * .09 + s, c * .09 + s * 2, 3), q = .8 + n1 * .5 - Math.abs(dx) ** 2.6 - Math.abs(dy) ** 2.6; return q < 0 ? NaN : Math.sqrt(q) * Math.min(rx, ry) * .7 + Math.floor(n1 * 9) * 1.3; }, m, { t: T.pedra, ...o }); return e; },
      em(x, y, ang, s, f, z = 0) { const v = [ca, sa, tx, ty, es, zb]; [tx, ty] = P(x, y); const c = Math.cos(ang) * s, q = Math.sin(ang) * s, a = ca, b = sa; ca = a * c - b * q; sa = b * c + a * q; es *= s; zb = zb / s + z; f(e); [ca, sa, tx, ty, es, zb] = v; return e; },
      olho(x, y, r, o = {}) { const fecha = o.fecha; if (fecha) { e.cap(x - r, y, .7, x + r, y, .7, PRETO, { z: o.z || 20 }); return e; } e.esf(x, y, r, r * 1.15, PRETO, { z: o.z || 20, p: .5 }); e.esf(x - r * .3, y - r * .4, Math.max(.7, r * .38), Math.max(.7, r * .38), BRANCO, { z: (o.z || 20) + 2, p: .5 }); return e; },
      branco: BRANCO, preto: PRETO
    };
    fn(e);
    const c = tela(w, h), g = c.getContext('2d'), im = g.createImageData(w, h), d = new Uint32Array(im.data.buffer);
    const lin = op.linha === null ? 0 : pack(hex(op.linha || LINHA)), lim = Math.max(1.6, 2.6 * Math.min(1, k)), amb = op.amb ?? .1;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const z = Z[i], ze = x ? Z[i - 1] : z, zd = x < w - 1 ? Z[i + 1] : z, zc = y ? Z[i - w] : z, zb2 = y < h - 1 ? Z[i + w] : z;
      if (z < -1e8) { if (lin && (ze > -1e8 || zd > -1e8 || zc > -1e8 || zb2 > -1e8)) d[i] = lin; continue; }
      const m = mats[M[i]];
      if (m.g) { d[i] = tom(m.r, m.g + D[i], x, y); continue; }
      const q = 6 * Math.max(1, k), e1 = z - ze, e2 = zd - z, c1 = z - zc, c2 = zb2 - z;
      let nx = Math.abs(e1) < q ? (Math.abs(e2) < q ? (e1 + e2) / 2 : e1) : Math.abs(e2) < q ? e2 : 0, ny = Math.abs(c1) < q ? (Math.abs(c2) < q ? (c1 + c2) / 2 : c1) : Math.abs(c2) < q ? c2 : 0;
      const L = 1 / Math.sqrt(nx * nx + ny * ny + 1), nl = Math.max(0, (-nx * LZ[0] - ny * LZ[1] + LZ[2]) * L);
      let l = amb + .7 * nl + Math.max(0, nl - .82) * 1.3 + D[i];
      const atras = Math.max(ze, zd, zc, zb2) - z;
      if (atras > lim) l -= Math.min(.42, .2 + atras * .02);          // contorno interno onde uma peça passa na frente
      d[i] = tom(m.r, l, x, y, m.d ?? .8);
    }
    g.putImageData(im, 0, 0); c.ox = ox; c.oy = oy; c.Z = op.guarda ? Z : null; return c;
  }
  const PRETO = { r: rampa('#120d1c #1a1326 #241a33'), d: 0 }, BRANCO = { r: rampa('#ffffff #ffffff'), g: .6 };
  const mat = (r, t, o) => ({ r: rampa(r), t, ...o });

  // materiais comuns
  const MT = {
    madeira: mat('#2a1620 #47262b #6b3d33 #8f5a3f #b57e50 #d8a565 #f2cd8a', T.madeira), madeiraV: mat('#2a1620 #47262b #6b3d33 #8f5a3f #b57e50 #d8a565 #f2cd8a', T.madeiraV),
    tabuas: mat('#2a1620 #47262b #6b3d33 #8f5a3f #b57e50 #d8a565 #f2cd8a', T.tabuas), escura: mat('#1c111d #331c27 #4d2c30 #6c413a #8e5c47 #b17f5c', T.madeira), escuraV: mat('#1c111d #331c27 #4d2c30 #6c413a #8e5c47 #b17f5c', T.madeiraV),
    vela: mat('#8a6a68 #b8967f #dcc09b #f4e0b9 #fff3d8 #ffffff', T.pano), ouro: mat('#4a2322 #8a4a25 #c9822e #f2b83f #ffe07a #fff8cf', T.metal), ferro: mat('#15141f #282a3a #434860 #686f8a #9aa3ba #d5dcea', T.metal),
    vermelho: mat('#3d1226 #6e1b30 #a52c39 #d84b45 #f57f61 #ffc09a', T.pano), azul: mat('#111a3b #1b2f5e #28508a #3f7db8 #70b1dc #bfe4f5', T.pano), marinho: mat('#0e1230 #18204a #253468 #37508c #5577b0 #8eaed8', T.pano),
    branco: mat('#6b6f8d #9a9fb8 #c6cbdb #e6e9f0 #ffffff #ffffff', T.liso), corda: mat('#4b2c26 #7d5234 #b08048 #d9ad68 #f7dc9d', (x, y) => ((x + y) & 3) < 1 ? -.2 : .04),
    laranja: mat('#5d2420 #9c4323 #dc7426 #ffa23d #ffcf74 #fff0b8'), rosa: mat('#5a1f45 #93315f #cf4f83 #f381a5 #ffb5c8 #ffe3ea', T.liso), roxo: mat('#2b1546 #49246e #6d3a9c #9a5ec8 #c891e8 #efc9fb', T.liso),
    verde: mat('#0d2428 #154034 #22623c #3b8a43 #6db551 #b0dc6c #eaf7a4', T.folha), musgo: mat('#10231f #1d3b28 #2f5a30 #4f7e3a #7ea64b #b5cb69', T.folha), pedra: mat('#1f1c2c #35303f #524a55 #756a6c #9c8f86 #c5b9a5 #e6dcc4', T.pedra),
    janela: mat('#c9622d #ffae45 #ffd975 #fff4b8', T.liso, { g: .62 }), fogo: mat('#b2302e #f06a2c #ffb13f #ffe98b #fffbe0', T.liso, { g: .7 })
  };

  const guardados = new Map();
  const sprite = (chave, f) => { let c = guardados.get(chave); if (!c) { c = f(); guardados.set(chave, c); } return c; };

  // ---------- luz e partículas ----------
  const halo = (r, cor) => sprite('halo' + r + cor, () => { const q = hex(cor); return pinta(r * 2, r * 2, (x, y) => { const d = Math.hypot(x - r + .5, y - r + .5) / r; if (d >= 1) return 0; const a = (1 - d) ** 2, n = Math.floor(a * 7 + bay(x, y) * .9 + .5) / 7; return n <= 0 ? 0 : pack(q, Math.round(n * 200)); }); });
  const luz = (g, x, y, r, cor, a = 1) => { if (a <= .02) return; r = Math.max(2, Math.round(r)); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = clamp(a); g.drawImage(halo(r, cor), Math.round(x) - r, Math.round(y) - r); g.restore(); };
  const chama = (g, x, y, k, t) => {
    const q = Math.floor(t * 12) % 12, c = sprite('fogo' + k + '|' + q, () => { const w = Math.ceil(16 * k), h = Math.ceil(26 * k), r = rampa('#8c1f2e #d9402b #ff7f2a #ffb93f #ffe98b #fffbe0'); return pinta(w, h, (px, py) => { const u = (px + .5) / w * 2 - 1, v = 1 - (py + .5) / h, larg = Math.sqrt(Math.max(0, v < .25 ? v / .25 : 1 - (v - .25) / .75)) * .85, n = ruido(px / k * .32 + 3, (py / k * .22 + q * 2) , 256, 24), q2 = larg - Math.abs(u + (n - .5) * .7 * v) - n * .25; return q2 < .06 ? 0 : tom(r, clamp(q2 * 1.25 + .12 - v * .15), px, py); }); });
    g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - c.height)); luz(g, x, y - 10 * k, 30 * k, '#ff8a30', .45 + .15 * Math.sin(t * 9 + x));
  };

  // ---------- água ----------
  const AG = new Float32Array(65536); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) AG[y << 8 | x] = ruido(x / 8, y / 8, 32, 32) * .65 + ruido(x / 4 + 9, y / 4, 64, 64) * .35;
  const telaAgua = tela(W, H), gAgua = telaAgua.getContext('2d'), imAgua = gAgua.createImageData(W, H), dAgua = new Uint32Array(imAgua.data.buffer);
  // superfície vista em perspectiva; sol = [x, largura, rampa de brilho]
  function agua(g, x0, y0, w, h, t, r, o = {}) {
    const ag = o.ag || 1, sol = o.sol, y8 = Math.floor(t * 20) / 20;
    for (let y = 0; y < h; y++) {
      const p = (y + 3) / (o.prof || 60), ex = .62 / (p + .22), vy = 900 - 74 * Math.log(p + .16) + y8 * (9 * ag), on = Math.sin(y * .5 / (p + .3) + y8 * 2.2) * 2.5 * ag;
      for (let x = 0; x < w; x++) {
        const X = x + x0, a = AG[((vy | 0) & 255) << 8 | (((X - 180 + on) * ex + 512 + y8 * 3 * ag) & 255)], b = AG[(((vy * 1.7 - y8 * 5) | 0) & 255) << 8 | (((X - 180) * ex * .6 - y8 * 4 * ag + 4096) & 255)];
        let q = (o.base ?? .36) + (a + b - 1) * (o.con || 1.15) * (1.08 - Math.min(.4, p * .16)) + y / h * (o.desce ?? -.12);
        let c = r;
        if (sol) { const ds = Math.abs(X - sol[0]) / (sol[1] * (.5 + p * .9)); if (ds < 1 && a * .6 + b * .5 > .53 + ds * .2 + p * .03) { c = sol[2]; q = .4 + (a + b - .95) * 1.1; } }
        const n = c.length, i = Math.floor(q * n + bay(X, y) * .6);
        dAgua[y * W + x] = c[i < 0 ? 0 : i >= n ? n - 1 : i];
      }
    }
    gAgua.putImageData(imAgua, 0, 0, 0, 0, w, h); g.drawImage(telaAgua, 0, 0, w, h, x0, y0, w, h);
  }
  // crista de onda de perfil, com espuma: base em y
  function onda(g, y, t, r, o = {}) {
    const amp = o.amp || 5, comp = o.comp || 46, v = o.v || 14, q = Math.floor(t * 20) / 20, ate = o.ate || H, esp = o.espuma || r.length - 1;
    const alt = Math.ceil(amp * 2 + 30), c = gAgua, x0 = o.x0 || 0, w = (o.x1 || W) - x0;
    for (let x = 0; x < w; x++) {
      const X = x + x0 + q * v, s = Math.sin(X / comp * TAU), topo = (1 - Math.abs(Math.sin(X / comp * Math.PI))) ** 1.5 * amp * 1.4 + Math.sin(X / (comp * 2.7) * TAU + q) * amp * .4;
      for (let yy = 0; yy < alt; yy++) { const d = yy - (amp * 2 - topo); let cor = 0; if (d >= 0) { const n = AG[((yy * 3) & 255) << 8 | ((X * 2) & 255)]; const i = d < 1.5 ? r.length - 1 : d < 3.5 + n * 5 ? (n > .5 ? r.length - 1 : r.length - 2) : Math.max(0, Math.floor((.62 - d / alt * .55 + (n - .5) * .5 + s * .06) * (r.length - 1) + bay(x, yy) * .7)); cor = r[i]; } dAgua[yy * W + x] = cor; }
    }
    c.putImageData(imAgua, 0, 0, 0, 0, w, alt); const Y = Math.round(y - amp * 2); g.drawImage(telaAgua, 0, 0, w, alt, x0, Y, w, alt);
    if (Y + alt < ate) { g.fillStyle = '#' + r.rgb[0].map(v2 => v2.toString(16).padStart(2, '0')).join(''); g.fillRect(x0, Y + alt, w, ate - Y - alt); }
  }
  // queda d'água
  function cascata(g, x, y, w, h, t, r) {
    const q = Math.floor(t * 24) / 24;
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const n = AG[((yy * .9 - q * 74 + 25600) & 255) << 8 | ((xx * 7 + 40) & 255)], b = Math.abs(xx / w - .5) * 2, l = .28 + n * .75 - b * .18 + (yy > h - 7 ? .35 : 0); dAgua[yy * W + xx] = b > .96 - n * .2 ? 0 : tom(r, l, xx, yy, .6); }
    gAgua.putImageData(imAgua, 0, 0, 0, 0, w, h); g.drawImage(telaAgua, 0, 0, w, h, Math.round(x), Math.round(y), w, h);
    g.fillStyle = '#ffffff'; for (let j = 0; j < w / 2; j++) { const f = (t * 1.6 + h2(j, 5)) % 1, px = x + h2(j, 9) * w + (h2(j, 2) - .5) * 14 * f; g.globalAlpha = 1 - f; g.fillRect(Math.round(px), Math.round(y + h - 2 - Math.sin(f * 3.1) * 7), 2, 2); } g.globalAlpha = 1;
  }

  // ---------- fundos ----------
  const ceu = (w, h, r, o = {}) => pinta(w, h, (x, y) => { let l = (y / h) ** (o.pot || 1); if (o.nuvem) l += (fbm(x * .018 + (o.s || 0), y * .05, 4) - .5) * o.nuvem; if (o.sol) { const d = Math.hypot(x - o.sol[0], (y - o.sol[1]) * 1.2); l += Math.max(0, 1 - d / o.sol[2]) * (o.sol[3] || .35); } return tom(r, clamp(l, 0, .999), x, y, .95); });
  const serra = (w, h, r, s, o = {}) => { const e = o.esc || .02, tp = []; for (let x = -2; x <= w + 2; x++) { const n = fbm(x * e + s, s * 3.7, 4); tp.push(h * (1 - (o.min || .25) - (1 - Math.abs(n * 2 - 1)) ** (o.pico || 1.6) * (1 - (o.min || .25)) * .95)); } return pinta(w, h, (x, y) => { const a = tp[x + 2]; if (y < a) return 0; const inc = tp[x + 3] - tp[x + 1], d = (y - a) / h; let l = .5 + inc * .13 + (fbm(x * .07 + s, y * .07, 3) - .5) * .9 - d * .28; if (o.neve && y - a < 8 + fbm(x * .2, s) * 14) l += .5; if (o.nevoa) l += d * o.nevoa; return tom(r, clamp(l, .02, .98), x, y, .7); }); };
  const nuvem = (chave, w, r, o = {}) => sprite('nuvem' + chave + w, () => { const h = Math.ceil(w * .5), R = semente(chave * 77 + 5), m = { r, t: T.liso, d: .9 }; return esculpe(w + 4, h + 4, 2, h, 1, e => { const n = Math.ceil(w / 9); for (let i = 0; i < n; i++) { const u = (i + .5) / n, rr = Math.sin(u * Math.PI) ** .7 * w * .17 * (.7 + R() * .5) + 2; e.esf(clamp(u * w, rr, w - rr), -rr * (.5 + R() * .9), rr, rr * .85, m, { p: rr * .8, liga: 3 }); } e.varre(0, -w * .07, w, 0, (x, y) => { const d = Math.min(x, w - x); return d < 4 + y * -1.2 ? NaN : 3; }, m, { liga: 4 }); }, { linha: null, amb: .16 }); });

  return { W, H, TAU, clamp, lerp, sm, tela, hex, pack, rampa, bay, tom, h2, ruido, fbm, semente, pinta, T, esculpe, mat, MT, PRETO, BRANCO, sprite, luz, chama, agua, onda, cascata, ceu, serra, nuvem };
}
