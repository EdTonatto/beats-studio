// Separa a música em faixas dentro do navegador (Demucs, modelo htdemucs_6s da Meta, licença MIT). O áudio não sai do aparelho:
// só o modelo é baixado, uma vez, e fica guardado no navegador. Roda num worker, para a página não travar.
const ORT = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
// grafo já simplificado: roda na placa de vídeo (WebGPU) e também no processador (a versão compacta estoura a memória do navegador)
const MODELO = { url: 'https://huggingface.co/kramp/htdemucs-6s-webgpu-onnx/resolve/0c850a01007f48d94900b21b49a0d0ae1a17239f/htdemucs_6s.onnx', mb: 285 };
const NOMES = ['drums', 'bass', 'other', 'vocals', 'guitar', 'piano'], TAXA = 44100, JANELA = 343980;   // 7,8 s por vez
const CACHE = 'separador-v1';
const noWorker = typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope;

if (noWorker) self.onmessage = async ({ data }) => {
  if (data.tipo !== 'separar') return;
  try {
    const { faixas, aparelho } = await separarAqui(data, m => self.postMessage({ tipo: 'progresso', ...m }));
    self.postMessage({ tipo: 'pronto', faixas, aparelho }, Object.values(faixas).map(f => f.buffer));
  } catch (e) { self.postMessage({ tipo: 'erro', mensagem: e?.message || String(e) }); }
};

async function baixar({ url, mb }, avisa) {
  let cofre = null; try { cofre = await caches.open(CACHE); } catch {}   // aba anônima pode não ter onde guardar
  const guardado = await cofre?.match(url).catch(() => null);
  if (guardado) return new Uint8Array(await guardado.arrayBuffer());
  let r; try { r = await fetch(url); } catch { throw new Error('Não consegui baixar o modelo de separação. Confira a internet e tente de novo.'); }
  if (!r.ok) throw new Error(`Não consegui baixar o modelo de separação (erro ${r.status}).`);
  const total = Number(r.headers.get('content-length')) || mb * 1e6, partes = []; let lido = 0;
  for (const leitor = r.body.getReader(); ;) {
    const { done, value } = await leitor.read(); if (done) break;
    partes.push(value); lido += value.length; avisa({ etapa: 'baixar', f: Math.min(1, lido / total), mb: Math.round(total / 1e6) });
  }
  if (Number(r.headers.get('content-length')) > lido) throw new Error('O download do modelo foi interrompido. Tente de novo.');
  const tudo = new Uint8Array(lido); let k = 0; while (partes.length) { const p = partes.shift(); tudo.set(p, k); k += p.length; }
  try { await cofre?.put(url, new Response(tudo, { headers: { 'content-type': 'application/octet-stream' } })); } catch (e) { console.warn('Sem espaço para guardar o modelo', e); }
  return tudo;
}

let sessao = null, qual = null;
async function abrir(aparelho, avisa, fontes) {
  if (sessao && qual === aparelho) return sessao;
  const base = fontes?.ort || ORT, modelo = fontes?.modelo || MODELO;
  const ort = await import(base + (aparelho === 'webgpu' ? 'ort.webgpu.min.mjs' : 'ort.wasm.min.mjs'));
  ort.env.wasm.wasmPaths = base; ort.env.logLevel = 'error';
  const dados = await baixar(modelo, avisa);
  avisa({ etapa: 'preparar' });
  const s = await ort.InferenceSession.create(dados, { executionProviders: [aparelho], graphOptimizationLevel: 'basic', enableCpuMemArena: false });
  sessao = { s, ort }; qual = aparelho;
  return sessao;
}

async function rodar(aparelho, { esq, dir, fontes, estereo }, avisa) {
  const { s, ort } = await abrir(aparelho, avisa, fontes), n = esq.length;
  const passo = JANELA * 3 / 4, vezes = Math.max(1, Math.ceil((n - JANELA / 4) / passo)), rampa = JANELA / 4;
  const soma = NOMES.map(() => new Float32Array(n)), dois = estereo ? ['drums', 'bass', 'vocals'].map(k => [k, NOMES.indexOf(k), new Float32Array(n), new Float32Array(n)]) : [], peso = new Float32Array(n), t0 = performance.now();
  avisa({ etapa: 'separar', f: 0 });
  for (let v = 0; v < vezes; v++) {
    const a = v * passo, m = Math.min(JANELA, n - a), x = new Float32Array(2 * JANELA);
    x.set(esq.subarray(a, a + m)); x.set(dir.subarray(a, a + m), JANELA);
    const mix = new ort.Tensor('float32', x, [1, 2, JANELA]);
    const saida = (await s.run({ [s.inputNames[0]]: mix }))[s.outputNames[0]], d = await saida.getData();
    if (d.length !== NOMES.length * 2 * JANELA) throw new Error('O modelo de separação devolveu um formato inesperado.');
    for (let i = 0; i < m; i++) {   // emenda suave entre as janelas; as pontas da música ficam inteiras
      const w = Math.min(v ? (i + 1) / (rampa + 1) : 1, v < vezes - 1 ? (JANELA - i) / (rampa + 1) : 1, 1);
      peso[a + i] += w;
      for (let k = 0; k < NOMES.length; k++) { const o = 2 * k * JANELA + i; soma[k][a + i] += w * (d[o] + d[o + JANELA]) / 2; }
      for (const [, k, e, r] of dois) { const o = 2 * k * JANELA + i; e[a + i] += w * d[o]; r[a + i] += w * d[o + JANELA]; }
    }
    mix.dispose?.(); saida.dispose?.();
    let vivo = 0; for (let i = 0; i < d.length; i += 997) { if (!Number.isFinite(d[i])) throw new Error('A separação deu números inválidos nesta placa de vídeo.'); vivo += Math.abs(d[i]); }
    let entra = 0; for (let i = 0; i < x.length; i += 997) entra += Math.abs(x[i]);
    if (entra > 1 && !vivo) throw new Error('A separação saiu vazia nesta placa de vídeo.');
    const f = (v + 1) / vezes; avisa({ etapa: 'separar', f, resta: Math.round((performance.now() - t0) / f * (1 - f) / 1000), aparelho });
  }
  for (const l of soma) for (let i = 0; i < n; i++) l[i] /= peso[i];
  for (const [, , e, r] of dois) for (let i = 0; i < n; i++) { e[i] /= peso[i]; r[i] /= peso[i]; }
  return Object.fromEntries([...NOMES.map((k, i) => [k, soma[i]]), ...dois.flatMap(([k, , e, r]) => [[k + '_e', e], [k + '_d', r]])]);   // _e e _d: os dois lados, para o áudio do vídeo
}

async function separarAqui(pedido, avisa) {
  let temGpu = false;   // placa emulada por programa é bem mais lenta que o próprio processador: não conta
  try { const a = pedido.soProcessador ? null : await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' }); temGpu = !!a && !(a.info?.isFallbackAdapter ?? a.isFallbackAdapter); } catch {}
  if (temGpu) {
    try { return { faixas: await rodar('webgpu', pedido, avisa), aparelho: 'webgpu' }; }
    catch (e) {
      if (/baixar|download/i.test(e?.message)) throw e;   // sem internet não adianta trocar
      console.warn('Sem sucesso na placa de vídeo; tentando no processador', e);
      try { await sessao?.s.release(); } catch {} sessao = qual = null;
      avisa({ etapa: 'trocar' });
    }
  }
  return { faixas: await rodar('wasm', pedido, avisa), aparelho: 'wasm' };
}

// ---------- lado da página ----------
let ajudante = null;
/** esq e dir: o trecho em 44,1 kHz. Devolve { faixas: {drums, bass, other, vocals, guitar, piano} mono em 44,1 kHz, aparelho }. */
export function separarFaixas(esq, dir, avisa = () => {}, opcoes = {}) {
  ajudante ??= new Worker(new URL('separador.js', import.meta.url), { type: 'module' });
  return new Promise((ok, falha) => {
    const larga = e => { ajudante.terminate(); ajudante = null; falha(new Error(e)); };   // recomeça limpo da próxima vez
    ajudante.onmessage = ({ data }) => data.tipo === 'progresso' ? avisa(data) : data.tipo === 'pronto' ? ok(data) : larga(data.mensagem);
    ajudante.onerror = e => larga(e.message || 'O separador parou. Pode ter faltado memória: feche outras abas ou use um trecho menor.');
    ajudante.postMessage({ tipo: 'separar', esq, dir, ...opcoes }, [esq.buffer, dir.buffer]);
  });
}
/** Fecha o separador, para devolver a memória antes de gerar o vídeo. */
export function fecharSeparador() { ajudante?.terminate(); ajudante = null; }
export const TAXA_SEPARADOR = TAXA;
