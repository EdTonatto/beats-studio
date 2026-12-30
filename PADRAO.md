# Padrão cheio dos temas

Todo tema precisa parecer um lugar habitado: laterais cheias, algo grande no horizonte, coisas no ar, reação à batida e mudança de clima ao longo da música. A pista e os botões continuam limpos e legíveis.

## Modo botões (`temas/NOME.js`)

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

`TEMAS_FAIXAS.nome = K => ({...})`, em 3D, com as peças do `palco3d.js` (nada de pixel art). Modelos: `temas-faixas/neon.js` e `temas-faixas/alem.js`.

| Peça | O que é |
|---|---|
| `cores` | 4 cores das faixas |
| `atos` | 5 climas `{ceu, topo, nevoa, chao, luz}`; muda a cada dourado. Manter escuros, para as notas aparecerem |
| `lateral(M, v, lado, e)` | figuras dos dois lados (até ~1,8 de altura), reagindo à batida |
| `marco(M, v, lado, e)` | construções altas ao longe |
| `portal(M, e)` | arco sobre a pista a cada 8 batidas (vão livre de 4,6 de largura) |
| `voador(M, n, e)` | coisas no ar |
| `horizonte(M, e)` | a peça grande no fundo |
| `mao({lado, base, junta, ponta, largo, desce, P})` | o dedão temático; `largo` 0 a 1 = deitado sobre duas faixas |

`e` = `{t, bat, go, fase, ouroK}`. Também: `titulo`, `sub`, `elogios`, `ouroTxt`, `fimTxt`, `pista`. Textos sempre em inglês.
Cuidado: cores muito claras estouram com o brilho; use tons médios em mãos, chão e laterais.

## Variedade

- Antes de criar, veja os temas publicados: não repita paleta (já há muito roxo com rosa), marcos, portal nem tipo de personagem.
- Dentro do tema, silhuetas bem diferentes entre si: alto e fino, baixo e largo, redondo, pontudo.
- Nada de personagem, marca ou artista real.

## Conferência

Fotos em seis momentos: começo, antes do 1º dourado, logo depois dele, depois do 2º, depois do 3º e um portal passando. Em todas: as laterais estão cheias? os botões continuam fáceis de ler? as cores mudaram de um ato para outro?
