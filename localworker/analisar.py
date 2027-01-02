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

def media_movel(a, k):
    """Média de k amostras centrada, com zeros além das pontas (igual à da página)."""
    c = np.concatenate([[0.0], np.cumsum(a)]); i = np.arange(len(a)); h = (k - 1) // 2
    return (c[np.minimum(len(a), i + h + 1)] - c[np.maximum(0, i - h)]) / k

def inicio_tipico(z, tempos):
    """A que distância (s) dos pontos dados o grave costuma começar a subir: a mediana de todos tira o que é de uma vez só."""
    desl = np.arange(int(-.12 * SR), int(.09 * SR), 22)
    e = np.concatenate([[0.0], np.cumsum(z * z)])
    M = []
    for t in tempos:
        c = int(round(t * SR))
        if c + desl[0] - 220 < 0 or c + desl[-1] + 110 >= len(z): continue
        k = c + desl
        M.append(np.sqrt(np.maximum(0, e[k + 110] - e[k]) / 110) - np.sqrt(np.maximum(0, e[k] - e[k - 220]) / 220))
    return float(desl[np.argmax(np.median(M, 0))] / SR) if M else 0.0

def achar_bumbos(y, S, f, batidas):
    """Só os bumbos: (instante em s, força perto de 1 = bumbo típico da música).
    Aprende o som do bumbo desta música pelos golpes graves mais fortes e procura os parecidos; em música de andamento
    certo, cada um é alinhado à grade de semicolcheias."""
    q, fps = len(S), SR / HOP
    B = np.stack([np.sqrt((S[:, (f >= a) & (f < b)] ** 2).sum(1)) for a, b in ((30, 65), (65, 100), (100, 150), (150, 260))], 1)
    sobe = np.zeros(q); sobe[2:] = np.maximum(0, B[2:] - B[:-2]).sum(1)
    p99 = np.percentile(sobe, 99) + 1e-9
    bt = np.array(batidas)
    grade = np.concatenate([a + (b - a) * np.arange(4) / 4 for a, b in zip(bt[:-1], bt[1:])])
    colcheias = grade[::2]
    perto = lambda g, t: int(np.argmin(np.abs(g - t)))

    cand = [i for i in range(4, q - 10) if sobe[i] > .08 * p99 and sobe[i] == sobe[max(0, i-6):i+7].max()]
    for g in grade:                               # e o golpe mais forte perto de cada semicolcheia
        c = int(round(g * fps)); lo, hi = max(4, c - 4), min(q - 10, c + 5)
        if hi > lo:
            i = lo + int(np.argmax(sobe[lo:hi]))
            if sobe[i] > .05 * p99: cand.append(i)
    soltos = []
    for i in sorted(set(cand), key=lambda i: (-sobe[i], i)):
        if all(abs(i - j) > 6 for j in soltos): soltos.append(i)
    cand = sorted(soltos)
    if len(cand) < 4: return []

    P, amp = [], []
    for i in cand:
        antes = np.minimum(B[i-3], B[i-2])
        m = np.stack([np.maximum(0, B[i + d] - antes) for d in (0, 1, 2, 3, 5, 7, 9)])
        amp.append(m[:4].max(0).sum()); P.append(m.ravel() / (np.linalg.norm(m) + 1e-9))
    P, amp = np.array(P), np.array(amp)
    fortes = np.argsort(-amp, kind="stable")[:max(8, len(cand) // 4)]

    z = np.asarray(y, np.float64)
    for _ in range(3): z = media_movel(z, 37)     # só o grave (até ~150 Hz)
    t = np.array([tempo_fino(y, i) for i in cand])
    desvio = inicio_tipico(z, [colcheias[perto(colcheias, t[k])] for k in fortes])
    justo = np.mean([abs(t[k] - desvio - colcheias[perto(colcheias, t[k] - desvio)]) < .035 for k in fortes]) >= .6
    if justo:                                     # outro som junto do bumbo atrasa a medida: a grade corrige
        for n in range(len(t)):
            for g, folga in ((colcheias, .065), (grade, .045)):
                alvo = g[perto(g, t[n] - desvio)] + desvio
                if abs(t[n] - alvo) < folga:
                    if abs(t[n] - alvo) > .012: t[n] = alvo
                    break
    ordem = []
    for n in sorted(range(len(t)), key=lambda n: (-amp[n], n)):
        if all(abs(t[n] - t[m]) > .06 for m in ordem): ordem.append(n)
    ordem.sort()
    t, P, amp = t[ordem], P[ordem], amp[ordem]
    fortes = np.argsort(-amp, kind="stable")[:max(8, len(cand) // 4)]

    # forma de onda grave de cada golpe: o bumbo de uma música costuma ser sempre o mesmo som
    W = np.zeros((len(t), 160))
    for n, ti in enumerate(t):
        a = max(0, int(ti * SR) - 110); w = z[a:a+1760:11]
        W[n, :len(w)] = w; W[n] /= np.linalg.norm(W[n]) + 1e-9
    giros = range(-6, 7)
    CC = np.max([W[fortes] @ np.roll(W[fortes], l, axis=1).T for l in giros], 0)
    melhor = int(np.argmax((CC > .8).sum(1) + CC.mean(1)))
    coer = float(np.median(CC[melhor]))
    onda = np.max([W @ np.roll(W[fortes[melhor]], l) for l in giros], 0)
    # e o desenho de como o grave sobe e some, faixa por faixa
    mod = np.median(P[fortes], 0); mod /= np.linalg.norm(mod) + 1e-9
    for _ in range(3):
        sim = P @ mod
        m = np.where((sim > .9) & (amp > .5 * np.percentile(amp, 75)))[0]
        if len(m) < 4: break
        mod = np.median(P[m], 0); mod /= np.linalg.norm(mod) + 1e-9
    sim = P @ mod
    rel = amp / (np.median(amp[fortes]) + 1e-9)

    peso = .7 * min(1, max(0, (coer - .5) / .4))  # música cheia de outros sons no grave: a forma de onda vale menos
    casa = np.full(len(t), -1); nota = np.zeros(len(t))
    for n, ti in enumerate(t):
        k = perto(grade, ti - desvio); erro = abs(grade[k] + desvio - ti)
        if erro < .05: casa[n] = k
        bonus = -.05 if erro > .055 else (.08 if k % 4 == 0 else .03 if k % 4 == 2 else 0)
        nota[n] = (1 - peso) * sim[n] + peso * onda[n] + bonus + .3 * (min(rel[n], 1.1) - .7)
    ok = (nota > .7) & (rel > .6)
    tem = np.zeros(len(grade), bool); tem[casa[ok & (casa >= 0)]] = True
    for n in np.where(~ok & (casa >= 0))[0]:      # o bumbo se repete: onde os vizinhos têm, o duvidoso vale
        for passo in (4, 16):
            viz = [casa[n] + passo * k for k in (-4, -3, -2, -1, 1, 2, 3, 4) if 0 <= casa[n] + passo * k < len(grade)]
            if len(viz) >= 4 and tem[viz].mean() >= .65 and rel[n] > .45 and nota[n] > .5: ok[n] = True
    return [(float(t[n]), float(rel[n])) for n in np.where(ok)[0]]

def achar_marcantes(S, f, fps):
    """Os sons que se destacam: (quadro, nota). Vale o salto de volume como o ouvido sente, mais quando o timbre é raro
    na música (um naipe, uma virada, uma entrada de voz) e menos quando é o mesmo golpe que se repete sem parar."""
    q = len(S)
    f2 = np.maximum(f, 1) ** 2                    # peso do ouvido (curva A, suavizada)
    peso = (12194**2 * f2**2 / ((f2 + 20.6**2) * np.sqrt((f2 + 107.7**2) * (f2 + 737.9**2)) * (f2 + 12194**2))) ** .5
    lim = np.geomspace(50, 11000, 25)
    E = np.stack([np.sqrt(((S * peso)[:, (f >= a) & (f < max(b, a + 22))] ** 2).sum(1)) for a, b in zip(lim[:-1], lim[1:])], 1) ** .6
    ant = np.vstack([E[:1], E[:1], E[:-2]]); viz = ant.copy()
    viz[:, 1:] = np.maximum(viz[:, 1:], ant[:, :-1]); viz[:, :-1] = np.maximum(viz[:, :-1], ant[:, 1:])
    salto = np.maximum(0, E - viz).sum(1)
    p99 = np.percentile(salto, 99) + 1e-9
    cand = []
    for i in range(4, q - 8):
        if salto[i] > .12 * p99 and salto[i] == salto[max(0, i-5):i+6].max() and (not cand or i - cand[-1] > 5): cand.append(i)
    if not cand: return []
    V = np.array([np.maximum(0, E[i:i+6].max(0) - E[i-3:i-1].min(0)) for i in cand])
    forca = V.sum(1)
    N_ = V / (np.linalg.norm(V, axis=1)[:, None] + 1e-9)
    comum = ((N_ @ N_.T) > .9).mean(1)            # quantos golpes da música soam como este
    nota = forca * (1 + .8 * np.maximum(0, 1 - comum / .3))
    t = np.array(cand) / fps
    perto = np.array([np.percentile(nota[np.abs(t - x) < 4], 75) for x in t])
    nota = nota / np.sqrt(perto + 1e-9)           # parte calma também tem os seus destaques
    nota /= np.percentile(nota, 95) + 1e-9
    return [(i, float(v)) for i, v in zip(cand, nota) if v > .3]

def espectro_de(y):
    q = 1 + len(y) // HOP; pad = np.pad(y, (N // 2, N)); win = np.hanning(N)
    return np.array([np.abs(np.fft.rfft(pad[i*HOP:i*HOP+N] * win)) for i in range(q)])

def soando(y, q):
    """Quadros em que a faixa separada está tocando de verdade (e não só com o vazamento das outras)."""
    pad = np.pad(y, (N // 2, N)); rms = np.array([np.sqrt(np.mean(pad[i*HOP:i*HOP+N] ** 2)) for i in range(q)])
    perto = np.array([rms[i:i+8].max() for i in range(q)])
    return perto > max(.08 * np.percentile(rms, 98), 1e-3)

def achar_caixas(y, S, f, bumbos):
    """Na faixa só de bateria: caixas e palmas, pelo golpe no médio (o prato quase não tem médio)."""
    q, fps = len(S), SR / HOP
    B = np.stack([np.sqrt((S[:, (f >= a) & (f < b)] ** 2).sum(1)) for a, b in ((180, 300), (300, 800), (800, 2500))], 1)
    sobe = np.zeros(q); sobe[2:] = np.maximum(0, B[2:] - B[:-2]).sum(1)
    p99 = np.percentile(sobe, 99) + 1e-9
    cand = [i for i in range(4, q - 8) if sobe[i] > .1 * p99 and sobe[i] == sobe[max(0, i-6):i+7].max()]
    if not cand: return []
    amp = np.array([np.maximum(0, B[i:i+4].max(0) - np.minimum(B[i-3], B[i-2])).sum() for i in cand])
    t = np.array([tempo_fino(y, i) for i in cand])
    tb = np.array([x for x, _ in bumbos] or [-99.0])
    com_bumbo = np.array([np.abs(tb - x).min() < .05 for x in t])
    ref = np.median(np.sort(amp)[-max(4, len(cand) // 5):])
    vaza = np.percentile(amp[com_bumbo], 20) if com_bumbo.any() else 0   # quanto o próprio bumbo aparece no médio
    ok = (amp > .45 * ref) & (~com_bumbo | (amp > vaza + .3 * ref))
    return [(float(x), float(min(1.0, a / ref))) for x, a, o in zip(t, amp, ok) if o]

# faixas do modo separado: 0 bumbo, 1 caixa, 2 baixo, 3 voz e melodia
SETA_DA_FAIXA = (1, 2, 0, 3)                      # nas setas: baixo, cima, esquerda, direita
DEDAO_DA_FAIXA = (0, 2, 1, 3)                     # nas 4 faixas: bumbo e baixo no dedão esquerdo, caixa e melodia no direito
FOLGA_DEDAO = dict(facil=.30, normal=.22, medio=.16, dificil=.11)   # a mesma do faixas.js (NIVEL_F)

BANDA_SUSTENTA = dict(baixo=(40, 300), guitarra=(250, 4000))   # onde procurar a nota que se sustenta
PAUSA_HOLD = 0.4                                              # respiro entre uma nota de segurar e a próxima

def sustentacao(y, t, limite, banda=(60, 4000)):
    """Por quantos segundos a nota que começa em t continua soando (até o limite). Segue os harmônicos da
    própria nota, não o volume geral: outra nota, outro instrumento ou uma pancada não a esticam. A conta
    fica de propósito um pouco abaixo do real, para o botão nunca ser segurado depois que o som acabou."""
    n = 4096 if banda[1] <= 400 else 2048
    passo, ini, antes, ref0, ref1 = 256, int(round(t * SR)), 9, 6, 15      # quadros de 11,6 ms; 9 = 0,1 s
    q = int(limite * SR / passo) + 8
    if limite <= .2: return 0.0
    pad = np.pad(y, (n, n + q * passo))
    idx = n + ini - n // 2 + passo * np.arange(-antes, q)[:, None] + np.arange(n)
    lo, hi = int(np.ceil(banda[0] * n / SR)), min(int(banda[1] * n / SR), n // 2 - 30)
    R = np.abs(np.fft.rfft(pad[idx] * np.hanning(n), axis=1))[:, :int(hi * 1.1) + 32]   # o som como é: decide quando a nota parou
    M = np.median(np.lib.stride_tricks.sliding_window_view(np.pad(R, ((4, 4), (0, 0)), 'edge'), 9, axis=0), axis=-1)   # sem a pancada da bateria: acha a nota
    ref = np.median(M[antes + ref0:antes + ref1], axis=0)
    topo = ref[lo:hi].max()
    if topo < 1e-3 * n / 1024: return 0.0
    picos = [k for k in range(max(lo, 3), hi) if ref[k] > .12 * topo and ref[k] == ref[k-3:k+4].max()
             and ref[k] > 4 * np.median(ref[max(0, k - 25):k + 26])]
    picos = sorted(picos, key=lambda k: -ref[k])[:6]
    if not picos: return 0.0                                   # só pancada ou chiado: nada a segurar
    cobre = np.zeros(len(ref), bool)
    for k in picos: cobre[max(0, k - 2):k + 3] = True
    if (ref[lo:hi][cobre[lo:hi]] ** 2).sum() < .25 * (ref[lo:hi] ** 2).sum(): return 0.0   # a nota mal aparece no som
    forte = np.array([ref[k] for k in picos])
    perto = [max(2, int(round(k * .045))) for k in picos]        # folga para vibrato
    le = lambda j, E=M: np.array([E[j, k - w:k + w + 1].max() for k, w in zip(picos, perto)])
    if le(antes - 6).sum() > .7 * forte.sum(): return 0.0      # já vinha soando: não é uma nota que começa aqui
    def onde(j):   # posição exata do harmônico principal neste quadro (em bins)
        k, w = picos[0], perto[0]
        m = k - w + int(M[j, k - w:k + w + 1].argmax())
        e, c, d = np.log(M[j, m-1:m+2] + 1e-9)
        return m + float(np.clip(.5 * (e - d) / (e - 2 * c + d - 1e-12), -.5, .5))
    ultimo, menor, desvios = 0, None, []
    for j in range(ref0, q):
        a = le(antes + j); r = le(antes + j, R) / forte
        tom = any(a[i] > 2.5 * np.median(M[antes + j, max(0, k - 25):k + 26]) for i, k in enumerate(picos[:2]))
        if tom and r[0] >= .4 and (forte * np.minimum(r, 1)).sum() >= .55 * forte.sum():
            soma = a.sum()
            if menor is not None and soma > 1.5 * menor and soma > 1.1 * forte.sum(): break   # tocou de novo
            menor = soma if menor is None else min(menor, soma)
            desvios.append((j, onde(antes + j)))
            # mudou de nota: a altura, na média de um ciclo de vibrato, saiu mais de 3% da do começo
            if len(desvios) > 24:
                base = np.mean([x for _, x in desvios[:16]])
                if abs(np.mean([x for _, x in desvios[-12:]]) / base - 1) > .032:
                    fora = len(desvios) - 1
                    while fora > 16 and abs(desvios[fora - 1][1] / base - 1) > .025: fora -= 1
                    ultimo = desvios[fora - 1][0]
                    break
            ultimo = j
        elif j - ultimo > 2: break                              # parou de soar
    return float(max(0.0, min(limite, ultimo * passo / SR - .04)))

def ataques_de(y, baixa=80, alta=5000):
    """(segundo, força) de cada nota que começa na faixa de um instrumento."""
    S = espectro_de(y); f = np.fft.rfftfreq(N, 1 / SR)
    L = np.log1p(10 * S[:, (f >= baixa) & (f < alta)])
    ant = np.vstack([L[:1], L[:1], L[:-2]]); viz = ant.copy()   # vizinhas: vibrato e nota esticada não contam
    viz[:, 1:] = np.maximum(viz[:, 1:], ant[:, :-1]); viz[:, :-1] = np.maximum(viz[:, :-1], ant[:, 1:])
    e = np.maximum(0, L - viz).sum(1)
    k = int(SR / HOP * .5) | 1
    e = np.maximum(0, e - np.convolve(e, np.ones(k) / k, "same"))
    e /= np.percentile(e, 98) + 1e-9
    vivo, saida, ult = soando(y, len(S)), [], -9
    for i in range(4, len(S) - 4):
        if e[i] > .18 and vivo[i] and e[i] == e[i-3:i+4].max() and i - ult >= 5:
            saida.append((max(0.0, tempo_fino(y, i)), float(min(1.0, e[i])))); ult = i
    return saida

def sustentadas(y, pontos, batida, dur, ouros, banda=(60, 4000)):
    """(começo, duração) de cada ponto em que uma nota começa e continua soando, longe dos dourados."""
    saida, ult = [], -9.0
    for t in sorted(pontos):
        if t - ult < .05 or t < 1.5 or any(-.25 < t - o < .5 for o in ouros): continue
        ult = t
        limite = min([batida * 4, dur - .4 - t] + [o - t - .25 for o in ouros if o > t])
        if limite < .4: continue
        d = sustentacao(y, t, limite, banda)
        if d >= max(.3, batida * .5): saida.append((float(t), d))
    return saida

def notas_separadas(faixas, batidas, ouros, batida, bpm, dur, seguir, vias, dificuldade, dedoes=False):
    """Botões a partir das faixas separadas. vias=2 (botões): bumbo à esquerda, caixa à direita.
    vias=4 (setas): bumbo, caixa, baixo e voz/melodia, cada um na sua seta.
    dedoes=True (modo 4 faixas): os mesmos quatro, cada um na sua faixa, sem pedir a um dedão o que ele não faz, e com notas de segurar."""
    fps, f = SR / HOP, np.fft.rfftfreq(N, 1 / SR)
    bateria = faixas["drums"].astype(np.float32)
    S = espectro_de(bateria); vivo = soando(bateria, len(S))
    quadro = lambda t: max(0, min(len(S) - 1, int(round(t * fps))))
    bumbos = [(t, v) for t, v in achar_bumbos(bateria, S, f, batidas) if vivo[quadro(t)]]
    trilhas = {0: bumbos}
    if seguir != "bumbo":
        trilhas[1] = [(t, v) for t, v in achar_caixas(bateria, S, f, bumbos) if vivo[quadro(t)]]
        if vias == 4:
            for k, y in ((2, faixas["bass"]), (3, faixas["vocals"] + faixas["other"])):
                y = y.astype(np.float32); Sx = espectro_de(y); ok = soando(y, len(Sx))
                trilhas[k] = [(max(0.0, tempo_fino(y, i)), min(1.0, v)) for i, v in achar_marcantes(Sx, f, fps) if ok[i]]
    ataques = [dict(t=t, v=v, k=k) for k, l in trilhas.items() for t, v in l]
    if len(ataques) < max(4, dur * .15):
        raise SystemExit("Achei poucos toques nas faixas separadas deste trecho: gere sem --separar.")
    for a in ataques:                             # golpes juntos competem no mesmo instante; só um será escolhido
        if a["k"]:
            junto = [b["t"] for b in ataques if b["k"] < a["k"] and abs(b["t"] - a["t"]) < .035]
            if junto: a["t"] = junto[0]

    escolhidos_ouro = []                          # o dourado cai no bumbo ou na caixa mais próximos
    for o in ouros:
        perto = [a["t"] for a in ataques if a["k"] < 2 and abs(a["t"] - o) < .6 * batida]
        escolhidos_ouro.append(min(perto, key=lambda t: abs(t - o)) if perto else float(o))

    nivel = NIVEIS[dificuldade]
    folga = nivel["colados"](batida)              # respiro entre toques da mesma faixa
    teto = nivel["por_segundo"] if dedoes else dict(facil=1.8, normal=3.5, medio=4.5, dificil=6)[dificuldade]
    fixas = dedoes and seguir != "bumbo"          # só bumbo: o faixas.js espalha os toques pelas faixas
    respiro = max(folga * 1.5, batida * .45, .22)
    peso = (1.3, 1.2, 1.0, .9)                    # quando não cabe tudo: bateria primeiro
    escolhidos = []
    for a in sorted(ataques, key=lambda a: (-peso[a["k"]] * a["v"], a["t"], a["k"])):
        t = a["t"]
        if len(escolhidos) >= int(dur * teto): break
        if t < 1.5 or t > dur - .6 or any(abs(t - o) < respiro for o in escolhidos_ouro): continue
        if any(abs(b["t"] - t) < max(folga, FOLGA_GLOBAL[dificuldade]) for b in escolhidos): continue
        if fixas and any(DEDAO_DA_FAIXA[b["k"]] // 2 == DEDAO_DA_FAIXA[a["k"]] // 2 and abs(b["t"] - t) < FOLGA_DEDAO[dificuldade] for b in escolhidos): continue
        escolhidos.append(a)

    if seguir != "bumbo":   # segurar: baixo e voz enquanto a nota continua soando; o resto segue tocando
        mao = lambda k: DEDAO_DA_FAIXA[k] // 2 if dedoes else k % 2 if vias == 2 else SETA_DA_FAIXA[k]
        folga_mao = FOLGA_DEDAO[dificuldade] if dedoes else max(folga, nivel["lado"])
        cands = []
        for k, nome, banda in ((2, ("bass",), (40, 300)), (3, ("vocals", "other"), (100, 4000))):
            y = sum(faixas[n] for n in nome).astype(np.float32)
            pontos = [t for t, _ in ataques_de(y, *banda)]
            cands += [(t, d, k) for t, d in sustentadas(y, pontos, batida, dur, escolhidos_ouro, banda)]
        feitos = []   # (começo, fim)
        for t, d, k in sorted(cands, key=lambda c: -c[1]):
            h = mao(k)
            bumbos_depois = [b["t"] for b in escolhidos if b["k"] == 0 and mao(0) == h and b["t"] > t - folga_mao]
            d = min([d] + [u - t - folga_mao for u in bumbos_depois])   # o bumbo nunca sai
            if d < max(.3, batida * .5) or any(t < fim + PAUSA_HOLD and ini < t + d + PAUSA_HOLD for ini, fim in feitos): continue
            feitos.append((t, t + d))
            # o que cairia no mesmo botão enquanto ele está preso sai
            escolhidos = [b for b in escolhidos if mao(b["k"]) != h or not t - folga_mao < b["t"] < t + d + folga_mao]
            escolhidos.append(dict(t=t, v=1.0, k=k, d=d))

    notas = [dict(t=round(float(o), 3), p=p, d=0, dupla=True) for o in escolhidos_ouro if 1.5 <= o <= dur - .6 for p in (0, 1)]
    for a in escolhidos:
        nota = dict(t=round(float(a["t"]), 3), p=a["k"] % 2, d=round(float(a.get("d", 0)), 3), dupla=False, f=round(float(a["v"]), 3), origem=("bumbo", "caixa", "baixo", "voz e melodia")[a["k"]])
        if dedoes:
            nota.update(g=1, f=round(float(a["v"]), 3), som=("bumbo", "caixa", "baixo", "melodia")[a["k"]])
            if fixas: nota.update(q=DEDAO_DA_FAIXA[a["k"]], p=DEDAO_DA_FAIXA[a["k"]] // 2)
        elif vias == 4: nota["q"] = SETA_DA_FAIXA[a["k"]]
        notas.append(nota)
    notas.sort(key=lambda n: (n["t"], n["p"]))
    if dedoes and not fixas:                      # toques iguais: alterna o lado
        for i, n in enumerate(n for n in notas if not n["dupla"]): n["p"] = i % 2
    contagem = {nome: sum(1 for a in escolhidos if a["k"] == k) for k, nome in enumerate(("bumbo", "caixa", "baixo", "voz e melodia"))}
    contagem = {nome: n for k, (nome, n) in enumerate(contagem.items()) if n or k in trilhas}
    return notas, sorted(o for o in escolhidos_ouro if 1.5 <= o <= dur - .6), contagem

def tipos_de_som(S, f, fps, notas):
    """Que tipo de som nasce em cada nota (bumbo, baixo, caixa, prato ou melodia), pela faixa que mais cresce no ataque.
    É aproximado; serve para o vídeo dar a cada nota a aparência do que está tocando."""
    B = np.stack([np.sqrt((S[:, (f >= a) & (f < b)] ** 2).sum(1)) for a, b in ((30, 110), (110, 300), (300, 2500), (5000, 10000))], 1)
    soltas = [n for n in notas if not n["dupla"] and "som" not in n]
    if not soltas: return notas
    q, D = len(S), []
    for n in soltas:
        i = max(3, min(q - 5, int(np.floor(n["t"] * fps + .5))))
        D.append(np.maximum(0, B[i:i+4].max(0) - np.minimum(B[i-3], B[i-2])))
    D = np.array(D); D = D / (np.percentile(D, 90, axis=0) + 1e-9)
    for n, (g, b, m, a) in zip(soltas, D):
        n["som"] = ("caixa" if m > .4 and a > .4 and max(m, a) >= .8 * g else "bumbo" if g >= .3 and g >= .8 * max(b, m, a)
                    else "prato" if a >= max(b, m) else "baixo" if b >= m else "melodia")
    return notas

def notas_batida(y, S, f, batidas, ouros, batida, dur):
    """--seguir batida: cada botão é um bumbo (grave, esquerda) ou uma caixa/palma (agudo, direita), na grade de
    semicolcheias. Nada é inventado: sem bumbo nem caixa, não há botão."""
    bumbos = achar_bumbos(y, S, f, batidas); caixas = achar_caixas(y, S, f, bumbos)
    bt = np.array(batidas)
    grade = np.concatenate([a + (b - a) * np.arange(4) / 4 for a, b in zip(bt[:-1], bt[1:])])
    perto = lambda t: int(np.argmin(np.abs(grade - t)))
    dif = [t - grade[perto(t)] for t, _ in bumbos]
    desvio = float(np.median([d for d in dif if abs(d) < .06] or [0.0]))   # o quanto o golpe vem antes ou depois da grade
    casas = {}   # (posição na grade, lado) -> força
    for lado, L in enumerate((bumbos, caixas)):
        for t, v in L:
            k = perto(t - desvio)
            if abs(t - desvio - grade[k]) < .04: casas[(k, lado)] = max(v, casas.get((k, lado), 0))
    ev = [(float(grade[k] + desvio), k, lado, v) for (k, lado), v in sorted(casas.items())]
    ev = [e for e in ev if 1.5 <= e[0] <= dur - .6]
    if len(ev) < max(4, dur * .15):
        raise SystemExit("Achei poucos bumbos e caixas neste trecho: use outra opção em --seguir.")
    certos = []
    for o in ouros:   # o dourado cai no golpe mais próximo
        cand = [e[0] for e in ev if abs(e[0] - o) < .6 * batida]
        t = min(cand, key=lambda t: abs(t - o)) if cand else float(o)
        if 1.5 <= t <= dur - .6 and all(abs(t - c) > 1 for c in certos): certos.append(t)
    notas = [dict(t=round(t, 3), p=p, d=0, dupla=True) for t in certos for p in (0, 1)]
    for t, k, lado, v in ev:
        if any(abs(t - c) < .2 for c in certos): continue
        meio, parte = (k // 4 // 2) % 2, k % 4   # qual das duas faixas do lado: muda a cada 2 batidas
        via = meio if lado == 0 else 2 + (0 if parte == 3 else 1 if parte == 2 else meio)
        notas.append(dict(t=round(t, 3), p=lado, d=0, dupla=False, g=float(1 - lado), f=round(float(v), 3), q=via, som=("bumbo", "caixa")[lado]))
    notas.sort(key=lambda n: (n["t"], n["p"]))
    return notas, sorted(certos)

def notas_grito(bateria, voz, batidas, ouros, batida, dur):
    """--seguir grito: um lado só bumbo; o outro segura enquanto a voz grita (nota forte que se sustenta) e toca a
    caixa no resto. Sem --separar a "voz" é a música toda: um solo ou acorde forte e longo também segura."""
    fps, f = SR / HOP, np.fft.rfftfreq(N, 1 / SR)
    notas, certos = notas_batida(bateria, espectro_de(bateria), f, batidas, ouros, batida, dur)
    V = espectro_de(voz)
    forca = np.sqrt((V[:, (f >= 300) & (f < 4000)] ** 2).sum(1))
    vivos = forca[forca > .05 * np.percentile(forca, 95)]
    corte = .95 * np.percentile(vivos, 50) if len(vivos) else 0   # grito: da metade mais forte para cima
    pontos = [t for t, _ in ataques_de(voz, 250, 4000)]
    feitos = []
    for t, d in sorted(sustentadas(voz, pontos, batida, dur, certos, (250, 4000)), key=lambda c: -c[1]):
        trecho = forca[int(t * fps):int((t + d) * fps) + 1]
        if t < 1.5 or not len(trecho) or trecho.mean() < corte: continue
        if any(t < fim + .25 and ini < t + d + .25 for ini, fim in feitos): continue
        feitos.append((t, t + d))
    for t, fim in feitos:
        notas = [n for n in notas if n["dupla"] or n["p"] != 1 or not t - .2 < n["t"] < fim + .2]
        notas.append(dict(t=round(float(t), 3), p=1, d=round(float(fim - t), 3), dupla=False, g=0.0, f=1.0,
                          q=2 + int(t / (batida * 2)) % 2, som="melodia"))
    notas.sort(key=lambda n: (n["t"], n["p"]))
    soltas = [n for n in notas if not n["dupla"]]
    contagem = dict(bumbo=sum(n["p"] == 0 for n in soltas), caixa=sum(n["p"] == 1 and not n["d"] for n in soltas),
                    grito=sum(n["d"] > 0 for n in soltas))
    return notas, certos, contagem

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
    facil=dict(limiar=.19, viz=4, colados=lambda batida: min(max(.28, batida * .5), .42), por_segundo=1.8, lado=.25),
    normal=dict(limiar=.14, viz=3, colados=lambda batida: min(max(.19, batida * .36), .3), por_segundo=2.5, lado=.15),
    medio=dict(limiar=.1, viz=2, colados=lambda batida: min(max(.14, batida * .25), .2), por_segundo=4, lado=.13),
    dificil=dict(limiar=.06, viz=2, colados=lambda batida: min(max(.1, batida * .18), .13), por_segundo=6, lado=.11))

# Barreira final após TODAS as estratégias e inserção dos segurar: ataques
# normais nunca ficam juntos, nem em lados diferentes. Dourados têm prioridade.
FOLGA_GLOBAL = dict(facil=.28, normal=.20, medio=.18, dificil=.16)

NIVEIS_PROGRESSIVOS = ("facil", "normal", "medio")

def terco_progressivo(t, duracao):
    return min(2, max(0, int(3 * t / duracao))) if duracao > 0 else 0

def limpar_toques(notas, ouros, dificuldade, duracao):
    progressivo = dificuldade == "progressivo"
    def folga(t):
        nivel = NIVEIS_PROGRESSIVOS[terco_progressivo(t, duracao)] if progressivo else dificuldade
        return FOLGA_GLOBAL[nivel]
    def distantes(a, b):
        # Na fronteira, respeita também o respiro do nível anterior.
        return abs(a - b) >= max(folga(a), folga(b)) - 1e-9
    ouro = {}
    for n in notas:
        if n["dupla"]:
            ouro[(n["t"], n["p"])] = n
    tempos = sorted(set(round(float(t), 3) for t in ouros) | {t for t, _ in ouro})
    comuns = [n for n in notas if not n["dupla"] and all(distantes(n["t"], t) for t in tempos)]
    # Conserva os ataques mais audíveis e as notas sustentadas em caso de conflito.
    comuns.sort(key=lambda n: (-(min(2, n.get("f", .5)) + (.35 if n.get("d", 0) > 0 else 0)), n["t"], n["p"]))
    escolhidos = []
    for n in comuns:
        if all(distantes(n["t"], m["t"]) for m in escolhidos):
            escolhidos.append(n)
    escolhidos.sort(key=lambda n: (n["t"], n["p"]))
    def limitar(lista, teto):
        if len(lista) <= teto: return lista
        return [lista[int((i + .5) * len(lista) / teto)] for i in range(teto)]
    if progressivo:
        # Um único mapa musical; cada terço tem seu próprio teto de ataques
        # comuns. Desbaste distribuído evita concentrar os toques num só trecho.
        partes = [[] for _ in NIVEIS_PROGRESSIVOS]
        for n in escolhidos: partes[terco_progressivo(n["t"], duracao)].append(n)
        escolhidos = [n for i, nivel in enumerate(NIVEIS_PROGRESSIVOS)
                      for n in limitar(partes[i], int(duracao / 3 * NIVEIS[nivel]["por_segundo"]))]
    elif dificuldade == "facil":
        escolhidos = limitar(escolhidos, int(duracao * 1.8))
    return sorted(list(ouro.values()) + escolhidos, key=lambda n: (n["t"], n["p"])), tempos

def mapa_vocal(voz, mixagem):
    """Envelope da voz isolada a 50 Hz, independente do mapa de botões; equivalente ao navegador."""
    if voz is None or len(voz) == 0 or len(mixagem) == 0:
        return {}
    hop = round(SR * .020)
    n = len(mixagem)
    v = np.zeros(n, dtype=np.float64)
    k = min(n, len(voz))
    v[:k] = voz[:k]
    m = np.asarray(mixagem, dtype=np.float64)
    centros = np.arange(0, n, hop)
    a, b = np.maximum(0, centros-hop), np.minimum(n, centros+hop)
    def rms(z):
        ss = np.concatenate(([0.], np.cumsum(z*z)))
        return np.sqrt(np.maximum(0, (ss[b]-ss[a])/(b-a)))
    vr, mr = rms(v), rms(m)
    ref = max(.008, float(np.percentile(vr, 95)))
    gate = np.maximum(np.maximum(.0015, ref*.055), mr*.08)
    alvo = np.clip((vr-gate)/np.maximum(ref*.7-gate, .002), 0, 1)**.65
    prev, canto = 0., []
    for q in alvo:
        prev += (q-prev)*(.76 if q > prev else .62)
        if q == 0 and prev < .045:
            prev = 0.
        canto.append(round(float(prev), 3))
    return dict(canto=canto, passo_canto=hop/SR)

def analisar(y, dourados=None, bpm_fixo=None, seguir="tudo", dificuldade="normal", faixas=None, vias=2, livres=False, com_segurar=True):
    dificuldade_saida = dificuldade
    # Usa os candidatos do Médio e aplica as três etapas no mapa final,
    # sem reiniciar a análise, a faixa vocal, a batida ou os dourados.
    if dificuldade == "progressivo": dificuldade = "medio"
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

    voz_mapa = mapa_vocal(faixas.get("vocals"), y) if faixas is not None else {}

    def fechar(notas, ouros, **mais):
        notas, ouros = limpar_toques(notas, ouros, dificuldade_saida, dur)
        if "faixas" in mais:
            contagem = {k: 0 for k in mais["faixas"]}
            for n in notas:
                if n["dupla"]: continue
                k = n.get("origem") or ("grito" if seguir == "grito" and n["d"] > 0 else n.get("som"))
                if k in contagem: contagem[k] += 1
            mais["faixas"] = contagem
        passo = int(fps / 10)
        return dict(duracao=len(y)/SR, bpm=round(float(bpm), 1),
                    batidas=batidas_finas(beats, fps),
                    energia=[round(float(v), 3) for v in energia[::passo]],
                    passo_energia=float(passo/fps), notas=notas,
                    dourados=[round(float(o), 3) for o in ouros],
                    tons=[tom_de(y, o) for o in ouros], **voz_mapa, **mais)
    if seguir == "grito":
        bateria, voz = (faixas["drums"], faixas["vocals"]) if faixas is not None else (y, y)
        notas, ouros, contagem = notas_grito(bateria.astype(np.float32), voz.astype(np.float32), batidas_finas(beats, fps), ouros, batida, dur)
        return fechar(notas, ouros, faixas=contagem)
    if faixas is not None and seguir in ("guitarra", "otimizado"):
        from melodia import notas_melodia
        notas, ouros, contagem = notas_melodia(y, faixas, batidas_finas(beats, fps), ouros, batida, dur, seguir, dificuldade, livres, setas=vias == 4 and not livres)
        return fechar(notas, ouros, faixas=contagem)
    if faixas is not None:   # --separar: os botões vêm das faixas separadas
        notas, ouros, contagem = notas_separadas(faixas, batidas_finas(beats, fps), ouros, batida, bpm, dur, seguir, vias, dificuldade, dedoes=livres)
        return fechar(notas, ouros, faixas=contagem)

    if seguir == "batida":
        return fechar(*notas_batida(y, S, f, batidas_finas(beats, fps), ouros, batida, dur))

    # ataques: os instantes em que algum som realmente começa. Todo botão nasce de um deles.
    def achar(env):
        lista = []
        v = nivel["viz"]
        for i in range(max(3, v), q - max(3, v)):
            if env[i] > nivel["limiar"] and env[i] == env[i-v:i+v+1].max() and energia[i] > .06:
                if lista and i - lista[-1]["i"] < v + 1: continue
                lo, hi = max(0, i-2), min(q, i+3)
                lista.append(dict(i=i, t=i/fps, s=float(env[i]), g=float(grave[lo:hi].max()), a=float(agudo[lo:hi].max())))
        return lista
    ataques = achar(total)
    soltos = seguir in ("bumbo", "marcantes")   # modos com detector próprio: cada botão é um bumbo, ou um som que se destaca
    if soltos:
        if seguir == "bumbo":
            achados = [(max(0, min(q - 1, int(round(t * fps)))), t, v) for t, v in achar_bumbos(y, S, f, batidas_finas(beats, fps))]
        else:
            achados = [(i, max(0.0, tempo_fino(y, i)), v) for i, v in achar_marcantes(S, f, fps)]
        ataques = []
        for i, t, v in achados:
            if energia[i] <= .06: continue
            lo, hi = max(0, i-2), min(q, i+3)
            g, a = (1.0, 1.0) if seguir == "bumbo" else (float(grave[lo:hi].max()), float(agudo[lo:hi].max()))
            ataques.append(dict(i=i, t=t, s=min(1.0, v), g=g, a=a, nota=v))
        if len(ataques) < max(4, len(y) / SR * .15):
            raise SystemExit("Achei poucos bumbos neste trecho: use outra opção em --seguir." if seguir == "bumbo"
                             else "Achei poucos sons marcantes neste trecho: use outra opção em --seguir.")
    elif seguir != "tudo":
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
        if soltos:   # o dourado cai no próprio bumbo (ou som marcante) mais próximo
            perto = [c for c in ataques if abs(c["t"] - o) < .6 * batida and not c.get("ouro")]
            if perto:
                min(perto, key=lambda c: abs(c["t"] - o))["ouro"] = True
                continue
        i = no_som(o, total, fps, batida)
        if i is None: continue
        ataques = [c for c in ataques if abs(c["i"] - i) > 4 or c.get("ouro")]
        t = max(0.0, tempo_fino(y, i)) if soltos else i / fps
        ataques.append(dict(i=i, t=t, s=float(total[i]), g=float(grave[i]), a=float(agudo[i]), nota=1.0, ouro=True))
    ataques.sort(key=lambda c: c["i"])
    if not ataques: raise SystemExit("Não achei sons marcados o bastante para criar os botões.")
    if not soltos:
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
    folga, teto = nivel["colados"](batida), nivel["por_segundo"]
    if seguir == "bumbo" and dificuldade != "facil": teto = max(teto, bpm / 60 * 1.15)        # um botão por bumbo, mesmo em música rápida
    if seguir == "marcantes":
        folga = dict(facil=max(.4, batida * .9), normal=max(.3, batida * .7), medio=max(.2, batida * .45), dificil=.15)[dificuldade]
        teto = dict(facil=1.2, normal=1.6, medio=2.4, dificil=3.5)[dificuldade]
    respiro = max(folga * 1.5, batida * .45, .22)
    escolhidos = []
    for k in sorted(range(len(ataques)), key=lambda k: (-ataques[k]["nota"], k)):
        t = ataques[k]["t"]
        if t < 1.5 or t > dur - .6 or k in certos: continue
        if any(abs(t - o) < respiro for o in ouros): continue   # respiro em volta do dourado
        if any(abs(t - ataques[j]["t"]) < folga for j in escolhidos): continue
        escolhidos.append(k)
    escolhidos = escolhidos[:int(dur * teto)]                       # limite para continuar jogável
    todos = sorted(set(escolhidos) | {k for k in certos if 1.5 <= at[k] <= dur - .6})

    # segurar: onde uma nota começa e continua soando (o botão só fica preso enquanto ela dura)
    segura = {}
    if com_segurar and seguir != "bumbo":
        banda = BANDA_SUSTENTA.get(seguir, (60, 4000))
        pontos = [c["t"] for c in ataques] + [t for t, _ in ataques_de(y, max(banda[0], 100), banda[1])]
        feitos = []
        for t, d in sorted(sustentadas(y, pontos, batida, dur, ouros, banda), key=lambda c: -c[1]):
            if any(t < fim + PAUSA_HOLD and ini < t + d + PAUSA_HOLD for ini, fim in feitos): continue
            feitos.append((t, t + d))
            perto = [k for k in todos if k not in certos and abs(ataques[k]["t"] - t) < .06]
            if perto:   # já havia botão ali: ele vira o de segurar, terminando no mesmo instante
                k = min(perto, key=lambda k: abs(ataques[k]["t"] - t))
                segura[k] = round(float(t + d - ataques[k]["t"]), 3)
                continue
            i = min(q - 1, int(t * fps))
            todos = [k for k in todos if k in certos or abs(ataques[k]["t"] - t) >= folga]
            ataques.append(dict(i=i, t=t, s=float(total[i]), g=float(grave[i]), a=float(agudo[i]), nota=1.0))
            segura[len(ataques) - 1] = round(float(d), 3)
            todos.append(len(ataques) - 1)
        todos.sort(key=lambda k: ataques[k]["t"])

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
        if seguir == "bumbo": tipo = ("alternado", "pares", "alternado", "espelho")[n_frase % 4]   # todos iguais: só o desenho
        if seguir in ("bateria", "baixo", "guitarra") and .35 <= sum(ataques[k]["g"] > ataques[k]["a"] for k in ks) / len(ks) <= .65:
            for k in ks: lados[k] = 0 if ataques[k]["g"] > ataques[k]["a"] else 1   # o instrumento já separa os lados
        elif tipo == "som":
            graves = sorted(ks, key=lambda k: (-ataques[k]["g"] / (ataques[k]["a"] + .05), k))[:(len(ks) + n_frase // 2 % 2) // 2]
            for k in ks: lados[k] = 0 if k in graves else 1
        else:
            vira = n_frase // 3 % 2
            for i, k in enumerate(ks): lados[k] = DESENHOS[tipo][i % len(DESENHOS[tipo])] ^ vira

    notas, livre, lado, rep = [], [0, 0], 0, 0
    for n, k in enumerate(todos):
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
        if t < livre[lado]:
            lado = 1 - lado
            if t < livre[lado]: continue
        hold = segura.get(k, 0)   # o outro lado segue tocando
        nota = dict(t=round(float(t), 3), p=lado, d=hold, dupla=False, f=round(float(c["s"]), 3))
        if livres: nota.update(g=round(float(c["g"] / (c["a"] + .05)), 3), f=round(float(c["s"]), 3))
        notas.append(nota)
        livre[lado] = t + hold + nivel["lado"]

    if livres:
        if seguir == "bumbo":
            for n in notas:
                if not n["dupla"]: n["som"] = "bumbo"
        tipos_de_som(S, f, fps, notas)
    return fechar(notas, ouros)

CTA_DUR = 3.5   # o mesmo do popup.js

def reservar_cta(mapa, idioma):
    """A chamada final só entra com a tela sem botão: tira os toques do fim e encurta o "segurar" que passaria por baixo."""
    dur = mapa["duracao"]
    if idioma == "nao" or dur < 10: return mapa
    fim = dur - CTA_DUR - .3
    mapa["notas"] = [n for n in mapa["notas"] if n["t"] <= fim]
    for n in mapa["notas"]:
        if n["d"] and n["t"] + n["d"] > fim: n["d"] = round(fim - n["t"], 3) if fim - n["t"] >= .3 else 0
    fica = [o <= fim for o in mapa["dourados"]]
    for k in ("dourados", "tons"):
        if k in mapa: mapa[k] = [v for v, ok in zip(mapa[k], fica) if ok]
    return mapa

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
