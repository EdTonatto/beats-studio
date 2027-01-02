# Padrão cheio dos temas

Todo tema precisa parecer um lugar habitado: laterais cheias, algo grande no horizonte, coisas no ar, reação à batida e mudança de clima ao longo da música. A pista e os botões continuam limpos e legíveis.

## Modo botões: tema vivo (obrigatório em todo tema novo)

O vídeo tem um **protagonista gigante** que interpreta a música e um **lugar que muda por completo** quando a música vira. Modelo: `temas/fenda.js` (um bule que tenta segurar a pressão: chá da tarde, tempestade na xícara, erupção). Não copie o bule nem as xícaras.

`TEMAS.nome = {...MUNDO0, mundos: [MUNDO0, MUNDO1, MUNDO2], protagonista, capaMundo, cores, destaque, icones, ...}`

| Peça | O que é | Mínimo |
|---|---|---|
| `mundos` | o mesmo lugar em estados diferentes, do calmo ao forte. Cada um traz `forca` (0 a 1), `onda` (cor da virada), `nevoa`, `nevoaMax`, `amb`, `vinheta`, `pistaPx`, `chaoPx`, `prepara`, `ceu`, `neblina`, `objeto`, `nObjetos`, `poste`, `plateia`, `marcos`, `voadores`, `particula`, `apertador` e, se quiser, `frente` | 3, com forças perto de 0, .55 e 1 |
| `protagonista(s)` | o personagem, desenhado atrás do horizonte (x = W/2, base perto de HOR + 26, altura até 290, largura até 440) | 1 rosto por mundo, 1 gesto no segurar |
| `versos` | os pontos da letra em que gesto ou mundo muda (abaixo) | 5 marcas, 3 gestos |
| `protagonistaFrente(s)` | opcional: o que fica na frente do chão (mãos apoiadas) | |
| `plateia` | o **mesmo elenco** em todos os mundos, em outro estado: `cubo(m,a,c)` é garçom, marinheiro e brasa | 4 personagens e 1 objeto `fixo:1` |
| `marcos` | construções altas, 2 por mundo | 2 |
| `voadores` | passam atrás do protagonista | 3 por mundo |
| `apertador(cor,a)` | o par de pés de cada mundo; `a` = 0 solto, 1 pisando, 2 piscando. Pé visto de cima, com rosto que muda de humor | 1 por mundo |
| `giro` | curva da pista, baixa para a estrada apontar para o rosto | de .35 a .5 |

**O que a música manda.** O motor troca de mundo nos dourados e onde a música passa de calma para forte; cada trecho pega o mundo de força parecida, a primeira cena é a mais calma e a última, a mais forte. Uma onda vem do horizonte e chega aos pés junto com o toque. Para escolher à mão: `cenas: [0,1,2,1,2]` ou `abre: 1` (mundo da abertura).

**O que a letra manda.** `versos` marca os pontos da letra em que a cena ou o gesto muda. É obrigatório; música sem letra usa `versos: []`.

    versos: [
      {t: .75, ate: 3.3, gesto: 'olhos', tema: 'aperta os olhos para aguentar a dor'},
      {t: 53.35, ate: 55.4, gesto: 'grito', mundo: 2, tema: 'grita até não poder mais'}]

- `t` e `ate`: segundos da **música original**, não do trecho. O motor desconta o início do trecho; quem tem outro arquivo corrige com `--ajuste-letra` ou o campo "Ajuste dos versos" da página.
- `gesto`: nome livre. O tema lê `s.gesto`, `s.gk` (0 a 1, entrada e saída suaves) e `s.gt`, e desenha o que quiser. Faça de 3 a 5 gestos diferentes, e repita o mesmo quando o verso se repete.
- `mundo`: troca de cena nesse ponto, encaixada no toque mais próximo. As trocas automáticas só entram a 6 s ou mais de um verso que troca de mundo. Coloque esses tempos também em `--dourados`.
- `tema`: o assunto do verso em poucas palavras suas. **Nunca a letra**, nem aqui, nem no vídeo, nem em comentários.
- De 5 a 10 marcas por vídeo, a primeira antes dos 3 s. Um gesto dura de 1,5 a 3,5 s.

**O que o protagonista recebe** (`s`): `t`, `bat`, `i`, `mundo`, `cena`, `muda` (segundos desde a troca), `vem` (0 a 1, a troca chegando), `boca` (0..1: segue a voz isolada quando disponível; na ausência dela mantém o comportamento legado de toque/segurar), `vocal` (0..1: exclusivamente a faixa vocal isolada, zero sem ela), `vozDisponivel` (booleano), `segura`, `solta`, `gesto`, `gk`, `gt`, `olhar` (-1 a 1, lado do próximo botão), `pisca`, `pisa`, `go`, `total` e `fim`. Use pelo menos: boca seguindo a voz (use `s.vocal` em personagens que devem abrir a boca somente no canto e mantenha os lábios fechados quando `s.vocal` for zero; defina `sincronizaVoz: true` para o gerador isolar a voz automaticamente mesmo sem separar os botões; opcionalmente ative Separar faixas para marcar as notas), olhos no próximo botão, um gesto forte no `segura`, outro quando solta, tremida no `vem`, festa no `go` e uma marca que se acumula com `cena` (trinca, coroa, curativo).

**Regras**

- O gesto e a transformação saem do assunto da música, sem letra escrita e sem personagem, máscara, marca ou artista real.
- No primeiro quadro o protagonista já está lá, no claro. Não há título na abertura: nome e slogan ficam na capa.
- Mundos com cores opostas entre si (ex.: menta e creme, azul e âmbar, preto e laranja). O primeiro é claro.
- Poucas peças, grandes, com contorno escuro grosso. Nada na frente do rosto nem dos botões.
- O dourado é discreto (um anel e poucas moedas): a virada do mundo é a festa.
- Conferência: fotos no começo, 0,4 s antes de uma troca, 0,1 s depois dela, no meio de um segurar, e uma de cada mundo.

## Modo botões clássico (temas antigos, sem `mundos`)

Continua funcionando igual, para regravar temas já publicados.

No fim do arquivo, depois de `TEMAS.nome={...}`, vem o bloco (modelos: `temas/praia.js`, `temas/casulo.js`, `temas/contagem.js`):

    /* ---------- padrão cheio: ... ---------- */
    (()=>{const {E,cx,li,gente,bicho,portal}=KIT;Object.assign(TEMAS.nome,{atos,plateia,marcos,arco,voadores,giro})})();

| Peça | O que é | Mínimo |
|---|---|---|
| `atos` | `[['#cor',força], ...]`: a cada dourado, céu, chão e névoa mudam para a próxima cor (o primeiro trecho usa as cores do tema) | 4 cores bem diferentes, força de .45 a .65 |
| `plateia` | figuras pequenas que enchem os dois lados: `{w,h,d(a,c)}`; `fixo:1` para objetos que não pulam | 5 peças: 3 ou mais personagens e 1 ou 2 objetos |
| `marcos` | construções altas ao longe, de 330 a 430 de altura; `luz:'#cor'` dá brilho | 3 |
| `arco` | portal sobre a pista a cada 8 batidas, feito com `portal(altura, coluna, viga)`; altura de 600 a 660, `w` de 800 a 840 | 1 |
| `voadores` | o que cruza o ar, desenhado em volta de 0,0; `modo`: nada (cruza), `sobe`, `cai` ou `gira` | 3, com modos diferentes |
| `giro` | quanto a pista curva (padrão 1) | de .85 a 1.45 |

`d(a,c)`: base em 0,0 e altura negativa; `a` = 0 ou 1 (dois quadros, alternados na batida: braços, boca, luzes); `c` = variação de cor (0 a 2 na plateia e nos voadores, 0 ou 1 nos marcos). O desenho tem de caber em `w` por `h`. O motor cuida de pulo, balanço, distância, sombra, fogos no dourado e desempenho.

`KIT` (em `temas/comum.js`): `gente`, `bicho`, `predio`, `portal`, `lampadas`, `asas`, `cx` (caixa), `li` (linha com contorno), `olhos`, `boca` e `E` (cor do contorno).

## Modo anéis (`temas-aneis/NOME.js`)

`cenario(t, al, bat, D)` atrás dos anéis, suave para não competir com eles, e `moldura(t, al, bat, D)` na frente, só nos cantos e nas laterais abaixo de y=600, sem cobrir o centro nem o placar (x de 150 a 390, y de 790 a 910). Modelo: `temas-aneis/poker.js`.

## Modo setas (`temas-setas/NOME.js`)

- Preset 3D (`presetSetas`): `cheio: { formacao, pedestal, varal, publico }`, com uma combinação que ainda não exista. Opções no `presets3d.js`.
- 3D próprio: público, pelo menos seis mascotes, algo pendurado ou voando e luzes que mudam a cada dourado.
- 2D: cenário com fundo, laterais e figuras dançando em duas profundidades. Modelo: `temas-setas/disco.js`.

## Modo 4 faixas (`temas-faixas/NOME.js`)

`TEMAS_FAIXAS.nome = K => ({...})`, em 3D, com as peças do `palco3d.js` e do `kitfaixas.js` (nada de pixel art, nada de forma lisa e de uma cor só). Modelos: `posto.js`, `neon.js` e `alem.js`. O `publicar_tema.py` abre o tema, desenha quadros, conta as peças e recusa o que estiver simples.

| Peça | O que é | Mínimo |
|---|---|---|
| `cores`, `ar` | 4 cores das faixas; o ar do lugar `{tipo, cor, n}`: poeira, brasa, neve, chuva, petala, folha, bolha, faisca | |
| `atos` | climas `{ceu, topo, nevoa, chao, luz}`; muda a cada dourado | 5 |
| `pintaPista(x, w, h)`, `pintaChao(x, w, h)` | ladrilhos de 1024x1024 que se repetem e correm com a música: material, desgaste, rachadura, marca, símbolo da história. Escuros. Use `K.P` (os pintores já repetem sem emenda) | 4 camadas |
| `pintaCeu(x, w, h, ato, i)` | céu de 1600x640 de cada clima: degradê, nuvens ou estrelas, astro, silhuetas ao longe | 4 camadas |
| `notas: {bumbo, baixo, caixa, prato, melodia, ouro}` | um objeto por tipo de som, `(M, c, e)`, raio 1, base em y = 0. `c` = `{nota, luz, fosco}` da faixa. O objeto lembra o som E o tema (bumbo = pneu, reator, caveira) e se mexe. `voz`, `guitarra` e `teclado` (do `--seguir otimizado`) já têm um botão pronto; faça o do tema se a música for puxada por eles | 5 sons |
| `borda(M, l, k, e)` | mureta da pista, uma peça a cada 1,6 | 2 variações |
| `elenco` | quem está dos dois lados `(M, v, l, e)`: gente, criaturas, bichos e objetos com cara, silhuetas bem diferentes. `v` muda corpo, roupa e dança; `e.perto` diz se vale desenhar detalhe | 6 |
| `multidao` | a fileira de trás, mais simples | |
| `marcos`, `voadores` | construções ao longe; coisas no ar | 3 e 3 |
| `portal(M, e)`, `horizonte(M, e)` | arco a cada 8 batidas (vão livre de 4,6); a peça gigante do fundo, que reage no dourado (`e.ouroK`) | |
| `mao: a => dedao(estilo, a, {...})` | os dedões | |

`e` = `{t, bat, go, fase, ouroK, energia, dur, perto}`. Também: `titulo`, `sub`, `elogios`, `ouroTxt`, `fimTxt` (em inglês) e `tampa` (superfície do miolo dos botões).

**Superfícies.** Todo material grande leva `grao`: `mat(cor, { grao: 'couro', cor2, esc, rel, forca })`. Tipos: couro, madeira, pedra, escama, escovado, ferrugem, pelo, tecido, pele, osso, painel, purpurina, lava, tijolo, pena, listras, bolinhas, xadrez, manchas. Pelo menos 7 diferentes por tema.

**Kit.** `gente(M, v, l, e, {roupas, calcas, extras, estilos, enfeite})`, `criatura(M, v, l, e, {pele, barriga, olho, forma, chifres, bracos})`, `bicho`, `palito`, `luz(cor)`, `P` (pintores) e `X` (malhas prontas: gota, raio, cristal, engrenagem, asa, garra, lua...).

**Dedões.** Escolha pela história da música e não repita o do tema anterior: `humano` (unha pintada, anel, manga), `monstro` (escama, espinhos, garra), `animal` (pelo e garras), `zumbi`, `esqueleto`, `pedra` (com `lava`), `madeira`, `tentaculo`, `robo`. Enfeite sempre: pulseira, corrente, cicatriz, manga.

Cuidados: a pista fica mais escura e calma que os botões; cores claras estouram com o brilho (use tons médios); nada de `Math.random`.

## Variedade

- Antes de criar, veja os temas publicados: não repita paleta (já há muito roxo com rosa), marcos, portal nem tipo de personagem.
- Dentro do tema, silhuetas bem diferentes entre si: alto e fino, baixo e largo, redondo, pontudo.
- Nada de personagem, marca ou artista real.

## Conferência

Fotos em seis momentos: começo, antes do 1º dourado, logo depois dele, depois do 2º, depois do 3º e um portal passando. Em todas: as laterais estão cheias? os botões continuam fáceis de ler? as cores mudaram de um ato para outro?

## Marca d'água (todos os modos)

O motor escreve `@tntt.beats` logo abaixo da barra de progresso. O tema não desenha a marca nem cobre esse espaço com texto próprio.

## Modo Finger Rhythm (`temas-finger/NOME.js`)

Pixel art esculpida por código, em 360x640. O motor cuida de pista, notas, botões, mão, placar, contador, capa e troca de fase; o tema desenha o lugar. Modelo de tema de música: `temas-finger/drunken-sailor.js` (cinco paradas da mesma viagem). Modelos de peças: `temas-finger/mundos.js`. Ferramentas: `fingerarte.js`.

```js
var MUNDOS_FINGER = typeof MUNDOS_FINGER === 'undefined' ? {} : MUNDOS_FINGER;
MUNDOS_FINGER['nome'] = (K0, fase) => {            // fase: 0 a 4 (use fase % 5)
  const K = KIT_FINGER(K0), { W, H, CX, mat, MT, T, rampa, peca, poe, luz, h2 } = K, N = fase % 5;
  return montaFinger(K, 'nome' + N, { ...peças abaixo... });   // id diferente por cena
};
```

| Peça | O que é |
|---|---|
| `nome` | nome da fase em inglês, maiúsculas, até 14 letras (aparece na troca) |
| `nevoa`, `onda` | cor do ar no fim da pista; 3 cores da onda que traz a fase |
| `piso: { r: [rampas], t(u, v) }` | chão da pista. `u` de -1,2 a 1,2 (pista entre -1 e 1), `v` de 0 a 4 e precisa emendar. Devolve `[rampa, luz 0 a 1]`. Base pronta: `K.lajes(larg, comp, junta)`. Escuro e calmo |
| `parede: { h, larg, topo, r, t(u, v) }` | mureta dos dois lados. `v` = 0 no topo; `null` deixa vazado. Base: `K.murado(extra)` |
| `poste: { w, h, fora, f(e, aceso), chama e ck, ou luz, raio e cor }` | um a cada 2 unidades, com luz na batida |
| `arco: { r, lado, alt, fim, cone, exp, t(x, y), pecas(e) }` | viga e pilares que emolduram a mão; `t` devolve um acréscimo de luz |
| `pulseira(e)`, `pulsoVivo(g, x, y, t, s)` | punho com o símbolo da música; a parte que se mexe é opcional |
| `pele` | opcional: 7 cores da mão (zumbi, pedra, robô...) |
| `placa` | opcional: material da plaquinha de notas |
| `pintaTopo(g)` | imagem fixa de cima, 360x336: céu, horizonte em y perto de 126, algo grande no fim da pista |
| `topoVivo(g, t, s)`, `topoFrente` | o que se mexe em cima; laterais cheias nos dois lados da pista |
| `pintaBaixo(g)`, `baixoVivo(g, t, s)` | cena atrás da mão, de y = 326 a 640 |
| `antesDaMao(g, t, s)` | os dois personagens, em x perto de 50 e 312, com base em y perto de 612. A mão ocupa de x = 62 a 262 |
| `frente(g, t, s)` | partículas na frente de tudo, poucas e pequenas |

`s` é o som: `bat` (1 na batida e cai), `n` e `fase` (batida atual e posição nela), `grave`, `agudo`, `nota`, `lane`, `boca` (voz, quando separada), `en` (energia), `eq(j)` (barras), `musica` (segundo na gravação original, para encenar um verso) e `fim` (0 a 1 nos últimos 6 s).

Escultura: `peca(chave, w, h, ox, oy, e => ...)` desenha uma vez e guarda. A chave precisa ter tudo o que muda o desenho (quadro, boca, piscada, fase). `e` tem `esf`, `cap`, `cai`, `cil`, `cih`, `pol`, `lin`, `moita`, `rocha`, `varre`, `em` (gira e escala) e `olho`; `z` maior fica na frente. Materiais: `mat('#escuro ... #claro', T.textura)`, com 5 a 7 tons; `{ g: .7 }` brilha sozinho. Prontos em `MT`. Cena: `K.ceu`, `K.serra`, `K.nuvens`, `K.estrelas`, `K.agua`, `K.onda`, `K.cascata`, `K.chama`, `K.brilhos`, `luz`. Personagens: `K.est(t, s)` dá quadro, boca, piscada e pulo; `K.olhos` faz o rosto.

Mínimos: cinco fases contando uma história, com pelo menos três cenas de cores bem diferentes; dois personagens originais com rosto, que dançam, piscam e cantam; algo grande que reage ao grave; laterais cheias; pelo menos três coisas em movimento em cada metade da tela. Sem `Math.random`. O `publicar_tema.py` abre o tema, desenha as fases e recusa tela sem pintura, fundo parado, fases parecidas ou quadro lento.

## Partitura em texto (`localworker/midi.py`)

Para compor a versão 8-bit e 16-bit de uma obra em domínio público ou original. `python midi.py NOME.json --saida saida/NOME` cria `NOME-8bit.mp3`, `NOME-16bit.mp3` e `NOME.mid` (o `.mid` vai no campo MIDI do Studio).

```json
{ "titulo": "Nome", "bpm": 122, "levada": "marcha",
  "partes": { "A": { "melodia": "A4:.5 A4:.25 A4:.25 r:1 | C#5:1 D5:1", "acordes": "Dm:2 A:2", "segunda": "opcional", "baixo": "opcional" } },
  "ordem": [["A", 0], ["A", 2], ["A", 4]] }
```

- Notas `C4` (dó central), `F#4`, `Bb3`; `r` é pausa; depois de `:` vem a duração em batidas. `|` só ajuda a ler.
- Acordes maiores (`C`) e menores (`Dm`). Em cada parte, melodia, acordes, segunda voz e baixo precisam somar as mesmas batidas: o script avisa quando não fecha.
- `levada`: `marcha`, `rock`, `valsa` (3 por compasso) ou `nenhuma`. `compasso`: 4 por padrão.
- O número em `ordem` é a força da repetição, de 0 (calma) a 4 (auge, com a melodia dobrada uma oitava acima). `segunda` entra a partir de 2. Comece baixo e cresça.
- Melodia entre C4 e C6. O total ideal é de 60 a 75 s.
