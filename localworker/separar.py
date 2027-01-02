"""Separa a música em faixas (bateria, baixo, voz e o resto) com o Demucs, um modelo de IA que roda neste computador.

Instalação, uma vez:  pip install "demucs>=4.1"
No primeiro uso o modelo é baixado da internet (uma vez só). As faixas ficam guardadas na pasta de saída,
então gerar de novo o mesmo trecho não separa outra vez."""
import hashlib, os, subprocess, numpy as np
from analisar import SR

MODELO, TAXA = "htdemucs", 44100                  # bateria, baixo, voz e o resto
COM_GUITARRA = "htdemucs_6s"                      # separa também guitarra e piano (experimental)

def modelo_para(seguir):
    return COM_GUITARRA if seguir in ("guitarra", "otimizado") else MODELO

def ler_estereo(caminho, inicio, duracao):
    """O mesmo trecho que o analisar.carregar lê, mas em 44,1 kHz estéreo, que é o que o modelo espera."""
    cmd = ["ffmpeg", "-v", "error", "-ss", str(inicio), "-i", caminho]
    if duracao: cmd += ["-t", str(duracao)]
    cmd += ["-ac", "2", "-ar", str(TAXA), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(cmd), dtype=np.float32).reshape(-1, 2).T.copy()

def reamostrar(y, n):
    """Mono em 44,1 kHz para a taxa da análise, com exatamente n amostras."""
    cmd = ["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(TAXA), "-ac", "1", "-i", "-", "-ar", str(SR), "-f", "f32le", "-"]
    r = np.frombuffer(subprocess.run(cmd, input=y.astype(np.float32).tobytes(), stdout=subprocess.PIPE, check=True).stdout, dtype=np.float32)
    return np.pad(r[:n], (0, max(0, n - len(r))))

def carregar_modelo(nome=MODELO):
    try:
        from demucs.pretrained import get_model
    except ImportError:
        raise SystemExit('Para separar as faixas, instale antes o Demucs:  pip install "demucs>=4.1"')
    try:
        return get_model(nome)
    except Exception as e:
        raise SystemExit(f"Não consegui baixar o modelo do Demucs (precisa de internet no primeiro uso).\nDetalhe: {e}")

def rodar(modelo, mix, estereo=False):
    """mix: (2, n) em 44,1 kHz. Devolve {faixa: (n,) mono}."""
    import torch
    from demucs.apply import apply_model
    x = torch.from_numpy(mix)
    ref = x.mean(0); media, desvio = ref.mean(), ref.std() + 1e-8
    aparelho = "cuda" if torch.cuda.is_available() else "cpu"
    with torch.no_grad():
        # shifts=0: sem o deslocamento aleatório, para o mesmo áudio dar sempre o mesmo vídeo
        out = apply_model(modelo, ((x - media) / desvio)[None], shifts=0, split=True, overlap=.25, progress=True, device=aparelho)[0]
    out = out * desvio + media
    return {nome: (out[i] if estereo else out[i].mean(0)).cpu().numpy() for i, nome in enumerate(modelo.sources)}

def separar(caminho, inicio=0, duracao=None, saida="saida", modelo=None, nome=MODELO):
    """Faixas do trecho, mono, na taxa da análise e alinhadas com analisar.carregar(caminho, inicio, duracao)."""
    from analisar import carregar
    n = len(carregar(caminho, inicio, duracao))
    st = os.stat(caminho)
    chave = hashlib.sha1(f"{os.path.abspath(caminho)}|{st.st_size}|{st.st_mtime_ns}|{inicio}|{duracao}|{nome}".encode()).hexdigest()[:16]
    guardado = os.path.join(saida, f"faixas_{chave}.npz")
    if modelo is None and os.path.exists(guardado):
        with np.load(guardado) as z:
            return {k: z[k] for k in z.files}
    print("separando as faixas com o Demucs (sem placa de vídeo, pode demorar alguns minutos)...", flush=True)
    proprio = modelo is None
    faixas = rodar(carregar_modelo(nome) if proprio else modelo, ler_estereo(caminho, inicio, duracao))
    faixas = {k: reamostrar(v, n) for k, v in faixas.items()}
    if proprio:
        os.makedirs(saida, exist_ok=True); np.savez(guardado, **faixas)
    return faixas

def separar_estereo(caminho, inicio=0, duracao=None, saida="saida", modelo=None):
    """Faixas em estéreo, 44,1 kHz, {nome: (2, n)}, e a mistura: para montar o áudio do vídeo sem alguma parte."""
    mix = ler_estereo(caminho, inicio, duracao)
    st = os.stat(caminho)
    chave = hashlib.sha1(f"{os.path.abspath(caminho)}|{st.st_size}|{st.st_mtime_ns}|{inicio}|{duracao}|{MODELO}|estereo".encode()).hexdigest()[:16]
    guardado = os.path.join(saida, f"faixas_{chave}.npz")
    if modelo is None and os.path.exists(guardado):
        with np.load(guardado) as z:
            return {k: z[k].astype(np.float32) for k in z.files}, mix
    print("separando as faixas com o Demucs (sem placa de vídeo, pode demorar alguns minutos)...", flush=True)
    faixas = rodar(modelo or carregar_modelo(), mix, estereo=True)
    if modelo is None:
        os.makedirs(saida, exist_ok=True); np.savez(guardado, **{k: v.astype(np.float16) for k, v in faixas.items()})
    return faixas, mix
