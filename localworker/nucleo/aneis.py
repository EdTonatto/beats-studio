"""Modo anéis no computador: usa o mesmo aneis.js e os mesmos temas da página."""
import base64, json, os, subprocess
import numpy as np
from analisar import carregar, analisar, importancia

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
FPS, TAXA = 30, 48000

def temas():
    return sorted(f[:-3] for f in os.listdir(os.path.join(RAIZ, "temas", "aneis")) if f.endswith(".js"))

def pagina(p, tema, mapa, semente, abrir, popup="nao"):
    from gerar import abrir as navegador
    br = navegador(p); pg = br.new_page(viewport=dict(width=540, height=960)); erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.set_content('<meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas></body>')
    ler = lambda *n: open(os.path.join(RAIZ, *n), encoding="utf-8").read()
    pg.add_script_tag(content="const TEMAS_ANEIS={};\n" + ler("temas", "aneis", tema + ".js") + "\n" + ler("motor", "aneis.js"))
    D = pg.evaluate("""([mapa, opc, tema]) => { window.D = planejar(mapa, opc);
        window.M = motorAneis(document.getElementById('c'), D, TEMAS_ANEIS[tema]); return D; }""", [mapa, dict(semente=semente, abrir=abrir), tema])
    if erros: raise RuntimeError("Erro no motor: " + erros[0])
    from gerar import por_popup
    por_popup(pg, popup, [v["a"] for v in D["open"]], D["dur"], "aneis")
    return br, pg, D

def quadro(pg, t):
    return base64.b64decode(pg.evaluate("t => (M.desenhar(t), comPopup(document.getElementById('c'), t, true).toDataURL('image/jpeg', .93).split(',')[1])", t))

def parte(args):
    from playwright.sync_api import sync_playwright
    tema, mapa, semente, abrir, i0, i1, arq, crf, popup = args
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-",
        "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf),
        "-maxrate", "12M", "-bufsize", "24M", arq], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        br, pg, _ = pagina(p, tema, mapa, semente, abrir, popup)
        for i in range(i0, i1): ff.stdin.write(quadro(pg, (i + .5) / FPS))
        br.close()
    ff.stdin.close()
    if ff.wait(): raise RuntimeError("ffmpeg falhou")

def som(musica, inicio, dur, nivel, cortes):
    """Música filtrada seguindo o nível (0 abafado ... 4 aberto) calculado pelo aneis.js."""
    raw = subprocess.check_output(["ffmpeg", "-v", "error", "-ss", str(inicio), "-i", musica, "-t", str(dur), "-ac", "2", "-ar", str(TAXA), "-f", "f32le", "-"])
    x = np.frombuffer(raw, np.float32).reshape(-1, 2).astype(float); n = len(x); t = np.arange(n) / TAXA
    F = np.fft.rfft(x, n + TAXA, axis=0); f = np.fft.rfftfreq(n + TAXA, 1 / TAXA)
    k = np.interp(t, np.arange(len(nivel)) / 1000, nivel)
    out = x * np.clip(1 - np.abs(k - len(cortes)), 0, 1)[:, None]
    for i, c in enumerate(cortes):
        out += np.fft.irfft(F / np.sqrt(1 + (f / c) ** 8)[:, None], n + TAXA, axis=0)[:n] * np.clip(1 - np.abs(k - i), 0, 1)[:, None]
    out *= np.clip(np.minimum(t / .03, (dur - t) / .6), 0, 1)[:, None]
    return np.clip(out, -1, 1).astype(np.float32).tobytes()

def gerar(o, sugestao=None):
    from multiprocessing import Pool
    from playwright.sync_api import sync_playwright
    tema = "neon" if o.tema == "auto" else o.tema
    if tema not in temas(): raise SystemExit(f"Tema de anéis '{tema}' não existe. Temas: {', '.join(temas())}")
    y = carregar(o.musica, o.inicio, o.duracao)
    mapa = analisar(y, bpm_fixo=o.bpm, com_segurar=False)
    mapa["importancia"] = importancia(y, mapa["batidas"])
    abrir = [float(v) for v in o.abrir.split(",")] if o.abrir else []
    nome = o.nome or os.path.splitext(os.path.basename(o.musica))[0]
    with sync_playwright() as p:
        br, pg, D = pagina(p, tema, mapa, o.semente, abrir, o.popup)
        print(f"BPM {mapa['bpm']} | tema {tema} | semente {o.semente} | abre em: {', '.join(f'{v['a']:.2f}' for v in D['open'])} s", flush=True)
        if o.capa or o.nome:
            png = pg.evaluate("i => (M.capa(i), document.getElementById('c').toDataURL().split(',')[1])", dict(musica=nome, banda=o.banda, slogan=o.slogan))
            open(os.path.join(o.saida, "capa.png"), "wb").write(base64.b64decode(png))
        if o.foto:
            for s in o.foto.split(","): open(os.path.join(o.saida, f"foto_{s}.jpg"), "wb").write(quadro(pg, float(s)))
        dur = D["dur"]
        nivel = pg.evaluate("n => Array.from({length: n}, (_, i) => nivelAbafado(D, i / 1000))", int(dur * 1000) + 1)
        cortes = pg.evaluate("CORTES")
        br.close()
    if o.capa or o.foto: return
    total, n = int(dur * FPS), max(1, min(8, os.cpu_count() or 2))
    arqs = [os.path.abspath(os.path.join(o.saida, f"parte{i}.mp4")) for i in range(n)]
    with Pool(n) as pool:
        pool.map(parte, [(tema, mapa, o.semente, abrir, total * i // n, total * (i + 1) // n, arqs[i], o.crf, o.popup) for i in range(n)], chunksize=1)
    lista = os.path.join(o.saida, "partes.txt")
    with open(lista, "w", encoding="utf-8") as f: f.writelines(f"file '{os.path.basename(a)}'\n" for a in arqs)
    mp4 = os.path.join(o.saida, "video.mp4")
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lista, "-f", "f32le", "-ar", str(TAXA), "-ac", "2", "-i", "-",
        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", mp4],
        input=som(o.musica, o.inicio, total / FPS, nivel, cortes), check=True)
    for a in arqs + [lista]: os.remove(a)
    print(f"pronto: {mp4}")
