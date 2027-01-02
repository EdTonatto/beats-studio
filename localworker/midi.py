"""Transforma música escrita em áudio 8-bit ou 16-bit, com o mesmo midi.js e arranjo.js da página. Não usa IA.

    python midi.py musica.mid                      # cria os MP3 em 8-bit e 16-bit e mostra as melodias que achou
    python midi.py musica.mid --melodia 3          # usa outra parte como melodia
    python midi.py partitura.json --saida pasta    # partitura em texto (formato no PADRAO.md): cria os MP3 e o .mid

O gerar.py também aceita .mid e .json no lugar do MP3 (--midi-som 8bit|16bit).
"""
import argparse, base64, json, os, subprocess
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESCRITAS = (".mid", ".midi", ".kar", ".rmi", ".json")

def eh_escrita(caminho):
    return os.path.splitext(caminho)[1].lower() in ESCRITAS

def sintetizar(caminho, estilos=("8bit",), melodia=None, levada=True):
    """Devolve ({estilo: (n, 2) em 48 kHz}, resumo, bytes do .mid quando a entrada é uma partitura)."""
    from playwright.sync_api import sync_playwright
    from gerar import abrir
    with open(caminho, "rb") as f: dados = f.read()
    texto = caminho.lower().endswith(".json")
    with sync_playwright() as p:
        br = abrir(p)
        try:
            pg = br.new_page(); pg.set_content("<p>")
            for nome in ("midi.js", "arranjo.js"):
                with open(os.path.join(RAIZ, nome), encoding="utf-8") as f: pg.add_script_tag(content=f.read())
            r = pg.evaluate("""([s, texto, melodia, levada]) => { try {
                const u = Uint8Array.from(atob(s), c => c.charCodeAt(0));
                window.b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
                window.C = texto ? comporPartitura(JSON.parse(new TextDecoder().decode(u))) : montarPartitura(lerMidi(u), { melodia, levada });
                return { bpm: C.bpm, dur: C.dur, constante: C.constante, melodias: C.melodias || [], escolhida: C.escolhida ?? null, semBateria: !!C.semBateria, notas: C.partitura.melodia.length, mid: texto ? b64(escreverMidi(C)) : null };
              } catch (e) { return { erro: e.message }; } }""", [base64.b64encode(dados).decode(), texto, melodia, levada])
            if r.get("erro"): raise SystemExit(r["erro"])
            sons = {}
            for e in estilos:
                pg.evaluate("e => { window.R = arranjarChip({}, { bpm: C.bpm, batidas: C.batidas, partitura: structuredClone(C.partitura) }, C.dur, e); }", e)
                sons[e] = np.stack([np.frombuffer(base64.b64decode(pg.evaluate("k => b64(R[k])", k)), np.float32) for k in ("esq", "dir")], 1)
        finally: br.close()
    mid = r.pop("mid")
    return sons, r, base64.b64decode(mid) if mid else None

def gravar(x, destino):
    extra = ["-b:a", "256k"] if destino.endswith(".mp3") else []
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", "48000", "-ac", "2", "-i", "-", *extra, destino], input=x.astype(np.float32).tobytes(), check=True)
    return destino

def para_audio(o):
    """Usado pelo gerar.py: cria o WAV na pasta de saída e devolve o caminho e o BPM."""
    sons, r, _ = sintetizar(o.musica, (o.midi_som,), o.midi_melodia, not o.sem_levada)
    nome = os.path.splitext(os.path.basename(o.musica))[0]
    print(f"{o.midi_som.replace('bit', '-bit')} a partir das notas escritas: {r['notas']} notas de melodia, {r['bpm']:.1f} BPM, {r['dur']:.1f} s", flush=True)
    for m in r["melodias"]: print(f"  melodia {m['i']}: {m['nome']}{'  <- usada' if m['i'] == r['escolhida'] else ''}", flush=True)
    return gravar(sons[o.midi_som], os.path.join(o.saida, f"{nome}-{o.midi_som}.wav")), (r["bpm"] if r["constante"] and 60 <= r["bpm"] <= 180 else None)

if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("arquivo"); a.add_argument("--saida", default="saida"); a.add_argument("--melodia", type=int); a.add_argument("--sem-levada", action="store_true", help="não acrescenta bateria quando o MIDI não tem")
    o = a.parse_args(); os.makedirs(o.saida, exist_ok=True)
    if not eh_escrita(o.arquivo): raise SystemExit("Mande um .mid ou uma partitura .json.")
    sons, r, mid = sintetizar(o.arquivo, ("8bit", "16bit"), o.melodia, not o.sem_levada); nome = os.path.join(o.saida, os.path.splitext(os.path.basename(o.arquivo))[0])
    print(json.dumps(r, ensure_ascii=False, indent=1))
    for e, x in sons.items(): print(gravar(x, f"{nome}-{e}.mp3"))
    if mid:
        with open(nome + ".mid", "wb") as f: f.write(mid)
        print(nome + ".mid")
