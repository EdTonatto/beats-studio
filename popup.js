// Popup "curtir e seguir": uma cápsula minimalista que aparece uma vez, logo depois de um dourado no meio do vídeo.
// O mesmo arquivo serve a página e o gerador em Python. Desenha sempre em 1080 x 1920.
const POPUP_DUR = 3;
// o @ que aparece na marca d'água e no aviso de seguir: cada um pode ser trocado, os dois partem do mesmo
const ARROBA = '@tntt.beats', ARROBAS = { marca: ARROBA, popup: ARROBA };
const arroba = v => { const n = String(v || '').replace(/[@\s]+/g, '').slice(0, 24); return n ? '@' + n : ARROBA; };
// altura de cada modo, para não tampar o contador (botões) nem os alvos (setas)
const POPUP_Y = { botoes: 650, setas: 650, faixas: 350, aneis: 350, finger: 1000 };

// quando aparecer: 1,2 s depois do primeiro dourado a partir de 45% do vídeo, sem encostar no fim
function momentoPopup(dourados, dur) {
  if (dur < 12) return null;
  const limite = dur - POPUP_DUR - 4;
  const d = (dourados || []).find(v => v + 1.2 >= dur * .45 && v + 1.2 <= limite);
  return d === undefined ? Math.min(dur * .55, limite) : d + 1.2;
}

function desenharPopup(g, t, t0, tipo, modo, escala = 1) {
  const s = t - t0;
  if (t0 === null || s < 0 || s > POPUP_DUR) return;
  const lim = v => Math.max(0, Math.min(1, v)), macio = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const [antes, depois] = tipo === 'subscribe' ? ['Subscribe', 'Subscribed'] : ['Follow', 'Following'];
  const CURTIR = .8, SEGUIR = 1.55, aperto = q => 1 - .12 * Math.sin(Math.PI * lim((s - q + .09) / .22));
  const fonte = tam => `700 ${tam}px Inter, "Segoe UI", system-ui, -apple-system, sans-serif`;
  g.save(); g.setTransform(escala, 0, 0, escala, 0, 0); g.imageSmoothingEnabled = true;
  const entra = macio(s / .35), sai = macio((s - POPUP_DUR + .35) / .35);
  g.globalAlpha = entra * (1 - sai); g.translate(540, POPUP_Y[modo] - 24 * (1 - entra) - 24 * sai);
  g.textBaseline = 'middle'; g.textAlign = 'left';
  g.font = fonte(36); const nome = g.measureText(ARROBAS.popup).width;
  g.font = fonte(32); const botao = g.measureText(depois).width + 48;
  const larg = 26 + 48 + 20 + nome + 30 + botao + 14, x0 = -larg / 2;
  const capsula = (x, y, w, h, cor) => { g.fillStyle = cor; g.beginPath(); g.moveTo(x + h / 2, y); g.arcTo(x + w, y, x + w, y + h, h / 2); g.arcTo(x + w, y + h, x, y + h, h / 2); g.arcTo(x, y + h, x, y, h / 2); g.arcTo(x, y, x + w, y, h / 2); g.closePath(); g.fill(); };
  g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 24; g.shadowOffsetY = 6;
  capsula(x0, -46, larg, 92, '#fff'); g.shadowColor = 'transparent';

  // coração: contorno que enche ao ser tocado
  const hx = x0 + 50, curtiu = s >= CURTIR, k = aperto(CURTIR) * (1 + .25 * Math.sin(Math.PI * lim((s - CURTIR) / .35)));
  g.save(); g.translate(hx, 2); g.scale(k, k); g.beginPath(); g.moveTo(0, 18);
  g.bezierCurveTo(-34, -4, -20, -30, 0, -12); g.bezierCurveTo(20, -30, 34, -4, 0, 18); g.closePath();
  if (curtiu) { g.fillStyle = '#ff2e6e'; g.fill(); } else { g.strokeStyle = '#17131f'; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); }
  g.restore();

  g.fillStyle = '#17131f'; g.font = fonte(36); g.fillText(ARROBAS.popup, x0 + 94, 2);

  const bx = x0 + 94 + nome + 30, seguiu = s >= SEGUIR, m = aperto(SEGUIR);
  g.save(); g.translate(bx + botao / 2, 0); g.scale(m, m);
  capsula(-botao / 2, -32, botao, 64, seguiu ? '#e9e7ee' : '#17131f');
  g.fillStyle = seguiu ? '#5d5869' : '#fff'; g.font = fonte(32); g.textAlign = 'center'; g.fillText(seguiu ? depois : antes, 0, 2);
  g.restore();

  // toque: um círculo que se abre
  for (const [q, x] of [[CURTIR, hx], [SEGUIR, bx + botao / 2]]) {
    const p = (s - q) / .4;
    if (p > 0 && p < 1) { g.strokeStyle = `rgba(255,255,255,${1 - p})`; g.lineWidth = 6 * (1 - p) + 1; g.beginPath(); g.arc(x, 0, 30 + 50 * p, 0, 2 * Math.PI); g.stroke(); }
  }
  g.restore();
}

// Marca d'água do canal: sempre logo abaixo da barra de progresso, em todo tema e modo. No modo botões o contador ocupa
// o centro, então ela fica à esquerda e entra quando o título de abertura sai.
const MARCA_POS = { botoes: [110, 306, 'left', 2.3], setas: [540, 134, 'center', 0], faixas: [540, 130, 'center', 0], aneis: [540, 172, 'center', 0], finger: [540, 145, 'center', 0] };
function desenharMarca(g, t, modo, escala = 1) {
  const [x, y, lado, desde] = MARCA_POS[modo] || MARCA_POS.faixas, a = Math.max(0, Math.min(1, (t - desde) / .5));
  if (!a) return;
  g.save(); g.setTransform(escala, 0, 0, escala, 0, 0); g.globalCompositeOperation = 'source-over';
  g.font = '700 30px Inter, "Segoe UI", system-ui, -apple-system, sans-serif'; g.textAlign = lado; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const cabe = modo === 'botoes' ? 285 / g.measureText(ARROBAS.marca).width : 1;   // um @ comprido encolhe para não encostar no contador
  if (cabe < 1) g.font = g.font.replace('30px', `${Math.floor(30 * cabe)}px`);
  g.globalAlpha = .3 * a; g.strokeStyle = '#000'; g.lineWidth = 5; g.strokeText(ARROBAS.marca, x, y);   // contorno leve, para ler também em céu claro
  g.globalAlpha = .62 * a; g.fillStyle = '#fff'; g.fillText(ARROBAS.marca, x, y);
  g.restore();
}

// Chamada final: um cartão no meio da tela, nos últimos segundos, pedindo a próxima música nos comentários.
const CTA_DUR = 3.5;
const CTA_TEXTOS = { en: ['Liked it?', 'Which song do you want next?', 'COMMENT BELOW'], pt: ['Gostou?', 'Qual música você quer ver agora?', 'COMENTA AÍ'] };
const CTA = { idioma: 'en', dur: 0 };
// o cartão só entra com a tela sem botão: tira os toques do fim e encurta o "segurar" que passaria por baixo dele
function reservarCTA(mapa, idioma) {
  const dur = mapa.duracao; if (!CTA_TEXTOS[idioma] || dur < 10) return mapa;
  const fim = dur - CTA_DUR - .3;
  mapa.notas = mapa.notas.filter(n => n.t <= fim);
  for (const n of mapa.notas) if (n.d && n.t + n.d > fim) n.d = fim - n.t >= .3 ? Math.round((fim - n.t) * 1000) / 1000 : 0;
  const fica = mapa.dourados.map(o => o <= fim);
  mapa.dourados = mapa.dourados.filter((_, i) => fica[i]);
  if (mapa.tons) mapa.tons = mapa.tons.filter((_, i) => fica[i]);
  return mapa;
}
function desenharCTA(g, t, dur, idioma, escala = 1) {
  const textos = CTA_TEXTOS[idioma], s = t - (dur - CTA_DUR);
  if (!textos || dur < 10 || s < 0) return;
  const lim = v => Math.max(0, Math.min(1, v)), macio = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const fonte = (peso, tam) => `${peso} ${tam}px Inter, "Segoe UI", system-ui, -apple-system, sans-serif`;
  const caixa = (x, y, w, h, r, cor) => { g.fillStyle = cor; g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill(); };
  const a = macio(s / .35), k = .86 + .14 * a + .04 * Math.sin(Math.PI * lim((s - .2) / .4));
  g.save(); g.setTransform(escala, 0, 0, escala, 0, 0); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = true;
  g.globalAlpha = .45 * a; g.fillStyle = '#000'; g.fillRect(0, 0, 1080, 1920);   // escurece o jogo para o texto ser lido
  g.globalAlpha = a; g.translate(540, 900); g.scale(k, k);
  g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 40; g.shadowOffsetY = 12;
  caixa(-440, -230, 880, 460, 56, '#fff'); g.shadowColor = 'transparent';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#17131f'; g.font = fonte(800, 92); g.fillText(textos[0], 0, -128);
  g.fillStyle = '#3d374a'; g.font = fonte(600, 44); g.fillText(textos[1], 0, -18, 800);
  const pulso = 1 + .05 * Math.sin(s * 6);
  g.translate(0, 118); g.scale(pulso, pulso);
  g.font = fonte(800, 42); const w = g.measureText(textos[2]).width + 100;
  caixa(-w / 2, -48, w, 96, 48, '#ff2e6e'); g.fillStyle = '#fff'; g.fillText(textos[2], 0, 3);
  g.restore();
}

// gerador em Python: junta o quadro do motor com a marca e o popup antes de fotografar
let POPUP = null, POPUP_TELA = null, POPUP_MODO = 'botoes';
function configurarPopup(tipo, dourados, dur, modo) { POPUP_MODO = modo; CTA.dur = dur; POPUP = tipo && tipo !== 'nao' ? { tipo, modo, t0: momentoPopup(dourados, dur) } : null; return POPUP && POPUP.t0; }
function comPopup(origem, t, suave) {
  if (!POPUP_TELA) { POPUP_TELA = document.createElement('canvas'); POPUP_TELA.width = 1080; POPUP_TELA.height = 1920; }
  const g = POPUP_TELA.getContext('2d'); g.imageSmoothingEnabled = suave; g.drawImage(origem, 0, 0, 1080, 1920);
  desenharMarca(g, t, POPUP_MODO);
  if (POPUP) desenharPopup(g, t, POPUP.t0, POPUP.tipo, POPUP.modo);
  desenharCTA(g, t, CTA.dur, CTA.idioma);
  return POPUP_TELA;
}

