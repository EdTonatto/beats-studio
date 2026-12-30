"""Analisa o áudio e cria o mapa de notas (só numpy + ffmpeg)."""
import subprocess, numpy as np

SR, HOP, N = 22050, 256, 1024

def carregar(caminho, inicio=0, duracao=None):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(inicio), "-i", caminho]
    if duracao: cmd += ["-t", str(duracao)]
    cmd += ["-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.check_output(cmd), dtype=np.float32)

def momentos_dourados(L, f, rms, beats, forca, grave, fps, dur):
    """Os grandes momentos da música: entrada de parte, volta depois de uma pausa, subida com pratada.
    Poucos (cerca de 1 a cada 15 s) e bem espaçados, sempre em batida; devolve os tempos em segundos."""
    nb = len(beats) - 1
    z = lambda v: np.minimum(3, (np.asarray(v) - np.mean(v)) / (np.std(v) + 1e-9))   # teto: um momento gigante não apaga os outros
    bordas = np.geomspace(40, 10000, 25)
    B = np.stack([L[:, (f >= a) & (f < max(b, a + 25))].mean(1) for a, b in zip(bordas[:-1], bordas[1:])], 1)
    B = np.array([B[a:b].mean(0) for a, b in zip(beats[:-1], beats[1:])])
    V = np.array([rms[a:b].mean() for a, b in zip(beats[:-1], beats[1:])]) + 1e-4
    agudos = B[:, 20:].mean(1)
    nov, sobe, prato, volta = np.zeros(nb), np.zeros(nb), np.zeros(nb), np.zeros(nb)
    for i in range(4, nb - 4):
        for n, peso in ((8, 1), (4, .5)):
            nov[i] += peso * np.linalg.norm(B[i:i+n].mean(0) - B[max(0, i-n):i].mean(0))
        nov[i] *= min(1, max(0, 1 + 2 * np.log(V[i:i+8].mean() / V[max(0, i-8):i].mean())))   # mudança para uma parte mais calma vale menos
        sobe[i] = max(0, np.log(V[i:i+8].mean() / V[i-4:i].mean()))
        prato[i] = max(0, agudos[i:i+2].mean() - agudos[i-4:i].mean())
        volta[i] = min(1.5, max(0, np.log(V[i] / V[i-1])))
    # só o pico local da mudança conta; os vizinhos ganham metade, e a força do ataque decide a batida exata
    topo = np.array([nov[i] if nov[i] == nov[max(0, i-4):i+5].max() else 0 for i in range(nb)])
    pico = np.array([max(topo[i], .5 * topo[max(0, i-1):i+2].max()) for i in range(nb)])
    marca = z(forca) + z(grave) + 2 * z(pico) + z(prato)
    fase = int(np.argmax([marca[k::4].mean() for k in range(4)]))               # primeiro tempo do compasso (4 por compasso)
    frase = fase + 4 * int(np.argmax([z(pico)[fase + k::8].mean() for k in (0, 4)]))   # começo de frase de 2 compassos
    nota = .7 * z(forca) + .4 * z(grave) + 1.6 * z(pico) + z(sobe) + .8 * z(prato) + .6 * z(volta)
    nota[fase::4] += 1.2
    nota[frase % 8::8] += .6
    cheio = np.array([V[i:i+8].mean() for i in range(nb)]) / np.percentile(V, 95)
    nota -= 4 * np.maximum(0, .6 - cheio)                                       # parte calma não é hora de dourado
    folga = min(12, max(8, 16 * 60 / (60 * fps / np.median(np.diff(beats)))))
    escolhidos, alvo, minimo = [], max(1, round(dur / 15)), max(1, round(dur / 19))   # abaixo do mínimo, aceita momentos menos óbvios
    for i in np.argsort(-nota, kind="stable"):
        t = beats[i] / fps
        if len(escolhidos) >= alvo or (len(escolhidos) >= minimo and nota[i] < .3 * melhor) or nota[i] < .5: break
        if t < 4 or t > dur - 2.5 or any(abs(t - o) < folga for o in escolhidos): continue
        if not escolhidos: melhor = nota[i]
        escolhidos.append(t)
    return sorted(escolhidos)

def no_som(t, env, fps, batida):
    """Leva o dourado para o quadro em que o som mais forte perto dessa batida começa (None se não houver som)."""
    w = max(.07, .3 * batida); a, b = max(1, int(np.ceil((t - w) * fps))), min(len(env) - 2, int((t + w) * fps))
    picos = [i for i in range(a, b + 1) if env[i] > .14 and env[i] >= env[i-1] and env[i] >= env[i+1]]
    return max(picos, key=lambda i: env[i] * (1 - .6 * abs(i / fps - t) / w)) if picos else None

def tempo_fino(y, i, instrumento="tudo"):
    """Instante exato (s) em que o som do quadro i começa: maior salto de energia, de 1 em 1 ms, no grave, no som todo e no agudo."""
    P, J, A = 22, 5, 12                                             # passo de 1 ms; janelas de 5 ms depois e 12 ms antes
    c = i * HOP; a0 = c - 45 * P; n = 95
    x = np.zeros((n + J + A) * P + 1); lo, hi = max(0, a0 - A * P), min(len(y), a0 - A * P + len(x)); x[lo - (a0 - A * P):hi - (a0 - A * P)] = y[lo:hi]
    dif = np.diff(x, prepend=x[0]); g = np.convolve(x, np.ones(64) / 64)[:len(x)]
    nota = np.zeros(n)
    for v, peso in ((x, 1), (dif, 1), (g, .7)):
        e = np.concatenate([[0], np.cumsum(v * v)]); k = np.arange(n) * P + A * P
        depois, antes = (e[k + J * P] - e[k]) / J, (e[k] - e[k - A * P]) / A
        piso = 1e-3 * (e[-1] / (n + J + A)) + 1e-9
        nota += peso * np.maximum(0, np.log((depois + piso) / (antes + piso)))
    perto = np.abs(np.arange(n) - 45 - 8) / 40.0
    k = int(np.argmax(nota * (1 - .5 * perto ** 2)))
    return (a0 + k * P) / SR if nota[k] > .25 else (c + 8 * P) / SR

def batidas_finas(beats, fps):
    """Tempo de cada batida (s): reta pelas vizinhas (4 de cada lado), para tirar o arredondamento dos quadros."""
    r = []
    for i in range(len(beats)):
        j = np.arange(max(0, i - 4), min(len(beats), i + 5)); b = np.array([beats[k] for k in j], float); u = j - j.mean()
        r.append(round(max(0.0, float((b.mean() + (u * b).sum() / (u * u).sum() * (i - j.mean())) / fps + .005)), 3))
    return r

def tom_de(y, t):
    """Nota (0 = dó ... 11 = si) em que a música está logo depois de t, para o efeito sonoro combinar com ela."""
    x = y[int(t * SR):int(t * SR) + int(1.2 * SR)].astype(float)
    if len(x) < SR // 4: return 9
    x = x * (.5 - .5 * np.cos(2 * np.pi * np.arange(len(x)) / (len(x) - 1))); n = np.arange(len(x)); croma = np.zeros(12)
    for m in range(38, 87):
        w = 2 * np.pi * 440 * 2 ** ((m - 69) / 12) / SR
        croma[m % 12] += np.hypot((x * np.cos(w * n)).sum(), (x * np.sin(w * n)).sum())
    return int(np.argmax([croma[r] + .6 * croma[(r + 7) % 12] + .3 * max(croma[(r + 3) % 12], croma[(r + 4) % 12]) for r in range(12)]))

FAIXAS = dict(bateria=(30, 2500), baixo=(35, 260), guitarra=(260, 4000))

def mediana(A, k, eixo):
    """Mediana móvel de largura k ao longo de um eixo (em blocos, para não estourar a memória)."""
    A = np.moveaxis(A, eixo, 0)
    P = np.pad(A, ((k // 2, k // 2), (0, 0)), "edge")
    R = np.empty_like(A)
    for i in range(0, len(A), 1000):
        j = min(len(A), i + 1000)
        R[i:j] = np.median(np.lib.stride_tricks.sliding_window_view(P[i:j + k - 1], k, axis=0), axis=-1)
    return np.moveaxis(R, 0, eixo)

def envelope_instrumento(S, f, fps, instrumento):
    """Separa o que é pancada (bateria) do que é nota sustentada (baixo, guitarra) e devolve os ataques só desse som."""
    nb = int(6000 * N / SR)
    A = S[:, :nb]
    H, P = mediana(A, 17, 0), mediana(A, 17, 1)          # sustentado no tempo x espalhado nas frequências
    mp = P ** 2 / (P ** 2 + H ** 2 + 1e-12)
    parte = A * (mp if instrumento == "bateria" else 1 - mp)
    lo, hi = FAIXAS[instrumento]
    banda = (f[:nb] >= lo) & (f[:nb] < hi)
    parte[:, ~banda] = 0
    L = np.log1p(10 * parte[:, banda])
    d = np.maximum(0, np.diff(L, axis=0, prepend=L[:1])); fb, lim = f[:nb][banda], np.geomspace(lo, hi, 11)
    e = sum(d[:, (fb >= a) & (fb < max(b, a + 22))].mean(1) for a, b in zip(lim[:-1], lim[1:]))   # mesmo peso do grave ao agudo
    k = int(fps * .5) | 1
    e = np.maximum(0, e - np.convolve(e, np.ones(k) / k, "same"))
    e = e / (np.percentile(e, 99) + 1e-9)
    som = parte[:, banda].sum(1)
    soa = np.array([som[i:i+4].max() for i in range(len(som))])
    e[soa < .15 * np.percentile(som, 95)] = 0            # instrumento calado
    fb = f[:nb][banda]
    centro = (parte[:, banda] * fb).sum(1) / (som + 1e-9)
    return e, parte, centro

# limiar = força mínima de um som; viz = vizinhança do pico (quadros); colados = folga mínima (s) entre botões;
# por_segundo = teto de botões; lado = respiro no mesmo lado
NIVEIS = dict(
    normal=dict(limiar=.14, viz=3, colados=lambda batida: min(max(.19, batida * .36), .3), por_segundo=2.5, lado=.15),
    medio=dict(limiar=.1, viz=2, colados=lambda batida: min(max(.14, batida * .25), .2), por_segundo=4, lado=.13),
    dificil=dict(limiar=.06, viz=2, colados=lambda batida: min(max(.1, batida * .18), .13), por_segundo=6, lado=.11))

def analisar(y, dourados=None, bpm_fixo=None, seguir="tudo", dificuldade="normal"):
    nivel = NIVEIS[dificuldade]
    fps = SR / HOP
    pad = np.pad(y, (N // 2, N))
    q = 1 + len(y) // HOP
    win = np.hanning(N)
    S = np.array([np.abs(np.fft.rfft(pad[i*HOP:i*HOP+N] * win)) for i in range(q)])
    L = np.log1p(10 * S)
    d = np.maximum(0, np.diff(L, axis=0, prepend=L[:1]))
    f = np.fft.rfftfreq(N, 1 / SR)

    def env(lo, hi):
        e = d[:, (f >= lo) & (f < hi)].sum(1)
        k = int(fps * .5) | 1
        e = np.maximum(0, e - np.convolve(e, np.ones(k) / k, "same"))
        return e / (np.percentile(e, 99) + 1e-9)

    def normal(e):
        k = int(fps * .5) | 1
        e = np.maximum(0, e - np.convolve(e, np.ones(k) / k, "same"))
        return e / (np.percentile(e, 99) + 1e-9)
    # som geral: 24 faixas do grave ao agudo com o mesmo peso (o bumbo conta tanto quanto o prato); comparar com as notas
    # vizinhas do quadro anterior evita que vibrato e nota que escorrega pareçam batida
    ant = np.vstack([L[:1], L[:-1]]); viz = ant.copy(); viz[:, 1:] = np.maximum(viz[:, 1:], ant[:, :-1]); viz[:, :-1] = np.maximum(viz[:, :-1], ant[:, 1:])
    dv = np.maximum(0, L - viz); lim = np.geomspace(30, 11000, 25)
    total = normal(sum(dv[:, (f >= a) & (f < max(b, a + 22))].mean(1) for a, b in zip(lim[:-1], lim[1:])))
    grave, agudo = env(30, 200), env(200, 8000)

    # tempo: autocorrelação, com preferência suave por ~120 BPM
    x = total - total.mean()
    ac = np.correlate(x, x, "full")[len(x)-1:]
    ac = ac / np.arange(len(ac), 0, -1)          # desconta a sobreposição menor nos atrasos longos
    bpms = np.arange(70, 200, .25)
    # período fracionário, somando 1, 2 e 4 batidas
    forca_de = lambda b: sum(np.interp(60 * fps / b * m, np.arange(len(ac)), ac) for m in (1, 2, 4))
    F = np.array([forca_de(b) for b in bpms])
    melhor = bpms[np.argmax(F * np.exp(-.5 * (np.log2(bpms / 120) / .9) ** 2))]
    G = np.array([sum(np.interp(60 * fps / b * m, np.arange(len(ac)), ac) for m in (1, 4)) for b in bpms])   # batida e compasso
    for razao in (3/2, 2/3):   # tira a dúvida entre andamentos em 3 contra 2
        viz = np.abs(bpms / (melhor * razao) - 1) < .015
        if viz.any() and G[viz].max() > 1.03 * G[bpms == melhor][0]:
            melhor = bpms[viz][np.argmax(G[viz])]; break
    per = int(round(60 * fps / melhor))
    if bpm_fixo: per = max(2, int(round(60 * fps / bpm_fixo)))
    periodo = 60 * fps / (bpm_fixo or melhor)

    # batidas: programação dinâmica (Ellis)
    score, back = total.copy(), -np.ones(q, int)
    for i in range(q):
        a, b = max(0, i - 2*per), i - per // 2
        if b <= a: continue
        j = np.arange(a, b)
        v = score[j] - 40 * np.log((i - j) / periodo) ** 2   # firme: não sai do andamento atrás de viradas
        k = np.argmax(v)
        score[i] = total[i] + v[k]; back[i] = j[k]
    i = q - 2*per + np.argmax(score[-2*per:])
    beats = []
    while i >= 0:
        beats.append(i); i = back[i]
    beats = beats[::-1]
    if len(beats) < 12: raise SystemExit("Áudio curto ou silencioso demais: não achei uma batida.")
    bpm = 60 * fps * 8 / np.median(np.array(beats[8:]) - np.array(beats[:-8]))   # de 8 em 8 batidas, para não arredondar no quadro

    rms = np.array([np.sqrt(np.mean(pad[i*HOP:i*HOP+N]**2)) for i in range(q)])
    k = int(fps * 2) | 1
    energia = np.convolve(rms, np.ones(k)/k, "same")
    energia = np.clip(energia / (np.percentile(energia, 95) + 1e-9), 0, 1)

    # candidatos em cada meia batida (só para escolher os momentos dourados)
    cand = []
    for a, b in zip(beats[:-1], beats[1:]):
        for frac, forte in ((0, True), (.5, False)):
            i = int(round(a + (b - a) * frac))
            lo, hi = max(0, i-4), min(q, i+5)
            cand.append(dict(forte=forte, s=total[lo:hi].max(), g=grave[lo:hi].max()))
    dur = len(y) / SR
    batida = 60 / bpm
    ouros = momentos_dourados(L, f, rms, beats, [c["s"] for c in cand if c["forte"]],
                              [c["g"] for c in cand if c["forte"]], fps, dur)
    if dourados: ouros = [float(v) for v in dourados]   # escolhidos à mão

    # ataques: os instantes em que algum som realmente começa. Todo botão nasce de um deles.
    def achar(env):
        lista = []
        v = nivel["viz"]
        for i in range(3, q - 3):
            if env[i] > nivel["limiar"] and env[i] == env[i-v:i+v+1].max() and energia[i] > .06:
                if lista and i - lista[-1]["i"] < v + 1: continue
                lo, hi = max(0, i-2), min(q, i+3)
                lista.append(dict(i=i, t=i/fps, s=float(env[i]), g=float(grave[lo:hi].max()), a=float(agudo[lo:hi].max())))
        return lista
    ataques = achar(total)
    if seguir != "tudo":
        env, parte, centro = envelope_instrumento(S, f, fps, seguir)
        do_inst = achar(env)
        if seguir == "bateria":   # bumbo de um lado, caixa e pratos do outro
            fb = f[:parte.shape[1]]
            for c in do_inst:
                i = c["i"]
                dif = np.maximum(0, parte[min(q - 1, i + 1)] - parte[max(0, i - 2)])
                c["g"], c["a"] = (1.0, 0.0) if dif[fb < 150].sum() > .3 * dif.sum() else (0.0, 1.0)
        elif do_inst:             # notas graves de um lado, agudas do outro
            alturas = [float(centro[min(q - 1, c["i"] + 2)]) for c in do_inst]
            meio_tom = float(np.median(alturas))
            for c, h in zip(do_inst, alturas):
                c["g"], c["a"] = (1.0, 0.0) if h < meio_tom else (0.0, 1.0)
        # em pausas longas do instrumento (mais de 4 s) entram os outros sons
        ti = np.array([c["t"] for c in do_inst] or [-99.0])
        extra = [c for c in ataques if np.abs(ti - c["t"]).min() > 2]
        ataques = sorted(do_inst + extra, key=lambda c: c["i"])
    # os dourados são os mesmos em qualquer dificuldade e instrumento: cada um entra na lista como um ataque próprio
    for o in ouros:
        i = no_som(o, total, fps, batida)
        if i is None: continue
        ataques = [c for c in ataques if abs(c["i"] - i) > 4 or c.get("ouro")]
        ataques.append(dict(i=i, t=i/fps, s=float(total[i]), g=float(grave[i]), a=float(agudo[i]), ouro=True))
    ataques.sort(key=lambda c: c["i"])
    if not ataques: raise SystemExit("Não achei sons marcados o bastante para criar os botões.")
    # quem cai na batida (ou no contratempo) tem preferência
    grade = []
    for a, b in zip(beats[:-1], beats[1:]):
        grade += [(a / fps, 1.35), ((a + (b - a) * .25) / fps, 1.0), ((a + (b - a) * .5) / fps, 1.18), ((a + (b - a) * .75) / fps, 1.0)]
    gt = np.array([g[0] for g in grade])
    for c in ataques:
        k = int(np.argmin(np.abs(gt - c["t"])))
        c["nota"] = c["s"] * (grade[k][1] if abs(gt[k] - c["t"]) < .06 else .85)
        c["casa"] = k if abs(gt[k] - c["t"]) < batida * .11 else -1
    # o que se repete no mesmo lugar do compasso (bumbo, caixa, riff) é o que o ouvido acompanha: vale mais
    casas = np.zeros(len(gt) + 1)
    for c in ataques:
        if c["casa"] >= 0: casas[c["casa"]] = max(casas[c["casa"]], min(1, c["s"]))
    for c in ataques:
        if c["casa"] < 0: c["nota"] *= .6; continue
        viz = [casas[c["casa"] + 16 * n] for n in range(-4, 5) if n and 0 <= c["casa"] + 16 * n < len(gt)]
        c["nota"] *= .55 + .9 * (sum(viz) / len(viz) if viz else .4)

    for c in ataques: c["t"] = max(0.0, tempo_fino(y, c["i"]))
    at = np.array([c["t"] for c in ataques])
    certos = {k for k, c in enumerate(ataques) if c.get("ouro")}
    ouros = sorted(float(at[k]) for k in certos)

    # escolhe do mais forte para o mais fraco, sem deixar dois botões colados
    folga = nivel["colados"](batida)
    respiro = max(folga * 1.5, batida * .45, .22)
    escolhidos = []
    for k in sorted(range(len(ataques)), key=lambda k: (-ataques[k]["nota"], k)):
        t = ataques[k]["t"]
        if t < 1.5 or t > dur - .6 or k in certos: continue
        if any(abs(t - o) < respiro for o in ouros): continue   # respiro em volta do dourado
        if any(abs(t - ataques[j]["t"]) < folga for j in escolhidos): continue
        escolhidos.append(k)
    escolhidos = escolhidos[:int(dur * nivel["por_segundo"])]                       # limite para continuar jogável
    todos = sorted(set(escolhidos) | {k for k in certos if 1.5 <= at[k] <= dur - .6})

    # Lado de cada botão: muda de desenho a cada frase de 2 compassos, para não repetir sempre a mesma sequência.
    # Nas frases "som", a metade mais grave vai para a esquerda e a mais aguda para a direita.
    DESENHOS = dict(alternado=[0, 1], pares=[0, 0, 1, 1], espelho=[0, 1, 1, 0], trio=[0, 0, 1, 0, 1, 1])
    ORDEM = ["som", "alternado", "som", "pares", "som", "espelho", "som", "trio"]
    tempos = np.array(beats) / fps
    frases = {}
    for k in todos:
        if k not in certos: frases.setdefault(int(np.searchsorted(tempos, ataques[k]["t"] + .03, "right")) // 8, []).append(k)
    lados = {}
    for n_frase, (_, ks) in enumerate(sorted(frases.items())):
        tipo = ORDEM[n_frase % len(ORDEM)]
        if seguir != "tudo" and .35 <= sum(ataques[k]["g"] > ataques[k]["a"] for k in ks) / len(ks) <= .65:
            for k in ks: lados[k] = 0 if ataques[k]["g"] > ataques[k]["a"] else 1   # o instrumento já separa os lados
        elif tipo == "som":
            graves = sorted(ks, key=lambda k: (-ataques[k]["g"] / (ataques[k]["a"] + .05), k))[:(len(ks) + n_frase // 2 % 2) // 2]
            for k in ks: lados[k] = 0 if k in graves else 1
        else:
            vira = n_frase // 3 % 2
            for i, k in enumerate(ks): lados[k] = DESENHOS[tipo][i % len(DESENHOS[tipo])] ^ vira

    notas, livre, ult_hold, lado, rep = [], [0, 0], -9, 0, 0
    pulados = set()
    for n, k in enumerate(todos):
        if k in pulados: continue
        c = ataques[k]; t = c["t"]
        if k in certos:
            for p in (0, 1):
                notas.append(dict(t=round(float(t), 3), p=p, d=0, dupla=True))
                livre[p] = t + .2
            continue
        novo = lados[k]
        rep = rep + 1 if novo == lado else 0
        if rep >= 3: novo, rep = 1 - novo, 0                  # no máximo 3 seguidos do mesmo lado
        lado = novo
        # segurar: nota marcante, o som continua e o que vem logo depois é fraco
        hold = 0
        d = batida * 1.5
        if t - ult_hold > 6 and t + d < dur - .4 and c["s"] > .3 and energia[c["i"]] > .35:
            dentro = [j for j in todos[n+1:] if ataques[j]["t"] < t + d + .2]
            fraco = all(j not in certos and ataques[j]["s"] < min(.55, c["s"] * .8) for j in dentro)
            if fraco and energia[min(q - 1, int((t + d) * fps))] > energia[c["i"]] * .7:
                hold, ult_hold = round(float(d), 3), t
                pulados.update(dentro)
        if t < livre[lado]:
            lado = 1 - lado
            if t < livre[lado]: continue
        notas.append(dict(t=round(float(t), 3), p=lado, d=hold, dupla=False))
        livre[lado] = t + hold + nivel["lado"]

    passo = int(fps / 10)
    return dict(duracao=len(y)/SR, bpm=round(float(bpm), 1),
                batidas=batidas_finas(beats, fps),
                energia=[round(float(v), 3) for v in energia[::passo]],
                passo_energia=float(passo/fps), notas=notas,
                dourados=[round(float(o), 3) for o in ouros],
                tons=[tom_de(y, o) for o in ouros])

def escolher_tema(y, mapa):
    S = np.abs(np.fft.rfft(y[:SR*120]))
    f = np.fft.rfftfreq(len(y[:SR*120]), 1/SR)
    centro = (f*S).sum() / S.sum()
    if mapa["bpm"] >= 135 or centro > 2600: return "inferno"
    if mapa["bpm"] >= 112: return "neon"
    return "praia"


def importancia(y, batidas):
    """Quanto cada batida marca uma parte importante (mesmas contas do analisar.js)."""
    f = np.fft.rfftfreq(2048, 1 / SR)
    faixas = [(30, 150), (150, 600), (600, 2000), (2000, 5000), (5000, 10000)]
    vol, B = [], []
    for a, z in zip(batidas[:-1], batidas[1:]):
        i0 = int(a * SR); x = y[i0:max(int(z * SR), i0 + 2048)].astype(float)
        quad = [np.abs(np.fft.rfft(x[i:i+2048] * np.hanning(2048))) for i in range(0, len(x) - 2047, 1024)]
        S = np.mean(quad, 0) if quad else np.zeros(len(f))
        vol.append(np.sqrt(np.mean(x ** 2)) if len(x) else 0)
        B.append([np.log1p(S[(f >= lo) & (f < hi)].mean()) for lo, hi in faixas])
    vol, B = np.array(vol), np.array(B)
    nota = np.zeros(len(vol))
    for i in range(4, len(vol) - 4):
        dif = B[i:i+8].mean(0) - B[max(0, i-8):i].mean(0)
        sobe = vol[i:i+8].mean() - vol[max(0, i-8):i].mean()
        prato = B[i, 4] - B[i-4:i, 4].mean()
        nota[i] = np.linalg.norm(dif) + 2 * max(0, dif[0]) + 4 * max(0, sobe) + 1.5 * max(0, prato)
    return [round(float(v), 3) for v in nota]

def sugerir_trecho(y, mapa, minimo=60.0, maximo=90.0):
    """Escolhe começo e duração do vídeo a partir da análise da música inteira."""
    dur, b = len(y) / SR, np.array(mapa["batidas"])
    if dur <= minimo + 3 or len(b) < 16:
        return dict(inicio=0.0, duracao=round(dur, 1), motivo="música curta: usar inteira"
                    + (" (tem menos que o mínimo pedido)" if dur < minimo else ""))
    bordas = np.geomspace(40, 10000, 17)
    f = np.fft.rfftfreq(2048, 1 / SR)
    feat, vol = [], []
    for a, z in zip(b[:-1], b[1:]):
        x = y[int(a * SR):max(int(z * SR), int(a * SR) + 2048)]
        quad = [np.abs(np.fft.rfft(x[i:i+2048] * np.hanning(2048))) for i in range(0, max(1, len(x) - 2047), 1024) if i + 2048 <= len(x)]
        S = np.mean(quad, 0) if quad else np.zeros(len(f))
        feat.append([np.log1p(S[(f >= lo) & (f < max(hi, lo + 12))].mean()) for lo, hi in zip(bordas[:-1], bordas[1:])])
        vol.append(np.sqrt(np.mean(x ** 2)))
    feat, vol = np.array(feat), np.array(vol)
    n = len(vol)
    nov = np.zeros(n)
    for i in range(4, n - 4):
        nov[i] = np.linalg.norm(feat[i:i+8].mean(0) - feat[max(0, i-8):i].mean(0))
    nov /= nov.max() + 1e-9
    vol = vol / (np.percentile(vol, 95) + 1e-9)
    fase = int(np.argmax([nov[k::4].mean() for k in range(4)]))      # primeiro tempo do compasso
    tempos = b[:-1]
    cands = [0.0] + [float(tempos[i]) for i in range(fase, n, 4)]
    antes = float(np.median(np.diff(b))) * 4                          # um compasso de entrada
    ouros = np.array(mapa["dourados"])
    melhor = None
    for t in cands:
        ini = max(0.0, t - antes)
        i = int(np.searchsorted(tempos, t))
        comeco = nov[max(0, i-1):i+2].max(initial=0)
        fins = [float(tempos[j]) for j in range(fase, n, 4) if minimo <= tempos[j] - ini <= maximo]
        fins += [dur] if minimo <= dur - ini <= maximo else []
        for fim in fins:
            j = min(n - 1, int(np.searchsorted(tempos, fim)))
            dentro = (tempos >= ini) & (tempos < fim)
            fecho = 1.0 if fim >= dur - .1 else nov[max(0, j-1):j+2].max()
            abre = vol[i:i+16].mean() if i < n else 0
            nota = (2.0 * vol[dentro].mean() + 1.0 * abre + 1.0 * comeco + 1.0 * fecho
                    + .3 * ((ouros >= ini) & (ouros < fim)).sum() / max(1, (fim - ini) / 18)
                    - .012 * (fim - ini - minimo))
            if melhor is None or nota > melhor[0]:
                melhor = (nota, ini, fim, comeco, fecho)
    _, ini, fim, comeco, fecho = melhor
    ini, d = round(ini, 2), round(fim - ini, 1)
    porque = ["trecho com mais energia e destaques"]
    if comeco > .4: porque.append("começa numa mudança de parte")
    if fim >= dur - .1: porque.append("termina no fim da música")
    elif fecho > .4: porque.append("termina numa mudança de parte")
    return dict(inicio=ini, duracao=max(d, float(minimo)), motivo=", ".join(porque))
