"""Modos sobre as faixas do htdemucs_6s (botoes e faixas).

(Lados descritos com os graves à esquerda; com --graves direita, o padrão, o motor espelha tudo ao desenhar.)
otimizado: a mão esquerda segue os graves (bumbo; o baixo preenche) e a direita segue quem se destaca a cada 2
           compassos (guitarra, voz ou teclado), ou a caixa quando ninguém se destaca.
guitarra:  só a guitarra, nas duas mãos: a nota mais aguda vai mais para a direita.
Nas setas, cada som tem a sua: bumbo para baixo, caixa para cima, baixo para a esquerda e quem se destaca para a
direita (na guitarra, as quatro setas vão da nota mais grave à mais aguda).
Em todos, a nota que continua soando vira nota de segurar."""
import numpy as np
from analisar import SR, HOP, N, NIVEIS, FOLGA_DEDAO, espectro_de, soando, sustentacao, tempo_fino, achar_bumbos, achar_caixas, BANDA_SUSTENTA, PAUSA_HOLD, ataques_de

FPS = SR / HOP
FRENTE = ("guitarra", "voz", "teclado")              # quem pode puxar a mão direita
BONUS = dict(guitarra=1.15, voz=1.05, teclado=.9)    # no empate, o que costuma chamar mais o ouvido
PESO = dict(bumbo=1.3, guitarra=1.25, voz=1.25, teclado=1.2, caixa=1.0, baixo=.9)   # quem fica quando não cabe tudo
TETO_LADO = dict(normal=1.7, medio=2.5, dificil=3.5)  # modo otimizado: toques por segundo em cada mão

def altura(y, t, ate):
    """Nota (número MIDI) que soa logo depois do ataque em t: soma dos harmônicos, de mi grave a mi agudo."""
    i = int((t + .012) * SR); w = y[i:i + min(2048, max(1024, int((ate - t - .012) * SR)))]
    if len(w) < 512: return 60.0
    M = np.abs(np.fft.rfft(w * np.hanning(len(w)), 8192))
    midi = np.arange(40, 88.5, .5)
    onde = np.outer(440 * 2 ** ((midi - 69) / 12), np.arange(1, 6)) * 8192 / SR
    soma = (np.interp(onde, np.arange(len(M)), M) * .8 ** np.arange(5)).sum(1)
    return float(midi[soma.argmax()])

def volume(y, como_ouvido=True):
    """Energia por quadro; como_ouvido pesa as frequências como o ouvido sente (curva A, que quase apaga o grave)."""
    S = espectro_de(y)
    if como_ouvido:
        f2 = np.fft.rfftfreq(N, 1 / SR) ** 2
        S = S * (12194**2 * f2**2 / ((f2 + 20.6**2) * np.sqrt((f2 + 107.7**2) * (f2 + 737.9**2)) * (f2 + 12194**2)))
    return (S ** 2).sum(1)

def vias_por_altura(notas, baixa, alta, quantas):
    """Posição (0 a quantas-1) de cada nota de uma frase: a mais aguda vai mais para a direita."""
    u = sorted({round(m) for m in notas})
    if len(u) >= quantas: return [u.index(round(m)) * quantas // len(u) for m in notas]
    onde = min(1.0, max(0.0, (float(np.median(u)) - baixa) / max(1.0, alta - baixa)))
    base = int(round((quantas - len(u)) * onde))
    return [base + u.index(round(m)) for m in notas]

def notas_melodia(y, faixas, batidas, ouros, batida, dur, seguir, dificuldade, dedoes, setas=False):
    if "guitar" not in faixas: raise SystemExit("Faltou a faixa de guitarra: separe de novo com o modelo htdemucs_6s.")
    otimizado = seguir == "otimizado"
    sons = {"bateria": faixas["drums"], "baixo": faixas["bass"], "guitarra": faixas["guitar"],
            "voz": faixas["vocals"], "teclado": faixas["piano"] + faixas["other"]}
    sons = {k: v.astype(np.float32) for k, v in sons.items()}
    frente = FRENTE if otimizado else ("guitarra",)

    # quanto do que se ouve entre os quadros a e b é o instrumento k (0 a 1)
    vol = {k: volume(sons[k]) for k in FRENTE}; tudo = volume(y)
    vol["baixo"] = volume(sons["baixo"], False); cheio = volume(y, False)
    def parte_de(k, a, b):
        return float(np.sqrt(vol[k][a:b].sum() / ((cheio if k == "baixo" else tudo)[a:b].sum() + 1e-9)))
    def presente(k, t):   # a faixa separada sempre tem um resto das outras: nota fraca demais é vazamento
        i = int(t * FPS)
        return parte_de(k, i, i + 8) > .22

    toques = {k: [x for x in ataques_de(sons[k]) if presente(k, x[0])] for k in frente}
    if otimizado:
        d = sons["bateria"]; S = espectro_de(d); f = np.fft.rfftfreq(N, 1 / SR); vivo = soando(d, len(S))
        ok = lambda t: vivo[max(0, min(len(S) - 1, int(round(t * FPS))))]
        bumbos = [(t, v) for t, v in achar_bumbos(d, S, f, batidas) if ok(t)]
        toques["bumbo"] = bumbos
        toques["caixa"] = [(t, v) for t, v in achar_caixas(d, S, f, bumbos) if ok(t)]
        toques["baixo"] = [x for x in ataques_de(sons["baixo"], 40, 1500) if presente("baixo", x[0])]

    # frases de 2 compassos
    cortes = [0.0] + [t for t in batidas[8::8] if 1 < t < dur - 1] + [dur]
    frases = list(zip(cortes[:-1], cortes[1:]))
    dentro = lambda k, a, b: [x for x in toques[k] if a <= x[0] < b]
    quem = ["guitarra"] * len(frases)
    if otimizado:
        quem = []
        for a, b in frases:
            v = {k: parte_de(k, int(a * FPS), int(b * FPS) + 1) for k in FRENTE}
            n = {k: len(dentro(k, a, b)) for k in FRENTE}
            # puxa a música quem toma boa parte do que se ouve e tem notas (poucas bastam se estiver bem na frente)
            cabe = [k for k in FRENTE if v[k] >= .4 and n[k] >= (2 if v[k] >= .75 else 4)]
            quem.append(max(cabe, key=lambda k: v[k] * BONUS[k]) if cabe else "caixa")
        for i in range(1, len(quem) - 1):   # uma frase solta no meio de outras iguais não troca (solo de guitarra pode)
            if quem[i-1] == quem[i+1] != quem[i] != "guitarra" and dentro(quem[i-1], *frases[i]): quem[i] = quem[i-1]
        partes = []
        for (a, b), k in zip(frases, quem):
            if partes and partes[-1][2] == k: partes[-1][1] = b
            else: partes.append([a, b, k])
        print("mão direita em cada parte:", ", ".join(f"{a:.0f}-{b:.0f} s {k}" for a, b, k in partes), flush=True)

    # eventos: [tempo, força, faixa 0 a 3, instrumento]
    alturas = {}
    for k in frente:
        t = [x for x, _ in toques[k]]
        alturas[k] = {x: altura(sons[k], x, t[i+1] if i + 1 < len(t) else dur) for i, x in enumerate(t)}
    lado_alterna = lambda t: int(np.searchsorted(batidas, t + .03)) // 2 % 2   # troca de faixa a cada 2 batidas
    eventos = []
    mao_de = (lambda q: q) if setas else (lambda q: q // 2)   # nas setas cada uma é independente
    for (a, b), k in zip(frases, quem):
        if otimizado:
            eventos += [[t, v, 1 if setas else 0, "bumbo"] for t, v in dentro("bumbo", a, b)]
            eventos += [[t, v, 0 if setas else 1, "baixo"] for t, v in dentro("baixo", a, b)]
            eventos += [[t, v, 2 if setas else 2 + lado_alterna(t), "caixa"] for t, v in dentro("caixa", a, b)]
            if k == "caixa": continue
        L = dentro(k, a, b)
        if not L: continue
        todas = list(alturas[k].values())
        if setas and otimizado: eventos += [[t, v, 3, k] for t, v in L]
        else:
            vias = vias_por_altura([alturas[k][t] for t, _ in L], np.percentile(todas, 10), np.percentile(todas, 90), 2 if otimizado else 4)
            eventos += [[t, v, q + (2 if otimizado else 0), k] for (t, v), q in zip(L, vias)]

    bt = np.array(batidas)
    peso = lambda e: PESO[e[3]] * (.5 + e[1]) * (1.25 if np.abs(bt - e[0]).min() < .06 else 1)
    eventos.sort(key=lambda e: (-peso(e), e[0]))
    if setas and otimizado:   # a seta do baixo é só dele: sem reserva, bumbo e caixa enchem o limite antes
        reserva = [e for e in eventos if e[3] == "baixo"][:int(dur * .3)]
        eventos = reserva + [e for e in eventos if not any(e is x for x in reserva)]
    firmes = []
    for e in eventos:     # golpes quase juntos viram um toque só, no instante do mais forte
        junto = [t for t in firmes if abs(t - e[0]) < .035]
        if junto: e[0] = junto[0]
        else: firmes.append(e[0])

    certos = []   # o dourado cai no toque mais próximo
    for o in ouros:
        perto = [t for t in firmes if abs(t - o) < .6 * batida]
        t = min(perto, key=lambda t: abs(t - o)) if perto else float(o)
        if 1.5 <= t <= dur - .6: certos.append(t)

    nivel = NIVEIS[dificuldade]
    folga = nivel["colados"](batida)
    mao = max(folga, FOLGA_DEDAO[dificuldade] if dedoes else nivel["lado"])
    respiro = max(folga * 1.5, batida * .45, .22)
    teto = dur * (TETO_LADO[dificuldade] if otimizado else nivel["por_segundo"])
    if setas: teto = dur * dict(normal=3.5, medio=4.5, dificil=6)[dificuldade]   # o mesmo do --separar nas setas
    conta = [0, 0]; deitados = []; escolhidos = []
    for e in eventos:
        t, q = e[0], e[2]; h = mao_de(q); c = h if otimizado and not setas else 0
        if conta[c] >= int(teto): continue
        if t < 1.5 or t > dur - .6 or any(abs(t - o) < respiro for o in certos): continue
        if any(.001 <= abs(t - x[0]) < (.11 if mao_de(x[2]) != h else mao) for x in escolhidos): continue
        if not otimizado and any(abs(t - x[0]) < folga for x in escolhidos): continue
        if setas and sum(abs(t - x[0]) < .001 for x in escolhidos) >= 2: continue   # no máximo duas setas juntas
        juntos = [x for x in escolhidos if mao_de(x[2]) == h and abs(t - x[0]) < .001]
        if juntos:   # as duas do mesmo lado juntas (dedão deitado): só nas 4 faixas, fora do normal e de vez em quando
            if setas or not dedoes or dificuldade == "normal" or len(juntos) > 1 or juntos[0][2] == q: continue
            if any(abs(t - u) < max(1, batida * 2) for u in deitados): continue
            deitados.append(t)
        escolhidos.append(e); conta[c] += 1
    escolhidos.sort(key=lambda e: (e[0], e[2]))
    if len(escolhidos) < max(4, dur * .15):
        raise SystemExit("Achei poucos toques neste trecho: tente --seguir otimizado, outro trecho ou gere sem --separar.")

    # segurar: a nota continua soando. Nunca tira um bumbo; a caixa que cair dentro de um solo ou canto segurado sai
    segura, ult, fora = {}, [-9.0] * 4, set()
    for i, e in enumerate(escolhidos):
        t, q, k = e[0], e[2], e[3]; h = mao_de(q)
        if k in ("bumbo", "caixa") or i in fora or t - ult[h] < PAUSA_HOLD: continue
        if any(x is not e and mao_de(x[2]) == h and abs(x[0] - t) < .001 for x in escolhidos): continue
        proximos = [u for u, _ in toques[k] if u > t + .12]
        depois = [x[0] for x in escolhidos[i+1:] if mao_de(x[2]) == h and x[3] != "caixa"]
        limite = min([batida * 4, dur - .4 - t] + [u - t - .08 for u in proximos[:1]] + [u - t - mao for u in depois[:1]]
                     + [c - t - .25 for c in certos if c > t])
        d = sustentacao(sons[k], t, limite, BANDA_SUSTENTA.get(k, (60, 4000))) if limite > 0 else 0.0
        if d < max(.4, batida * .75): continue
        segura[i], ult[h] = d, t + d
        fora |= {j for j, x in enumerate(escolhidos) if mao_de(x[2]) == h and t < x[0] < t + d + mao}

    notas = [dict(t=round(float(t), 3), p=p, d=0, dupla=True) for t in certos for p in (0, 1)]
    contagem = {}
    for i, (t, v, q, k) in enumerate(escolhidos):
        if i in fora: continue
        nota = dict(t=round(float(t), 3), p=q // 2, d=round(float(segura.get(i, 0.0)), 3), dupla=False)
        if dedoes: nota.update(g=1, f=round(float(v), 3), q=int(q), som=dict(voz="voz", guitarra="guitarra", teclado="teclado", piano="teclado", bumbo="bumbo", caixa="caixa", baixo="baixo").get(k, "melodia"))
        elif setas: nota["q"] = int(q)
        notas.append(nota)
        contagem[k] = contagem.get(k, 0) + 1
    notas.sort(key=lambda n: (n["t"], n["p"]))
    if not otimizado:
        mudo = sum(b - a for a, b in frases if not dentro("guitarra", a, b))
        if mudo > dur * .2: print(f"aviso: a guitarra fica calada em cerca de {mudo:.0f} s deste trecho (sem toques ali)", flush=True)
    return notas, sorted(certos), contagem
