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

## Lado dos sons
Nos modos botões, 4 faixas e setas, os graves ficam à direita e os agudos à esquerda. Para o contrário: campo "Lado dos sons" na página ou `--graves esquerda` no Python.
No modo botões sem separar as faixas, o desenho dos lados varia a cada 2 compassos e nem sempre segue o som. O modo anéis não tem lados.

## Modo setas (dança)
Quatro direções sobem até os alvos no ritmo e um dançarino faz o passo de cada seta, para quem assiste copiar.
Grave vira baixo ou direita, agudo vira cima ou esquerda, nota longa vira rastro para segurar, momento dourado vira pulo (duas setas juntas).
Na página: seção **2. VISUAL**, Modo "Setas de dança". No Python:

    python localworker/gerar.py musica.mp3 --modo setas --tema disco --trecho auto --semente 7

O motor é o `setas.js` (um só, para a página e o Python) e cada visual é um arquivo em `temas-setas/` (`TEMAS_SETAS.nome`).
Valem as mesmas opções do modo botões: `--som musica|efeitos|picos`, `--efeito dourado|nenhum`, `--seguir`, `--dourados`, `--bpm`, capa.
Um tema de setas só precisa das cores; o resto (cenário, palco, alvo, seta, rastro, faísca, dançarino, textos e final) é opcional. Modelos em 2D: `temas-setas/neon.js` e `temas-setas/disco.js`.

Tema em 3D (modelo: `temas-setas/blefe.js`): usa o `palco3d.js`, um motor WebGL2 próprio, sem bibliotecas, com malhas, materiais, luzes, sombra, reflexo, dançarina articulada e bichinhos.
O tema chama `palco3d()` e define `cena3d(estado)`. O 3D precisa de placa de vídeo para ser rápido; sem ela, cada quadro leva alguns segundos.

## Modo 4 faixas (dois dedões)
Quatro faixas em 3D; o dedão direito toca as duas da direita (sons graves) e o esquerdo as duas da esquerda (agudos).
Enquanto um dedão segura uma faixa, a outra do mesmo lado fica vazia; toques simultâneos só acontecem no dourado.
Dificuldade: fácil (até 1,8 toques comuns/s), normal, médio, difícil e progressivo. O progressivo divide a duração do vídeo em três etapas iguais, com limites de 1,8 / 2,5 / 4 toques comuns por segundo e espaçamentos mínimos de 280 / 200 / 180 ms, respectivamente. A quantidade real depende dos sons da música. Um único toque por vez em todos os níveis; somente o dourado aperta as 4. A separação mínima entre ataques comuns é 280/200/180/160 ms, respectivamente.
Na página: Modo "4 faixas". No Python:

    python localworker/gerar.py musica.mp3 --modo faixas --tema neon --dificuldade medio --trecho auto

O motor é o `faixas.js` e cada visual é um arquivo em `temas-faixas/`. Como é 3D, precisa de placa de vídeo para renderizar rápido.

Para separar graves e agudos, use `--seguir batida` (na página: "Bumbo e caixa"): o dedão direito toca só o bumbo e o esquerdo só a caixa, na grade da música.

Cada botão tem a aparência do som que está tocando (bumbo, baixo, caixa, prato ou melodia; detecção aproximada). As peças prontas dos temas estão em `kitfaixas.js`, e o mínimo exigido de cada tema, em `PADRAO.md`.

## Capa (thumbnail)
Na página, depois de montar a prévia: seção **4. CAPA** e botão **GERAR CAPA**. No Python:

    python localworker/gerar.py musica.mp3 --tema neon --capa --nome "SONG" --banda "BAND"

O mascote da capa vem de `mascote(t)` em cada tema.

## Temas
Para publicar um tema na página e na versão Python:

    python localworker/publicar_tema.py caminho/nome.js "Nome na lista (gênero)"

Todo tema segue o padrão cheio descrito em `PADRAO.md`; o script recusa o que estiver incompleto.

Depois faça commit e push. A lista da página vem de `temas/lista.json` (anéis: `temas-aneis/lista.json`; setas: `temas-setas/lista.json`). Na página, um tema também pode ser carregado direto pelo formulário.
Um tema é um programa JavaScript: carregue só os que você criou ou em que confia.

## Baixar o MP3 de um vídeo do YouTube
O script `localworker/download_mp3.py` salva o áudio de um vídeo em MP3 (192 kbps).
Precisa de Python 3.10 ou mais novo, da biblioteca `yt-dlp`, do FFmpeg (conversão para MP3) e do Deno (o `yt-dlp` usa para acessar o YouTube).
Rode os comandos na pasta do repositório.

### Windows (PowerShell)
    winget install Gyan.FFmpeg
    winget install DenoLand.Deno

Feche e abra o terminal, depois:

    py -m pip install -U "yt-dlp[default]"
    py localworker\download_mp3.py "LINK_DO_VIDEO" -o musicas

### Mac (com [Homebrew](https://brew.sh))
    brew install python ffmpeg deno
    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -U "yt-dlp[default]"
    python localworker/download_mp3.py "LINK_DO_VIDEO" -o musicas

### Linux (Ubuntu/Debian)
    sudo apt update
    sudo apt install python3-venv ffmpeg curl unzip
    curl -fsSL https://deno.land/install.sh | sh

Feche e abra o terminal, depois:

    python3 -m venv .venv
    source .venv/bin/activate
    python -m pip install -U "yt-dlp[default]"
    python localworker/download_mp3.py "LINK_DO_VIDEO" -o musicas

### Depois
- No Mac e no Linux, rode `source .venv/bin/activate` em cada terminal novo antes de usar o script.
- Se um download parar de funcionar, atualize o `yt-dlp` com o mesmo comando `pip install -U`.
- Baixe só o que você tem permissão para baixar: os termos do YouTube restringem downloads.

### Baixar o vídeo em MP4
`localworker/download_mp4.py` funciona igual e salva o vídeo com som (H.264 + AAC quando o YouTube oferece, em geral até 1080p). Mesma instalação; troque só o nome do script:

    python localworker/download_mp4.py "LINK_DO_VIDEO" -o videos

No Windows, use `py localworker\download_mp4.py`.

## Botões e setas seguem

Campo "Botões e setas seguem" na página, `--seguir` no Python: `tudo`, `bateria`, `baixo`, `guitarra`, `bumbo` ou `marcantes`.

- `bumbo` (kicks): um botão por bumbo e nada mais. O detector aprende o som do bumbo da própria música e, em música de andamento certo, alinha cada um à grade. Onde a música fica sem bumbo, a pista fica vazia. O nível Fácil limita a densidade; todos os níveis respeitam um intervalo mínimo entre toques.
- `marcantes`: os sons que se destacam (naipes, viradas, entradas), com menos botões e mais fortes.

A separação é feita por processamento de sinal, sem IA, e pode errar em músicas com o baixo muito forte: confira de ouvido.

## Marca d'água

Todo vídeo leva `@tntt.beats` logo abaixo da barra de progresso, em qualquer tema e modo (`desenharMarca`, em `popup.js`). O tema não precisa fazer nada. A capa não leva a marca.

## Popup "curtir e seguir"

Aparece uma vez (3 s), logo depois do primeiro dourado a partir de 45% do vídeo. Na página, campo "Popup"; no Python, `--popup follow|subscribe|nao` (padrão `follow`).

## Bumbo + grito

`--seguir grito` (na página: "Bumbo + grito"): a direita toca só o bumbo; a esquerda segura enquanto o vocal grita e toca a caixa no resto. Com `--separar` usa a voz isolada; sem, um solo longo e forte também pode segurar.

## Trocar o @

O padrão é @tntt.beats. Na página: "@ da marca d'água" e "@ do aviso de seguir" (ficam guardados no aparelho). No Python: `--arroba @nome` e `--arroba-popup @nome`.

## Chamada no final

Nos últimos 3,5 s aparece um cartão pedindo a próxima música nos comentários. Página: "Chamada no final"; Python: `--cta en` (padrão), `pt` ou `nao`.

## Separar as faixas na página

Em "Botões e setas seguem", marque **Separar as faixas com IA** (com Todos os sons, Bumbo ou Guitarra e melodia) ou escolha **Otimizado**, que já separa sozinho. Vale nos modos botões, setas e 4 faixas, com as mesmas regras da versão em Python.

- Tudo roda no navegador (`separador.js`, ONNX Runtime Web): a música não é enviada. No primeiro uso ele baixa o modelo `htdemucs_6s` (285 MB, licença MIT, do Hugging Face) e guarda no navegador.
- Usa a placa de vídeo quando o navegador tem WebGPU (Chrome ou Edge). Sem ela, usa o processador e pode levar vários minutos: prefira um trecho curto.
- Trocar de modo, tema ou dificuldade no mesmo trecho não separa de novo.

## Finger Rhythm (uma mão, pixel art 16-bit)

Selecione **Finger Rhythm** no modo da página. Envie seu próprio MP3/WAV, selecione um tema ou Automático, e monte a prévia. O automático escolhe mundos procedurais distintos por fase/arquivo; o tema manual conserva a família visual com variações por seed. A mão é uma animação-guia: o vídeo não mede o jogador.

- Cinco fases padrão: 3 dedos calma, 3 média, 4 calma, 4 média, 4 rápida.
- Sem acordes simultâneos, sem notas sustentadas; os ataques detectados pelo analisador existente são filtrados por intervalo e densidade e distribuídos pelos dedos.
- Arte em 360x640, ampliada 3x. `fingerarte.js` esculpe cada peça (relevo, luz, paleta curta e pontilhado); `finger.js` cuida da pista, da mão, das notas e do placar; `temas-finger/mundos.js` e `temas-finger/drunken-sailor.js` desenham os mundos.
- Com 3 dedos a pista tem 3 faixas; a quarta entra deslizando. O mundo novo sobe numa onda a cada fase.
- O cenário ouve a música: luzes na batida, lava, ondas e raios nos graves, equalizadores na energia e bichos que dançam. Com as faixas separadas, a boca dos bichos segue a voz.
- **MIDI opcional** (todos os modos): no campo MIDI da página, ou `python gerar.py musica.mid --midi-som 8bit|16bit`. As notas vêm escritas, então não há IA, download nem vocal. Se a melodia sair errada, troque a parte no campo Melodia (`--midi-melodia N`). `python midi.py musica.mid` cria só os MP3; `python midi.py partitura.json` cria também o `.mid`.
- **Áudio do vídeo** (`--finger-som`): `8bit` (padrão) tira o vocal e toca a música em 8-bit, com a melodia cantada, o baixo, os acordes e a bateria lidos da gravação (`arranjo.js`); `16bit` faz o mesmo com timbres mais encorpados, cordas, harpa e eco; `ritmo` deixa bateria e baixo; `bateria`; `semvoz` deixa os instrumentos da gravação; `completa` não usa IA. As outras usam o Demucs (no Python, `pip install "demucs>=4.1"`). As notas são marcadas no áudio escolhido. No celular o padrão é `completa`.
- Timbre da gravação (não muda as versões 8-bit e 16-bit): áudio original, 8-bit DSP, 16-bit DSP (padrão) ou híbrido. São efeitos de timbre sobre o áudio fornecido, não transcrição ou rearranjo MIDI. Mantêm duração/tempo e não alteram os direitos de uso do áudio.
- O campo Fases aceita JSON (1–10 fases), com `dedos` 3 ou 4, `velocidade` calma/media/rapida, `peso` positivo, e `tema` opcional (floresta, neon, cosmos, vulcao, oceano, castelo, deserto, drunken-sailor, gelo).
- O gerador local utiliza o mesmo motor e exporta MP4 1080x1920 com FPS configurável (60 padrão).

```sh
python localworker/gerar.py minha-musica.wav --modo finger --trecho auto --tema auto --finger-audio 16bit
python localworker/gerar.py minha-musica.wav --modo finger --duracao 75 --finger-fases fases.json --finger-audio original
```

Exemplo de fases.json:
```json
[{"dedos":3,"velocidade":"calma","peso":1,"tema":"floresta"},{"dedos":3,"velocidade":"media","peso":1},{"dedos":4,"velocidade":"calma","peso":1},{"dedos":4,"velocidade":"media","peso":1},{"dedos":4,"velocidade":"rapida","peso":1,"tema":"cosmos"}]
```

Teste do planejador sem dependências: `node tests/finger.test.cjs`.

