# Gerador de vídeo rítmico

Precisa de Python 3 (numpy, playwright), ffmpeg e Google Chrome.

    pip install numpy playwright
    python gerar.py musica.mp3
    python gerar.py musica.mp3 --tema neon --titulo "LINE ONE|LINE TWO" --inicio 30 --duracao 30

Saída: saida/video.mp4 (1080x1920, 60 fps) e saida/video.html (o código do vídeo; abra no Chrome para ver a animação, sem som).

Opções:
- --trecho auto          escolhe sozinho o começo e a duração (mínimo 60 s; mude com --minimo)
- --tema nome            qualquer arquivo da pasta temas/ (auto escolhe entre inferno, neon e praia)
- --info                 mostra BPM, energia e momentos dourados, sem gerar vídeo
- --bpm 92               força o andamento, se a detecção errar
- --dourados 12.5,40,71   escolhe os momentos dourados à mão (o padrão é automático)
- --dificuldade facil|normal|medio|dificil|progressivo   quantidade de toques (progressivo: fácil, normal e médio, um terço do vídeo cada); duplas só no dourado.
- --seguir tudo|bateria|baixo|guitarra|bumbo|marcantes   qual som os botões acompanham (padrão: tudo)
                          bumbo: um botão por bumbo (kick) e nada mais; marcantes: só os sons que se destacam
- --som musica|efeitos|picos   musica (padrão): vídeo com a música; efeitos: sem música, só o som dos dourados (para somar a música no Instagram); picos: só um estalo em cada dourado, para alinhar
- --efeito dourado|nenhum   som especial no acerto dourado, afinado com a música (padrão: dourado)
- --capa --nome "SONG" --banda "BAND"   só gera a capa (saida/capa.png); --slogan muda o slogan
- --foto 5,12.3           só desenha esses segundos em PNG, para testar rápido
- --crf 22                qualidade: menor = melhor e mais pesado

- --modo aneis             bola presa em anéis (temas em ../temas-aneis/; auto = neon)
- --semente 7              modo anéis: o mesmo número dá o mesmo vídeo
- --abrir 16,32            modo anéis: escolhe quando a música abre (segundos do trecho)
- --modo setas             dança com quatro setas e um dançarino (temas em ../temas-setas/; auto = neon); --semente muda a coreografia; o tema blefe é em 3D (WebGL2) e fica bem mais lento sem placa de vídeo

Arquivos:
- analisar.py: batida, botões e momentos dourados
- motor.js: pista em perspectiva, botões, impacto, efeito dourado, placar
- temas/: um arquivo por tema (céu, chão, borda, cenário, ícones e quem aperta); _comum.js tem as peças compartilhadas

## Presets 3D de setas por década e gênero

`anos70`, `rock80`, `rock90`, `dance90`, `pop2000`, `punk2000`, `edm` (o dos anos 80 pop é o `beco`), `rock60`, `rap90`, `trap`, `funk`, `reggaeton`, `kpop`, `sertanejo`, `samba` e `reggae`. A base comum fica em `presets3d.js`, na raiz; cada tema em `temas-setas/` só define cores, cenário, personagem e mascotes.

## Separar as faixas (opcional, com IA no seu computador)

Sem `--separar` tudo funciona como antes. Com ele, o Demucs separa bateria, baixo, voz e o resto antes de marcar os botões.

    pip install "demucs>=4.1"
    python gerar.py musica.mp3 --separar                 # botões: bumbo à direita, caixa à esquerda
    python gerar.py musica.mp3 --modo faixas --separar   # 4 faixas (dois dedões): bumbo e baixo no direito, caixa e melodia no esquerdo
    python gerar.py musica.mp3 --modo setas --separar    # setas: bumbo (baixo), caixa (cima), baixo (direita), voz e melodia (esquerda)
    python gerar.py musica.mp3 --separar --seguir bumbo  # só o bumbo, tirado da faixa de bateria
    python gerar.py musica.mp3 --separar --seguir guitarra   # só a guitarra: riffs e solos (botoes, setas ou faixas)
    python gerar.py musica.mp3 --seguir otimizado            # a IA escolhe o que destacar (já separa sozinho)

- Graves à direita é o padrão; `--graves esquerda` inverte (também sem `--separar`).
- Precisa de Python 3.10 ou mais novo. A instalação é grande (traz o PyTorch) e o modelo é baixado no primeiro uso.
- Sem placa de vídeo a separação demora mais. As faixas ficam guardadas em `saida/`, e repetir o mesmo trecho não separa de novo.
- No modo 4 faixas cada instrumento tem a sua faixa, e baixo e voz que continuam soando viram nota de segurar.
- **Otimizado** (botoes, setas ou faixas): a mão direita segue os graves (bumbo e baixo) e a esquerda segue quem se destaca a cada 2 compassos (guitarra, voz ou teclado), ou a caixa quando ninguém se destaca. O gerador mostra a escolha de cada parte.
- Nas **setas**, `otimizado` e `guitarra` também valem (no otimizado, a seta da esquerda segue quem se destaca), e `--dificuldade` muda a quantidade de toques.
- `otimizado` e `guitarra` usam outro modelo, o `htdemucs_6s` (baixado no primeiro uso). O Demucs o chama de experimental: a guitarra sai razoável, o piano mal.
- Não vale para o modo anéis. A página também separa (veja o README): lá é sempre o `htdemucs_6s`, então no `--separar` comum os toques podem sair um pouco diferentes daqui, que usa o `htdemucs`.

## Notas de segurar

O botão só fica preso enquanto a nota continua soando: o detector segue os harmônicos daquela nota e solta um pouco antes de ela acabar, mudar ou ser tocada de novo. Enquanto um lado segura, o outro continua tocando. Vale com e sem `--separar` (menos em `--seguir bumbo` e `batida`, porque pancada não se sustenta). Sem separar, em música cheia, ele acha menos notas longas.

