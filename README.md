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

## Modo setas (dança)
Quatro direções sobem até os alvos no ritmo e um dançarino faz o passo de cada seta, para quem assiste copiar.
Grave vira baixo ou esquerda, agudo vira cima ou direita, nota longa vira rastro para segurar, momento dourado vira pulo (duas setas juntas).
Na página: seção **2. VISUAL**, Modo "Setas de dança". No Python:

    python localworker/gerar.py musica.mp3 --modo setas --tema disco --trecho auto --semente 7

O motor é o `setas.js` (um só, para a página e o Python) e cada visual é um arquivo em `temas-setas/` (`TEMAS_SETAS.nome`).
Valem as mesmas opções do modo botões: `--som picos|musica`, `--seguir`, `--dourados`, `--bpm`, capa.
Um tema de setas só precisa das cores; o resto (cenário, palco, alvo, seta, rastro, faísca, dançarino, textos e final) é opcional. Modelos em 2D: `temas-setas/neon.js` e `temas-setas/disco.js`.

Tema em 3D (modelo: `temas-setas/blefe.js`): usa o `palco3d.js`, um motor WebGL2 próprio, sem bibliotecas, com malhas, materiais, luzes, sombra, reflexo, dançarina articulada e bichinhos.
O tema chama `palco3d()` e define `cena3d(estado)`. O 3D precisa de placa de vídeo para ser rápido; sem ela, cada quadro leva alguns segundos.

## Capa (thumbnail)
Na página, depois de montar a prévia: seção **4. CAPA** e botão **GERAR CAPA**. No Python:

    python localworker/gerar.py musica.mp3 --tema neon --capa --nome "SONG" --banda "BAND"

O mascote da capa vem de `mascote(t)` em cada tema.

## Temas
Para publicar um tema na página e na versão Python:

    python localworker/publicar_tema.py caminho/nome.js "Nome na lista (gênero)"

Depois faça commit e push. A lista da página vem de `temas/lista.json` (anéis: `temas-aneis/lista.json`; setas: `temas-setas/lista.json`). Na página, um tema também pode ser carregado direto pelo formulário.
Um tema é um programa JavaScript: carregue só os que você criou ou em que confia.
