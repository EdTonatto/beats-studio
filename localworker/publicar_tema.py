"""Publica um tema no repositório: na página (temas/) e na versão Python (localworker/temas/).

    python localworker/publicar_tema.py caminho/NOME.js "Nome na lista (gênero)"

O tema precisa seguir o padrão cheio (veja PADRAO.md). Para publicar mesmo assim: --incompleto no fim.
"""
import json, re, shutil, sys
from pathlib import Path

raiz = Path(__file__).resolve().parent.parent
incompleto = "--incompleto" in sys.argv
if incompleto:
    sys.argv.remove("--incompleto")
if len(sys.argv) != 3:
    sys.exit(__doc__)
origem, rotulo = Path(sys.argv[1]).resolve(), sys.argv[2]
nome = origem.stem
if not re.fullmatch(r"[a-z][a-z0-9_-]*", nome) or nome in ("auto", "comum", "mundos"):
    sys.exit(f"Nome de tema inválido: {nome} (use letras minúsculas, números e _)")
codigo = origem.read_text(encoding="utf-8")
if re.search(rf"TEMAS_ANEIS\.{nome}\s*=", codigo):     # tema do modo anéis: uma cópia só, usada pela página e pelo Python
    pastas = [raiz / "temas-aneis"]
elif re.search(rf"TEMAS_SETAS\.{nome}\s*=", codigo):   # tema do modo setas (dança): também uma cópia só
    pastas = [raiz / "temas-setas"]
elif re.search(rf"TEMAS_FAIXAS\.{nome}\s*=", codigo):    # tema do modo 4 faixas (dois dedões): uma cópia só
    pastas = [raiz / "temas-faixas"]
elif re.search(rf"MUNDOS_FINGER(\.{nome}|\[['\"]{nome}['\"]\])\s*=", codigo):   # tema do modo finger (dedos): uma cópia só
    pastas = [raiz / "temas-finger"]
elif re.search(rf"TEMAS\.{nome}\s*=", codigo):
    pastas = [raiz / "temas", raiz / "localworker" / "temas"]
else:
    sys.exit(f"O arquivo precisa definir TEMAS.{nome}=..., TEMAS_ANEIS.{nome}=... TEMAS_SETAS.{nome}=..., TEMAS_FAIXAS.{nome}=... ou MUNDOS_FINGER.{nome}=...")
# padrão cheio: cada modo tem as peças que deixam o vídeo preenchido e variado
sem_comentario = re.sub(r"//[^\n]*|/\*.*?\*/", "", codigo, flags=re.S)
tem = lambda k: re.search(rf"\b{k}\s*[:(=,}}]", sem_comentario)
if "TEMAS_FAIXAS" in codigo:
    falta = [k for k in ("atos", "elenco", "marcos", "portal", "voadores", "horizonte", "mao", "borda", "notas", "pintaPista", "pintaChao", "pintaCeu") if not tem(k)]
    if not falta:   # abre o tema de verdade e conta as peças, os botões por som e as superfícies com textura
        sys.path.insert(0, str(raiz / "localworker"))
        try:
            from faixas import conferir
            falta = conferir(nome, codigo)
        except ImportError:
            print("Aviso: sem o Playwright instalado, conferi só os nomes das peças.")
elif "MUNDOS_FINGER" in codigo:
    falta = [f"reagir ao som com {k}" for k in ("s.bat", "s.grave", "s.boca") if k not in sem_comentario and not (k == "s.boca" and ".est(" in sem_comentario)]
    if "Math.random" in sem_comentario: falta.append("trocar Math.random por h2()")
    sys.path.insert(0, str(raiz / "localworker"))
    try:
        from finger import conferir
        falta += conferir(nome, codigo)
    except ImportError:
        print("Aviso: sem o Playwright instalado, não abri o tema para conferir.")
elif "TEMAS_ANEIS" in codigo:
    falta = [k for k in ("cenario", "moldura") if not tem(k)]
elif "TEMAS_SETAS" in codigo:
    falta = [] if tem("cheio") or tem("cena3d") or tem("cenario") else ["cheio (preset), cena3d (3D) ou cenario (2D)"]
    if "presetSetas" in codigo and not tem("cheio"): falta = ["cheio"]
else:
    # tema vivo: protagonista no horizonte e pelo menos três mundos, cada um com a sua força
    falta = [k for k in ("mundos", "protagonista", "plateia", "marcos", "voadores", "apertador", "versos") if not tem(k)]   # música sem letra: versos:[]
    forcas = len(set(re.findall(r"\bforca\s*:\s*([\d.]+)", sem_comentario)))
    if forcas < 3: falta.append(f"três mundos com forca diferente (achei {forcas})")
if falta and not incompleto:
    sys.exit(f"O tema {nome} ainda não segue o padrão cheio. Falta: {', '.join(falta)}. Veja PADRAO.md.")
for destino in (p / origem.name for p in pastas):
    if origem != destino:
        shutil.copyfile(origem, destino)
lista = pastas[0] / "lista.json"
temas = [t for t in json.loads(lista.read_text(encoding="utf-8")) if t["id"] != nome]
temas.append({"id": nome, "nome": rotulo})
lista.write_text("[\n" + ",\n".join("  " + json.dumps(t, ensure_ascii=False) for t in temas) + "\n]\n", encoding="utf-8")
print(f"Tema {nome} pronto para commit.")
