"""Modo setas (dança) no computador: usa o mesmo setas.js e os mesmos temas da página."""
import base64, os, subprocess
from analisar import carregar, analisar, reservar_cta

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 60

def temas():
    return sorted(f[:-3] for f in os.listdir(os.path.join(RAIZ, "temas-setas")) if f.endswith(".js"))

def pagina(p, tema, mapa, semente, popup="nao"):
    from gerar import abrir as navegador
    br = navegador(p); pg = br.new_page(viewport=dict(width=540, height=960)); erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.set_content('<meta charset="utf-8"><body style="margin:0"><canvas id="c"></canvas></body>')
    ler = lambda *n: open(os.path.join(RAIZ, *n), encoding="utf-8").read()
    pg.add_script_tag(content="const TEMAS_SETAS={};\n" + ler("palco3d.js") + "\n" + ler("presets3d.js") + "\n" + ler("temas-setas", tema + ".js") + "\n" + ler("setas.js"))
    D = pg.evaluate("""([mapa, opc, tema]) => { window.D = planejarSetas(mapa, opc);
        window.M = motorSetas(document.getElementById('c'), D, TEMAS_SETAS[tema]); return {fim: D.fim, passos: D.passos.length, setas: D.setas.length, dourados: D.dourados}; }""",
        [mapa, dict(semente=semente), tema])
    if erros: raise RuntimeError("Erro no motor: " + erros[0])
    from gerar import por_popup
    por_popup(pg, popup, D["dourados"], mapa["duracao"], "setas")
    return br, pg, D

def quadro(pg, t):
    return base64.b64decode(pg.evaluate("t => (M.desenhar(t), comPopup(document.getElementById('c'), t, true).toDataURL('image/jpeg', .93).split(',')[1])", t))

def parte(args):
    from playwright.sync_api import sync_playwright
    tema, mapa, semente, i0, i1, arq, crf, popup = args
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-",
        "-vf", "scale=1080:1920:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf),
        "-maxrate", "12M", "-bufsize", "24M", arq], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        br, pg, _ = pagina(p, tema, mapa, semente, popup)
        for i in range(i0, i1): ff.stdin.write(quadro(pg, (i + .5) / FPS))
        br.close()
    ff.stdin.close()
    if ff.wait(): raise RuntimeError("ffmpeg falhou")

def gerar(o):
    from multiprocessing import Pool
    from playwright.sync_api import sync_playwright
    from gerar import faixa_picos
    tema = "neon" if o.tema == "auto" else o.tema
    if tema not in temas(): raise SystemExit(f"Tema de setas '{tema}' não existe. Temas: {', '.join(temas())}")
    y = carregar(o.musica, o.inicio, o.duracao)
    faixas = None
    if o.separar:
        from separar import separar, modelo_para
        faixas = separar(o.musica, o.inicio, o.duracao, o.saida, nome=modelo_para(o.seguir))
    mapa = analisar(y, [float(v) for v in o.dourados.split(",")] if o.dourados else None, o.bpm, o.seguir, o.dificuldade, faixas=faixas, vias=4)
    mapa["graves"] = o.graves
    reservar_cta(mapa, o.cta)
    if faixas is not None: print("setas por faixa:", ", ".join(f"{k} {v}" for k, v in mapa["faixas"].items()), flush=True)
    nome = o.nome or os.path.splitext(os.path.basename(o.musica))[0]
    with sync_playwright() as p:
        br, pg, D = pagina(p, tema, mapa, o.semente, o.popup)
        print(f"BPM {mapa['bpm']} | {D['setas']} setas, {D['passos']} passos | pulos dourados: {', '.join(f'{v:.2f}' for v in D['dourados'])} | tema {tema}", flush=True)
        if o.capa or o.nome:
            png = pg.evaluate("i => (M.capa(i), document.getElementById('c').toDataURL().split(',')[1])", dict(musica=nome, banda=o.banda, slogan=o.slogan))
            open(os.path.join(o.saida, "capa.png"), "wb").write(base64.b64decode(png))
            print(f"capa: {os.path.join(o.saida, 'capa.png')}", flush=True)
        if o.foto:
            for s in o.foto.split(","): open(os.path.join(o.saida, f"foto_{s}.jpg"), "wb").write(quadro(pg, float(s)))
        br.close()
    if o.capa or o.foto: return
    total, n = int(mapa["duracao"] * FPS), max(1, min(8, os.cpu_count() or 2))
    arqs = [os.path.abspath(os.path.join(o.saida, f"parte{i}.mp4")) for i in range(n)]
    with Pool(n) as pool:
        pool.map(parte, [(tema, mapa, o.semente, total * i // n, total * (i + 1) // n, arqs[i], o.crf, o.popup) for i in range(n)], chunksize=1)
    lista = os.path.join(o.saida, "partes.txt")
    with open(lista, "w", encoding="utf-8") as f: f.writelines(f"file '{os.path.basename(a)}'\n" for a in arqs)
    mp4, dur = os.path.join(o.saida, "video.mp4"), total / FPS
    from efeitos import preparar_som
    entrada, audio = preparar_som(o, dur, mapa, D["dourados"], faixa_picos)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lista, *entrada,
        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", mp4], input=audio, check=True)
    if o.som != "musica":
        print(f"No Instagram, comece a música em {o.inicio:.2f} s. Picos no vídeo (s): {', '.join(f'{v:.2f}' for v in D['dourados'])}")
    for a in arqs + [lista]: os.remove(a)
    print(f"pronto: {mp4}")
