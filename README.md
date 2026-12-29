# Jogo de Avião — Último Voo

Protótipo jogável de voo em Three.js: um caça voando baixo sobre o mar no pôr do sol, reflexo dourado na água, ilhas e nuvens. O objetivo é derrubar **10 aviões inimigos** vermelhos que voam pela frente. Dá para fazer giros completos e voar de ponta-cabeça.

Publicado em: https://devjuniorferreira.github.io/jogo-aviao/

## Como jogar

Abra o `index.html` no navegador, ou sirva a pasta com um servidor local:

```bash
npx serve .
```

- **Setas ou WASD**: pilotar. Segurar esquerda/direita gira o avião sem parar, até ficar de ponta-cabeça e completar a volta. Ao soltar, ele nivela devagar.
- **Espaço ou F**: atirar. Mire com a cruz no meio da tela; o tiro tem uma ajuda de mira generosa.
- **B**: giro completo animado (barrel roll).
- **Shift / Ctrl**: acelerar / frear.
- **Arrastar o dedo ou o mouse**: pilotar no celular.
- **Botões na tela**: virar, subir, descer, **Giro**, **Tiro**, freio e motor.
- **Botão Camadas**: liga e desliga forma, material, luz, atmosfera, partículas e movimento, para ver o que cada camada visual faz.

A seta no topo da tela aponta para o inimigo mais próximo, com a distância. Ao derrubar os 10, aparece a tela de fim, com opção de voar de novo ou continuar voando livre (os inimigos continuam aparecendo).

## Técnica

Melhoria visual em camadas, uma por vez, sem mudar a lógica do jogo:

1. Forma
2. Material
3. Luz
4. Atmosfera
5. Partículas
6. Movimento

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`. Os aviões (o do jogador e os inimigos) foram montados só com geometrias do Three.js, sem modelo baixado.
