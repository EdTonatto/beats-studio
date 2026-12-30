# Beats Studio (TnTT Beats)

Gerador de vídeos verticais de ritmo, com dois botões, a partir de uma música.

| Onde | O que é |
|---|---|
| raiz | Página web (GitHub Pages): tudo roda no navegador |
| `localworker/` | Versão em Python, que renderiza no seu computador (veja o `LEIAME.md` de lá) |

## Publicar a página
Settings > Pages > "Deploy from a branch", branch `main`, pasta `/ (root)`.

## Testar no computador
    python -m http.server 8000

Abra http://localhost:8000 no Chrome ou Edge.

## Modo anéis
Bola presa em 5000 anéis: a música fica abafada e abre quando as frestas se alinham, nas partes mais marcantes.
Na página: seção **2. VISUAL**, Modo "Anéis". No Python:

    python localworker/gerar.py musica.mp3 --modo aneis --tema poker --trecho auto --semente 7

O motor é o `aneis.js` (um só, para a página e o Python) e cada visual é um arquivo em `temas-aneis/`.
O som vai dentro do vídeo, porque o efeito se perde se a música for trocada pela do Instagram.

## Capa (thumbnail)
Na página, depois de montar a prévia: seção **4. CAPA** e botão **GERAR CAPA**. No Python:

    python localworker/gerar.py musica.mp3 --tema neon --capa --nome "SONG" --banda "BAND"

O mascote da capa vem de `mascote(t)` em cada tema.

## Temas
Para publicar um tema na página e na versão Python:

    python localworker/publicar_tema.py caminho/nome.js "Nome na lista (gênero)"

Depois faça commit e push. A lista da página vem de `temas/lista.json`. Na página, um tema também pode ser carregado direto pelo formulário.
Um tema é um programa JavaScript: carregue só os que você criou ou em que confia.
