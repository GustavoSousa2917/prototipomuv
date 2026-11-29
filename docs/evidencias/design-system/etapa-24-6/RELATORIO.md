# MUV · Etapa 24.6 · Revisão visual do Design System

**29 de novembro de 2026 · Aguardando aprovação visual definitiva**

## Escopo e referências

Foram avaliados os 58 exemplos do catálogo, distribuídos em 7 fundamentos, 23 componentes básicos, 20 famílias de cards e 8 padrões de navegação. A revisão usou as imagens originais 01 e 17 de `prototipo.zip`, as evidências da Etapa 24.5 e seus ajustes finais. A referência original orientou a densidade das fichas, o destaque de percurso e preço e o uso de superfície branca com bordas discretas. O catálogo mantém o verde #1D695B, Inter e o logotipo MUV.

## Comparação visual

| Área | Observação nas capturas iniciais | Resultado nas capturas finais |
| --- | --- | --- |
| Catálogo | Solicitação isolada em meia linha. Os tokens competiam com a amostra e o título não indicava que era um link. | Solicitação e necessidade lado a lado quando há espaço. O ícone identifica o link individual. Os tokens ficam em uma seção expansível e ainda participam da pesquisa. |
| Fundamentos | A escala tipográfica vertical consumia espaço desproporcional ao exemplo de espaçamentos. | Linhas de demonstração mais compactas, com tamanhos e pesos preservados. Paleta, superfícies, sombras, raios, espaçamentos, ícones, dimensões e reflow foram mantidos pela distinção clara entre as amostras. |
| Componentes básicos | As abas pareciam um grupo de botões independentes. | Uma superfície reúne as abas, com destaque para a selecionada e altura mínima de 44 px. Botões, links, campos, seleção, indicadores, alertas, modais, confirmações, progresso, filtros, tabela, paginação, timeline, estado vazio, carregamento, cabeçalho e avatar foram preservados pela clareza das variantes e dos estados. |
| Navegação | A seta da conta ficava junto ao texto. Os separadores dos breadcrumbs podiam quebrar em linha separada. As ações dos cabeçalhos usavam a variante pequena. | Chevron alinhado à extremidade e invertido no menu aberto. Cada separador acompanha seu segmento. Ações do cabeçalho e da conta usam altura mínima de 44 px. Menu lateral, navegação inferior, notificações e painel de acessibilidade mantêm suas composições. |

## Revisão individual dos cards

| Família | Parecer e decisão |
| --- | --- |
| Informativo | Orientação textual, selo e ação são distintos. Composição preservada. |
| Indicador | Valor dominante e proporção legível no texto e na barra. Preservado. |
| Identificação | Atuação aparecia duas vezes. Mantida na ficha e removida do metadado. |
| Monetário | Valor vigente domina e valores de referência têm rótulos distintos. Preservado. |
| Prestador | Três imagens idênticas e dados repetidos ampliavam a rolagem. Contexto único identifica modalidade, imagem ilustrativa, categoria e disponibilidade não verificada. Cards individuais destacam identidade, avaliação, estimativa e ações. |
| Categoria de veículo | Ilustrações distinguem as duas opções e o rádio comunica a escolha. Sem pré-seleção ou limite geral de capacidade. Preservado. |
| Resumo da necessidade | Percurso e requisitos agrupados. Pareado à solicitação na grade desktop. |
| Solicitação | Percurso, estado e proposta em ordem de leitura. Preservado e pareado ao resumo. |
| Frete | Variantes detalhada e compacta em proporções próprias. Percurso, estado e valor vigente preservados. |
| Motorista | Avatar, vínculo e modalidade têm hierarquia clara. Preservado. |
| Veículo | A imagem de categoria pode ser confundida com foto cadastral. Adicionada legenda ilustrativa junto à imagem. Capacidade permanece vinculada ao veículo cadastrado. |
| Tarifa | Preço por km e mínimo são distinguíveis. Preservado. |
| Autorização | Modalidade duplicada. Mantida no grupo de dados e removida do subtítulo. |
| Convite e vínculo | A variante pendente tem ação e a ativa tem síntese. Preservadas. |
| Notificação | Selo de leitura e ação secundária distinguíveis. Preservada. |
| Avaliação | Nota textual acompanha estrelas e separa o comentário. Preservada. |
| Contestação | Estado, motivo e abertura legíveis. Preservada. |
| Achados e perdidos | Objeto e última referência ocupam posições claras. Preservado. |
| Histórico | Horários alinhados e eventos em ordem com texto. Preservado. |
| Perfil de atuação | O alerta grande repetia a seleção. Mantidos rádio, borda e retorno textual discreto anunciado como status. |

## Evidências e validação

O ZIP em `backups/MUV-Design-System-Final.zip` reúne os PNGs de antes e depois em pastas por largura. Para comparar, comece por `antes/1440/cards-01.png`, `antes/1440/cards-02.png` e `depois/1440/cards-01.png`. As séries `fundamentos-*`, `componentes-*` e `navegacao-*` cobrem os outros grupos. A pasta `depois/320` inclui texto ampliado e alto contraste. As evidências das etapas anteriores permanecem nos diretórios existentes.

A inspeção abriu os recortes dos quatro grupos antes e depois em desktop e amostras mobile e ampliadas. As imagens permitiram avaliar hierarquia, bordas, densidade, agrupamento, tipografia, ação e cor. A automação é uma verificação separada.

Playwright com Chromium 143 mediu os 58 exemplos em 320, 390, 768, 1024 e 1440 px. Foram exercitados escala padrão, texto a 125% e texto a 150% com alto contraste e movimento reduzido. A largura da página e dos elementos amostrados ficou dentro do viewport. A duração da animação de carregamento foi medida com movimento reduzido. O verde primário sobre a superfície resultou em 6,51:1 no tema padrão.

Em 390 px foram conferidos atalho para conteúdo com foco visível e desobstruído, abertura dos tokens pelo teclado, abas por setas, altura de 44 px da aba, nomes acessíveis de campo e cabeçalho de tabela, paginação desabilitada, menu móvel e Escape, busca sem acento, seleção, proposta e retorno de foco, notificação e prévias de 390 e 1440 px. As interações inspecionadas preservaram o armazenamento.

Build, lint e whitespace foram verificados com `npm run build`, `npm run lint` e `git diff --check`. Também foram executados `git status --short --branch`, `git diff --stat` e `git fsck --full`, com inspeção adicional dos arquivos novos. O Git reportou duas árvores sem referência e encerrou com código zero.

## Arquivos e estado do Git

A camada de demonstração foi refinada em `src/pages/dev/DesignSystemPage.tsx`, `DesignSystemCards.tsx`, `DesignSystemBasics.tsx`, `DesignSystemFoundations.tsx`, `DesignSystemNavigation.tsx`, `designSystemCatalog.ts` e `design-system.css`. A documentação foi atualizada em `docs/DESIGN_SYSTEM.md`, `docs/ACESSIBILIDADE.md`, `docs/PROGRESSO.md` e neste relatório. Uma cópia está em `/tmp/RELATORIO_CODEX.md`.

Branch `main`, base local `98b4aae`, com alterações de trabalho preexistentes e do incremento. O SHA-256 confirmou que o `package-lock.json` preexistente ficou intacto. O ZIP está no diretório ignorado `backups/`. A entrega corresponde à árvore de trabalho, sem staging, commit, merge ou push nesta etapa.

## Parecer e limites

A comparação de prestadores ficou mais direta e o catálogo mais fácil de percorrer, sobretudo no celular. A densidade ainda varia nas linhas que reúnem exemplos de alturas diferentes. Essa diferença preserva a proporção natural dos componentes na demonstração. Texto ampliado pode usar mais linhas, com prioridade para leitura e acesso às ações.

WCAG 2.2 AA foi referência para a revisão. A cobertura é amostral e permanece pendente em aparelhos físicos, outros navegadores, leitores de tela externos e combinações de todos os estados interativos. A porta 5173 está configurada como privada. A avaliação pelo responsável condiciona qualquer aplicação às páginas funcionais.
