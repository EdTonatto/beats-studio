// Modo "4 faixas" (dois dedões), usado pela página e pelo gerador em Python. O tema vem de temas-faixas/NOME.js.
// Quatro faixas descem em 3D; o dedão esquerdo cuida das faixas 0 e 1, o direito das 2 e 3.
// A distribuição é feita com os graves à esquerda; com mapa.graves 'direita' (o padrão da página e do Python) ela sai espelhada.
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
  const sons = mapa.notas.filter(n => !n.dupla && longeOuro(n.t)).map((n, i) => ({ t: n.t, d: n.d || 0, g: n.g ?? 1, f: n.f ?? .5, p: n.p, q: n.q, som: n.som || 'melodia', i })).sort((a, b) => a.t - b.t);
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
      if (!juntos.has(chave)) { juntos.set(chave, { t: s.t, d: curta(s.t, s.d), f: s.f, sons: {}, maos: [[], []] }); toques.push(juntos.get(chave)); }
      const M = juntos.get(chave).maos[s.q >> 1]; M.push(s.q); M.sort(); juntos.get(chave).sons[s.q] = s.som;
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
      toques.push({ t: s.t, d, f: s.f, som: s.som, maos: m ? [[], [2 + k]] : [[k], []] });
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
  if (mapa.graves === 'direita') for (const q of toques) {   // graves no dedão direito: espelha as quatro faixas
    q.maos = [q.maos[1], q.maos[0]].map(m => m.map(c => 3 - c).sort());
    if (q.sons) q.sons = Object.fromEntries(Object.entries(q.sons).map(([c, som]) => [3 - c, som]));
  }
  const notas = [];
  for (const q of toques) for (const m of [0, 1]) for (const c of q.maos[m]) notas.push({ t: q.t, d: q.d, c, ouro: !!q.ouro, som: q.ouro ? 'ouro' : q.sons?.[c] || q.som || 'melodia' });
  const fim = toques.length ? Math.max(...toques.map(q => q.t + q.d)) : dur;
  return { dur, bpm: mapa.bpm, beats: mapa.batidas, toques, notas, tempos: toques.map(q => q.t), dourados: ouros, fim, seed: semente, passos: [], energia: mapa.energia || [], passoE: mapa.passo_energia || .1 };
}

// ---------- desenho ----------
function motorFaixas(canvas, D, fabrica) {
  canvas.width = 2 * FW; canvas.height = 2 * FH;
  const g = canvas.getContext('2d'); g.scale(2, 2); g.imageSmoothingQuality = 'high';
  const hash = (a, b = 0) => { let h = Math.imul((a | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((b | 0) + D.seed * 7919, 0xc2b2ae35); h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d); return ((h ^ h >>> 13) >>> 0) / 4294967296; };
  const K = criarPalco3D(2 * FW, 2 * FH, D, hash);
  const { mat, poe, mul, T, S, RX, RY, RZ, G, caixa, rosca, cena, naTela, textura, malha } = K;
  const beat = 60 / D.bpm, SONS = ['bumbo', 'baixo', 'caixa', 'prato', 'melodia'];
  textura(4, 4, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); });   // sem textura nenhuma, o mapa de sombra ficaria na unidade 0 e nada seria desenhado
  const kit = kitFaixas(K, hash), { luz, X, P } = kit, usados = new Set(), conta = f => (cor, o = {}) => { if (o.grao) usados.add(o.grao); return f(cor, o); };
  const Th = {
    cores: ['#ff3d8a', '#ffb02e', '#2ee6a6', '#2fa8ff'], ouro: '#ffd23c', titulo: 'TWO THUMBS', sub: '4 LANES CHALLENGE', fimTxt: 'ALL CLEAR!', ouroTxt: 'ALL FOUR!',
    elogios: ['PERFECT', 'GREAT', 'NICE', 'ON FIRE'], unidade: 'NOTES HIT', ar: { tipo: 'poeira', cor: '#ffffff' },
    ...fabrica({ ...K, ...kit, mat: conta(mat), m: conta(kit.m) }, { D, hash }),
  };
  // o que falta para o tema ficar no padrão cheio (o publicar_tema.py recusa o tema se houver alguma coisa aqui)
  const falta = [];
  for (const [k, n] of [['elenco', 6], ['marcos', 3], ['voadores', 3], ['atos', 5]]) if ((Th[k]?.length || 0) < n) falta.push(`${k}: ${Th[k]?.length || 0} de ${n}`);
  for (const k of ['pintaPista', 'pintaChao', 'pintaCeu', 'borda', 'portal', 'horizonte', 'mao']) if (typeof Th[k] !== 'function') falta.push(k);
  for (const k of SONS) if (typeof Th.notas?.[k] !== 'function') falta.push(`notas.${k}`);
  if (usados.size < 7) falta.push(`superfícies diferentes (grao): ${usados.size} de 7`);
  const elenco = Th.elenco || [Th.lateral], marcos = Th.marcos || [Th.marco], voadores = Th.voadores || [Th.voador], NOTAS = { ...kit.notas, ...Th.notas };
  const ATOS = Th.atos;
  const PASSO = .98, XL = c => (c - 1.5) * PASSO;               // posição de cada faixa no mundo
  const ANTES = 1.6, VEL = 12.5, ZMIN = -ANTES * VEL;           // a nota nasce ANTES segundos antes, lá no fundo
  const FUNDO = 40, LP = PASSO * 4, ladrilho = (larg, comp, tam) => malha([-larg / 2, 0, -comp, larg / 2, 0, -comp, larg / 2, 0, 0, -larg / 2, 0, 0], [0, 2, 1, 0, 3, 2], [0, 0, larg / tam, 0, larg / tam, comp / tam, 0, comp / tam], [0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]);
  const mPista = ladrilho(LP, FUNDO, LP), mChao = ladrilho(66, 56, 6);
  const tPista = textura(1024, 1024, Th.pintaPista || ((x, w, h) => { P.base(x, w, h, Th.pista || '#14121e'); P.graos(x, w, h, ['#ffffff', '#000000'], 4000, 3, .2); }), true);
  const tChao = textura(1024, 1024, Th.pintaChao || ((x, w, h) => P.base(x, w, h, '#1a1826')), true), tCeu = ATOS.map(() => null);
  const ceuDe = i => tCeu[i] ??= mat('#ffffff', { chapado: true, sombra: false, tex: textura(1600, 640, (x, w, h) => (Th.pintaCeu || ((x, w, h, ato) => P.degrade(x, w, h, [ato.topo, ato.ceu, ato.nevoa])))(x, w, h, ATOS[i], i)) });
  // desenhos de luz: anel, estouro, ondas, brilho e nota (a marca que cada som deixa na pista)
  const decal = f => textura(256, 256, (x, w) => { x.translate(w / 2, w / 2); x.strokeStyle = x.fillStyle = '#fff'; x.lineCap = 'round'; f(x, w / 2); });
  const TD = {
    bumbo: decal((x, r) => { for (const [k, l, a] of [[.9, 9, 1], [.72, 22, .45], [.5, 6, .5]]) { x.globalAlpha = a; x.lineWidth = l; x.beginPath(); x.arc(0, 0, r * k, 0, FTAU); x.stroke(); } }),
    caixa: decal((x, r) => { for (let i = 0; i < 28; i++) { x.rotate(FTAU / 28); x.globalAlpha = i % 2 ? .5 : 1; x.beginPath(); x.moveTo(r * .35, -4); x.lineTo(r * (i % 2 ? .7 : .97), 0); x.lineTo(r * .35, 4); x.fill(); } }),
    baixo: decal((x, r) => { for (let k = 1; k < 5; k++) { x.globalAlpha = 1 - k * .17; x.lineWidth = 6; x.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * FTAU, q = r * (.2 * k + .035 * Math.sin(a * 10)); x[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a)); } x.stroke(); } }),
    prato: decal((x, r) => { for (let i = 0; i < 46; i++) { const a = i * 2.4, q = r * Math.sqrt(i / 46) * .95, z = 5 + 9 * hash(i, 60); x.save(); x.translate(q * Math.cos(a), q * Math.sin(a)); x.beginPath(); for (let k = 0; k < 8; k++) { const b = k * Math.PI / 4, u = k % 2 ? z * .25 : z; x[k ? 'lineTo' : 'moveTo'](u * Math.cos(b), u * Math.sin(b)); } x.fill(); x.restore(); } }),
    melodia: decal((x, r) => { for (let i = 0; i < 6; i++) { x.rotate(FTAU / 6); x.globalAlpha = .9; x.beginPath(); x.moveTo(r * .2, 0); x.bezierCurveTo(r * .4, -r * .42, r * .8, -r * .3, r * .95, 0); x.bezierCurveTo(r * .8, r * .3, r * .4, r * .42, r * .2, 0); x.lineWidth = 6; x.stroke(); } }),
  };
  TD.ouro = TD.caixa;
  const ONDA = { bumbo: u => Math.sign(Math.sin(u * 2)), baixo: u => Math.sin(u), caixa: u => 2 * ((u / Math.PI) % 1) - 1, prato: u => Math.sin(u * 5) * .8, melodia: u => Math.sin(u) * .6 + Math.sin(u * 3) * .4 };
  const TO = Object.fromEntries(SONS.map(k => [k, textura(128, 256, (x, w, h) => { x.strokeStyle = '#fff'; x.shadowColor = '#fff'; x.shadowBlur = 8; for (const [a, l] of [[1, 8], [-1, 4]]) { x.lineWidth = l; x.beginPath(); for (let y = -8; y <= h + 8; y += 2) x.lineTo(w / 2 + a * w * .34 * ONDA[k]((y + h) / h * FTAU * 2), y); x.stroke(); } }, true)]));
  const tFaixa = textura(64, 256, (x, w, h) => { const d = x.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#ffffff00'); d.addColorStop(1, '#ffffffff'); x.fillStyle = d; x.fillRect(0, 0, w, h); });
  const tFeixe = textura(128, 512, (x, w, h) => { for (let i = 0; i < 24; i++) { const k = 1 - i / 24, d = x.createLinearGradient(0, h, 0, 0); d.addColorStop(0, '#ffffff16'); d.addColorStop(1, '#ffffff00'); x.fillStyle = d; x.beginPath(); x.moveTo(w / 2 - 4 * k, h); x.lineTo(w / 2 - w / 2 * k, 0); x.lineTo(w / 2 + w / 2 * k, 0); x.lineTo(w / 2 + 4 * k, h); x.fill(); } });
  const tHalo = textura(128, 128, (x, w) => { const d = x.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, '#ffffffff'); d.addColorStop(.35, '#ffffff66'); d.addColorStop(1, '#ffffff00'); x.fillStyle = d; x.fillRect(0, 0, w, w); });
  const soma = (cor, tex, extra) => mat(cor, { soma: true, corte: true, sombra: false, tex, ...extra }), SOMBRA = mat('#000000', { chapado: true, corte: true, sombra: false, alfa: .7, tex: textura(64, 64, (x, w) => { const d = x.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, '#000000ff'); d.addColorStop(.5, '#00000099'); d.addColorStop(1, '#00000000'); x.fillStyle = d; x.fillRect(0, 0, w, w); }) });
  const m = {
    pista: mat('#ffffff', { ro: .5, borda: .05, tex: tPista, rel: .05, sombra: false }), chao: mat('#ffffff', { ro: .85, borda: 0, tex: tChao, rel: .08, sombra: false }),
    lado: mat('#2a2734', { metal: .6, ro: .4, grao: 'escovado' }), linha: mat('#ffffff', { brilho: .7, sombra: false }), batida: mat('#ffffff', { brilho: .35, alfa: .35, sombra: false }), liga: mat('#ffffff', { ro: .2, brilho: .8, sombra: false }),
    faixa: Th.cores.map(c => soma(c, tFaixa)), veu: Th.cores.map(c => mat(c, { ro: .6, alfa: .1, sombra: false, brilho: .4, borda: 0 })),
    onda: Object.fromEntries(SONS.map(k => [k, Th.cores.map(c => soma(c, TO[k]))])), marca: Object.fromEntries(Object.keys(TD).map(k => [k, [...Th.cores, Th.ouro].map(c => soma(c, TD[k]))])),
    rastro: Th.cores.map(c => mat(c, { ro: .3, brilho: .5, alfa: .5, sombra: false })), feixe: Th.cores.map(c => soma(c, tFeixe)), halo: [...Th.cores, Th.ouro].map(c => soma(c, tHalo)),
    cor: [...Th.cores, Th.ouro].map(c => ({ hex: c, nota: mat(c, { ro: .24, borda: .7, brilho: .12, grao: 'escovado' }), luz: mat(c, { ro: .3, brilho: 1.25, sombra: false }), fosco: mat(kit.esc(c, .34), { metal: .4, ro: .42, borda: .6, ...(Th.tampa || { grao: 'couro', esc: 16, rel: .006 }) }) })),
    ouro: mat('#ffb91c', { metal: .5, ro: .15, brilho: .55, borda: .8 }), poco: mat('#0c0a12', { metal: .5, ro: .4, borda: .5, grao: 'escovado' }),
  };
  const bloco = X.bloco, plano = G.plano, aro = rosca(1, .1, 48, 10), aroF = rosca(1, .045, 48, 8);
  const energiaEm = t => D.energia[Math.min(D.energia.length - 1, Math.max(0, Math.round(t / D.passoE)))] ?? .7;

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
    // deitado (largo = 1), o dedo atravessa as duas faixas do lado em vez de engordar
    const k = h.largo, mx = (a, b) => a + (b - a) * k;
    const ponta = [mx(h.x, l * PASSO - l * .74), mx(.5, .46) + sobe, mx(.3, .12) + (1 - h.desce) * .15];
    const junta = [mx(l * 1.62 + (h.x - l * PASSO) * .5, l * 1.98), mx(.86, .62) + sobe * .6, mx(1.1, .5)];
    const base = [l * 2.16 + (h.x - l * PASSO) * .2 + l * .3 * k, .6 + sobe * .25, 2.05];
    Th.mao({ lado: l, base, junta, ponta, largo: h.largo, desce: h.desce, t, bat: Math.exp(-(t - (D.beats[fconta(t, D.beats) - 1] ?? -9)) * 7) });
  }

  // ---------- cenário ----------
  const rolo = (t, passo, vel, fundo = 36, frente = 6) => {   // posições que vêm vindo na direção de quem assiste
    const n = Math.ceil((fundo + frente) / passo), giro = t * vel, L = [];
    for (let i = 0; i < n; i++) { const k = Math.floor(giro / passo) - i; L.push([-fundo + ((giro % passo) + (n - 1 - i) * passo), k]); }
    return L;
  };
  const V5 = 5;   // velocidade do chão e da plateia
  function mundo(t, bat, go, ato) {
    const e = { t, bat, go, ato, fase: K.fase(t), ouroK: go < 1.2 ? 1 - go / 1.2 : 0, energia: energiaEm(t), dur: D.dur };
    // céu pintado (troca aos poucos a cada dourado) e chão que corre
    const n = ATOS.length, k = ato.i ? fsm(go / .8) : 1, MC = mul(T(0, 6.6, -45), S(41, 16.4, 1));
    if (k < 1) poe(plano, MC, ceuDe((ato.i + n - 1) % n)); poe(plano, MC, ceuDe(ato.i % n), k < 1 ? { alfa: k } : undefined);
    poe(mChao, T(0, -.03, 10), m.chao, { desl: [0, -(t * V5 / 6) % 1] });
    Th.horizonte(T(0, 0, -34), e);
    // plateia em duas fileiras, construções ao longe, portal a cada 8 batidas e coisas voando
    for (const l of [-1, 1]) {
      for (const [z, q] of rolo(t, 5.6, 2.2, 38, -5)) { const v = Math.floor(hash(q, l + 31) * 997); marcos[(q * 2 + (l > 0) + 3000) % marcos.length](mul(T(l * (6.4 + 1.8 * hash(q, l + 30)), 0, z)), v, l, e); }
      for (const [z, q] of rolo(t, 2.1, V5, 30, -2)) { const v = Math.floor(hash(q, l + 50) * 997); (Th.multidao || elenco[(q + 3000) % 3])(mul(T(l * (4.7 + .8 * hash(q, l + 51)), 0, z), S(.95)), v, l, { ...e, perto: false }); }
      for (const [z, q] of rolo(t, 2.6, V5, 30, 3)) if (z < 1.6) {
        const v = Math.floor(hash(q, l + 9) * 997), M = T(l * (3.05 + .3 * hash(q, l + 5)), 0, z);
        poe(plano, mul(M, T(0, .005, 0), RX(-Math.PI / 2), S(1.7, 1.5, 1)), SOMBRA);
        elenco[(q * 5 + (l > 0 ? 2 : 0) + Math.floor(q / elenco.length) + 3000) % elenco.length](M, v, l, { ...e, perto: z > -13 });
      }
    }
    const i = fconta(t, D.beats) - 1;
    for (let q = Math.floor(i / 8) * 8; q < D.beats.length; q += 8) { const falta = D.beats[q] - t; if (falta > 2.4) break; if (falta > -.25 && q >= 0) Th.portal(T(0, 0, -falta * VEL), e); }
    for (let q = 0; q < 12; q++) {
      const p = ((t * (.06 + .05 * hash(q, 1)) + hash(q, 2)) % 1), l = q % 2 ? 1 : -1;
      voadores[q % voadores.length](T(l * (2.6 + 3.4 * hash(q, 3)) + Math.sin(t * .7 + q) * .5, 1.7 + 3.4 * ((p + hash(q, 4)) % 1), -22 + 20 * p), q, e);
    }
    // canhões de luz dos dois lados, mais fortes quando a música cresce
    for (let q = 0; q < 6; q++) { const l = q % 2 ? 1 : -1, z = -8 - 5 * q; poe(plano, mul(T(l * 5.2, 0, z), RZ(-l * (.32 + .28 * Math.sin(t * 1.1 + q * 1.7))), T(0, 5, 0), S(2.6, 10, 1)), m.feixe[(q + ato.i) % 4], { alfa: (.35 + .9 * bat * e.energia + 1.2 * e.ouroK) }); }
    return e;
  }

  const ultima = [0, 1, 2, 3].map(c => D.notas.filter(n => n.c === c));
  const estado = (c, t) => { const L = ultima[c]; let a = 0, b = L.length; while (a < b) { const q = a + b >> 1; L[q].t <= t ? a = q + 1 : b = q; } const u = L[a - 1]; return u ? { u, e: t - u.t, segura: t < u.t + u.d } : { e: 99, segura: false }; };
  function pista(t, bat, e) {
    poe(bloco, mul(T(0, -.17, -16), S(LP + .9, .3, 40)), m.lado);
    poe(mPista, T(0, .004, 4), m.pista, { desl: [0, -(t * VEL / LP) % 1] });
    for (let c = 0; c < 4; c++) {
      poe(plano, mul(T(XL(c), .012, -16), RX(-Math.PI / 2), S(PASSO * .94, 40, 1)), m.veu[c]);
      const s = estado(c, t), a = s.segura ? .8 : Math.exp(-Math.max(0, s.e) * 5); if (a > .02) poe(plano, mul(T(XL(c), .02, -4.6), RX(-Math.PI / 2), S(PASSO * .94, 9.2, 1)), m.faixa[c], { alfa: a });   // a faixa acende
    }
    for (const x of [-PASSO, PASSO]) poe(bloco, mul(T(x, .016, -16), S(.022, .012, 40)), m.batida);
    poe(bloco, mul(T(0, .02, -16), S(.07, .035, 40)), m.linha);                                     // divisa entre as duas mãos
    for (const l of [-1, 1]) {
      poe(bloco, mul(T(l * (LP / 2 + .22), .05, -16), S(.36, .16, 40)), m.lado); poe(bloco, mul(T(l * (LP / 2 + .06), .12, -16), S(.05, .05 + .03 * bat, 40)), m.cor[l < 0 ? 0 : 3].luz);
      if (Th.borda) for (const [z, k] of rolo(t, 1.6, VEL, 24, 3)) Th.borda(T(l * (LP / 2 + .24), .13, z), l, k, { ...e, perto: z > -10 });
    }
    for (let i = fconta(t, D.beats); i < D.beats.length; i++) { const z = -(D.beats[i] - t) * VEL; if (z < ZMIN) break; poe(bloco, mul(T(0, .018, z), S(LP, .012, i % 4 ? .025 : .07)), m.batida); }
    // marca que cada som deixa na pista
    for (let i = fconta(t, D.tempos) - 1; i >= 0 && t - D.tempos[i] < .7; i--) {
      const q = D.toques[i], k = (t - q.t) / .7; for (const c of [...q.maos[0], ...q.maos[1]]) { const som = q.ouro ? 'ouro' : q.sons?.[c] || q.som || 'melodia', z = (som === 'bumbo' || q.ouro ? 3.6 : som === 'baixo' ? 2.9 : 2.3) * (.3 + .7 * fsm(k * 1.4)); poe(plano, mul(T(XL(c), .05 + .004 * c, 0), RX(-Math.PI / 2), RZ(som === 'prato' || som === 'melodia' ? k * 1.5 : c), S(z)), m.marca[base(som)][q.ouro ? 4 : c], { alfa: 1.5 * (1 - k) ** 1.6 }); }
    }
  }

  const base = som => TD[som] ? som : 'melodia';   // voz, guitarra e teclado têm botão próprio e deixam a marca da melodia
  function notas(t, bat, e) {
    for (let c = 0; c < 4; c++) {   // os quatro botões: poço de metal, luzes em volta e miolo que afunda
      const s = estado(c, t), aceso = s.segura ? 1 : Math.exp(-Math.max(0, s.e - (s.u?.d || 0)) * 9), mola = 1 + .1 * aceso + .02 * bat, M = mul(T(XL(c), 0, 0), S(.45 * mola, .45, .45 * mola)), cor = m.cor[c];
      if (Th.alvo) Th.alvo(M, c, cor, { ...e, aceso });
      else {
        poe(X.octo, mul(M, T(0, .06, 0), RY(Math.PI / 8), S(1.06, .16, 1.06)), m.poco); poe(aro, mul(M, T(0, .17, 0), RX(Math.PI / 2), S(.88)), cor.nota); poe(G.cilindro, mul(M, T(0, .15 - .08 * aceso, 0), S(.72, .12, .72)), aceso > .35 ? cor.luz : cor.fosco); poe(aroF, mul(M, T(0, .23 - .08 * aceso, 0), RX(Math.PI / 2), S(.46)), cor.luz);
        for (let k = 0; k < 8; k++) poe(G.bolinha, mul(M, RY(k * Math.PI / 4), T(0, .17, 1), S(.075)), (k + Math.floor(e.fase * 2)) % 4 === 0 || aceso > .3 ? cor.luz : m.poco);
      }
      if (aceso > .05) poe(plano, mul(T(XL(c), .3, 0), RX(-Math.PI / 2 + .4), S(2.1)), m.halo[c], { alfa: .55 * aceso });
    }
    for (const q of D.toques) {
      if (q.t - t > ANTES) break;
      if (t > q.t + q.d) continue;
      const z = Math.min(0, -(q.t - t) * VEL), nasce = fsm((z - ZMIN) / 3);
      for (const lado of [0, 1]) {
        const L = q.maos[lado];
        if (L.length > 1) { poe(bloco, mul(T((XL(L[0]) + XL(L[1])) / 2, .2, z), S(PASSO * nasce, .1, .16)), q.ouro ? m.ouro : m.liga); poe(plano, mul(T((XL(L[0]) + XL(L[1])) / 2, .27, z), RX(-Math.PI / 2), S(PASSO * 1.6, .9, 1)), m.halo[q.ouro ? 4 : L[0]], { alfa: .5 }); }
        for (const c of L) {
          const som = q.ouro ? 'ouro' : q.sons?.[c] || q.som || 'melodia', cor = m.cor[q.ouro ? 4 : c];
          if (q.d > 0) {
            const z2 = Math.max(ZMIN, -(q.t + q.d - t) * VEL), comp = z - z2;
            if (comp > .05 && t < q.t) {   // rastro de segurar: a onda do som correndo por dentro
              poe(bloco, mul(T(XL(c), .07, (z + z2) / 2), S(.52, .1, comp)), m.rastro[c]); for (const x of [-.27, .27]) poe(bloco, mul(T(XL(c) + x, .1, (z + z2) / 2), S(.05, .12, comp)), cor.luz);
              for (let a = z; a > z2 + .02; a -= 1.1) { const b = Math.max(z2, a - 1.1); poe(plano, mul(T(XL(c), .135, (a + b) / 2), RX(-Math.PI / 2), S(.5, a - b, 1)), m.onda[base(som)][c], { alfa: 1.3, desl: [0, -(t * 1.8) % 1] }); }
              poe(aro, mul(T(XL(c), .14, z2), RX(Math.PI / 2), S(.24)), cor.nota);
            } else if (comp > .05) {   // segurando: o rastro ondula (preso no botão), engorda na batida e solta anéis de energia
              const gomos = Math.max(4, Math.ceil(comp / .08)), passo = comp / gomos, gordo = 1 + .3 * bat;
              const xo = zz => XL(c) + Math.sin(zz * 3.2 + t * 16) * (.05 + .05 * bat) * Math.min(1, (z - zz) / .8);
              for (let n = 0; n < gomos; n++) { const zm = z - (n + .5) * passo, x0 = xo(zm); poe(bloco, mul(T(x0, .07, zm), S(.46 * gordo, .1, passo * 1.6)), m.rastro[c]); for (const x of [-.24, .24]) poe(bloco, mul(T(x0 + x * gordo, .1, zm), S(.05, .12, passo * 1.6)), cor.luz); }
              for (let n = 0; n < 3; n++) { const zz = z - ((t * 1.7 + n / 3) % 1) * comp; poe(aro, mul(T(xo(zz), .16, zz), RX(Math.PI / 2), S(.19 * gordo)), cor.luz); }
              poe(aro, mul(T(xo(z2), .14, z2), RX(Math.PI / 2), S(.24)), cor.nota);
            }
          }
          const s = .46 * nasce, M = mul(T(XL(c), .03, z), S(s, s * .92, s));
          poe(aro, mul(M, T(0, .06, 0), RX(Math.PI / 2), S(1.07, 1.07, 1.3)), cor.luz);
          (NOTAS[som] || NOTAS.melodia)(M, cor, { ...e, perto: z > -11, v: c % 2, i: Math.round(q.t * 100), giro: t * 2 + q.t });
          if (z > -12) poe(plano, mul(T(XL(c), .03, z), RX(-Math.PI / 2), S(1.5 * nasce)), m.halo[q.ouro ? 4 : c], { alfa: .35 + .25 * bat });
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
  function notinha(x, y, r, gira) { g.save(); g.translate(x, y); g.rotate(gira); g.beginPath(); g.ellipse(0, 0, r, r * .75, -.4, 0, FTAU); g.fill(); g.fillRect(r * .72, -r * 3.4, r * .3, r * 3.3); g.beginPath(); g.moveTo(r * .8, -r * 3.4); g.quadraticCurveTo(r * 2.4, -r * 2.8, r * 1.9, -r * 1.3); g.quadraticCurveTo(r * 1.8, -r * 2.3, r * .8, -r * 2.4); g.fill(); g.restore(); }
  function acertos(t) {
    g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    for (let i = fconta(t, D.tempos) - 1; i >= 0 && t - D.tempos[i] < 1.2; i--) {
      const q = D.toques[i], e = t - q.t; if (e > .9) continue;
      for (const c of [...q.maos[0], ...q.maos[1]]) {
        const [x, y] = naTela([XL(c), .2, 0]), cor = q.ouro ? Th.ouro : Th.cores[c], f = q.ouro ? 1.45 : 1, som = q.ouro ? 'ouro' : base(q.sons?.[c] || q.som || 'melodia'), H = n => hash(i * 7 + c, n);
        clarao(x, y, 95 * f, cor, .9 * Math.exp(-e * 8));
        if (som === 'bumbo' || som === 'ouro') for (const [atraso, l] of [[0, 9], [.08, 4]]) { const k = (e - atraso) / .42; if (k > 0 && k < 1) { g.globalAlpha = 1 - k; g.strokeStyle = cor; g.lineWidth = l * (1 - k) + 1; g.beginPath(); g.ellipse(x, y, (34 + 120 * fsm(k)) * f, (18 + 56 * fsm(k)) * f, 0, 0, FTAU); g.stroke(); } }
        if (som === 'caixa') for (let n = 0; n < 16; n++) { const a = -Math.PI * (n + .5 * H(n)) / 15, k = e / .22; if (k > 1) break; const r0 = 28 + 90 * k, r1 = r0 + 55 * (1 - k) * (.5 + H(n + 20)); g.globalAlpha = 1 - k; g.strokeStyle = n % 2 ? '#fff' : cor; g.lineWidth = 4 * (1 - k) + .5; g.beginPath(); g.moveTo(x + r0 * Math.cos(a), y + r0 * .8 * Math.sin(a)); g.lineTo(x + r1 * Math.cos(a), y + r1 * .8 * Math.sin(a)); g.stroke(); }
        if (som === 'baixo') for (let n = 0; n < 3; n++) { const k = (e - n * .07) / .5; if (k <= 0 || k >= 1) continue; g.globalAlpha = (1 - k) * .9; g.strokeStyle = cor; g.lineWidth = 5 * (1 - k) + 1; g.beginPath(); for (let u = 0; u <= 60; u++) { const a = u / 60 * FTAU, r = 30 + 85 * k + 7 * Math.sin(a * 9 + e * 30); g[u ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * .5 * Math.sin(a)); } g.stroke(); }
        if (som === 'prato') for (let n = 0; n < 26; n++) { const vida = .35 + .5 * H(n), k = e / vida; if (k > 1) continue; const a = -Math.PI * H(n + 30), v = 60 + 200 * H(n + 60), px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k * .9, r = (3 + 8 * H(n + 90)) * (1 - k) * (.6 + .4 * Math.sin(e * 40 + n)); g.globalAlpha = 1 - k; g.strokeStyle = n % 2 ? '#fff6d0' : cor; g.lineWidth = 1.8; g.beginPath(); g.moveTo(px - r, py); g.lineTo(px + r, py); g.moveTo(px, py - r); g.lineTo(px, py + r); g.stroke(); }
        if (som === 'melodia') for (let n = 0; n < 4; n++) { const k = (e - n * .05) / .8; if (k <= 0 || k >= 1) continue; g.globalAlpha = 1 - k; g.fillStyle = n % 2 ? '#fff' : cor; notinha(x + (H(n) - .5) * 90 + 14 * Math.sin(k * 7 + n), y - 20 - 150 * fsm(k) * (.6 + .5 * H(n + 9)), 6 + 4 * H(n + 5), .3 * Math.sin(k * 6 + n)); }
        for (let n = 0; n < (som === 'prato' || som === 'melodia' ? 6 : 14) * f; n++) {
          const a = -Math.PI * (.05 + .9 * H(n + 120)), v = (130 + 260 * H(n + 140)) * f, vida = .25 + .4 * H(n + 180); if (e > vida) continue;
          const pos = u => [x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + 330 * u * u], A = pos(e), B = pos(Math.max(0, e - .04));
          g.globalAlpha = 1 - e / vida; g.strokeStyle = n % 3 ? cor : '#ffffff'; g.lineWidth = 3.4 * (1 - e / vida) + .6; g.beginPath(); g.moveTo(...B); g.lineTo(...A); g.stroke();
        }
        g.globalAlpha = 1;
      }
    }
    for (let c = 0; c < 4; c++) {   // segurando: chama no botão
      const s = estado(c, t), solto = s.u?.d > 0 ? s.e - s.u.d : -1;
      if (solto >= 0 && solto < .45) {   // soltou: clarão, anel e faíscas para cima
        const [sx, sy] = naTela([XL(c), .25, 0]), k = solto / .45;
        clarao(sx, sy, 90 + 60 * k, Th.cores[c], .9 * (1 - k));
        g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); g.ellipse(sx, sy, 40 + 95 * k, (40 + 95 * k) * .45, 0, 0, FTAU); g.stroke();
        for (let n = 0; n < 18; n++) { const a = -FTAU * (.08 + .34 * hash(n, c)), v = 80 + 120 * hash(n, c + 3); g.fillStyle = n % 3 ? Th.cores[c] : '#fff'; g.beginPath(); g.arc(sx + Math.cos(a) * v * k, sy + Math.sin(a) * v * k + 120 * k * k, 5 * (1 - k) + 1, 0, FTAU); g.fill(); }
        g.globalAlpha = 1;
      }
      if (!s.segura) continue; const [x, y] = naTela([XL(c), .25, 0]);
      clarao(x, y, 62 + 8 * Math.sin(t * 38), Th.cores[c], .85);
      for (let n = 0; n < 16; n++) { const p = (t * 2.6 + hash(n, c)) % 1, px = x + (hash(n, c + 9) - .5) * 70, py = y - 130 * p; g.globalAlpha = 1 - p; g.fillStyle = n % 3 ? Th.cores[c] : '#fff'; if (base(s.u.som) === 'melodia' && n % 3 === 0) notinha(px, py, 5, .2); else { g.beginPath(); g.arc(px, py, 3.5 * (1 - p) + 1, 0, FTAU); g.fill(); } }
      g.globalAlpha = 1;
    }
    g.restore();
  }
  // o ar do lugar: poeira, brasa, neve, chuva, petala, bolha, faisca, folha
  function ar(t, bat, energia) {
    const { tipo, cor = '#ffffff', n = 46 } = Th.ar; g.save(); if (['brasa', 'faisca', 'poeira'].includes(tipo)) g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const p = hash(i, 201), v = .5 + hash(i, 202), prof = .4 + 1.2 * hash(i, 203) ** 2, gira = t * (1 + 2 * hash(i, 204)) + i, sobe = ['brasa', 'bolha', 'faisca'].includes(tipo), vel = { chuva: 1.5, neve: .12, petala: .14, folha: .16, poeira: .05, brasa: .2, bolha: .13, faisca: .5 }[tipo] ?? .1;
      let y = ((p + t * vel * v) % 1) * (FH + 60) - 30; if (sobe) y = FH - y; const x = ((hash(i, 205) * 1.2 - .1) + .04 * Math.sin(gira)) * FW, meio = 1 - .75 * Math.exp(-(((x - FW / 2) / 130) ** 2)) * fsm((y - 260) / 200), c = Array.isArray(cor) ? cor[i % cor.length] : cor;
      g.globalAlpha = meio * (.35 + .5 * hash(i, 206)) * (.7 + .5 * bat); g.fillStyle = g.strokeStyle = c;
      if (tipo === 'chuva') { g.lineWidth = 1.2 * prof; g.globalAlpha *= .5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 5 * prof, y + 34 * prof); g.stroke(); }
      else if (tipo === 'petala' || tipo === 'folha') { g.save(); g.translate(x, y); g.rotate(gira); g.scale(1, .35 + .5 * Math.abs(Math.sin(gira * 1.3))); g.beginPath(); const r = 7 * prof; g.moveTo(-r, 0); g.quadraticCurveTo(0, -r, r, 0); g.quadraticCurveTo(0, r, -r, 0); g.fill(); g.restore(); }
      else if (tipo === 'bolha') { g.lineWidth = 1.4; g.beginPath(); g.arc(x, y, 7 * prof, 0, FTAU); g.stroke(); g.beginPath(); g.arc(x - 2.4 * prof, y - 2.4 * prof, 1.5 * prof, 0, FTAU); g.fill(); }
      else { const r = (tipo === 'neve' ? 2.6 : 2) * prof; if (tipo !== 'neve') clarao(x, y, r * 5, c, g.globalAlpha * .8); g.globalAlpha = .8 * meio; g.beginPath(); g.arc(x, y, r * .8, 0, FTAU); g.fill(); }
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
    Object.assign(cena, { olho: [0, 5, 6.5], alvo: [0, 5 - 8 * .375, 6.5 - 8 * .927], fov: 1.047, inclina: 0, lod: true, sombraZ: -6, ceu: lin(c.ceu).map(v => v + .05), chao: lin(c.chao), nevoa: lin(c.nevoa), nevD: .019,
      sol: [-.35, .8, .5], solCor: [1.7, 1.55, 1.45], luzes: [{ p: [-2.6, 1.6, .5], cor: Th.cores[0], f: .8 + .8 * bat, q: .35 }, { p: [2.6, 1.6, .5], cor: Th.cores[3], f: .8 + .8 * bat, q: .35 }, { p: [0, 3, -10], cor: c.luz, f: 3.5, q: .04 }] });
    return { ...c, i };
  }
  function cena3d(t, comMaos = true) {
    const bat = Math.exp(-(t - (D.beats[fconta(t, D.beats) - 1] ?? -9)) * 7), oi = fconta(t, D.dourados) - 1, go = oi < 0 ? 99 : t - D.dourados[oi], ato = clima(t, bat, go);
    const e = mundo(t, bat, go, ato); pista(t, bat, e);
    if (t <= D.fim + .5) notas(t, bat, e);
    if (comMaos) for (const l of [0, 1]) desenharMao(l, t);
    return { bat, go, ato, tela: K.render() };
  }
  function desenhar(t) {
    const { bat, go, ato, tela } = cena3d(t);
    g.save();
    { const c = [0, 1, 2, 3].map(c => estado(c, t)).filter(s => s.u?.som === 'bumbo' && s.e < .16).map(s => s.e); if (c.length) g.translate(0, 3.5 * (1 - Math.min(...c) / .16)); }   // o bumbo empurra a câmera
    if (go < .35) { const s = 7 * (1 - go / .35); g.translate((hash(t * 30 | 0, 1) - .5) * s, (hash(t * 30 | 0, 2) - .5) * s); }
    g.drawImage(tela, 0, 0, FW, FH);
    g.save(); g.globalCompositeOperation = 'screen'; const q = g.createLinearGradient(0, 0, 0, 230); q.addColorStop(0, mistCor(ato.topo, '#000000', .55)); q.addColorStop(1, '#000000'); g.fillStyle = q; g.fillRect(-10, -10, FW + 20, 240); g.restore();
    bloom(tela, .22 + .1 * bat);
    if (go < .9) {
      const a = go / .9; g.save(); g.globalCompositeOperation = 'lighter'; clarao(FW / 2, 300, 560, Th.ouro, .5 * (1 - a) ** 2);
      g.translate(FW / 2, 300); g.rotate(go * .5); for (let n = 0; n < 18; n++) { g.rotate(FTAU / 18); g.fillStyle = Th.ouro; g.globalAlpha = (n % 2 ? .16 : .08) * (1 - a); g.beginPath(); g.moveTo(30, 0); g.lineTo(760, -(n % 2 ? 26 : 60)); g.lineTo(760, n % 2 ? 26 : 60); g.fill(); } g.restore();
    }
    ar(t, bat); acertos(t);
    { const v = g.createRadialGradient(FW / 2, FH * .5, FW * .55, FW / 2, FH * .5, FH * .68); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#05030acc'); g.fillStyle = v; g.fillRect(-10, -10, FW + 20, FH + 20); }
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
    g.drawImage(tela, 0, 0, FW, FH); bloom(tela, .3); ar(t, .5);
    g.fillStyle = '#0b061466'; g.fillRect(0, 120, FW, 290);
    const linhas = String(musica).toUpperCase().split('|');
    linhas.forEach((l, i) => letreiro(l.trim(), FW / 2, 215 + i * 78 - (linhas.length - 1) * 30, 86, '#ffffff', 16));
    if (banda) letreiro(String(banda).toUpperCase(), FW / 2, 250 + (linhas.length - 1) * 48 + 45, 30, Th.ouro, 8);
    letreiro(slogan, FW / 2, 376 + (linhas.length - 1) * 18, 28, Th.cores[2], 8);
  }
  return { desenhar, capa, falta };
}
