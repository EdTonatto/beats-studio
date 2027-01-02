import { retroBuffer } from './retroaudio.js?v=20270102-finger';
import { SR, analisar, sugerirTrecho, temaAutomatico, importancia, mapaVocal } from './analisar.js?v=20270102-finger6';
import { somDourado } from './efeitos.js';
import { montarMP4 } from './mp4.js';
import { separarFaixas, fecharSeparador, TAXA_SEPARADOR } from './separador.js';

const $ = id => document.getElementById(id);
const tela = $('tela'), FPS = 60;
let projeto = null, tocando = null, ocupado = false, bufferMusica = null, arquivoLido = null;

const EXIGE = 'nevoa nevoaMax amb vinheta cores destaque barra intro unidade elogios ouroTxt icones texBotao pistaPx chaoPx prepara ceu neblina nObjetos objeto poste particula apertador'.split(' ');
const texto = u => fetch(u + (u.includes('?') ? '&' : '?') + 'v=20270102-finger6', { cache: 'no-store' }).then(r => { if (!r.ok) throw new Error('Não achei o arquivo ' + u); return r.text(); });
const respira = () => new Promise(r => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
const diz = (m, erro) => { $('estado').textContent = m; $('estado').className = erro ? 'erro' : ''; };

// O motor e os temas são os mesmos do gerador em Python.
async function criarMotor(tema, codigoTema, mapa, intro) {
  const [comum, motor] = await Promise.all([texto('temas/comum.js'), texto('motor.js')]);
  const canvas = document.createElement('canvas');
  const doc = { getElementById: () => canvas, createElement: n => document.createElement(n) };
  const n = JSON.stringify(tema);
  const codigo = `${comum}\n${codigoTema}\n
    const falta=${JSON.stringify(EXIGE)}.filter(k=>!TEMAS[${n}]||TEMAS[${n}][k]===undefined);
    if(falta.length)throw new Error('O tema não define: '+falta.join(', '));
    ${intro ? `TEMAS[${n}].intro=${JSON.stringify(intro)};` : ''}\n${motor}\nreturn {desenhar,capa};`;
  const motorFeito = new Function('DADOS', 'document', 'window', codigo)({ tema, mapa }, doc, {});
  return { canvas, ...motorFeito };
}

const faixas = () => $('modo').value === 'faixas', finger = () => $('modo').value === 'finger';
const FINGER_PRONTOS=['auto','floresta','neon','cosmos','vulcao','oceano','castelo','deserto','gelo'];
async function criarFinger(mapa, opcoes, proprio=''){
  let fases=[];try{fases=JSON.parse(opcoes.fases||'[]')||[];}catch{}
  const extras=[...new Set([proprio?'auto':opcoes.tema,...(Array.isArray(fases)?fases.map(p=>p?.tema):[])])].filter(k=>k&&!FINGER_PRONTOS.includes(k)&&/^[a-z0-9_-]+$/.test(k));
  const codigo=(await Promise.all(['fingerarte.js','temas-finger/mundos.js',...extras.map(k=>`temas-finger/${k}.js`),'finger.js'].map(texto))).concat(proprio).join('\n'), canvas=document.createElement('canvas');
  return new Function('mapa','opcoes','canvas', codigo+'\nconst D=planejarFinger(mapa,opcoes), m=motorFinger(canvas,D); return {canvas,D,...m};')(mapa,opcoes,canvas);
}

// Áudio do modo Finger sem o vocal: 8-bit e 16-bit (arranjo.js) ou a própria gravação sem algumas partes
async function somFinger(tipo, y, faixas, lados, inicio, dur, bpmFixo) {
  if (tipo === '8bit' || tipo === '16bit') {
    const nome = tipo.replace('bit', '-bit'); diz(`Lendo a melodia e montando a versão ${nome}…`); await new Promise(r => setTimeout(r, 30));
    const base = analisar(y, { bpmFixo, dourados: [], seguir: 'tudo', dificuldade: 'dificil', livres: true, comSegurar: false });
    const r = new Function('faixas', 'mapa', 'dur', 'tipo', (await texto('arranjo.js')) + '\nreturn arranjarChip(faixas, mapa, dur, tipo);')(faixas, base, dur, tipo);
    const buffer = new OfflineAudioContext(2, r.esq.length, 48000).createBuffer(2, r.esq.length, 48000); buffer.copyToChannel(r.esq, 0); buffer.copyToChannel(r.dir, 1);
    return { buffer, resumo: `versão ${nome} sem vocal (${r.resumo.cantadas} notas cantadas, ${r.resumo.instrumentais} de instrumentos).` + (r.resumo.cantadas < dur * .3 ? ' Achei pouca melodia cantada neste trecho: confira de ouvido ou troque o "Áudio do vídeo".' : '') };
  }
  const T = TAXA_SEPARADOR, mix = tipo === 'semvoz' ? await reamostrar(bufferMusica, T, 2, inicio, dur) : null, n = lados.drums_e.length, b = new OfflineAudioContext(2, n, T).createBuffer(2, n, T); let pico = 0;
  ['_e', '_d'].forEach((l, c) => { const s = b.getChannelData(c), m = mix?.getChannelData(c); for (let i = 0; i < n; i++) { s[i] = m ? (m[i] || 0) - lados['vocals' + l][i] : lados['drums' + l][i] + (tipo === 'ritmo' ? lados['bass' + l][i] : 0); pico = Math.max(pico, Math.abs(s[i])); } });
  const g = pico > 1e-4 ? (tipo === 'semvoz' ? Math.min(1, .97 / pico) : .92 / pico) : 1; for (const c of [0, 1]) { const s = b.getChannelData(c); for (let i = 0; i < n; i++) s[i] *= g; }
  return { buffer: await reamostrar(b, 48000, 2, 0, dur, true), resumo: { semvoz: 'a gravação sem o vocal.', ritmo: 'só bateria e baixo.', bateria: 'só a bateria.' }[tipo] + (pico < .03 ? ' Essa parte quase não existe neste trecho: o som pode sair vazio.' : '') };
}

// ---------- MIDI opcional: as notas já vêm escritas, então não há IA nem gravação (midi.js + arranjo.js) ----------
let midiLido = null, kitMidi = null;
const kitDoMidi = async () => kitMidi ||= new Function((await Promise.all(['midi.js', 'arranjo.js'].map(texto))).join('\n') + '\nreturn { lerMidi, montarPartitura, arranjarChip };')();
async function escolherMidi() {
  const a = $('midi').files[0]; midiLido = null; parar(); projeto = null; ocupar(ocupado);
  const mostra = () => { $('midi-opcoes').hidden = !midiLido; $('finger-gravacao').hidden = !!midiLido; };
  if (!a) return mostra();
  try {
    const K = await kitDoMidi(), lido = K.lerMidi(new Uint8Array(await a.arrayBuffer())), m = K.montarPartitura(lido);
    midiLido = { lido, bpmCerto: m.constante && m.bpm >= 60 && m.bpm <= 180 ? Math.round(m.bpm * 10) / 10 : null };
    $('midi-melodia').replaceChildren(new Option('Automática', ''), ...m.melodias.map(x => new Option(x.nome + (x.i === m.escolhida ? ' (a automática)' : ''), x.i)));
    $('trecho').value = m.dur <= 100 ? 'tudo' : 'auto';
    $('midi-nota').textContent = `${Math.floor(m.dur / 60)}min${String(Math.round(m.dur % 60)).padStart(2, '0')}s, ${Math.round(m.bpm)} BPM.` + (m.semBateria ? ' Este MIDI não tem bateria.' : '') + ' O MP3 escolhido acima é ignorado enquanto houver um MIDI.';
    if (!$('nome-musica').value) $('nome-musica').value = a.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
    diz('MIDI lido. Escolha o som e monte a prévia.');
  } catch (e) { $('midi').value = ''; diz(e.message, true); }
  mostra();
}
$('midi').onchange = escolherMidi;
$('midi-tirar').onclick = () => { $('midi').value = ''; escolherMidi(); diz('MIDI retirado.'); };
for (const id of ['midi-som', 'midi-melodia', 'midi-levada']) $(id).addEventListener('change', () => { if (projeto) { parar(); projeto = null; ocupar(false); $('baixar').hidden = $('baixar-capa').hidden = true; diz('Monte a prévia novamente para aplicar os ajustes.'); } });
async function tocarMidi(arquivo) {
  const K = await kitDoMidi(), som = $('midi-som').value, qual = $('midi-melodia').value; diz(`Tocando o MIDI em ${som.replace('bit', '-bit')}…`); await new Promise(r => setTimeout(r, 30));
  const lido = midiLido?.lido || K.lerMidi(new Uint8Array(await arquivo.arrayBuffer())), m = K.montarPartitura(lido, { melodia: qual === '' ? undefined : Number(qual), levada: $('midi-levada').checked });
  const r = K.arranjarChip({}, { bpm: m.bpm, batidas: m.batidas, partitura: m.partitura }, m.dur, som), b = new OfflineAudioContext(2, r.esq.length, 48000).createBuffer(2, r.esq.length, 48000);
  b.copyToChannel(r.esq, 0); b.copyToChannel(r.dir, 1); return b;
}

// Modo 4 faixas (dois dedões): mesmo faixas.js e mesmos temas do gerador em Python.
async function criarFaixas(tema, codigoTema, mapa, opcoes) {
  const [motor, palco, kit] = await Promise.all([texto('faixas.js'), texto('palco3d.js'), texto('kitfaixas.js')]);
  const canvas = document.createElement('canvas');
  const n = JSON.stringify(tema);
  return new Function('mapa', 'opcoes', 'canvas', `const TEMAS_FAIXAS={};\n${palco}\n${kit}\n${codigoTema}\n${motor}\n
    if(!TEMAS_FAIXAS[${n}])throw new Error('Esse arquivo não define o tema de 4 faixas '+${n});
    const D=planejarFaixas(mapa,opcoes), m=motorFaixas(canvas,D,TEMAS_FAIXAS[${n}]);
    return {canvas,D,desenhar:m.desenhar,capa:m.capa};`)(mapa, opcoes, canvas);
}

const aneis = () => $('modo').value === 'aneis', setas = () => $('modo').value === 'setas';

// Modo setas (dança): mesmo setas.js e mesmos temas do gerador em Python.
async function criarSetas(tema, codigoTema, mapa, opcoes) {
  const [motor, palco, base] = await Promise.all([texto('setas.js'), texto('palco3d.js'), texto('presets3d.js')]);
  const canvas = document.createElement('canvas');
  const n = JSON.stringify(tema);
  return new Function('mapa', 'opcoes', 'canvas', `const TEMAS_SETAS={};\n${palco}\n${base}\n${codigoTema}\n${motor}\n
    if(!TEMAS_SETAS[${n}])throw new Error('Esse arquivo não define o tema de setas '+${n});
    const D=planejarSetas(mapa,opcoes), m=motorSetas(canvas,D,TEMAS_SETAS[${n}]);
    return {canvas,D,desenhar:m.desenhar,capa:m.capa};`)(mapa, opcoes, canvas);
}

// Modo anéis: mesmo aneis.js e mesmos temas do gerador em Python.
async function criarAneis(tema, codigoTema, mapa, opcoes) {
  const motor = await texto('aneis.js');
  const canvas = document.createElement('canvas');
  const n = JSON.stringify(tema);
  return new Function('mapa', 'opcoes', 'canvas', `const TEMAS_ANEIS={};\n${codigoTema}\n${motor}\n
    if(!TEMAS_ANEIS[${n}])throw new Error('Esse arquivo não define o tema de anéis '+${n});
    const D=planejar(mapa,opcoes), m=motorAneis(canvas,D,TEMAS_ANEIS[${n}]);
    return {canvas,D,cortes:CORTES,nivel:t=>nivelAbafado(D,t),desenhar:m.desenhar,capa:m.capa};`)(mapa, opcoes, canvas);
}

// a música abafada enquanto a bola está presa, abrindo junto com os anéis
async function somAneis(p, dur) {
  const taxa = 48000, ctx = new OfflineAudioContext(2, Math.ceil(dur * taxa), taxa), passos = Math.ceil(dur * 500);
  const niveis = Float32Array.from({ length: passos }, (_, i) => p.nivel(i / 500));
  for (let k = 0; k <= p.cortes.length; k++) {
    const fonte = ctx.createBufferSource(), ganho = ctx.createGain(); fonte.buffer = bufferMusica;
    let saida = fonte;
    if (k < p.cortes.length) for (const q of [-5.33, 2.32]) {   // passa-baixa de 4ª ordem (Butterworth)
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = p.cortes[k]; f.Q.value = q; saida = saida.connect(f);
    }
    ganho.gain.setValueCurveAtTime(niveis.map((v, i) => Math.max(0, 1 - Math.abs(v - k)) * Math.max(0, Math.min(1, i / 15, (dur - i / 500) / .6))), 0, dur);
    saida.connect(ganho).connect(ctx.destination); fonte.start(0, p.inicio, dur);
  }
  return ctx.startRendering();
}

// momento do popup: depende dos dourados (nos anéis, das aberturas da música)
const momento = p => momentoPopup(p.D?.open ? p.D.open.map(o => o.a) : p.mapa.dourados, p.dur);
// os @ escolhidos ficam guardados neste aparelho
for (const [id, qual] of [['arroba-marca', 'marca'], ['arroba-popup', 'popup']]) {
  const campo = $(id);
  try { campo.value = arroba(localStorage.getItem(id)); } catch {}
  ARROBAS[qual] = arroba(campo.value);
  campo.oninput = () => { ARROBAS[qual] = arroba(campo.value); try { localStorage.setItem(id, ARROBAS[qual]); } catch {} $('baixar').hidden = true; };
  campo.onchange = () => { campo.value = ARROBAS[qual]; };
}
let ctaMontado = true;   // ligar ou desligar a chamada muda os botões do fim: precisa montar de novo
$('cta').onchange = () => {
  $('baixar').hidden = true;
  if (!projeto || aneis() || ($('cta').value !== 'nao') === ctaMontado) return;
  parar(); projeto = null; ocupar(false); diz('Toque em "Montar prévia" de novo para ajustar os botões do final.');
};
function popup(g, p, t, largura) {
  desenharMarca(g, t, $('modo').value, largura / 1080);   // marca d'água do canal, sempre
  desenharCTA(g, t, p.dur, $('cta').value, largura / 1080);   // chamada no final
  if ($('popup').value === 'nao') return;
  desenharPopup(g, t, momento(p), $('popup').value, $('modo').value, largura / 1080);
}

function pintar(t) {
  projeto.desenhar(t);
  const g = tela.getContext('2d'); g.drawImage(projeto.canvas, 0, 0, tela.width, tela.height);
  popup(g, projeto, t, tela.width);
}

async function decodificar(arquivo) {
  const ctx = new AudioContext();
  try { return await ctx.decodeAudioData(await arquivo.arrayBuffer()); }
  catch { throw new Error('O navegador não conseguiu ler esse arquivo. Tente mp3 ou wav.'); }
  finally { ctx.close(); }
}

async function reamostrar(buffer, taxa, canais, inicio, dur, fade) {
  const ctx = new OfflineAudioContext(canais, Math.ceil(dur * taxa), taxa), f = ctx.createBufferSource(), ganho = ctx.createGain();
  f.buffer = buffer; f.connect(ganho).connect(ctx.destination);
  if (fade) { ganho.gain.setValueAtTime(0, 0); ganho.gain.linearRampToValueAtTime(1, .15); ganho.gain.setValueAtTime(1, Math.max(.15, dur - 1.5)); ganho.gain.linearRampToValueAtTime(0, dur); }
  f.start(0, inicio, dur);
  return ctx.startRendering();
}

// som do vídeo: musica (com o efeito nos dourados), limpo (só a música) ou efeitos (só o efeito)
async function somFinal(p, dur, tipo) {
  const b = tipo === 'efeitos' ? new OfflineAudioContext(2, 1, 48000).createBuffer(2, Math.round(dur * 48000), 48000) : await reamostrar(bufferMusica, 48000, 2, p.inicio, dur, true);
  if (tipo !== 'limpo') somDourado(b.getChannelData(0), b.getChannelData(1), 48000, p.mapa.dourados, p.mapa.tons);
  return b;
}
// a prévia toca a música junto com o efeito, igual ao vídeo
async function prepararPrevia() {
  if (!projeto || projeto.som) return;
  projeto.previa = ['musica', 'efeitos'].includes($('som').value) ? await somFinal(projeto, projeto.dur, 'musica') : null;
}

// silêncio com um estalo bem alto em cada momento marcante, para alinhar a música no editor
function faixaPicos(ctx, tempos, dur, canais) {
  const taxa = ctx.sampleRate, b = ctx.createBuffer(canais, Math.round(dur * taxa), taxa);
  for (let c = 0; c < canais; c++) {
    const y = b.getChannelData(c);
    for (const q of tempos) for (let i = 0, k = Math.round(q * taxa); i < .08 * taxa && k + i < y.length; i++)
      y[k + i] = Math.max(-1, Math.min(1, 1.6 * Math.cos(2 * Math.PI * 1000 * i / taxa))) * Math.exp(-45 * i / taxa) * .9;
  }
  return b;
}

function parar() {
  if (!tocando) return;
  cancelAnimationFrame(tocando.quadro); tocando.fonte.onended = null; tocando.fonte.stop(); tocando.picos?.stop(); tocando.ctx.close(); tocando = null;
  $('tocar').textContent = 'Tocar';
}

function ocupar(sim) {
  ocupado = sim;
  for (const id of ['montar', 'musica', 'arquivo-tema', 'som', 'seguir', 'separar', 'graves', 'dificuldade', 'modo', 'finger-audio', 'finger-som', 'finger-fases', 'tema', 'semente', 'midi', 'midi-som', 'midi-melodia', 'midi-levada', 'midi-tirar']) $(id).disabled = sim;
  $('capa').disabled = sim || !projeto;
  $('tocar').disabled = $('exportar').disabled = sim || !projeto;
  ajustarSeparar();
}

// ---------- separar as faixas com IA (separador.js), no próprio navegador ----------
const SEPARAVEIS = ['tudo', 'bumbo', 'guitarra', 'grito', 'otimizado'];   // as outras opções escutam a música misturada
let querSeparar = false;                                         // a escolha da pessoa, mesmo quando a opção de cima manda
// quando falta memória, o celular recarrega a página sem dar erro: uma marca que sobrou no aparelho conta que foi isso
const MARCA_IA = 'ia-em-andamento';
const marca = v => { try { v ? localStorage.setItem(MARCA_IA, '1') : localStorage.removeItem(MARCA_IA); } catch {} };
let travou = false; try { travou = !!localStorage.getItem(MARCA_IA); } catch {}
marca(false);
addEventListener('pagehide', () => marca(false));                // sair ou recarregar de propósito não conta
const celular = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
// no celular, o link de download dentro do estúdio (a página fica num quadro) pode só sumir: abre a folha de salvar do aparelho
let semFolha = false;
function entrega(a, blob, nome) {
  if (a.href) URL.revokeObjectURL(a.href);
  a.href = URL.createObjectURL(blob); a.download = nome; a.target = '_blank'; a.hidden = false;
  const arquivo = new File([blob], nome, { type: blob.type || (nome.endsWith('.png') ? 'image/png' : 'video/mp4') });
  a.onclick = e => {
    if (semFolha || !celular || !navigator.canShare?.({ files: [arquivo] })) return;   // computador: download normal
    e.preventDefault();
    navigator.share({ files: [arquivo] }).catch(erro => {
      if (erro.name === 'AbortError') return;                                          // a pessoa fechou a folha
      console.warn(erro); semFolha = true; diz('Não abriu a tela de salvar. Toque no link de novo para baixar direto.', true);
    });
  };
}
function ajustarSeparar() {
  const s = $('seguir').value, c = $('separar'), pode = SEPARAVEIS.includes(s), manda = s === 'otimizado' || !pode;
  c.checked = s === 'otimizado' || (pode && querSeparar); c.disabled = ocupado || manda;
  $('separar-nota').textContent = !pode ? 'Para separar, escolha acima: Todos os sons, Bumbo, Guitarra e melodia, Bumbo + grito ou Otimizado.'
    : !c.checked ? 'Desligado: mais rápido, com marcação aproximada.'
    : 'A música não sai do seu aparelho. No primeiro uso baixa a IA (cerca de 285 MB), que fica guardada no navegador. Melhor no computador, com Chrome ou Edge; sem placa de vídeo pode levar vários minutos.';
  if (pode && travou) $('separar-nota').textContent = 'Da última vez a página recarregou enquanto a IA preparava: o aparelho ficou sem memória. Gere sem separar (por exemplo, "Todos os sons") ou use um computador.';
  else if (pode && celular) $('separar-nota').textContent += ' No celular a IA pode não caber na memória e a página recarregar.';
}
$('seguir').onchange = ajustarSeparar;
if (celular) $('finger-som').value = 'completa';   // no celular a IA pode não caber na memória
$('separar').onchange = () => { querSeparar = $('separar').checked; ajustarSeparar(); };

let separado = null;   // última separação: { arquivo, inicio, dur, faixas }
async function faixasDoTrecho(arquivo, inicio, dur, n, estereo = false) {
  if (separado && (!estereo || separado.estereo) && separado.arquivo === arquivo && separado.inicio === inicio && separado.dur === dur) return separado.faixas;
  const b = await reamostrar(bufferMusica, TAXA_SEPARADOR, 2, inicio, dur), barra = $('progresso'); barra.hidden = false; barra.removeAttribute('value');
  try {
    marca(true);
    const { faixas, aparelho } = await separarFaixas(b.getChannelData(0).slice(), b.getChannelData(1).slice(), m => {
      if (m.f === undefined || m.etapa === 'preparar') barra.removeAttribute('value'); else barra.value = m.f;
      diz({ baixar: `Baixando a IA de separação: ${Math.round(m.f * 100)}% de ${m.mb} MB (só na primeira vez)…`, preparar: 'Preparando a IA…', trocar: 'A placa de vídeo não deu conta; tentando no processador (mais lento)…',
        separar: `Separando as faixas: ${Math.round(m.f * 100)}%${m.resta ? `, faltam cerca de ${m.resta} s` : ''}${m.aparelho === 'wasm' ? ' (sem placa de vídeo, é mais lento)' : ''}. Deixe esta aba aberta.` }[m.etapa]);
    }, { estereo });
    const r = {}, lados = {};
    for (const [k, v] of Object.entries(faixas)) {
      if (/_[ed]$/.test(k)) { lados[k] = v; continue; }   // para a taxa da análise, com exatamente n amostras
      const ctx = new OfflineAudioContext(1, n, SR), f = ctx.createBufferSource(), q = ctx.createBuffer(1, v.length, TAXA_SEPARADOR);
      q.copyToChannel(v, 0); f.buffer = q; f.connect(ctx.destination); f.start(); r[k] = (await ctx.startRendering()).getChannelData(0);
    }
    console.info('Faixas separadas em', aparelho);
    separado = { arquivo, inicio, dur, faixas: r, estereo: estereo ? lados : null };
    return r;
  } finally { marca(false); travou = false; fecharSeparador(); barra.hidden = true; barra.value = 0; }   // devolve a memória para gerar o vídeo
}
// o que a IA achou, para a mensagem final
const resumoFaixas = m => !m.faixas ? '' : `\nToques por faixa: ${Object.entries(m.faixas).map(([k, n]) => `${k} ${n}`).join(', ')}.` +
  (m.partes ? `\nEm destaque: ${m.partes.map(p => `${Math.round(p.inicio)}-${Math.round(p.fim)} s ${p.quem}`).join(', ')}.` : '') + (m.aviso ? `\n${m.aviso}` : '');

// temas publicados de cada modo (temas/lista.json, temas-aneis/lista.json e temas-setas/lista.json)
const AUTOMATICO = { botoes: 'Automático', aneis: 'Automático (neon)', setas: 'Automático (neon)', faixas: 'Automático (neon)', finger: 'Automático (mundos por música)' };
const LISTAS = { botoes: 'temas/lista.json', aneis: 'temas-aneis/lista.json', setas: 'temas-setas/lista.json', faixas: 'temas-faixas/lista.json', finger: 'temas-finger/lista.json' };
function trocarModo() {
  parar(); projeto = null; ocupar(false); $('baixar').hidden = $('baixar-capa').hidden = true; $('arquivo-tema').value = '';
  const modo = $('modo').value;
  for (const e of document.querySelectorAll('[data-modo]')) e.hidden = !e.dataset.modo.split(' ').includes(modo);
  $('trecho').options[0].text = modo === 'aneis' ? 'Automático (35 a 50 s)' : 'Automático (60 a 90 s)';
  texto(LISTAS[modo])
    .then(j => $('tema').replaceChildren(new Option(AUTOMATICO[modo], 'auto'), ...JSON.parse(j).map(t => new Option(t.nome, t.id))))
    .catch(e => console.error(e));
}
$('modo').onchange = trocarModo;
trocarModo();


// capa: preenche os nomes a partir de "Banda - Música.mp3"
$('musica').addEventListener('change', () => {
  const nome = ($('musica').files[0]?.name || '').replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').replace(/[([].*?[)\]]/g, '').trim();
  const partes = nome.split(' - ');
  $('nome-banda').value = partes.length > 1 ? partes[0].trim() : '';
  $('nome-musica').value = (partes.length > 1 ? partes.slice(1).join(' - ') : nome).trim();
});
try { const s = localStorage.getItem('slogan'); if (s) $('slogan').value = s; } catch {}

$('capa').onclick = () => {
  parar();
  try {
    try { localStorage.setItem('slogan', $('slogan').value); } catch {}
    projeto.capa({ musica: $('nome-musica').value, banda: $('nome-banda').value, slogan: $('slogan').value });
    const g = tela.getContext('2d'); g.drawImage(projeto.canvas, 0, 0, tela.width, tela.height);
    const grande = document.createElement('canvas'); grande.width = 1080; grande.height = 1920;
    const x = grande.getContext('2d'); x.drawImage(projeto.canvas, 0, 0, 1080, 1920);
    grande.toBlob(blob => {
      const a = $('baixar-capa'); entrega(a, blob, `${projeto.nome}-capa.png`); a.textContent = `Baixar ${a.download}`;
    }, 'image/png');
  } catch (e) { console.error(e); diz(e.message, true); }
};

$('montar').onclick = async () => {
  const escrito = $('midi').files[0], arquivo = escrito || $('musica').files[0];   // com MIDI, a música sai dele
  if (!arquivo) return diz('Escolha uma música ou um MIDI primeiro.', true);
  parar(); projeto = null; ocupar(true); $('baixar').hidden = true; $('baixar-capa').hidden = true;
  try {
    diz('Lendo o áudio…'); await respira();
    if (escrito) {
      const chave = [escrito.name, escrito.size, escrito.lastModified, $('midi-som').value, $('midi-melodia').value, $('midi-levada').checked].join('|');
      if (chave !== arquivoLido) { bufferMusica = await tocarMidi(escrito); arquivoLido = chave; }
    } else if (arquivo !== arquivoLido) { bufferMusica = await decodificar(arquivo); arquivoLido = arquivo; }
    const total = bufferMusica.duration;
    const bpmFixo = Number($('bpm').value) || (escrito && midiLido?.bpmCerto) || null;
    const dourados = $('dourados').value.split(/[,; ]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    const inteira = (await reamostrar(bufferMusica, SR, 1, 0, total)).getChannelData(0);
    let inicio = 0, dur = total, motivo = 'música inteira';
    const modo = $('trecho').value;
    if (modo === 'auto') {
      diz('Procurando o melhor trecho…'); await new Promise(r => setTimeout(r, 30));
      const s = sugerirTrecho(inteira, analisar(inteira, { bpmFixo, comSegurar: false }), ...(aneis() ? [35, 50] : []));
      ({ inicio, motivo } = s); dur = Math.min(s.duracao, total - inicio);
    } else if (modo === 'manual') {
      inicio = Math.max(0, Number($('inicio').value) || 0); dur = Math.min(Number($('duracao').value) || 60, total - inicio); motivo = 'escolhido por você';
      if (dur < 10) throw new Error('O trecho precisa ter pelo menos 10 s dentro da música.');
    }
    $('inicio').value = +inicio.toFixed(2); $('duracao').value = +dur.toFixed(1);
    diz('Analisando a batida…'); await new Promise(r => setTimeout(r, 30));
    const y = inteira.subarray(Math.round(inicio * SR), Math.round((inicio + dur) * SR));
    // Um tema com sincronizaVoz pede a faixa vocal mesmo quando as notas vêm da mixagem.
    const meu = $('arquivo-tema').files[0], temaSelecionado = $('tema').value;
    const codigoAntecipado = $('modo').value === 'botoes' && (meu || temaSelecionado !== 'auto')
      ? (meu ? await meu.text() : await texto(`temas/${temaSelecionado}.js`)) : null;
    const pedeVoz = !escrito && /\bsincronizaVoz\s*:\s*true\b/.test(codigoAntecipado || '');
    const separarNotas = !aneis() && !escrito && $('separar').checked;
    if (pedeVoz && !separarNotas) diz('Isolando a voz para animar a boca, sem alterar os botões…');
    const fonteFinger = finger() && !escrito && $('finger-som').value !== 'completa' ? $('finger-som').value : null;
    const separadas = (separarNotas || pedeVoz || fonteFinger) ? await faixasDoTrecho(arquivo, inicio, dur, y.length, !!fonteFinger) : null;
    if (separadas) { diz('Marcando os botões e analisando o vocal…'); await new Promise(r => setTimeout(r, 30)); }
    // Finger sem o vocal: as notas são marcadas no áudio que vai tocar, para o toque bater com o que se ouve
    const novoSom = fonteFinger ? await somFinger(fonteFinger, y, separadas, separado.estereo, inicio, dur, bpmFixo) : null;
    const mapa = analisar(novoSom ? (await reamostrar(novoSom.buffer, SR, 1, 0, dur)).getChannelData(0) : y, { bpmFixo, faixas: separarNotas && !novoSom ? separadas : null, setas: setas(), dourados: finger() ? [] : dourados, seguir: (novoSom || escrito) && ['otimizado', 'grito'].includes($('seguir').value) ? 'tudo' : $('seguir').value, dificuldade: finger() ? 'dificil' : ['botoes', 'faixas', 'setas'].includes($('modo').value) ? $('dificuldade').value : 'normal', livres: faixas() || finger(), comSegurar: !aneis() && !finger() });
    if (separadas?.vocals && !mapa.canto) Object.assign(mapa, mapaVocal(separadas.vocals, y));
    if (pedeVoz && (!mapa.canto?.length || !mapa.passo_canto)) throw new Error('A faixa vocal não chegou ao motor. Não vou gerar a boca imóvel; recarregue e tente novamente.');
    const vocalAtivo = mapa.canto?.filter(v => v > .065).length || 0;
    const resumoVocal = mapa.canto?.length ? (vocalAtivo
      ? `\nBoca sincronizada à voz isolada: ${Math.round(vocalAtivo / mapa.canto.length * 100)}% do trecho com abertura vocal.`
      : '\nNenhum vocal acima do limiar foi detectado neste trecho: a boca fica fechada.')
      : '\nVoz não separada; sincronização vocal exata indisponível.';
    console.info('[vocal3]', { tema: temaSelecionado, pedeVoz, separarNotas, amostras: mapa.canto?.length || 0, vocalAtivo });
    mapa.graves = $('graves').value;
    mapa.inicio = inicio; mapa.ajuste = Number($('ajuste-letra').value) || 0;   // os versos do tema são marcados no tempo da música original
    if (!aneis()) reservarCTA(mapa, $('cta').value);   // os botões acabam antes da chamada final
    ctaMontado = $('cta').value !== 'nao';

    if (aneis()) {
      mapa.importancia = importancia(y, mapa.batidas);
      let tema = $('tema').value === 'auto' ? 'neon' : $('tema').value, codigo;
      if (meu) {
        codigo = await meu.text(); tema = (codigo.match(/TEMAS_ANEIS\.(\w+)\s*=/) || [])[1];
        if (!tema) throw new Error('Esse arquivo não parece um tema de anéis (faltou TEMAS_ANEIS.nome = …).');
      } else codigo = await texto(`temas-aneis/${tema}.js`);
      diz('Montando os anéis…'); await new Promise(r => setTimeout(r, 30));
      const abrir = $('abrir').value.split(/[,; ]+/).filter(Boolean).map(Number).filter(Number.isFinite);
      const motor = await criarAneis(tema, codigo, mapa, { semente: Number($('semente').value) || 7, abrir });
      projeto = { ...motor, mapa, inicio, dur, nome: arquivo.name.replace(/\.[^.]+$/, ''), tema };
      projeto.som = await somAneis(projeto, dur);
      pintar(1);
      diz(`Pronto. ${mapa.bpm} BPM, tema ${tema}.\nTrecho: ${inicio.toFixed(2)} s + ${dur.toFixed(1)} s (${motivo}).\nA música abre em: ${motor.D.open.map(o => o.a.toFixed(1)).join(', ')} s do vídeo.\nEste modo leva o som dentro do MP4: não troque pela música do Instagram.`);
      return ocupar(false);
    }
    if (finger()) {
      diz('Montando fases, dedos e mundos…'); await respira();
      let tema=$('tema').value, proprio='';
      if(meu){proprio=await meu.text();tema=(proprio.match(/MUNDOS_FINGER(?:\.(\w+)|\[['"]([\w-]+)['"]\])\s*=/)||[]).slice(1).find(Boolean);if(!tema)throw new Error('Esse arquivo não parece um tema do modo Finger (faltou MUNDOS_FINGER.nome = …).');}
      const fases=$('finger-fases').value.trim() || undefined;
      const motor=await criarFinger(mapa,{tema,fases,semente:Number($('semente').value)||7,identidade:arquivo.name,cta:$('cta').value!=='nao'},proprio);
      const som=novoSom?(/bit$/.test(fonteFinger)?novoSom.buffer:retroBuffer(novoSom.buffer,$('finger-audio').value)):retroBuffer(await reamostrar(bufferMusica,48000,2,inicio,dur,true),escrito?'original':$('finger-audio').value);
      projeto={...motor,mapa:{...mapa,dourados:[]},inicio,dur,nome:arquivo.name.replace(/\.[^.]+$/,''),tema:'finger-'+tema,som};
      pintar(Math.min(motor.D.tempos[0]??2,dur/2));
      diz('Finger Rhythm: '+mapa.bpm+' BPM | '+motor.D.notas.length+' notas | '+motor.D.phases.length+' fases.\n'+motor.D.phases.map((p,i)=>'Fase '+(i+1)+': '+p.dedos+' dedos, '+p.velocidade+', '+p.tema+' ('+p.notas+' notas)').join('\n')+(novoSom?'\nÁudio: '+novoSom.resumo:escrito?'\nÁudio: '+$('midi-som').value.replace('bit','-bit')+', tocado a partir do MIDI.':''));
      return ocupar(false);
    }
    if (faixas()) {
      let tema = $('tema').value === 'auto' ? 'neon' : $('tema').value, codigo;
      if (meu) {
        codigo = await meu.text(); tema = (codigo.match(/TEMAS_FAIXAS\.(\w+)\s*=/) || [])[1];
        if (!tema) throw new Error('Esse arquivo não parece um tema de 4 faixas (faltou TEMAS_FAIXAS.nome = …).');
      } else codigo = await texto(`temas-faixas/${tema}.js`);
      diz('Montando as 4 faixas…'); await new Promise(r => setTimeout(r, 30));
      const motor = await criarFaixas(tema, codigo, mapa, { semente: Number($('semente').value) || 7, dificuldade: $('dificuldade').value });
      projeto = { ...motor, mapa: { ...mapa, dourados: motor.D.dourados }, inicio, dur, nome: arquivo.name.replace(/\.[^.]+$/, ''), tema };
      await prepararPrevia();
      pintar(Math.min(motor.D.tempos[0] ?? 3, dur / 2));
      diz(`Pronto. ${mapa.bpm} BPM, ${motor.D.notas.length} notas em ${motor.D.toques.length} toques, ${motor.D.dourados.length} dourados, tema ${tema}.\nTrecho: ${inicio.toFixed(2)} s + ${dur.toFixed(1)} s (${motivo}).\nNo Instagram, comece a música em ${inicio.toFixed(2)} s (${Math.floor(inicio / 60)}:${(inicio % 60).toFixed(1).padStart(4, '0')}). Picos em: ${motor.D.dourados.map(v => v.toFixed(1)).join(', ')} s.` + resumoFaixas(mapa));
      return ocupar(false);
    }
    if (setas()) {
      let tema = $('tema').value === 'auto' ? 'neon' : $('tema').value, codigo;
      if (meu) {
        codigo = await meu.text(); tema = (codigo.match(/TEMAS_SETAS\.(\w+)\s*=/) || [])[1];
        if (!tema) throw new Error('Esse arquivo não parece um tema de setas (faltou TEMAS_SETAS.nome = …).');
      } else codigo = await texto(`temas-setas/${tema}.js`);
      diz('Montando a coreografia…'); await new Promise(r => setTimeout(r, 30));
      const motor = await criarSetas(tema, codigo, mapa, { semente: Number($('semente').value) || 7 });
      projeto = { ...motor, mapa, inicio, dur, nome: arquivo.name.replace(/\.[^.]+$/, ''), tema };
      await prepararPrevia();
      pintar(Math.min(motor.D.tempos[0] ?? 3, dur / 2));
      diz(`Pronto. ${mapa.bpm} BPM, ${motor.D.setas.length} setas, ${motor.D.passos.length} passos, ${motor.D.dourados.length} pulos dourados, tema ${tema}.\nTrecho: ${inicio.toFixed(2)} s + ${dur.toFixed(1)} s (${motivo}).\nNo Instagram, comece a música em ${inicio.toFixed(2)} s (${Math.floor(inicio / 60)}:${(inicio % 60).toFixed(1).padStart(4, '0')}). Picos em: ${motor.D.dourados.map(v => v.toFixed(1)).join(', ')} s.` + resumoFaixas(mapa));
      return ocupar(false);
    }
    let tema = $('tema').value, codigo;
    if (meu) {
      codigo = codigoAntecipado || await meu.text();
      tema = (codigo.match(/TEMAS\.(\w+)\s*=/) || [])[1];
      if (!tema) throw new Error('Esse arquivo não parece um tema (faltou TEMAS.nome = …).');
    } else {
      if (tema === 'auto') tema = temaAutomatico(y, mapa.bpm);
      codigo = codigoAntecipado || await texto(`temas/${tema}.js`);
    }
    diz('Desenhando o cenário…'); await new Promise(r => setTimeout(r, 30));
    const t1 = $('t1').value.trim(), t2 = $('t2').value.trim();
    const motor = await criarMotor(tema, codigo, mapa, t1 || t2 ? [t1, t2] : null);
    projeto = { ...motor, mapa, inicio, dur, nome: arquivo.name.replace(/\.[^.]+$/, ''), tema };
    await prepararPrevia();
    pintar(Math.min(3, dur / 2));
    diz(`Pronto. ${mapa.bpm} BPM, ${mapa.notas.length} botões, ${mapa.dourados.length} momentos dourados, tema ${tema}.\nTrecho: ${inicio.toFixed(2)} s + ${dur.toFixed(1)} s (${motivo}).\nNo Instagram, comece a música em ${inicio.toFixed(2)} s (${Math.floor(inicio / 60)}:${(inicio % 60).toFixed(1).padStart(4, '0')}). Picos em: ${mapa.dourados.map(v => v.toFixed(1)).join(', ')} s.` + resumoFaixas(mapa) + resumoVocal);
  } catch (e) { console.error(e); diz(e.message, true); }
  ocupar(false);
};

for (const id of ['finger-audio','finger-som','finger-fases','tema','semente']) $(id).addEventListener('change',()=>{if(finger()&&projeto){parar();projeto=null;ocupar(false);$('baixar').hidden=$('baixar-capa').hidden=true;diz('Monte a prévia novamente para aplicar os ajustes.');}});
$('som').onchange = async () => { parar(); $('baixar').hidden = true; if (!projeto) return; ocupar(true); try { await prepararPrevia(); } catch (e) { console.error(e); diz(e.message, true); } ocupar(false); };

$('tocar').onclick = () => {
  if (tocando) return parar();
  const ctx = new AudioContext(), fonte = ctx.createBufferSource(), p = projeto;
  const pronto = p.som || p.previa;
  fonte.buffer = pronto || bufferMusica; fonte.connect(ctx.destination);
  const zero = ctx.currentTime + .1; fonte.start(zero, pronto ? 0 : p.inicio, p.dur);
  let picos = null;
  if (!p.som && $('som').value === 'picos') { picos = ctx.createBufferSource(); picos.buffer = faixaPicos(ctx, p.mapa.dourados, p.dur, 1); picos.connect(ctx.destination); picos.start(zero); }
  tocando = { ctx, fonte, picos };
  // o som sai do alto-falante um pouco depois do relógio do áudio (bastante em fone Bluetooth): desconta esse atraso
  const passo = () => { const atraso = ctx.outputLatency || ctx.baseLatency || 0; pintar(Math.min(p.dur, Math.max(0, ctx.currentTime - zero - atraso))); tocando.quadro = requestAnimationFrame(passo); };
  fonte.onended = parar; passo(); $('tocar').textContent = 'Parar';
};

// no celular o codificador pode nunca responder: sem prazo, o botão fica parado sem dizer nada
const prazo = (promessa, s, etapa) => new Promise((ok, falha) => {
  const t = setTimeout(() => falha(new Error(`O navegador não respondeu ao ${etapa}. Feche a aba, abra de novo e tente; se repetir, gere no computador.`)), s * 1000);
  promessa.then(v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); falha(e); });
});
async function configAudio() {
  for (const [codec, nome] of [['mp4a.40.2', 'aac'], ['opus', 'opus']]) {
    const config = { codec, sampleRate: 48000, numberOfChannels: 2, bitrate: 192000 };
    if ((await prazo(AudioEncoder.isConfigSupported(config), 10, 'preparar o áudio')).supported) return { config, nome };
  }
  throw new Error('Este navegador não sabe codificar o áudio. Use o Chrome ou o Edge.');
}

// Todo codificador AAC põe um pouco de silêncio antes do som (de 20 a 45 ms, conforme o aparelho). Mede esse atraso com um estalo,
// para o MP4 avisar o player e o som não ficar atrás da imagem. Devolve amostras a pular (0 se não der para medir).
let atrasoAac = null;
async function medirAtrasoAac(config) {
  if (atrasoAac !== null) return atrasoAac;
  atrasoAac = 0;
  const medir = async () => {
    if (!window.AudioDecoder) return 0;
    const n = 48000, alvo = 24000, pcm = new Float32Array(2 * n), saida = []; let desc = null, erro = null;
    for (let i = 0; i < 480; i++) pcm[alvo + i] = pcm[n + alvo + i] = .8 * Math.sin(i * .4) * Math.exp(-i / 120);
    const blocos = [], ae = new AudioEncoder({ error: e => erro = e, output: (c, m) => { if (m?.decoderConfig) desc = m.decoderConfig; blocos.push(c); } });
    ae.configure(config);
    const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfChannels: 2, numberOfFrames: n, timestamp: 0, data: pcm }); ae.encode(a); a.close(); await ae.flush(); ae.close();
    const ad = new AudioDecoder({ error: e => erro = e, output: d => { const v = new Float32Array(d.numberOfFrames); d.copyTo(v, { planeIndex: 0, format: 'f32-planar' }); saida.push(v); d.close(); } });
    ad.configure(desc || config); for (const c of blocos) ad.decode(c); await ad.flush(); ad.close();
    if (erro) return 0;
    const som = new Float32Array(saida.reduce((s, v) => s + v.length, 0)); let k = 0; for (const v of saida) { som.set(v, k); k += v.length; }
    let melhor = 0, onde = 0;   // onde o estalo reaparece
    for (let d = 0; d < 4096 && alvo + d + 480 < som.length; d++) { let s = 0; for (let i = 0; i < 480; i++) s += som[alvo + d + i] * pcm[alvo + i]; if (s > melhor) { melhor = s; onde = d; } }
    return melhor > 1 ? onde : 0;
  };
  try { atrasoAac = await prazo(medir(), 5, 'medir o áudio'); } catch (e) { console.warn('Não deu para medir o atraso do áudio', e); }
  return atrasoAac;
}

async function exportar(p, progresso) {
  if (!window.VideoEncoder || !window.AudioEncoder) throw new Error('Este navegador não gera MP4. Use o Chrome ou o Edge no computador.');
  let erro = null;
  const cfgV = { codec: 'avc1.64002a', width: 1080, height: 1920, bitrate: 12_000_000, framerate: FPS, avc: { format: 'avc' } };
  if (!(await prazo(VideoEncoder.isConfigSupported(cfgV), 10, 'preparar o vídeo')).supported) throw new Error('Este navegador não codifica H.264 em 1080x1920 a 60 fps. Use o Chrome ou o Edge.');
  const audio = await configAudio(), pular = audio.nome === 'aac' ? await medirAtrasoAac(audio.config) : 0;   // Opus já traz esse dado no próprio formato

  // vídeo
  const quadros = []; let cfgAvc = null;
  const ve = new VideoEncoder({ error: e => erro = e, output: (c, m) => {
    if (m?.decoderConfig?.description) cfgAvc = new Uint8Array(m.decoderConfig.description);
    const dados = new Uint8Array(c.byteLength); c.copyTo(dados); quadros.push({ dados, chave: c.type === 'key', ts: c.timestamp });
  } });
  ve.configure(cfgV);
  const grande = new OffscreenCanvas(1080, 1920), g = grande.getContext('2d');
  const total = Math.floor(p.dur * FPS);
  for (let i = 0; i < total; i++) {
    if (erro) throw erro;
    p.desenhar((i + .5) / FPS); g.drawImage(p.canvas, 0, 0, 1080, 1920);
    popup(g, p, (i + .5) / FPS, 1080);
    const q = new VideoFrame(grande, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
    ve.encode(q, { keyFrame: i % (2 * FPS) === 0 }); q.close();
    if (i % 5 === 0) { progresso(i / total, i); pintar(i / FPS); await respira(); }
    for (const desde = Date.now(); ve.encodeQueueSize > 8;) {
      if (erro) throw erro;
      if (Date.now() - desde > 20000) throw new Error('O codificador de vídeo do aparelho parou. Feche outras abas e tente de novo, ou gere no computador.');
      await new Promise(r => setTimeout(r, 5));
    }
  }
  await prazo(ve.flush(), 60, 'fechar o vídeo'); ve.close();

  // áudio
  const pcm = p.som ? p.som : $('som').value === 'picos'
    ? faixaPicos(new OfflineAudioContext(2, 1, 48000), p.mapa.dourados, total / FPS, 2)
    : await somFinal(p, total / FPS, $('som').value);
  const blocos = []; let cfgA = null;
  const ae = new AudioEncoder({ error: e => erro = e, output: (c, m) => {
    if (m?.decoderConfig?.description) cfgA = new Uint8Array(m.decoderConfig.description);
    let dados = new Uint8Array(c.byteLength); c.copyTo(dados);
    if (audio.nome === 'aac' && dados[0] === 0xff && (dados[1] & 0xf6) === 0xf0) dados = dados.subarray(dados[1] & 1 ? 7 : 9);   // tira cabeçalho ADTS
    blocos.push({ dados, ts: c.timestamp });
  } });
  ae.configure(audio.config);
  for (let i = 0; i < pcm.length; i += 4800) {
    const n = Math.min(4800, pcm.length - i), d = new Float32Array(n * 2);
    d.set(pcm.getChannelData(0).subarray(i, i + n), 0); d.set(pcm.getChannelData(1).subarray(i, i + n), n);
    const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfChannels: 2, numberOfFrames: n, timestamp: Math.round(i * 1e6 / 48000), data: d });
    ae.encode(a); a.close();
  }
  await prazo(ae.flush(), 60, 'fechar o áudio'); ae.close();
  if (erro) throw erro;

  const passo = 90000 / FPS;
  return { codecAudio: audio.nome, blob: montarMP4([
    { tipo: 'video', escala: 90000, largura: 1080, altura: 1920, config: cfgAvc,
      amostras: quadros.map((q, i) => ({ dados: q.dados, chave: q.chave, dur: passo, atraso: Math.round(q.ts * .09) - i * passo })) },
    { tipo: 'audio', escala: 48000, canais: 2, pular, codec: audio.nome, // AAC-LC 48 kHz estéreo é sempre 0x11 0x90. Não usa o que o navegador devolve: no Safari/iPhone (WebKit, bug 302253) vem em outro formato e o vídeo sai mudo.
      config: audio.nome === 'aac' ? Uint8Array.of(0x11, 0x90) : (cfgA || new Uint8Array(0)),
      amostras: blocos.map((b, i) => ({ dados: b.dados, dur: i + 1 < blocos.length ? Math.round((blocos[i + 1].ts - b.ts) * .048) : (audio.nome === 'aac' ? 1024 : 960) })) },
  ]) };
}

$('exportar').onclick = async () => {
  parar(); ocupar(true); $('baixar').hidden = true;
  const barra = $('progresso'); barra.hidden = false; barra.value = 0;
  // o aviso lá de cima fica fora da tela no celular: repete aqui, junto do botão
  const conta = (m, erro) => { diz(m, erro); const e = $('estado-mp4'); e.textContent = m; e.className = erro ? 'erro' : ''; };
  conta('Preparando o vídeo…');
  const t0 = performance.now();
  try {
    const r = await exportar(projeto, (f, i) => {
      barra.value = f;
      const resta = i > 30 ? Math.round((performance.now() - t0) / f * (1 - f) / 1000) : null;
      conta(`Gerando o vídeo: ${Math.round(f * 100)}%${resta === null ? '' : `, faltam cerca de ${resta} s`}. Deixe esta aba aberta.`);
    });
    const a = $('baixar');
    entrega(a, r.blob, `${projeto.nome}-${projeto.tema}.mp4`);
    a.textContent = `Baixar ${a.download} (${(r.blob.size / 1e6).toFixed(0)} MB)`;
    conta('Vídeo pronto.' + (r.codecAudio === 'opus' ? ' Este navegador não tem AAC, então o áudio saiu em Opus, que o Instagram pode recusar.' : ''));
  } catch (e) { console.error(e); conta(e.message, true); }
  barra.hidden = true; ocupar(false);
};

