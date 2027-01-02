"""Uso: python gerar.py musica.mp3 [--tema auto|nome de um arquivo em temas/] [--titulo "LINE 1|LINE 2"]
       [--trecho auto] [--inicio 0] [--duracao 60] [--dourados 12.5,40] [--saida pasta]"""
import argparse, base64, json, os, subprocess, sys, time
from multiprocessing import Pool

AQUI = os.path.dirname(os.path.abspath(__file__))

def abrir(p):
    try: return p.chromium.launch(channel="chrome")
    except Exception: return p.chromium.launch()

def por_popup(pg, tipo, dourados, dur, modo):
    """Carrega o popup.js na página e devolve em que segundo ele entra (None = sem popup)."""
    pg.add_script_tag(path=os.path.join(os.path.dirname(AQUI), "popup.js"))
    pg.evaluate("([m, p]) => { ARROBAS.marca = arroba(m); ARROBAS.popup = arroba(p); }",
                [os.environ.get("TNTT_ARROBA", ""), os.environ.get("TNTT_ARROBA_POPUP", "")])   # ambiente: vale nos processos paralelos
    pg.evaluate("c => { CTA.idioma = c; }", os.environ.get("TNTT_CTA", "en"))
    return pg.evaluate("a => configurarPopup(...a)", [tipo, dourados, dur, modo])

def pagina(p, html):
    b = abrir(p); pg = b.new_page(viewport=dict(width=540, height=960)); erros = []
    pg.on("pageerror", lambda e: erros.append(str(e)))
    pg.goto("file://" + html, timeout=180000)
    if erros: raise RuntimeError("Erro no motor: " + erros[0])
    return b, pg

def trecho(a):
    """Desenha os quadros [ini, fim) e grava um pedaço do vídeo."""
    from playwright.sync_api import sync_playwright
    html, arq, ini, fim, fps, crf, popup = a
    tmp = arq[:-4] + "_tmp.mp4"
    ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-c:v", "png", "-framerate", str(fps), "-i", "-",
        "-vf", "scale=1080:1920:flags=neighbor,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", str(crf), "-maxrate", "12M", "-bufsize", "24M",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", tmp], stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b, pg = pagina(p, html)
        por_popup(pg, *popup)
        for i in range(ini, fim):   # meio do quadro: o acerto aparece no quadro mais perto do som, e não sempre no seguinte
            ff.stdin.write(base64.b64decode(pg.evaluate("t => (desenhar(t), comPopup(document.getElementById('c'), t, false).toDataURL('image/png').slice(22))", (i + .5) / fps)))
            if (i - ini) % 300 == 0: print(f"  quadro {i} de {ini}-{fim}", flush=True)
        b.close()
    ff.stdin.close()
    if ff.wait(): raise RuntimeError("ffmpeg falhou")
    os.replace(tmp, arq)
    return arq

EXIGE = """nevoa nevoaMax amb vinheta cores destaque barra intro unidade elogios ouroTxt icones texBotao pistaPx chaoPx
prepara ceu neblina nObjetos objeto poste particula apertador""".split()

def temas():
    return sorted(f[:-3] for f in os.listdir(os.path.join(AQUI, "temas")) if f.endswith(".js") and f[0] != "_")

def info(o, y, mapa):
    """Resumo da música, para escolher o clima do tema."""
    import numpy as np
    tags = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format_tags", "-of", "json", o.musica])).get("format", {}).get("tags", {})
    S = np.abs(np.fft.rfft(y[:22050 * 120])); f = np.fft.rfftfreq(len(y[:22050 * 120]), 1 / 22050); P = S ** 2
    e = np.array(mapa["energia"]); n = max(1, len(e) // 24)
    print(json.dumps(dict(tags={k: v for k, v in tags.items() if k.lower() in ("title", "artist", "genre", "album")}, duracao=round(mapa["duracao"], 1),
        bpm=mapa["bpm"], botoes=len(mapa["notas"]), segurar=sum(bool(v["d"] > 0) for v in mapa["notas"]), dourados=mapa["dourados"],
        brilho_hz=round(float((f * S).sum() / S.sum())), graves_pct=round(float(P[f < 200].sum() / P.sum() * 100)),
        energia_ao_longo=[round(float(e[i:i+n].mean()), 2) for i in range(0, len(e), n)]), ensure_ascii=False, indent=1))

def montar_html(o, mapa, tema, destino):
    ler = lambda n: open(os.path.join(AQUI, n), encoding="utf-8").read()
    tit = ""
    if o.titulo:
        l = (o.titulo.split("|") + [""])[:2]
        tit = f"TEMAS['{tema}'].intro={json.dumps(l)};"
    with open(destino, "w", encoding="utf-8") as f:
        f.write(f"""<!doctype html><meta charset="utf-8">
<style>body{{margin:0;background:#000;display:grid;place-items:center;height:100vh}}canvas{{height:100vh;image-rendering:pixelated}}</style>
<canvas id="c"></canvas>
<script>const DADOS={json.dumps(dict(tema=tema, mapa=mapa))};</script>
<script>{ler('temas/_comum.js')}
{ler('temas/' + tema + '.js')}
{tit}</script>
<script>const FALTA={json.dumps(EXIGE)}.filter(k=>TEMAS[DADOS.tema][k]===undefined);if(FALTA.length)throw new Error("o tema não define: "+FALTA.join(", "));</script>
<script>{ler('motor.js')}
if(!navigator.webdriver){{const t0=performance.now();(function f(){{desenhar(((performance.now()-t0)/1000)%M.duracao);requestAnimationFrame(f)}})()}}</script>""")

def faixa_picos(tempos, dur, taxa=48000):
    """Silêncio com um estalo bem alto em cada momento marcante, para alinhar a música no editor."""
    import numpy as np
    y = np.zeros(int(round(dur * taxa)), np.float32)
    t = np.arange(int(.08 * taxa)) / taxa
    estalo = (np.clip(1.6 * np.cos(2 * np.pi * 1000 * t), -1, 1) * np.exp(-t * 45) * .9).astype(np.float32)
    for q in tempos:
        i = int(round(q * taxa)); n = min(len(estalo), len(y) - i)
        if n > 0: y[i:i + n] = estalo[:n]
    return y

def main():
    from analisar import carregar, analisar, escolher_tema, sugerir_trecho, reservar_cta, mapa_vocal
    a = argparse.ArgumentParser()
    a.add_argument("musica"); a.add_argument("--tema", default="auto"); a.add_argument("--titulo")
    a.add_argument("--inicio", type=float, default=0); a.add_argument("--duracao", type=float)
    a.add_argument("--ajuste-letra", type=float, default=0, help="modo botoes: segundos a somar aos versos do tema, se o seu arquivo começa depois (ex.: 0.4) ou antes (ex.: -0.4) da gravação original")
    a.add_argument("--dourados", help="segundos dos momentos dourados, se quiser escolher à mão")
    a.add_argument("--seguir", choices=["tudo", "bateria", "baixo", "guitarra", "bumbo", "marcantes", "batida", "grito", "otimizado"], default="tudo",
                   help="qual instrumento os botões acompanham; batida = só bumbo e caixa, um de cada lado, sem toque inventado; grito = um lado só bumbo, o outro segura no vocal gritado e toca a caixa no resto (melhor com --separar); otimizado = separa com IA e escolhe sozinho o que destacar a cada parte")
    a.add_argument("--separar", action="store_true",
                   help="separa a música em faixas com o Demucs (IA local) antes de marcar os botões; botoes: bumbo e caixa; setas e faixas: bumbo, caixa, baixo e voz/melodia")
    a.add_argument("--graves", choices=["direita", "esquerda"], default="direita",
                   help="lado dos sons graves (padrão: direita, com os agudos à esquerda); vale para botoes, faixas e setas")
    a.add_argument("--bpm", type=float, help="força o andamento, se a detecção errar")
    a.add_argument("--dificuldade", choices=["facil", "normal", "medio", "dificil", "progressivo"], default="normal",
                   help="modos botoes, faixas e setas: facil (até 1,8 toques normais/s), normal, medio, dificil ou progressivo (facil → normal → medio)")
    a.add_argument("--saida", default="saida"); a.add_argument("--fps", type=int, default=60); a.add_argument("--crf", type=int, default=22)
    a.add_argument("--info", action="store_true", help="só mostra o resumo da música")
    a.add_argument("--trecho", choices=["auto", "tudo"], default="tudo", help="auto escolhe começo e duração (mínimo 60 s)")
    a.add_argument("--minimo", type=float, default=60, help="duração mínima do trecho automático")
    a.add_argument("--som", choices=["musica", "efeitos", "picos"], default="musica",
                   help="musica (padrão): com a música; efeitos: sem música, só o som dos dourados; picos: sem música, só estalos para alinhar")
    a.add_argument("--efeito", choices=["dourado", "nenhum"], default="dourado", help="som especial no acerto dourado, junto com a música")
    a.add_argument("--arroba", default="@tntt.beats", help="@ da marca d'água")
    a.add_argument("--arroba-popup", default="@tntt.beats", help="@ do aviso de seguir")
    a.add_argument("--cta", choices=["en", "pt", "nao"], default="en", help="chamada no final pedindo a próxima música nos comentários")
    a.add_argument("--popup", choices=["follow", "subscribe", "nao"], default="follow",
                   help="popup curtir e seguir, uma vez, logo depois de um dourado no meio do vídeo")
    a.add_argument("--capa", action="store_true", help="só gera a capa (thumbnail)")
    a.add_argument("--nome", help="nome da música na capa; com ele, o vídeo completo também gera a capa")
    a.add_argument("--banda", default=""); a.add_argument("--slogan", default="TNTT BEATS CHALLENGE")
    a.add_argument("--modo", choices=["botoes", "aneis", "setas", "faixas", "finger"], default="botoes", help="botoes (dois botões), aneis (bola presa em anéis) setas (dança, quatro direções) ou faixas (4 faixas, dois dedões)")
    a.add_argument("--finger-audio", choices=["original","8bit","16bit","hibrido"], default="16bit", help="timbre DSP para Finger Rhythm")
    a.add_argument("--finger-som", choices=["8bit","16bit","ritmo","bateria","semvoz","completa"], default="8bit",
                   help="modo finger, áudio do vídeo: 8bit (padrão) = versão de videogame sem vocal, com a melodia cantada tocada em 8-bit; 16bit = o mesmo, com timbres mais encorpados e eco; ritmo = bateria e baixo; bateria; semvoz = a gravação sem o vocal; completa. Todos menos completa usam o Demucs")
    a.add_argument("--midi-som", choices=["8bit","16bit"], default="8bit", help="com um .mid ou partitura .json no lugar do MP3: som de 8 ou 16 bits")
    a.add_argument("--midi-melodia", type=int, help="número da parte do MIDI que é a melodia, se a escolha automática errar")
    a.add_argument("--sem-levada", action="store_true", help="não acrescenta bateria quando o MIDI não tem")
    a.add_argument("--finger-fases", help="arquivo JSON com fases personalizadas do Finger Rhythm")
    a.add_argument("--semente", type=int, default=7, help="modos aneis e setas: o mesmo número dá o mesmo vídeo")
    a.add_argument("--abrir", help="modo aneis: segundos (dentro do trecho) em que a música abre, ex.: 16,32")
    a.add_argument("--foto", help="só desenha estes segundos, em PNG (ex.: 5,12.3)")
    o = a.parse_args(); os.makedirs(o.saida, exist_ok=True); t0 = time.time()
    os.environ["TNTT_ARROBA"], os.environ["TNTT_ARROBA_POPUP"] = o.arroba, o.arroba_popup
    os.environ["TNTT_CTA"] = o.cta
    from midi import eh_escrita, para_audio
    if eh_escrita(o.musica):   # música escrita: vira áudio aqui e dispensa a IA
        o.musica, bpm = para_audio(o); o.bpm = o.bpm or bpm
        o.finger_som, o.finger_audio, o.separar = "completa", "original", False
        if o.seguir in ("otimizado", "grito"): o.seguir = "tudo"
    if o.seguir == "otimizado": o.separar = True   # este modo depende das faixas separadas
    if o.separar and o.modo == "aneis": raise SystemExit("--separar vale só para os modos botoes, setas e faixas.")
    if o.separar and o.seguir not in ("tudo", "bumbo", "guitarra", "grito", "otimizado"): raise SystemExit("Com --separar, --seguir aceita tudo (padrão), bumbo, guitarra, grito ou otimizado.")
    sugestao = None
    if o.info or o.trecho == "auto":
        inteira = carregar(o.musica)
        minimo, maximo = (o.minimo if o.minimo != 60 else 35, 50) if o.modo == "aneis" else (o.minimo, max(90, o.minimo + 30))
        sugestao = sugerir_trecho(inteira, analisar(inteira, bpm_fixo=o.bpm, com_segurar=False), minimo, max(maximo, minimo + 10))
        if o.trecho == "auto":
            o.inicio, o.duracao = sugestao["inicio"], sugestao["duracao"]
        print(f"trecho sugerido: --inicio {sugestao['inicio']} --duracao {sugestao['duracao']} ({sugestao['motivo']})", flush=True)
    if o.modo == "aneis":
        import aneis
        return aneis.gerar(o)
    if o.modo == "setas" and not o.info:
        import setas
        return setas.gerar(o)
    if o.modo == "finger" and not o.info:
        import finger
        return finger.gerar(o)
    if o.modo == "faixas" and not o.info:
        import faixas
        return faixas.gerar(o)
    y = carregar(o.musica, o.inicio, o.duracao)
    # A boca do tema pode pedir voz isolada independentemente do instrumento selecionado.
    import re
    caminho_tema = os.path.join(AQUI, "temas", o.tema + ".js")
    pede_voz = False
    if not o.info and not o.capa and o.modo == "botoes" and o.tema in temas():
        with open(caminho_tema, encoding="utf-8") as f:
            pede_voz = bool(re.search(r"\bsincronizaVoz\s*:\s*true\b", f.read()))
    faixas = None
    if o.separar or pede_voz:
        from separar import separar, modelo_para
        if pede_voz and not o.separar:
            print("isolando a voz para animar a boca, sem alterar os botões...", flush=True)
        faixas = separar(o.musica, o.inicio, o.duracao, o.saida, nome=modelo_para(o.seguir))
    mapa = analisar(y, [float(v) for v in o.dourados.split(",")] if o.dourados else None, o.bpm, o.seguir, o.dificuldade, faixas if o.separar else None,
                    vias=4 if o.modo in ("setas", "faixas") else 2, livres=o.modo == "faixas")
    if faixas is not None and "canto" not in mapa:
        mapa.update(mapa_vocal(faixas.get("vocals"), y))
    if pede_voz and not mapa.get("canto"):
        raise SystemExit("A faixa vocal não chegou ao motor; tente separar novamente antes de gerar.")
    if mapa.get("canto"):
        ativo = sum(q > .065 for q in mapa["canto"])
        print(f"boca: voz isolada em {100*ativo/len(mapa['canto']):.0f}% do trecho", flush=True)
    mapa["graves"] = o.graves
    mapa["inicio"], mapa["ajuste"] = o.inicio, o.ajuste_letra   # os versos do tema são marcados no tempo da música original
    reservar_cta(mapa, o.cta)
    if "faixas" in mapa: print("toques por faixa:", ", ".join(f"{k} {v}" for k, v in mapa["faixas"].items()), flush=True)
    if o.info: return info(o, y, mapa)
    tema = escolher_tema(y, mapa) if o.tema == "auto" else o.tema
    if tema not in temas(): raise SystemExit(f"Tema '{tema}' não existe. Temas: {', '.join(temas())}")
    print(f"BPM {mapa['bpm']} | {len(mapa['notas'])} botões | {len(mapa['dourados'])} momentos dourados: {mapa['dourados']} | tema {tema}", flush=True)
    html = os.path.abspath(os.path.join(o.saida, "video.html")); montar_html(o, mapa, tema, html)
    if o.capa or o.nome:
        from playwright.sync_api import sync_playwright
        nome = o.nome or os.path.splitext(os.path.basename(o.musica))[0]
        with sync_playwright() as p:
            b, pg = pagina(p, html)
            png = pg.evaluate("i => capaPng(i)", dict(musica=nome, banda=o.banda, slogan=o.slogan))
            open(os.path.join(o.saida, "capa.png"), "wb").write(base64.b64decode(png))
            b.close()
        print(f"capa: {os.path.join(o.saida, 'capa.png')}", flush=True)
        if o.capa: return
    if o.foto:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p:
            b, pg = pagina(p, html)
            por_popup(pg, o.popup, mapa["dourados"], mapa["duracao"], "botoes")
            for s in o.foto.split(","):
                open(os.path.join(o.saida, f"foto_{s}.png"), "wb").write(base64.b64decode(pg.evaluate("t => (desenhar(t), comPopup(document.getElementById('c'), t, false).toDataURL('image/png').slice(22))", float(s))))
            b.close()
        return
    total, n = int(mapa["duracao"] * o.fps), max(1, min(8, (os.cpu_count() or 2)))
    cortes = [total * i // n for i in range(n + 1)]
    partes = [(html, os.path.abspath(os.path.join(o.saida, f"parte{i}.mp4")), cortes[i], cortes[i+1], o.fps, o.crf, (o.popup, mapa["dourados"], mapa["duracao"], "botoes")) for i in range(n)]
    with Pool(n) as pool: arqs = pool.map(trecho, partes, chunksize=1)
    lista = os.path.join(o.saida, "partes.txt")
    with open(lista, "w", encoding="utf-8") as f: f.writelines(f"file '{os.path.basename(x)}'\n" for x in arqs)
    mp4 = os.path.join(o.saida, "video.mp4")
    dur = total / o.fps
    from efeitos import preparar_som
    entrada, audio = preparar_som(o, dur, mapa, mapa["dourados"], faixa_picos)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", lista, *entrada,
        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", mp4], input=audio, check=True)
    if o.som != "musica":
        print(f"No Instagram, comece a música em {o.inicio:.2f} s. Picos no vídeo (s): {', '.join(f'{v:.2f}' for v in mapa['dourados'])}")
    for x in arqs + [lista]: os.remove(x)
    print(f"pronto: {mp4} ({time.time() - t0:.0f} s)")

if __name__ == "__main__": main()

