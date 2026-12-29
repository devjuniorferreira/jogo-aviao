# Jogo de Avião — Último Voo

Protótipo jogável de voo em Three.js: um caça voando baixo sobre o mar no pôr do sol, reflexo dourado na água, ilhas e nuvens. O objetivo é derrubar **10 aviões inimigos** vermelhos que voam pela frente, com metralhadora e míssil com trava de mira. A movimentação imita um avião de verdade: dá para fazer giros completos e voar de ponta-cabeça.

Publicado em: https://devjuniorferreira.github.io/jogo-aviao/

## Como jogar

Abra o `index.html` no navegador, ou sirva a pasta com um servidor local:

```bash
npx serve .
```

### Voo realista

- **Esquerda/direita (setas ou A/D)**: só **gira** o avião (rolagem). Segurar continua girando, passa de ponta-cabeça e completa a volta. Girar sozinho **não** faz a curva.
- **Inclinar + puxar o manche (seta para baixo ou S)**: é assim que faz a **curva**, para o lado da inclinação, como num avião real. O manche é invertido, como na maioria dos jogos de avião: **S ou seta para baixo puxa e sobe o nariz; W ou seta para cima empurra e desce**. Os botões **Puxar/Empurrar** na tela têm o mesmo significado. De ponta-cabeça, puxar o manche desce e curva invertido.
- **Q / E**: **leme**, o pedal da cauda. Gira o nariz para a esquerda/direita, com leve inclinação contrária natural.
- Ao soltar o giro, o avião mantém a inclinação, nivelando só bem devagar. Inclinado ou invertido sem puxar o manche, o nariz tende a cair.
- **B** ou botão **Giro**: giro completo animado (barrel roll).
- **Shift / Ctrl**: acelerar / frear. Subir perde velocidade, descer ganha.
- **Arrastar o dedo ou o mouse**: girar e manche no celular.
- **Botões na tela**: leme Q/E, girar, puxar/empurrar o manche, **Giro**, **Míssil**, **Tiro**, freio e motor.

### Armas

- **Espaço ou F** (ou botão **Tiro** segurado): metralhadora. Mire com a cruz no meio da tela; o tiro tem uma ajuda de mira generosa.
- **Míssil com trava**: segure um inimigo perto da cruz de mira por cerca de 0,8 segundo. O marcador fecha sobre ele, apita e fica vermelho: **alvo travado**. Aí aperte **M** ou o botão **Míssil**. Sem trava, não lança. O míssil sai da asa com fumaça e persegue o alvo, com curva limitada. São 6 mísseis, recarregando 1 a cada 4 segundos; o contador fica no topo da tela.

A seta no topo da tela aponta para o inimigo mais próximo, com a distância. Ao derrubar os 10, aparece a tela de fim, com opção de voar de novo ou continuar voando livre (os inimigos continuam aparecendo).

- **Botão Camadas**: liga e desliga forma, material, luz, atmosfera, partículas e movimento, para ver o que cada camada visual faz.

## Técnica

Melhoria visual em camadas, uma por vez, sem mudar a lógica do jogo:

1. Forma
2. Material
3. Luz
4. Atmosfera
5. Partículas
6. Movimento

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`. Os aviões (o do jogador e os inimigos) e os mísseis foram montados só com geometrias do Three.js, sem modelo baixado. A orientação do avião usa quaternion nos eixos do próprio avião (manche, leme e rolagem separados), por isso inclinar + puxar curva, e de ponta-cabeça os comandos invertem como num avião de verdade.
