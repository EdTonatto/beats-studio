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

## Temas
Cada versão tem a própria cópia do motor (`motor.js`) e dos temas. Ao criar ou alterar um tema, copie o arquivo para
`temas/` e para `localworker/temas/`. Na página, um tema novo também pode ser carregado direto pelo formulário.
Um tema é um programa JavaScript: carregue só os que você criou ou em que confia.
