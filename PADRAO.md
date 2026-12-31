# Padrão cheio dos temas

Todo tema precisa parecer um lugar habitado: laterais cheias, algo grande no horizonte, coisas no ar, reação à batida e mudança de clima ao longo da música. A pista e os botões continuam limpos e legíveis.

## Modo botões (`temas/botoes/NOME.js`)

No fim do arquivo, depois de `TEMAS.nome={...}`, vem o bloco (modelos: `temas/botoes/praia.js`, `temas/botoes/casulo.js`, `temas/botoes/contagem.js`):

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

`KIT` (em `temas/botoes/comum.js`): `gente`, `bicho`, `predio`, `portal`, `lampadas`, `asas`, `cx` (caixa), `li` (linha com contorno), `olhos`, `boca` e `E` (cor do contorno).

## Modo anéis (`temas/aneis/NOME.js`)

`cenario(t, al, bat, D)` atrás dos anéis, suave para não competir com eles, e `moldura(t, al, bat, D)` na frente, só nos cantos e nas laterais abaixo de y=600, sem cobrir o centro nem o placar (x de 150 a 390, y de 790 a 910). Modelo: `temas/aneis/poker.js`.

## Modo setas (`temas/setas/NOME.js`)

- Preset 3D (`presetSetas`): `cheio: { formacao, pedestal, varal, publico }`, com uma combinação que ainda não exista. Opções no `motor/presets3d.js`.
- 3D próprio: público, pelo menos seis mascotes, algo pendurado ou voando e luzes que mudam a cada dourado.
- 2D: cenário com fundo, laterais e figuras dançando em duas profundidades. Modelo: `temas/setas/disco.js`.

## Modo 4 faixas (`temas/faixas/NOME.js`)

`TEMAS_FAIXAS.nome = K => ({...})`, em 3D, com as peças do `motor/palco3d.js` e do `motor/kitfaixas.js` (nada de pixel art, nada de forma lisa e de uma cor só). Modelos: `posto.js`, `neon.js` e `alem.js`. O `publicar_tema.py` abre o tema, desenha quadros, conta as peças e recusa o que estiver simples.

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
