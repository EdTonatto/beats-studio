"""Publica um tema no repositório: na página (temas/) e na versão Python (localworker/temas/).

    python localworker/publicar_tema.py caminho/NOME.js "Nome na lista (gênero)"
"""
import json, re, shutil, sys
from pathlib import Path

raiz = Path(__file__).resolve().parent.parent
if len(sys.argv) != 3:
    sys.exit(__doc__)
origem, rotulo = Path(sys.argv[1]).resolve(), sys.argv[2]
nome = origem.stem
if not re.fullmatch(r"[a-z][a-z0-9_]*", nome) or nome in ("auto", "comum"):
    sys.exit(f"Nome de tema inválido: {nome} (use letras minúsculas, números e _)")
if not re.search(rf"TEMAS\.{nome}\s*=", origem.read_text(encoding="utf-8")):
    sys.exit(f"O arquivo precisa definir TEMAS.{nome}=...")
for destino in (raiz / "temas" / origem.name, raiz / "localworker" / "temas" / origem.name):
    if origem != destino:
        shutil.copyfile(origem, destino)
lista = raiz / "temas" / "lista.json"
temas = [t for t in json.loads(lista.read_text(encoding="utf-8")) if t["id"] != nome]
temas.append({"id": nome, "nome": rotulo})
lista.write_text("[\n" + ",\n".join("  " + json.dumps(t, ensure_ascii=False) for t in temas) + "\n]\n", encoding="utf-8")
print(f"Tema {nome} pronto para commit.")
