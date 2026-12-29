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

1. **Forma** — caça com fuselagem afilada, radome, canopy em gota com piloto e HUD, LERX, asas enflechadas, entradas de ar com túnel e pás do compressor, cauda dupla, bocais com pétalas vetoriais, míssil nas pontas das asas, tanque sob as asas, luzes de navegação e strobe piscando. Inimigos com a mesma silhueta, boca de entrada de ar, míssil e luzes.
2. **Material** — pintura procedural em canvas 2048 (painéis, rebites, sujeira, fuligem, marcações) com mapas de relevo e rugosidade procedurais, para a luz quebrar na superfície como metal de verdade. Reflexo de ambiente do pôr do sol via PMREM (borrado por rugosidade), canopy físico com clearcoat e índice de refração. Mar com ondas em quatro escalas, espuma nas cristas e anel de espuma animado ao redor das ilhas, caminho dourado do sol com glitter.
3. **Luz** — sol baixo dourado mais forte com sombras suaves (1024 no celular, 2048 no computador), hemisférica céu/mar, preenchimento frio, rim light, ACES calibrado e vinheta com correção de cor de cinema (overlay barato, sem pós-processamento pesado).
4. **Atmosfera** — céu em shader com degradê completo, halo e núcleo do sol, raios crepusculares falsos, faixas de nuvem em duas frequências, estrelas fracas no alto, névoa dourada, haze no horizonte e nuvens com borda dourada e base escura.
5. **Partículas** — rastro de condensação em fitas mais longas e densas, vapor sobre as asas, pós-combustão azul com diamantes de choque ao acelerar com Shift, clarão da metralhadora, poeira no ar, explosões com flash e luz.
6. **Movimento** — câmera com atraso, balanço e tremida, campo de visão que abre com velocidade e pós-combustão, microvibração, asas flexionando e aileron/elevator/rudder mexendo com as entradas. Ilhas com relevo por ruído (não cone perfeito), rochas na beira, árvores instanciadas e cor por altura.

**Qualidade adaptativa**: o jogo detecta aparelho fraco (toque, pouca memória/núcleos, tela pequena) e ajusta resolução interna, sombra, nuvens, poeira e detalhe miúdo; durante o voo, se o fps cair, a resolução interna baixa sozinha e volta a subir quando sobra fôlego. Meta: 60 fps no Galaxy A15; no computador, resolução e sombras vão mais alto.

Limite honesto: sem modelo 3D externo nem texturas fotográficas, o teto é um jogo web bonito e convincente, não um AAA de console. Com um modelo pronto de boa qualidade (Sketchfab/Poly Pizza), o realismo sobe mais um nível.

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`. Os aviões (o do jogador e os inimigos) e os mísseis foram montados só com geometrias do Three.js, sem modelo baixado. A orientação do avião usa quaternion nos eixos do próprio avião (manche, leme e rolagem separados), por isso inclinar + puxar curva, e de ponta-cabeça os comandos invertem como num avião de verdade.
