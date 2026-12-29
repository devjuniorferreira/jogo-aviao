# Jogo de Avião — Último Voo

Protótipo jogável de voo em Three.js: um caça voando baixo sobre o mar no pôr do sol, reflexo dourado na água, ilhas, nuvens, rastro nas asas e 10 argolas para atravessar.

## Como jogar

Abra o `index.html` no navegador, ou sirva a pasta com um servidor local:

```bash
npx serve .
```

- **Setas ou WASD**: pilotar
- **Arrastar o dedo ou o mouse**: pilotar
- **Botões na tela**: pilotar no celular
- **Botão Camadas**: liga e desliga forma, material, luz, atmosfera, partículas e movimento, para ver o que cada camada visual faz

## Técnica

Melhoria visual em camadas, uma por vez, sem mudar a lógica do jogo:

1. Forma
2. Material
3. Luz
4. Atmosfera
5. Partículas
6. Movimento

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`.
