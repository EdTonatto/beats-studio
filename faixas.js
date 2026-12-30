// Modo "4 faixas" (dois dedões), usado pela página e pelo gerador em Python. O tema vem de temas-faixas/NOME.js.
// Quatro faixas descem em 3D; o dedão esquerdo cuida das faixas 0 e 1 (sons graves), o direito das 2 e 3 (agudos).
// Tudo é função do tempo, do mapa da música e da semente: os mesmos dados dão o mesmo vídeo.
const FW = 540, FH = 960, FTAU = Math.PI * 2;
const NIVEL_F = { normal: { folga: .22, acordes: .05 }, medio: { folga: .16, acordes: .14 }, dificil: { folga: .11, acordes: .24 } };
const fclamp = x => Math.min(1, Math.max(0, x)), fsm = x => { x = fclamp(x); return x * x * (3 - 2 * x); };
const fconta = (t, L) => { let a = 0, b = L.length; while (a < b) { const m = a + b >> 1; L[m] <= t ? a = m + 1 : b = m; } return a; };

// ---------- quais dedos tocam cada som ----------
// Regra da mão de verdade: cada dedão faz uma coisa por vez. Enquanto segura uma faixa, a outra do mesmo lado fica vazia;
// as duas do mesmo lado só saem juntas (dedão deitado).
function planejarFaixas(mapa, { semente = 7, dificuldade = 'normal' } = {}) {
  const N = NIVEL_F[dificuldade] || NIVEL_F.normal, batida = 60 / mapa.bpm, dur = mapa.duracao;
  const ouros = [...mapa.dourados].sort((a, b) => a - b), longeOuro = t => ouros.every(o => Math.abs(t - o) > .3);
  const sons = mapa.notas.filter(n => !n.dupla && longeOuro(n.t)).map((n, i) => ({ t: n.t, d: n.d || 0, g: n.g ?? 1, f: n.f ?? .5, p: n.p, q: n.q, i })).sort((a, b) => a.t - b.t);
  const toques = [];
  const curta = (t, d) => {   // o segurar termina antes do próximo dourado
    const o = ouros.find(o => o > t && o < t + d + .25); if (o !== undefined) d = Math.max(0, o - .25 - t);
    return d < .25 ? 0 : d;
  };
  if (sons.length && sons.every(s => s.q !== undefined)) {
    // faixas separadas (--separar): cada instrumento já tem a sua faixa, e o mapa já respeita os dedões
    const juntos = new Map();
    for (const s of sons) {
      const chave = s.t + '|' + s.d;
      if (!juntos.has(chave)) { juntos.set(chave, { t: s.t, d: curta(s.t, s.d), f: s.f, maos: [[], []] }); toques.push(juntos.get(chave)); }
      const M = juntos.get(chave).maos[s.q >> 1]; M.push(s.q); M.sort();
    }
  } else distribuir();

  function distribuir() {
    // graves no dedão esquerdo, agudos no direito: comparação dentro de cada frase de 2 compassos, para as duas mãos trabalharem
    const frases = new Map();
    for (const s of sons) { const k = Math.floor(fconta(s.t + .03, mapa.batidas) / 8); if (!frases.has(k)) frases.set(k, []); frases.get(k).push(s); }
    const parte = (L, a, b) => {
      const iguais = L.every(s => Math.abs(s.g - L[0].g) < 1e-6);
      const ord = [...L].sort((x, y) => iguais ? x.p - y.p || x.i - y.i : y.g - x.g || x.i - y.i), meio = Math.ceil(L.length / 2);
      ord.forEach((s, k) => { s[a] = k < meio ? 0 : 1; });
    };
    for (const L of frases.values()) {
      parte(L, 'mao');
      for (const m of [0, 1]) { const M = L.filter(s => s.mao === m); if (M.length) parte(M, 'dedo'); }
    }
    // distribui respeitando as mãos
    const livre = [0, 0], ult = [-1, -1], rep = [0, 0];
    for (const s of sons) {
      let m = s.mao;
      if (s.t < livre[m]) m = 1 - m;
      if (s.t < livre[m]) continue;
      let k = s.dedo;
      if (ult[m] === k && rep[m] >= 1) k = 1 - k;
      rep[m] = ult[m] === k ? rep[m] + 1 : 0; ult[m] = k;
      const d = curta(s.t, s.d);
      toques.push({ t: s.t, d, f: s.f, maos: m ? [[], [2 + k]] : [[k], []] });
      livre[m] = s.t + d + N.folga;
    }
    // acordes nos sons mais fortes (mais frequentes quanto mais difícil)
    const ocupada = (m, a, b) => toques.some(q => q.maos[m].length && q.t < b && q.t + q.d > a);
    const quer = Math.round(toques.length * N.acordes), feitos = [];
    for (const q of [...toques].sort((a, b) => b.f - a.f || a.t - b.t)) {
      if (feitos.length >= quer) break;
      if (feitos.some(u => Math.abs(u - q.t) < Math.max(1, batida * 2))) continue;
      const m = q.maos[0].length ? 0 : 1, outra = 1 - m, k = q.maos[m][0];
      const outraLivre = !ocupada(outra, q.t - N.folga, q.t + q.d + N.folga);
      const n = feitos.length;
      let tipo = dificuldade === 'normal' ? 'cruzado' : dificuldade === 'medio' ? ['cruzado', 'mesmo'][n % 2] : ['cruzado', 'mesmo', 'quatro'][n % 3];
      if (tipo !== 'mesmo' && !outraLivre) { if (dificuldade === 'normal') continue; tipo = 'mesmo'; }
      if (tipo !== 'cruzado') q.maos[m] = m ? [2, 3] : [0, 1];
      if (tipo === 'cruzado') q.maos[outra] = [3 - k];
      if (tipo === 'quatro') q.maos[outra] = outra ? [2, 3] : [0, 1];
      feitos.push(q.t);
    }
  }
  for (const o of ouros) toques.push({ t: o, d: 0, f: 1, ouro: true, maos: [[0, 1], [2, 3]] });
  toques.sort((a, b) => a.t - b.t);
  const notas = [];
  for (const q of toques) for (const m of [0, 1]) for (const c of q.maos[m]) notas.push({ t: q.t, d: q.d, c, ouro: !!q.ouro });
  const fim = toques.length ? Math.max(...toques.map(q => q.t + q.d)) : dur;
  return { dur, bpm: mapa.bpm, beats: mapa.batidas, toques, notas, tempos: toques.map(q => q.t), dourados: ouros, fim, seed: semente, passos: [] };
}

// ---------- desenho ----------
function motorFaixas(canvas, D, fabrica) {
  canvas.width = 2 * FW; canvas.height = 2 * FH;
  const g = canvas.getContext('2d'); g.scale(2, 2); g.imageSmoothingQuality = 'high';
  const hash = (a, b = 0) => { let h = Math.imul((a | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((b | 0) + D.seed * 7919, 0xc2b2ae35); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
  const K = criarPalco3D(2 * FW, 2 * FH, D, hash);
  const { mat, poe, mul, T, S, RX, RY, RZ, G, osso, capsula, caixa, torno, barra, rosca, cena, naTela } = K;
  const beat = 60 / D.bpm;
  K.textura(4, 4, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); });   // sem textura nenhuma, o mapa de sombra ficaria na unidade 0 e nada seria desenhado
  const Th = {
    cores: ['#ff3d8a', '#ffb02e', '#2ee6a6', '#2fa8ff'], ouro: '#ffd23c', titulo: 'TWO THUMBS', sub: '4 LANES CHALLENGE', fimTxt: 'ALL CLEAR!', ouroTxt: 'ALL FOUR!',
    elogios: ['PERFECT', 'GREAT', 'NICE', 'ON FIRE'], unidade: 'NOTES HIT',
    ...fabrica(K, { D, hash }),
  };
  const ATOS = Th.atos;
  const PASSO = .98, XL = c => (c - 1.5) * PASSO;               // posição de cada faixa no mundo
  const ANTES = 1.6, VEL = 12.5, ZMIN = -ANTES * VEL;           // a nota nasce ANTES segundos antes, lá no fundo
  const m = {
    pista: mat(Th.pista || '#0d0b18', { ro: .7, borda: .05 }), faixa: Th.cores.map(c => mat(c, { ro: .6, alfa: .13, sombra: false, brilho: .5, borda: 0 })),
    linha: mat('#ffffff', { brilho: .7, sombra: false }), batida: mat('#ffffff', { brilho: .35, alfa: .35, sombra: false }),
    trilho: Th.cores.map(c => mat(c, { brilho: 1.3, sombra: false })), nota: Th.cores.map(c => mat(c, { ro: .18, brilho: .4, borda: .8 })),
    rastro: Th.cores.map(c => mat(c, { ro: .3, brilho: .8, alfa: .75, sombra: false })), aceso: Th.cores.map(c => mat(c, { ro: .3, brilho: 1.5 })),
    miolo: mat('#ffffff', { ro: .2, brilho: .55 }), base: mat('#1b1830', { metal: .6, ro: .3, borda: .6 }),
    ouro: mat('#ffb91c', { metal: .5, ro: .15, brilho: .55, borda: .8 }), liga: mat('#ffffff', { ro: .2, brilho: .8, sombra: false }),
  };
  const P = {
    disco: G.ficha, aro: rosca(1, .11, 48, 10), bloco: caixa(1, 1, 1, .08), osso1: capsula(.41, .31, 1.35), osso2: capsula(.31, .23, 1),
  };

  // ---------- os dedões ----------
  const eventos = [0, 1].map(mao => D.toques.filter(q => q.maos[mao].length).map(q => ({ t: q.t, d: q.d, x: q.maos[mao].reduce((s, c) => s + XL(c), 0) / q.maos[mao].length, largo: q.maos[mao].length > 1 ? 1 : 0 })));
  const tempos = eventos.map(L => L.map(e => e.t));
  function mao(lado, t) {
    const L = eventos[lado], descanso = { x: (lado ? 1 : -1) * PASSO, largo: 0 };
    const i = fconta(t + .04, tempos[lado]) - 1, atual = L[i], prox = L[i + 1], segura = atual && t <= atual.t + atual.d + .09;
    let x = atual ? atual.x : descanso.x, largo = atual ? atual.largo : 0;
    if (prox) {   // viaja até a próxima nota pouco antes dela
      const saida = Math.max(prox.t - .2, atual ? atual.t + atual.d + .02 : 0), k = fsm((t - saida) / Math.max(.05, prox.t - .05 - saida));
      x += (prox.x - x) * k; largo += (prox.largo - largo) * k;
    }
    let desce = 0;
    if (segura) desce = 1;
    else { if (prox) desce = Math.max(desce, fsm((t - prox.t + .1) / .07)); if (atual) desce = Math.max(desce, 1 - fsm((t - atual.t - atual.d - .09) / .1)); }
    return { x, largo, desce, respira: Math.sin(t * 2.3 + lado * 2) * .03 };
  }
  function desenharMao(lado, t) {
    const l = lado ? 1 : -1, h = mao(lado, t), sobe = (1 - h.desce) * .5 + h.respira;
    const ponta = [h.x, .34 + sobe, .2 + (1 - h.desce) * .15];
    const junta = [l * 1.6 + (h.x - l * PASSO) * .5, .74 + sobe * .6, 1.02];
    const base = [l * 2.12 + (h.x - l * PASSO) * .2, .56 + sobe * .25, 1.98];
    Th.mao({ lado: l, base, junta, ponta, largo: h.largo, desce: h.desce, t, P });
  }

  // ---------- cenário ----------
  const rolo = (t, passo, vel, fundo = 36, frente = 6) => {   // posições que vêm vindo na direção de quem assiste
    const n = Math.ceil((fundo + frente) / passo), giro = t * vel, L = [];
    for (let i = 0; i < n; i++) { const k = Math.floor(giro / passo) - i; L.push([-fundo + ((giro % passo) + (n - 1 - i) * passo), k]); }
    return L;
  };
  function mundo(t, bat, go, ato) {
    const e = { t, bat, go, ato, fase: K.fase(t), ouroK: go < 1.2 ? 1 - go / 1.2 : 0 };
    // laterais: figuras dos dois lados, marcos ao longe, portal a cada 8 batidas e coisas voando
    for (const l of [-1, 1]) {
      for (const [z, k] of rolo(t, 3.1, 5, 30, 3)) if (z < 1.5) Th.lateral(mul(T(l * (3.05 + .5 * hash(k, l + 5)), 0, z)), Math.floor(hash(k, l + 9) * 997), l, e);
      for (const [z, k] of rolo(t, 7.5, 2.2, 38, -6)) Th.marco(mul(T(l * (5.6 + 1.6 * hash(k, l + 30)), 0, z)), Math.floor(hash(k, l + 31) * 997), l, e);
    }
    const i = fconta(t, D.beats) - 1;
    for (let n = Math.floor(i / 8) * 8; n < D.beats.length; n += 8) { const falta = D.beats[n] - t; if (falta > 2.4) break; if (falta > -.25 && n >= 0) Th.portal(T(0, 0, -falta * VEL), e); }
    for (let n = 0; n < 9; n++) {
      const p = ((t * (.06 + .05 * hash(n, 1)) + hash(n, 2)) % 1), l = n % 2 ? 1 : -1;
      Th.voador(T(l * (2.6 + 3 * hash(n, 3)) + Math.sin(t * .7 + n) * .5, 1.6 + 3.4 * ((p + hash(n, 4)) % 1), -22 + 20 * p), n, e);
    }
    Th.horizonte(T(0, 0, -34), e);
  }

  function pista(t, bat) {
    poe(P.bloco, mul(T(0, -.16, -16), S(PASSO * 4 + .3, .3, 40)), m.pista);
    for (let c = 0; c < 4; c++) poe(G.plano, mul(T(XL(c), .006, -16), RX(-Math.PI / 2), S(PASSO * .9, 40, 1)), m.faixa[c]);
    for (const x of [-PASSO, PASSO]) poe(P.bloco, mul(T(x, .012, -16), S(.018, .01, 40)), m.batida);
    poe(P.bloco, mul(T(0, .02, -16), S(.06, .03, 40)), m.linha);                                     // divisa entre as duas mãos
    for (const l of [-1, 1]) {
      poe(P.bloco, mul(T(l * (PASSO * 2 + .22), .08 + .03 * bat, -16), S(.14, .2, 40)), m.trilho[l < 0 ? 0 : 3]);
      for (let z = 0; z > -30; z -= 1.6) poe(G.bolinha, mul(T(l * (PASSO * 2 + .22), .22, z - (t * 2 % 1.6)), S(.07 + .04 * bat)), m.linha);
    }
    for (let i = fconta(t, D.beats); i < D.beats.length; i++) { const z = -(D.beats[i] - t) * VEL; if (z < ZMIN) break; poe(P.bloco, mul(T(0, .015, z), S(PASSO * 4, .012, i % 4 ? .025 : .07)), m.batida); }
  }

  const ultima = [0, 1, 2, 3].map(c => D.notas.filter(n => n.c === c));
  const estado = (c, t) => { const L = ultima[c]; let a = 0, b = L.length; while (a < b) { const q = a + b >> 1; L[q].t <= t ? a = q + 1 : b = q; } const u = L[a - 1]; return u ? { u, e: t - u.t, segura: t < u.t + u.d } : { e: 99, segura: false }; };
  function notas(t, bat) {
    for (let c = 0; c < 4; c++) {   // os quatro botões
      const s = estado(c, t), aceso = s.segura ? 1 : Math.exp(-Math.max(0, s.e - (s.u?.d || 0)) * 9), mola = 1 + .12 * aceso + .03 * bat;
      poe(G.ficha, mul(T(XL(c), .04, 0), S(.4 * mola, .18, .4 * mola)), aceso > .35 ? m.aceso[c] : m.base);
      poe(P.aro, mul(T(XL(c), .1, 0), RX(Math.PI / 2), S(.41 * mola)), m.nota[c]);
    }
    for (const q of D.toques) {
      if (q.t - t > ANTES) break;
      if (t > q.t + q.d) continue;
      const z = Math.min(0, -(q.t - t) * VEL), nasce = fsm((z - ZMIN) / 3);
      for (const lado of [0, 1]) {
        const L = q.maos[lado];
        if (L.length > 1) poe(P.bloco, mul(T((XL(L[0]) + XL(L[1])) / 2, .17, z), S(PASSO * nasce, .09, .12)), q.ouro ? m.ouro : m.liga);
        for (const c of L) {
          if (q.d > 0) {
            const z2 = Math.max(ZMIN, -(q.t + q.d - t) * VEL), comp = z - z2;
            if (comp > 0) { poe(P.bloco, mul(T(XL(c), .1, (z + z2) / 2), S(.34, .12, comp)), m.rastro[c]); poe(G.bolinha, mul(T(XL(c), .1, z2), S(.2)), m.nota[c]); }
          }
          const s = .4 * nasce, cor = q.ouro ? m.ouro : m.nota[c];
          poe(G.ficha, mul(T(XL(c), .2, z), S(s, .42 * nasce, s)), cor);
          poe(G.ficha, mul(T(XL(c), .34, z), S(s * .52, .12, s * .52)), m.miolo);
          poe(P.aro, mul(T(XL(c), .34, z), RX(Math.PI / 2), S(s * .76)), cor);
        }
      }
    }
  }

  // ---------- 2D por cima ----------
  const fonte = sz => `800 ${sz}px Poppins, "Segoe UI", system-ui, sans-serif`;
  function letreiro(s, x, y, sz, cor, borda = 8, larg = FW - 50) {
    g.font = fonte(sz); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const w = g.measureText(s).width; if (w > larg) return letreiro(s, x, y, Math.floor(sz * larg / w), cor, borda, larg);
    if (borda) { g.strokeStyle = '#0b0614'; g.lineWidth = borda; g.strokeText(s, x, y + sz * .06); g.strokeText(s, x, y); }
    g.fillStyle = cor; g.fillText(s, x, y);
  }
  const brilhos = new Map();
  function clarao(x, y, r, cor, a) {
    if (a <= .004 || r <= 0) return;
    if (!brilhos.has(cor)) { const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), d = q.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#ffffff'); d.addColorStop(.14, cor); d.addColorStop(.45, cor + '55'); d.addColorStop(1, cor + '00'); q.fillStyle = d; q.fillRect(0, 0, 128, 128); brilhos.set(cor, c); }
    g.globalAlpha = Math.min(1, a); g.drawImage(brilhos.get(cor), x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1;
  }
  const b1 = document.createElement('canvas'), b2 = document.createElement('canvas'); b1.width = 180; b1.height = 320; b2.width = 60; b2.height = 107;
  const x1 = b1.getContext('2d'), x2 = b2.getContext('2d');
  function bloom(tela, forca) {
    x1.globalCompositeOperation = 'copy'; x1.drawImage(tela, 0, 0, 180, 320); x1.globalCompositeOperation = 'multiply'; x1.drawImage(tela, 0, 0, 180, 320); x1.drawImage(tela, 0, 0, 180, 320);
    x2.globalCompositeOperation = 'copy'; x2.drawImage(b1, 0, 0, 60, 107);
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = forca * .55; g.drawImage(b1, 0, 0, FW, FH); g.globalAlpha = forca; g.drawImage(b2, 0, 0, FW, FH); g.restore();
  }
  function acertos(t) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (let i = fconta(t, D.tempos) - 1; i >= 0 && t - D.tempos[i] < 1.2; i--) {
      const q = D.toques[i], e = t - q.t; if (e > .65) continue;
      for (const c of [...q.maos[0], ...q.maos[1]]) {
        const [x, y] = naTela([XL(c), .2, 0]), cor = q.ouro ? Th.ouro : Th.cores[c], f = q.ouro ? 1.45 : 1;
        clarao(x, y, 95 * f, cor, .9 * Math.exp(-e * 8));
        if (e < .4) { const k = e / .4; g.globalAlpha = 1 - k; g.strokeStyle = cor; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); g.ellipse(x, y, (30 + 75 * fsm(k)) * f, (17 + 40 * fsm(k)) * f, 0, 0, FTAU); g.stroke(); }
        for (let n = 0; n < 14 * f; n++) {
          const a = -Math.PI * (.05 + .9 * hash(i * 7 + c, n)), v = (130 + 260 * hash(i, n + 40 + c)) * f, vida = .25 + .4 * hash(i, n + 80); if (e > vida) continue;
          const pos = u => [x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 330 * u * u], A = pos(e), B = pos(Math.max(0, e - .04));
          g.globalAlpha = 1 - e / vida; g.strokeStyle = n % 3 ? cor : '#ffffff'; g.lineWidth = 3.4 * (1 - e / vida) + .6; g.beginPath(); g.moveTo(...B); g.lineTo(...A); g.stroke();
        }
        g.globalAlpha = 1;
      }
    }
    for (let c = 0; c < 4; c++) {   // segurando: chama no botão
      const s = estado(c, t); if (!s.segura) continue; const [x, y] = naTela([XL(c), .25, 0]);
      clarao(x, y, 62 + 8 * Math.sin(t * 38), Th.cores[c], .85);
      for (let n = 0; n < 12; n++) { const p = (t * 2.6 + hash(n, c)) % 1, px = x + (hash(n, c + 9) - .5) * 70, py = y - 110 * p; g.globalAlpha = 1 - p; g.fillStyle = n % 3 ? Th.cores[c] : '#fff'; g.beginPath(); g.arc(px, py, 3.5 * (1 - p) + 1, 0, FTAU); g.fill(); }
      g.globalAlpha = 1;
    }
    g.restore();
  }
  function estrela(x, y, r, cor) { g.fillStyle = cor; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r; g[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.fill(); }
  function topo(t, bat) {
    g.fillStyle = '#0b061499'; g.beginPath(); g.roundRect(26, 40, 488, 16, 8); g.fill();
    g.fillStyle = Th.cores[3]; g.beginPath(); g.roundRect(30, 44, Math.max(8, 480 * fclamp(t / D.dur)), 8, 4); g.fill();
    for (const v of D.dourados) estrela(30 + 480 * v / D.dur, 48, 10 + (t < v ? 5 * bat * fclamp(1 - (v - t) / 4) : 0), t >= v ? Th.ouro : '#6b5a3a');
  }
  const acum = []; D.toques.reduce((s, q, i) => acum[i] = s + q.maos[0].length + q.maos[1].length, 0);
  function placar(t) {
    const n = fconta(t, D.tempos), total = n ? acum[n - 1] : 0, e = n ? t - D.tempos[n - 1] : 9, pop = 1 + .22 * Math.exp(-e * 12);
    g.save(); g.translate(FW / 2, 108); g.scale(pop, pop); letreiro(String(total), 0, 0, 62, '#ffffff', 10); g.restore();
    letreiro(Th.unidade, FW / 2, 150, 17, '#d8d0ee', 5);
    if (n && e < .55 && t < D.fim) {
      const q = D.toques[n - 1], oi = fconta(t, D.dourados) - 1, go = oi < 0 ? 99 : t - D.dourados[oi];
      if (go < .9) { g.save(); g.translate(FW / 2, 300); const z = 1 + .5 * (1 - fsm(go / .15)); g.scale(z, z); g.globalAlpha = 1 - fsm((go - .6) / .3); letreiro(Th.ouroTxt, 0, 0, 64, Th.ouro, 12); g.restore(); }
      else if (q.maos[0].length + q.maos[1].length > 1 || n % 12 === 0) { g.globalAlpha = 1 - fsm((e - .3) / .25); letreiro(Th.elogios[n % Th.elogios.length], FW / 2, 205 - 14 * e, 30, Th.cores[n % 4], 7); g.globalAlpha = 1; }
    }
  }

  const mistCor = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  function clima(t, bat, go) {   // o clima muda a cada dourado
    const i = fconta(t, D.dourados), atual = ATOS[i % ATOS.length], ant = ATOS[(i + ATOS.length - 1) % ATOS.length], k = i ? fsm(go / .8) : 1;
    const c = Object.fromEntries(['ceu', 'topo', 'nevoa', 'chao', 'luz'].map(n => [n, mistCor(ant[n], atual[n], k)]));
    const lin = h => [1, 3, 5].map(j => (parseInt(h.slice(j, j + 2), 16) / 255) ** 2.2);
    Object.assign(cena, { olho: [0, 5, 6.5], alvo: [0, 5 - 8 * .375, 6.5 - 8 * .927], fov: 1.047, inclina: 0, ceu: lin(c.ceu).map(v => v + .05), chao: lin(c.chao), nevoa: lin(c.nevoa), nevD: .032,
      sol: [-.35, .8, .5], solCor: [1.7, 1.55, 1.45], luzes: [{ p: [-2.6, 1.6, .5], cor: Th.cores[0], f: .8 + .8 * bat, q: .35 }, { p: [2.6, 1.6, .5], cor: Th.cores[3], f: .8 + .8 * bat, q: .35 }, { p: [0, 3, -10], cor: c.luz, f: 3.5, q: .04 }] });
    return { ...c, i };
  }
  function cena3d(t, comMaos = true) {
    const bat = Math.exp(-(t - (D.beats[fconta(t, D.beats) - 1] ?? -9)) * 7), oi = fconta(t, D.dourados) - 1, go = oi < 0 ? 99 : t - D.dourados[oi], ato = clima(t, bat, go);
    mundo(t, bat, go, ato); pista(t, bat);
    if (t <= D.fim + .5) notas(t, bat);
    if (comMaos) for (const l of [0, 1]) desenharMao(l, t);
    return { bat, go, ato, tela: K.render() };
  }
  function desenhar(t) {
    const { bat, go, ato, tela } = cena3d(t);
    g.save();
    if (go < .35) { const s = 7 * (1 - go / .35); g.translate((hash(t * 30 | 0, 1) - .5) * s, (hash(t * 30 | 0, 2) - .5) * s); }
    g.drawImage(tela, 0, 0, FW, FH);
    // céu: degradê por cima do horizonte, onde o 3D deixou só a névoa
    g.save(); g.globalCompositeOperation = 'screen'; const q = g.createLinearGradient(0, 0, 0, 230); q.addColorStop(0, ato.topo); q.addColorStop(1, '#000000'); g.fillStyle = q; g.fillRect(-10, -10, FW + 20, 240); g.restore();
    bloom(tela, .22 + .1 * bat);
    if (go < .9) {
      const a = go / .9; g.save(); g.globalCompositeOperation = 'lighter'; clarao(FW / 2, 300, 560, Th.ouro, .5 * (1 - a) ** 2);
      g.translate(FW / 2, 300); g.rotate(go * .5); for (let n = 0; n < 18; n++) { g.rotate(FTAU / 18); g.fillStyle = Th.ouro; g.globalAlpha = (n % 2 ? .16 : .08) * (1 - a); g.beginPath(); g.moveTo(30, 0); g.lineTo(760, -(n % 2 ? 26 : 60)); g.lineTo(760, n % 2 ? 26 : 60); g.fill(); } g.restore();
    }
    acertos(t);
    if (go < .2) { g.globalAlpha = .18 * (1 - go / .2); g.fillStyle = '#fff3cf'; g.fillRect(-20, -20, FW + 40, FH + 40); g.globalAlpha = 1; }
    g.restore();
    topo(t, bat);
    const fim = t > D.fim + .5;
    if (fim) { const a = t - D.fim - .5, z = fsm(a / .35); g.save(); g.translate(FW / 2, 340); g.scale(1.4 - .4 * z, 1.4 - .4 * z); g.globalAlpha = z; letreiro(Th.fimTxt, 0, 0, 72, Th.ouro, 13); g.restore(); if (a > .3) letreiro(`${acum[acum.length - 1] || 0} ${Th.unidade}`, FW / 2, 420, 34, '#ffffff', 8); return; }
    const primeira = D.tempos[0] ?? D.dur, sai = 1 - fsm((t - Math.max(1.4, primeira - ANTES + .3)) / .4);
    if (sai > 0) {
      g.save(); g.globalAlpha = sai; const z = 1 + .5 * (1 - fsm(t / .25)); g.translate(FW / 2, 300); g.scale(z, z); letreiro(Th.titulo, 0, 0, 62, Th.ouro, 12); letreiro(Th.sub, 0, 54, 26, '#ffffff', 7); g.restore();
    } else placar(t);
  }
  // capa: o tema no momento dourado, com as mãos, o nome da música e o slogan dentro do recorte 3:4
  function capa({ musica = '', banda = '', slogan = 'TNTT BEATS CHALLENGE' } = {}) {
    const t = D.dourados.length ? D.dourados[0] - .28 : Math.min(8, D.dur / 2);
    const { tela } = cena3d(t);
    g.drawImage(tela, 0, 0, FW, FH); bloom(tela, .35);
    g.fillStyle = '#0b061466'; g.fillRect(0, 120, FW, 290);
    const linhas = String(musica).toUpperCase().split('|');
    linhas.forEach((l, i) => letreiro(l.trim(), FW / 2, 215 + i * 78 - (linhas.length - 1) * 30, 86, '#ffffff', 16));
    if (banda) letreiro(String(banda).toUpperCase(), FW / 2, 250 + (linhas.length - 1) * 48 + 45, 30, Th.ouro, 8);
    letreiro(slogan, FW / 2, 376 + (linhas.length - 1) * 18, 28, Th.cores[2], 8);
  }
  return { desenhar, capa };
}
