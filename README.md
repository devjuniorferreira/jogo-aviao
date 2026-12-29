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

### Queda e batida

- Bater na **água** ou na **ilha** agora tem consequência: animação de queda de uns 4 segundos, com controles desligados, e depois a tela de fim mostrando o que aconteceu, os inimigos abatidos e o tempo.
- **Água devagar e nivelado**: pouso forçado no mar, com espirro, espuma e anéis de onda; o avião flutua um pouco, inclina e afunda devagar com bolhas.
- **Água rápido ou mergulhando**: impacto forte, explosão com o espirro e afunda mais rápido.
- **Ilha rápido**: explosão, destroços voando, cratera, fogo e fumaça preta residual, avião tombando até parar.
- **Praia devagar e nivelado**: desliza na areia levantando poeira e para inteiro.
- O aviso no topo avisa perto da água ou perto da ilha. **Voar de novo** recomeça limpo; **Continuar livre** depois de uma queda recomeça voando livre.

A seta no topo da tela aponta para o inimigo mais próximo, com a distância. Ao derrubar os 10, aparece a tela de fim, com opção de voar de novo ou continuar voando livre (os inimigos continuam aparecendo).

- **Botão Camadas**: liga e desliga forma, material, luz, atmosfera, partículas e movimento, para ver o que cada camada visual faz.

## Técnica

Melhoria visual em camadas, uma por vez, sem mudar a lógica do jogo:

1. **Forma** — caça com fuselagem afilada, canopy em gota com piloto e HUD, asas enflechadas com LERX, entradas de ar, cauda dupla, bocais metálicos, míssil nas pontas das asas e tanque sob as asas. Inimigos com a mesma silhueta de caça.
2. **Material** — pintura procedural em canvas (painéis, rebites, sujeira, marcações), materiais PBR com reflexo do ambiente (céu/mar/sol gerados em canvas), canopy com clearcoat, mar com ondas perturbadas e caminho dourado do sol, ilhas com areia/vegetação/rocha por altura e árvores instanciadas.
3. **Luz** — sol baixo dourado com sombras suaves (PCFSoft, 1024), luz hemisférica céu/mar, preenchimento frio e rim light, tone mapping ACES.
4. **Atmosfera** — céu em degradê rosa/laranja com faixas de nuvem no horizonte, sol com halo, névoa dourada e haze na distância, nuvens em sprites macios tingidos.
5. **Partículas** — rastro de condensação em fitas com fade (forte em curva), vapor sobre as asas, pós-combustão azul ao acelerar com Shift, clarão da metralhadora, poeira no ar perto da câmera, explosões com flash e luz.
6. **Movimento** — câmera com atraso, balanço e tremida sutil, campo de visão que abre com a velocidade e a pós-combustão, microvibração do motor, asas que flexionam na curva e aileron/elevator/rudder mexendo com as entradas.

Performance pensada para celular modesto: sem pós-processamento pesado, pixelRatio com teto de 1.5, nuvens em sprites, árvores instanciadas, geometrias reaproveitadas e sombra só nas peças grandes do caça.

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`. Os aviões (o do jogador e os inimigos) e os mísseis foram montados só com geometrias do Three.js, sem modelo baixado. A orientação do avião usa quaternion nos eixos do próprio avião (manche, leme e rolagem separados), por isso inclinar + puxar curva, e de ponta-cabeça os comandos invertem como num avião de verdade.
