# Jogo de Avião — Último Voo

Protótipo jogável de voo em Three.js, com **mapa único**: aeroporto numa ilha grande a sudoeste, canyon numa faixa de montanhas a leste e mar com batalha no meio. A **missão completa** voa tudo isso sem corte, e as três fases separadas continuam para treinar: mar e inimigos (com o aeroporto no mapa), o canyon do filme e o aeroporto em terra para pousar, abastecer, fazer o checklist e decolar. A movimentação imita um avião de verdade: dá para fazer giros completos e voar de ponta-cabeça. A **tela inicial** é limpa: só o título, **★ Missão completa**, **Fase 1**, **Fase 2**, **Fase 3** e, embaixo, **Controle** (toca para trocar entre analógicos, inclinação e botões), **Tela cheia** e **⚙ Configurações**, sem parede de texto. As explicações ficam nas dicas curtas dentro de cada fase e neste README. O botão **Configurações** (⚙), no topo da tela durante o voo, pausa o jogo de verdade e abre um painel para trocar de fase, de controle e de gráfico a qualquer hora, sem voltar para a tela inicial. **Esc** ou **P** também abre e fecha o painel.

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
- **Celular, dois analógicos (padrão)**: o **analógico esquerdo gira** o avião para os lados, de forma proporcional (empurrar pouco gira devagar, até o fim gira rápido; soltar volta ao centro e mantém a inclinação). O **analógico direito é o manche**: **puxe para baixo para subir** o nariz e **empurre para cima para descer**, também proporcional. Para fazer a curva, **incline com o polegar esquerdo e puxe com o direito ao mesmo tempo**. Os dois funcionam juntos, com dedos diferentes, e os botões também respondem ao mesmo tempo.
- **Motor no celular**: controle deslizante vertical ao lado do analógico esquerdo; arraste para cima para acelerar e para baixo para frear.
- **Botões que sobram no celular**: leme Q/E pequeno acima do analógico esquerdo, **Giro** (na Fase 3 vira **Freio** segurado), **Míssil** (Fase 1) e o botão grande acima do analógico direito: **Tiro** na Fase 1, **Bomba** na Fase 2 e **Trem** na Fase 3. Em **Configurações**, na tela inicial ou no meio do voo, dá para trocar entre **analógicos**, **inclinação** e **botões** antigos de girar e puxar/empurrar, valendo na hora e sem reiniciar a fase; a escolha fica guardada no aparelho. Se a inclinação for negada, o jogo avisa e mantém o controle anterior; ao voltar ao voo inclinando, a posição segurada do celular vira o centro. No modo botões, arrastar o dedo na tela também pilota. No computador, o teclado continua igual.
- **Celular, modo inclinação**: pilotar só inclinando o celular, deitado (funciona em pé também). **Inclinar para a esquerda/direita gira** o avião para o mesmo lado, de forma proporcional; **puxar a parte de cima do celular na sua direção sobe** o nariz e **empurrar para longe desce**, como o manche invertido. Ao decolar, a posição do celular vira o **centro**; o botão **Calibrar** durante o voo recentraliza sem pausar, e um indicador pequeno no canto mostra a inclinação atual. Os analógicos somem da tela e sobram os botões de ação: leme Q/E, **Giro**, **Míssil** (Fase 1), **Tiro/Bomba**, motor deslizante e **Calibrar**. No iPhone, o sensor pede permissão no toque que liga o modo ou decola; se a permissão for negada ou o aparelho não tiver sensor, o jogo avisa e volta aos analógicos sem quebrar. Entrar ou sair da tela cheia, travar a tela deitada ou girar o celular recalibra o centro sozinho depois que a tela assenta, na posição em que você segura o celular, para os comandos nunca inverterem; o botão **Calibrar** mostra **Calibrado ✓** e o pontinho do indicador volta ao centro.
- **Configurações**: o topo do voo fica limpo, só com o HUD essencial e o botão **⚙ Configurações**. O painel pausa tempo, inimigos, timer do canyon e checklist, e reúne **Continuar voando**, troca de **fase** (na missão completa, escolher uma fase separada sai da missão), troca de **controle**, **gráfico** (qualidade automática, alta ou leve, mais as seis camadas), **som e música**, **tela cheia**, **reiniciar a fase** e **voltar à tela inicial**.

### Som e música

Tudo é gerado por código com Web Audio, sem arquivo de áudio externo, para o jogo continuar leve no celular. O som só começa depois do primeiro toque ou tecla, como o navegador exige.

- **Motor**: ruído de turbina com tom grave que acompanha velocidade e acelerador. Em cruzeiro fica grave e discreto, abre no pós-combustor e, no chão, fica em marcha lenta e sobe ao acelerar na pista. Machucado, o motor falha de leve.
- **Vento**: só aparece com causa, em curva forte, descida rápida ou giro completo, e some no voo reto e nivelado.
- **Metralhadora**: som grave e pesado de canhão de avião, com corpo, estalo e eco curto, gerado por código. O tiro inimigo é o mesmo canhão ouvido de longe, e o impacto na sua fuselagem é uma pancada metálica com corpo grave.
- **Avisos que ajudam a jogar**: apitos da sua trava de míssil subindo de tom até travar, apitos acelerando enquanto um inimigo trava um míssil em você, aviso do radar do canyon cada vez mais urgente, trem de pouso baixando, recolhendo e travando, toque na pista, item do checklist confirmado, bomba caindo com assobio e explodindo, e inimigo derrubado com som próprio.
- **Torre**: frases curtas na aproximação, no toque, na liberação da pista e na decolagem, sempre com o texto na tela. Se o navegador tiver voz em português do Brasil, ela fala; se não tiver, fica só o texto, sem travar nem usar voz em outra língua.
- **Música de fundo**: trilha gerada por código, clima de filme de voo ao pôr do sol. Acalma no menu e no aeroporto e sobe de intensidade e andamento na batalha e no canyon, com bateria só nas cenas fortes. O volume dela fica abaixo dos avisos de propósito.
- **Controles em Configurações**: **efeitos** e **música** ligam e desligam separados, com **volume** ajustável. A escolha fica guardada no aparelho.
- **Tela cheia**: botão na **tela inicial**, fora das Configurações (também continua dentro do painel). No celular, entra em tela cheia e tenta virar para deitado; se o navegador não deixar travar a orientação, mostra a dica para virar o celular. Tocando de novo, sai da tela cheia e destrava a orientação quando possível.
- **Instalar no celular como aplicativo**: em **⚙ Configurações → Jogo**, o botão **Instalar no celular** aparece quando o navegador permite instalar; se ele não aparecer, use o menu do navegador → **Adicionar à tela inicial**. Instalado, o **Último Voo** ganha ícone na tela inicial, abre em tela cheia deitado, sem barra do navegador, e depois da primeira abertura funciona também **sem internet** (o jogo fica guardado no aparelho). A tela inicial do jogo continua limpa, só com os botões.

### Armas e combate

- **Espaço** (ou botão **Tiro** segurado): metralhadora. Mire com a cruz no meio da tela; o tiro tem uma ajuda de mira generosa.
- **Míssil com trava**: segure um inimigo perto da cruz de mira por cerca de 0,8 segundo. O marcador fecha sobre ele, apita e fica vermelho: **alvo travado**. Aí aperte **M** ou o botão **Míssil**. Sem trava, não lança. O míssil sai da asa com fumaça e persegue o alvo, com curva limitada. São 6 mísseis, recarregando 1 a cada 4 segundos; o contador fica no topo da tela. Ao travar, o inimigo **quebra forte** para sair da mira; tiro passando perto também faz ele desviar. E ele se defende igual a você: com o seu míssil a caminho, **solta chamas e vira forte**, e o míssil pode ir atrás das chamas. De longe ele engana quase sempre; **atire de perto** ou espere ele gastar as chamas. Se você travar e demorar para lançar, ele também pode soltar chamas e quebrar a sua trava.
- **Poucos inimigos de cada vez**: **1 por vez** no começo e na batalha da missão, **2** só nas ondas seguintes da Fase 1 e na reta final da missão, nascendo longe e vindo. Uns vêm de frente, outros perseguem por trás, outros patrulham.
- **Perseguição de verdade**: o inimigo mira num ponto **atrás de você**, a distância de tiro, segurando a distância com o motor, em vez de colar no seu bico. Se colar, passar ou você reverter para a frente dele, ele **passa reto abrindo distância** e volta em curva larga, como avião de verdade. E quando **você fica atrás dele**, ele **foge**: acelera, zigue-zague largo, sobe e desce, sem rodear de volta. A curva dele é mais larga que a sua: quem vira fechado é você. Acelere atrás dele e atire na fuga.
- **Inimigos atiram de volta**: rajadas de verdade de traçantes laranja quando estão em posição atrás de você, com clarão na metralhadora deles, som de canhão ao longe e aviso **Inimigo atirando — desvie!** na tela. A mira deles é imperfeita de propósito e há pausa entre as rajadas: voar reto é perigoso, virar faz errar.
- **Integridade do seu avião**: placa discreta no topo direito, de 100% até zero. Ser atingido treme a tela leve, pisca vermelho nas bordas e faz som de impacto. Abaixo da metade sai **fumaça**; perto do fim, **fogo e perda de força**. Em zero você é **abatido**: o avião cai girando e a animação de queda de sempre fecha a saída. Na missão completa, ser abatido na batalha abre **missão interrompida na etapa 3**, com continuar da etapa.
- **Radar**: círculo discreto no canto esquerdo, abaixo dos mostradores. Você é a setinha no centro, o topo do radar é a frente do avião, inimigos são pontos vermelhos (o **ás**, rosa) e **míssil vindo é o ponto laranja piscando**. O aviso na tela diz de onde ele vem (frente, trás, esquerda ou direita) e a distância. **Segurar o radar** (ou a tecla **C** no computador) gira a câmera por cima do avião e **olha para trás**, mostrando quem vem na sua cola para você entender como fazer a curva e ficar atrás dele; soltou, a câmera volta para a frente. Os controles continuam respondendo enquanto olha para trás, nos três modos, e os pontos do radar continuam andando. Se o dedo escorregar para fora do radar segurando, continua olhando até soltar.
- **Sem menu de copiar**: segurar qualquer botão, o HUD, o radar ou os analógicos não seleciona texto nem abre o menu **Copiar / Selecionar tudo** do Android que travava a tela. Seleção de texto, menu de contexto e arrastar imagem estão desligados no jogo inteiro, sem impedir toque, clique nem a rolagem das Configurações.
- **Míssil inimigo**: não é só o ás. Qualquer inimigo em posição de perseguição pode travar um míssil em você, um de cada vez, com **apitos acelerando** por cerca de 2,3 segundos antes de lançar (o ás, da onda 2 e da reta final da missão, trava um pouco mais rápido e aparece rosa no radar). O míssil persegue com curva limitada e dano alto, mas não é morte instantânea, e dá tempo de desviar: aviso, chamas e curva forte.
- **Chamas (flares)**: botão **Chamas** grande no meio dos botões de arma, ou tecla **F**. São 6 cargas, recarregando 1 a cada 6 segundos. A receita é a dica da tela: **aviso de míssil, solte as chamas e vire forte junto** — o míssil vai atrás das chamas e explode nelas. Soltar cedo demais, tarde demais ou voando reto nem sempre salva. Soltar durante a trava quebra a trava antes do lançamento.
- **Ondas na Fase 1**: derrubar os 10 da primeira onda não encerra mais o voo: vêm ondas seguintes um pouco mais difíceis, com reparo parcial entre elas, contador da onda no topo e **recorde de derrubados numa saída guardado no aparelho**, mostrado na tela de fim. Na missão completa a batalha continua sendo derrubar **5 no total, em sequência**, na dificuldade da primeira onda.

### Queda e batida

- Bater na **água** ou na **ilha** agora tem consequência: animação de queda de uns 4 segundos, com controles desligados, e depois a tela de fim mostrando o que aconteceu, os inimigos abatidos e o tempo.
- **Água devagar e nivelado**: pouso forçado no mar, com espirro, espuma e anéis de onda; o avião flutua um pouco, inclina e afunda devagar com bolhas.
- **Água rápido ou mergulhando**: impacto forte, explosão com o espirro e afunda mais rápido.
- **Ilha rápido**: explosão, destroços voando, cratera, fogo e fumaça preta residual, avião tombando até parar.
- **Praia devagar e nivelado**: desliza na areia levantando poeira e para inteiro.
- O aviso no topo avisa perto da água ou perto da ilha. **Voar de novo** recomeça limpo; **Continuar livre** depois de uma queda recomeça voando livre.

A seta no topo da tela aponta para o inimigo mais próximo, com a distância, e o radar no canto esquerdo mostra todos ao redor. As ondas da Fase 1 continuam até você ser abatido ou bater; o recorde de derrubados fica guardado no aparelho.

- **Aeroporto no mapa da Fase 1**: a ilha grande a sudoeste tem o aeroporto completo. Chegue perto e devagar (abaixo de uns 260 km/h) que a aproximação começa: baixe o trem, pouse, abasteça, faça o checklist, **repare a integridade** e decole de volta ao mar para continuar a batalha de onde parou. De longe, a ilha e a faixa de montanhas do canyon aparecem como silhueta na neblina; o detalhe só entra de perto, para não pesar no celular.

- **Camadas em Configurações**: liga e desliga forma, material, luz, atmosfera, partículas e movimento, para ver o que cada camada visual faz. A qualidade pode ficar **automática** (o jogo ajusta sozinho), **alta** (mais nítida) ou **leve** (mais fluida).

## Técnica

Melhoria visual em camadas, uma por vez, sem mudar a lógica do jogo:

1. **Forma** — caça e inimigos montados por código, peça por peça: fuselagem afilada, nariz pontudo, canopy em gota com piloto, asas enflechadas, entradas de ar, cauda dupla, bocais, mísseis e tanques. Os inimigos usam a mesma silhueta procedural, em vermelho escuro com faixa amarela. Chamas, pós-combustão, rastro nas pontas das asas, vapor, strobe e luzes de navegação ficam por cima do avião, e as superfícies móveis e a flexão das asas respondem aos comandos.
2. **Material** — pintura procedural em canvas 2048 (painéis, rebites, sujeira, fuligem, marcações) com mapas de relevo e rugosidade procedurais, para a luz quebrar na superfície como metal de verdade. Reflexo de ambiente do pôr do sol via PMREM (borrado por rugosidade), canopy físico com clearcoat e índice de refração. Mar com ondas em quatro escalas, espuma nas cristas e anel de espuma animado ao redor das ilhas, caminho dourado do sol com glitter.
3. **Luz** — sol baixo dourado mais forte com sombras suaves (1024 no celular, 2048 no computador), hemisférica céu/mar, preenchimento frio, rim light, ACES calibrado e vinheta com correção de cor de cinema (overlay barato, sem pós-processamento pesado).
4. **Atmosfera** — céu em shader com degradê completo, disco e halo do sol controlados (brilho forte só perto dele, sem estourar a tela), raios crepusculares falsos, estrelas fracas no alto, névoa dourada, haze no horizonte e nuvens com volume em três alturas: sombreamento interno, borda dourada do lado do sol e base escura.
5. **Partículas** — rastro de condensação em fitas mais longas e densas, vapor sobre as asas, pós-combustão azul com diamantes de choque ao acelerar com Shift, clarão da metralhadora, poeira no ar, explosões com flash e luz.
6. **Movimento** — câmera com atraso, balanço e tremida, campo de visão que abre com velocidade e pós-combustão, microvibração. Ilhas mais naturais: relevo com ruído em várias escalas e malha mais densa, cor por altura com variação suave, faixa de areia molhada, espuma na beira, rochas e árvores instanciadas com cor variada.

**Qualidade adaptativa**: o jogo detecta aparelho fraco (toque, pouca memória/núcleos, tela pequena) e ajusta resolução interna, sombra, nuvens, poeira e detalhe miúdo; durante o voo, se o fps cair, a resolução interna baixa sozinha e volta a subir quando sobra fôlego. Meta: 60 fps no Galaxy A15; no computador, resolução e sombras vão mais alto.

Limite honesto: o teto é um jogo web bonito e convincente, não um AAA de console. O avião procedural é estilizado, mas mantém as superfícies móveis e a flexão das asas mexendo com os comandos.

Feito com Three.js, sem build. O código do jogo está em `index.html` e a biblioteca em `assets/three.min.js`; o push inclui só `README.md`, `index.html` e `assets/three.min.js`. Os aviões e os mísseis foram montados só com geometrias do Three.js. A orientação do avião usa quaternion nos eixos do próprio avião (manche, leme e rolagem separados), por isso inclinar + puxar curva, e de ponta-cabeça os comandos invertem como num avião de verdade.

## Nota sobre o modelo removido

Em 29/12/2026, a pedido do Júnior, o modelo 3D CC0 que tinha sido testado foi removido do carregamento e o avião procedural anterior voltou, nas duas fases e nos inimigos. O arquivo `assets/caca.js` pode continuar no repositório remoto sem uso; o jogo não o carrega mais e ele não precisa entrar nos próximos pushes.

## Fase 2 · Canyon do filme

Na tela inicial dá para escolher **Fase 1 · Mar e inimigos** ou **Fase 2 · Canyon do filme**, inspirada na missão de Top Gun: Maverick.

- Voe **baixo e rápido** pelo canyon sinuoso de paredes avermelhadas, com curvas que pedem inclinar + puxar o manche. A meta é **2:30** até a bomba no alvo; o HUD mostra o **ritmo** (adiantado ou atrasado) e a seta aponta para a próxima curva.
- **Teto do radar**: subir acima das paredes no trecho do canyon acende o aviso "o radar vai te pegar"; ficar lá por mais de 3,5 segundos encerra a missão como detectado. Bater na parede ou no chão usa a animação de queda.
- No fim do canyon, **suba por cima da montanha**, **mergulhe sobre o alvo** no vale (bunker com abertura marcada e feixe de luz) e solte a **bomba** com **M**, **Espaço** ou botão **Bomba**. A bomba cai com gravidade, sem teleguiar; o marcador no chão mostra onde ela vai cair e fica **verde** quando o impacto acerta o alvo. Errar permite tentar de novo: passar do alvo devolve você ao mergulho.
- Depois do acerto, **puxe tudo e suba** por cima da montanha de saída. O medidor de **força G** no HUD chega perto de **10G** puxando forte em alta velocidade, com a visão escurecendo nas bordas. Passar o topo cumpre a missão, com tela de fim mostrando tempo total, tempo da bomba, G máximo e avaliação.
- Falhas explicadas em português: bateu na parede, radar te pegou, errou o alvo, bateu na montanha ou não puxou o bastante na saída. **Tentar de novo** reinicia a fase; o outro botão volta para a Fase 1.

O canyon é uma malha única gerada ao longo da rota, estreita e alta para fechar a tela no celular: leito de 60 m, parede a cerca de 51 m de cada lado na altura de voo e topo a 220 m, com textura procedural de estratos, um lado na sombra e o outro no sol, contrafortes de rocha, leito texturizado com rio turquesa serpenteando, pedras e arbustos assentados no chão. Na Fase 2 as nuvens baixas somem (só nuvens altas e fracas), a névoa fica só ao longe e o HUD deitado é compacto, com um botão Bomba só. Roda leve no celular com a mesma qualidade adaptativa da Fase 1.

## Fase 3 · Aeroporto

Na tela inicial, **Fase 3 · Aeroporto** começa voando, aproximando de um aeroporto normal em terra ao entardecer, nesta ordem: primeiro pousar, depois abastecer e fazer o checklist, depois decolar de novo. Não é navio nem porta-aviões.

- **Aproximação e pouso**: pista longa com cabeceira, números, faixas e luzes acesas, luzes de aproximação, PAPI ao lado da zona de toque, torre de controle com farol, terminal, hangares, caminhão de combustível e cones no pátio, grama, árvores e montanhas ao fundo. A seta aponta para a pista e os avisos dizem se está rápido, alto, fora do eixo ou sem o trem baixado. Baixe o **trem de pouso** com **G** ou no botão **Trem** antes de tocar; o farol de pouso acende com o trem baixado.
- **Avaliação do toque**: pouso suave ou duro, no centro ou fora, velocidade no toque. Pousar **sem trem** de forma suave é pouso de barriga, com faíscas e perda de pontos, sem explodir. Toque duro demais, sair da pista em velocidade, passar do fim da pista ou bater num prédio usa a animação de queda, com texto próprio explicando o erro.
- **No chão**: o motor acelera, **Ctrl**, **Espaço** ou o botão **Freio** segurado para, e o leme **Q/E**, o giro dos analógicos, a inclinação ou os botões viram o avião devagar, sem girar como pião. Funciona nos três modos de controle e no teclado. O motor deslizante no celular vai até zero no chão, para parar de verdade.
- **Abastecimento e checklist**: ao parar na pista ou no pátio, o caminhão encosta, a mangueira liga e o medidor de combustível enche em uns 16 segundos. O checklist em português tem cinco itens para confirmar tocando: **trem de pouso**, **combustível cheio** (só confirma com o tanque cheio), **leme e superfícies** (mexem de verdade no avião), **motor** (chama e som respondem) e **luzes** (navegação e farol acendem). Dá para **pular o checklist** num botão discreto, perdendo os pontos dos itens não confirmados.
- **Decolagem**: depois do checklist, o avião já fica alinhado na cabeceira. Acelere o motor até o fim, segure o centro com Q/E e **puxe o manche a uns 165 km/h** para sair do chão; recolha o trem com **G** e suba. A tela de fim mostra a avaliação completa: pouso, checklist, decolagem, tempo total e nota final, com **Voar de novo** e **Trocar de fase**.

## Missão completa

Na tela inicial, **★ Missão completa** é um voo contínuo no mapa único, sem corte nem troca de cenário: decola do aeroporto da ilha, voa até a entrada do canyon seguindo a seta, atravessa, destrói a base, sai para o mar onde os inimigos esperam, batalha e pousa no mesmo aeroporto. As fases separadas continuam existindo para treinar.

1. **Etapa 1 · Decolagem e voo até o canyon**: o avião começa parado na pista da ilha, com o checklist curto da Fase 3 para confirmar tocando nos itens, ou pular. Depois é acelerar, decolar, recolher o trem, subir a **90 m** e seguir a seta: ela manda **contornar a faixa de montanhas pelo sul**, alinhar com a entrada e descer baixo na boca do canyon. Ninguém atira nesse trecho; o botão de ação vira **Trem**.
2. **Etapa 2 · Canyon e base**: entrando baixo na boca do canyon, começa o timer de **2:30** e o teto do radar como já são. Curvas baixas, subida por cima da montanha, mergulho e **bomba na base**. Errar a bomba não falha a missão: dá para tentar de novo, como na Fase 2. A saída é a subida forte com o medidor de **força G**.
3. **Etapa 3 · Batalha sobre o mar**: saindo do canyon, os inimigos já esperam sobre o mar, **1 por vez no começo e 2 na reta final, em sequência**. Derrube **5 no total** com a metralhadora e o míssil com trava; eles perseguem, fogem quando você fica atrás, atiram de volta, soltam chamas contra o seu míssil e lançam míssil com aviso, um ás na reta final. As **chamas (F) com curva forte** são a sua defesa. O HUD mostra quantos faltam, sua integridade e o radar.
4. **Etapa 4 · Volta e pouso**: a seta guia a saída pelo oeste, alto por cima das montanhas, e a volta ao aeroporto da ilha para a aproximação e o pouso avaliados da Fase 3. Parar na pista encerra a missão.

A **tela final** mostra tempo total, tempo do canyon e da bomba, G máximo, inimigos derrubados, nota do pouso, nota final e a avaliação, com botões para voar a missão de novo, abrir as fases separadas ou voltar à tela inicial. Se cair, bater ou for detectado no meio, a tela de **missão interrompida** diz em qual etapa parou e oferece tentar a missão inteira ou **continuar da etapa onde parou**. O melhor tempo e a melhor nota ficam guardados no aparelho e aparecem na tela final da missão; completar continuando de uma etapa não entra no recorde.

Durante a missão, **Configurações** continua pausando de verdade e trocando controle, gráfico, som e tela cheia no meio do voo. Escolher uma fase separada no painel **sai da missão completa**, e o botão avisa isso. O peso é controlado por distância e neblina: longe é silhueta, perto é detalhe, e a neblina desliza devagar ao trocar de região, sem corte na tela, para não travar no Galaxy A15.
