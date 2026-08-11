* **Bleeding / Full-Bleed Sections**
* **O que é:** Elementos gráficos, backgrounds ou imagens que se estendem até as bordas físicas da tela (100% viewport width), quebrando a grade de conteúdo centralizada.
* **Por que usar:** Cria impacto visual instantâneo na Hero section, passa sensação de modernidade e imersão, e serve para fazer transições visuais marcantes entre seções.


* **Visual Hierarchy (Hierarquia Visual Focada)**
* **O que é:** Uso estratégico de escala, peso tipográfico e contraste de cor para guiar o olho do usuário em uma ordem de leitura predeterminada (Título $\rightarrow$ Subtítulo $\rightarrow$ CTA).
* **Por que usar:** Garante que o visitante processe a proposta de valor principal antes de tomar a decisão de rolar a página ou clicar no botão.


* **Color Blocking & Contrast Alternation**
* **O que é:** Alternância do fundo das seções entre tons claros, escuros ou cores de marca ao longo do scroll (ex: Hero escura $\rightarrow$ Features clara $\rightarrow$ Depoimentos escura).
* **Por que usar:** Cria divisões de contexto intuitivas sem a necessidade de linhas ou divisores explícitos, reduzindo a fadiga de leitura.


* **Whitespace / Negative Space**
* **O que é:** Uso deliberado de grandes margens e padding entre blocos de texto e componentes visuais.
* **Por que usar:** Aumenta a legibilidade, passa sensação de produto de alto valor (*premium*) e evita a sobrecarga cognitiva do usuário.


*  Bento Grid Layout
* **O que é:** Organização de recursos/features em um grid de cartões arredondados de tamanhos variados (popularizado pela Apple e produtos SaaS).
* **Por que usar:** Permite agrupar informações heterogêneas de forma altamente organizada, responsiva e visualmente atraente.


* **F-Pattern & Z-Pattern Layouts**
* **O que é:** Disposição de elementos acompanhando o movimento natural dos olhos ao varrer uma página web (Z para páginas visuais/landing pages simples; F para seções densas de texto).
* **Por que usar:** Posiciona informações cruciais e botões de CTA exatamente nos pontos de maior fixação ocular.


* **Sticky/Floating Navigation & Sticky CTAs**
* **O que é:** Headers de navegação ou botões de conversão que ficam fixos no topo ou rodapé conforme o usuário rola a página.
* **Por que usar:** Mantém o ponto de conversão a um clique de distância em qualquer estágio de navegação, aumentando a taxa de conversão em telas longas (especialmente no mobile).


* **Micro-interações e Feedback Visual**
* **O que é:** Animações sutis disparadas por ações do usuário (hover em botões, ripple effects, mudanças de estado em cards).
* **Por que usar:** Torna a interface viva, sinaliza usabilidade (*affordance*) e recompensa a ação do usuário de forma prazerosa.


* **Scroll-Triggered Animations & Parallax**
* **O que é:** Animações e efeitos de profundidade acionados conforme o usuário rola a página (fade-ins, montagem de dashboards, movimento diferencial entre fundo e primeiro plano).
* **Por que usar:** Mantém o engajamento durante o scroll e guia a narrativa do produto passo a passo de forma interativa.


* **Dark Mode Toggle / Dynamic Theming**
* **O que é:** Suporte a temas escuros/claros adaptáveis ao sistema do usuário ou via chaveador na UI.
* **Por que usar:** Aumenta a acessibilidade e o conforto visual, além de atrair um público técnico que prefere navegação em *dark mode*.


* **Directional Cues (Pistas Direcionais)**
* **O que é:** Setas, linhas verticais de conexão, olhares de fotos de pessoas apontando para o formulário ou gradientes que guiam o olhar para baixo/para um elemento.
* **Por que usar:** Direciona a atenção involuntária do usuário para a ação desejada (preenchimento de formulário ou clique no CTA).


* **Gassmorphism & Neumorphism**
* **O que é:** Uso de fundos translúcidos com efeito de desfoque (`backdrop-filter: blur()`) ou sombras suaves simulando relevo real na UI.
* **Por que usar:** Confere um aspecto futurista e de camada tecnológica, muito utilizado em plataformas SaaS e Web3.


* **Skeleton Loaders & Progressive Image Loading**
* **O que é:** Estruturas visuais cinzas que simulam o layout enquanto o conteúdo carrega, além do carregamento progressivo de mídia.
* **Por que usar:** Melhora a percepção de velocidade (*perceived performance*) e evita saltos bruscos de layout (CLS - Cumulative Layout Shift).


* **Gated Content / Interactive Preview Pattern**
* **O que é:** Demonstração parcial do produto/ferramenta na própria tela com um bloqueio suave convidando ao cadastro para liberar o restante.
* **Por que usar:** Gera valor imediato e usa o viés de compromisso para converter o usuário após ele interagir com a preview.


* **Logo Cloud / Marquee de Prova Social**
* **O que é:** Faixa com logos de clientes ou parceiros, estática ou em scroll horizontal contínuo (marquee).
* **Por que usar:** Transfere confiança por associação de marca logo após a proposta de valor, sem exigir leitura pesada.


* **Split Layout**
* **O que é:** Composição em duas metades (texto + mídia ou dois blocos de conteúdo) com contraste forte de cor, tipografia ou imagem.
* **Por que usar:** Separa mensagem e prova visual em um único viewport, comum em heroes de produto e landing pages B2B.


* **Scroll Snap / Seções Full-Viewport**
* **O que é:** Seções com altura de viewport que “encaixam” no scroll (`scroll-snap`), criando ritmo de slides verticais.
* **Por que usar:** Controla o pacing da narrativa e garante que cada bloco seja consumido como uma unidade completa.


* **Horizontal Scroll Section**
* **O que é:** Trecho da página em que o conteúdo avança no eixo X (galeria, timeline ou features) enquanto o restante permanece vertical.
* **Por que usar:** Empacota muitos itens sem alongar demais a página e cria pausa tátil no fluxo de scroll.


* **Tipografia Fluida e Contraste Tipográfico**
* **O que é:** Escala tipográfica responsiva (ex.: `clamp`) combinada com contraste deliberado entre display e corpo.
* **Por que usar:** Mantém hierarquia legível do mobile ao desktop sem breakpoints frágeis e reforça personalidade da marca.


* **Overlapping / Depth Stacking**
* **O que é:** Elementos que invadem seções vizinhas com sobreposição, sombra e z-index, criando profundidade entre blocos.
* **Por que usar:** Quebra a monotonia de seções empilhadas e conecta visualmente mídia e copy.


* **Asymmetric / Broken Grid**
* **O que é:** Grade irregular com colunas desalinhadas, offsets e spans assimétricos (além do bento uniforme).
* **Por que usar:** Transmite editorialidade e energia criativa, útil para estúdios, portfólios e marcas lifestyle.


* **Pricing Psychology Layout**
* **O que é:** Tabela de planos com ênfase visual no tier recomendado (escala, borda, badge) e âncoras de preço.
* **Por que usar:** Guia a escolha do plano-alvo e reduz paralisia de decisão na dobra comercial.


* **FAQ Accordion / Progressive Disclosure**
* **O que é:** Perguntas e respostas reveladas sob demanda (accordion), expondo detalhe só quando o usuário pede.
* **Por que usar:** Remove objeções sem poluir a landing e mantém a página enxuta.


* **Comparison Matrix**
* **O que é:** Tabela comparativa entre o produto e a alternativa (concorrente ou método tradicional).
* **Por que usar:** Torna diferenciais escaneáveis e acelera a decisão racional do comprador.


* **Risk Reversal / Trust Strip**
* **O que é:** Faixa de garantia, selos de segurança, conformidade (LGPD) e políticas de reembolso próximas ao CTA.
* **Por que usar:** Reduz fricção emocional na conversão ao sinalizar que o risco está do lado do produto.


* **Background Video / Cinematic Hero**
* **O que é:** Hero com vídeo em loop (muted, autoplay) como plano de fundo, com tipografia e CTA legíveis por cima.
* **Por que usar:** Entrega atmosfera e prova de produto em segundos, com mais presença que foto estática.


* **Staggered Reveal / Orchestration**
* **O que é:** Entrada sequenciada de elementos (stagger) com delays curtos, coreografando a montagem da seção.
* **Por que usar:** Direciona a ordem de atenção e deixa a interface parecer polida sem depender de parallax.


* **Magnetic CTA / Cursor Affordance**
* **O que é:** Botão ou alvo interativo que se desloca sutilmente em direção ao cursor (efeito magnético), em desktop.
* **Por que usar:** Aumenta playfulness e affordance do CTA principal; deve degradar graciosamente em touch e reduced motion.