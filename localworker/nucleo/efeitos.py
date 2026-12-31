"""Efeito sonoro do acerto dourado (mesmas contas do efeitos.js): sopro que sobe, pancada grave e acorde de sinos afinado na música."""
import subprocess
import numpy as np

TAU, ANTES, DEPOIS, TAXA = 2 * np.pi, .4, 1.8, 48000

def sorteio(s, n):
    r = np.empty(n)
    for i in range(n):
        s = (s * 1664525 + 1013904223) & 0xffffffff; r[i] = s / 4294967296 * 2 - 1
    return r, s

def efeito(tom, taxa=TAXA):
    n, z = round((ANTES + DEPOIS) * taxa), round(ANTES * taxa); E = np.zeros((n, 2)); s = 12345 + tom
    def soma(t0, dur, pan, f):
        a, m = z + round(t0 * taxa), round(dur * taxa); m = min(m, n - a)
        E[a:a+m] += f(np.arange(m) / taxa)[:, None] * [np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)]
    r, s = sorteio(s, round(ANTES * taxa)); soma(-ANTES, ANTES, 0, lambda t: .13 * np.diff(r, prepend=0) * (t / ANTES) ** 3)      # sopro
    soma(0, .45, 0, lambda t: .75 * np.sin(TAU * (46 * t + 74 * (1 - np.exp(-t * 22)) / 22)) * np.exp(-t * 8) * np.minimum(1, t * 400))   # pancada
    r, s = sorteio(s, round(.5 * taxa)); soma(0, .5, 0, lambda t: .16 * np.diff(r, prepend=0) * np.exp(-t * 11))                    # prato
    base = 72 + (tom - 12 if tom > 6 else tom)
    def sino(t0, m, g, pan, cai):
        f = 440 * 2 ** ((m - 69) / 12)
        soma(t0, DEPOIS - t0, pan, lambda t: g * np.minimum(1, t * 500) * (np.sin(TAU * f * t) * np.exp(-t * cai) + .45 * np.sin(TAU * 2 * f * t) * np.exp(-t * cai * 1.5)
            + .28 * np.sin(TAU * 2.76 * f * t) * np.exp(-t * cai * 3) + .12 * np.sin(TAU * 5.4 * f * t) * np.exp(-t * cai * 6)))
    for t0, m, g, p in ((0, 0, .3, 0), (0, 7, .22, -.3), (.06, 12, .28, .3), (.12, 19, .24, -.4), (.18, 24, .26, .4)): sino(t0, base + m, g, p, 3.4)
    for k in range(9): sino(.3 + k * .085, base + (24, 31, 36)[k % 3], .05 * (1 - k / 11), .8 if k % 2 else -.8, 9)                 # brilhos
    for d, g in ((.053, .22), (.089, .17), (.137, .12)):
        a = round(d * taxa); seco = E.copy(); E[a+z:, 0] += g * seco[z:n-a, 1]; E[a+z:, 1] += g * seco[z:n-a, 0]
    fim = round(.25 * taxa); E[n-fim:] *= (np.arange(fim)[::-1] / fim)[:, None]
    return E / np.abs(E).max()

def som_dourado(x, tempos, tons, taxa=TAXA):
    """Soma o efeito em cada dourado. A música abaixa um pouco no acerto e volta em meio segundo."""
    x = x.astype(np.float64); n = len(x)
    for k, t in enumerate(tempos):
        z, e = round(t * taxa), efeito(tons[k] if k < len(tons) else 9, taxa); a = z - round(ANTES * taxa)
        rms = np.sqrt(np.mean(x[z:z+taxa] ** 2)) if z < n else 0
        volume = .8 if rms < .003 else min(.85, max(.3, 4.2 * rms))                    # acompanha o volume da música
        i = np.arange(max(0, z - round(.03 * taxa)), min(n, z + round(.7 * taxa))); u = (i - z) / taxa
        x[i] *= (1 - .42 * np.where(u < 0, 1 + u / .03, np.where(u < .16, 1, (1 - (u - .16) / .54) ** 2)))[:, None]
        i0, i1 = max(0, a), min(n, a + len(e)); x[i0:i1] += volume * e[i0-a:i1-a]
        v = np.abs(x[i0:i1]); x[i0:i1] = np.where(v > .8, np.sign(x[i0:i1]) * (.8 + .19 * np.tanh((v - .8) / .19)), x[i0:i1])     # sem estourar
    return x.astype(np.float32)

def preparar_som(o, dur, mapa, tempos, picos):
    """Entrada, bytes e aviso do som do vídeo, conforme --som e --efeito. Usado pelos modos botões e setas."""
    if o.som == "picos":
        return ["-f", "f32le", "-ar", str(TAXA), "-ac", "1", "-i", "-"], picos(tempos, dur).tobytes()
    if o.som == "efeitos":
        x = np.zeros((round(dur * TAXA), 2), np.float32)
    else:
        filtro = ["-af", f"afade=t=in:d=0.15,afade=t=out:st={max(0, dur - 1.5)}:d=1.5"] if o.duracao else []
        x = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-ss", str(o.inicio), "-t", str(dur), "-i", o.musica, *filtro,
            "-ac", "2", "-ar", str(TAXA), "-f", "f32le", "-"]), np.float32).reshape(-1, 2)
    if o.som == "efeitos" or o.efeito == "dourado":
        x = som_dourado(x, tempos, mapa.get("tons", []))
    return ["-f", "f32le", "-ar", str(TAXA), "-ac", "2", "-i", "-"], x.tobytes()
