# Inspeção visual do Design System MUV

**Etapa 24.5 · 29 de novembro de 2026**

**Situação · Aguardando aprovação visual do responsável**

A revisão cobriu os 58 exemplos de `/dev/design-system`, com prioridade para as 20 famílias de cards. Os critérios foram ler percurso, situação, valor e próxima ação na ordem esperada, preservar a identidade MUV e manter títulos, dados e controles legíveis em espaço estreito.

## Referências originais

As imagens foram abertas a partir de `prototipo.zip`. A numeração segue o [inventário de telas](../../INVENTARIO_TELAS.md#índice-de-capturas-originais).

| Capturas | O que orientou a revisão |
| --- | --- |
| 01 e 05 · Minhas viagens e revisão de proposta | Percurso e valor em destaque, ações primárias em verde, metadados menores e separadores discretos. |
| 17 e 29 · Resultados de pesquisa | Imagem com função de identificar o veículo, seleção por contorno de marca e preço destacado junto à ação. |
| 19 · Painel do prestador | Indicadores com valor grande, contexto curto e superfície branca. |
| 31 · Detalhes de veículo | Fotografia como elemento dominante da identificação veicular, seguida de informações agrupadas e de um percurso fácil de localizar. |
| 42 e 74 · Notificações e histórico | Evento e situação legíveis com metadados secundários. Em histórico, a composição original é tabular e o card do catálogo propõe um resumo cronológico. |

A comparação usou as capturas desktop originais para composição e identidade. A organização em telas estreitas foi avaliada nas capturas do próprio catálogo. As duas imagens de veículo já existentes nas amostras foram utilizadas como ilustrações fictícias de categoria.

## Inspeção das capturas e correções

| Aspecto | Problema observado | Resultado observado na revisão |
| --- | --- | --- |
| Composição e proporção | A abertura escura ocupava uma faixa alta e competia com os primeiros exemplos. Os cards curtos e seus palcos se esticavam para acompanhar os vizinhos. | A abertura em superfície clara trouxe os exemplos para cima. As amostras e os cards assumem a altura do próprio conteúdo. |
| Hierarquia e tipografia | Títulos tinham de disputar largura com selos. A solicitação e a autorização exibiam identificadores quebrados no mobile. | Em espaço estreito, o selo fica abaixo da identificação. Em espaço largo, ocupa uma coluna lateral. Os títulos da solicitação e do frete identificam a modalidade e o código aparece como metadado. |
| Percurso, valores e ações | Os trechos em cinza pareciam ter o mesmo peso dos demais dados. O preço podia parecer secundário e botões vizinhos competiam pela atenção. | O percurso usa uma superfície verde clara com marcadores e cidades em negrito. Lê-se lado a lado no desktop e de cima para baixo no mobile. O total tem destaque numérico e a próxima ação usa o botão primário. |
| Densidade e alinhamento | Caixas internas repetidas pesavam em cards de recursos. O indicador ocupava uma linha adicional apenas para o valor. | As fichas usam separadores e alinhamento comum para rótulos e valores. O indicador coloca o número junto ao título quando há espaço. A tipografia das informações segue os tokens da Inter. |
| Cores, estados e seleção | O ícone selecionado se confundia com a superfície verde dos cards de categoria e atuação. No caso ampliado a 150%, a palavra “passageiros” ficou dividida no meio. | Borda, rádio e fundo sinalizam a seleção. O ícone ganha superfície própria e sai da composição estreita para dar espaço ao nome. Azul e âmbar continuam associados a estados escritos. |
| Componentes básicos e fundamentos | O selo “Interrompido” quebrava a última letra em mobile e desktop. O exemplo de cabeçalho partia o título para acomodar uma ação lateral. A paleta desktop deixava um swatch isolado na última linha. | A coluna de situação ganhou espaço. O cabeçalho empilha a ação quando a amostra é estreita. As cores da identidade e neutras ocupam duas linhas no desktop, seguidas pelos cinco estados semânticos. |
| Diálogo de proposta | Uma linha acima dos valores duplicava a separação feita pelo cabeçalho. | Os valores começam diretamente no corpo do diálogo. O foco inicial fica visível em “Fechar detalhes”. |

## Capturas

Os PNGs de desktop foram gerados em **1440 × 1000** e os de mobile em **390 × 844**. Os recortes seguem linhas completas do catálogo e mantêm a escala nativa. A linha de 320 px usa **texto a 150%**, alto contraste e movimento reduzido.

| Evidência | Antes | Depois |
| --- | --- | --- |
| 1440 px · Abertura | [Ver](antes/1440/catalogo.png) | [Ver](depois/1440/catalogo.png) |
| 1440 px · Cards | [1](antes/1440/cards-01.png) · [2](antes/1440/cards-02.png) · [3](antes/1440/cards-03.png) · [4](antes/1440/cards-04.png) · [5](antes/1440/cards-05.png) · [6](antes/1440/cards-06.png) | [1](depois/1440/cards-01.png) · [2](depois/1440/cards-02.png) · [3](depois/1440/cards-03.png) · [4](depois/1440/cards-04.png) · [5](depois/1440/cards-05.png) · [6](depois/1440/cards-06.png) |
| 1440 px · Fundamentos | [1](antes/1440/fundamentos-01.png) · [2](antes/1440/fundamentos-02.png) · [3](antes/1440/fundamentos-03.png) | [1](depois/1440/fundamentos-01.png) · [2](depois/1440/fundamentos-02.png) · [3](depois/1440/fundamentos-03.png) |
| 1440 px · Componentes básicos | [1](antes/1440/componentes-01.png) · [2](antes/1440/componentes-02.png) · [3](antes/1440/componentes-03.png) · [4](antes/1440/componentes-04.png) | [1](depois/1440/componentes-01.png) · [2](depois/1440/componentes-02.png) · [3](depois/1440/componentes-03.png) · [4](depois/1440/componentes-04.png) |
| 1440 px · Navegação | [1](antes/1440/navegacao-01.png) · [2](antes/1440/navegacao-02.png) | [1](depois/1440/navegacao-01.png) · [2](depois/1440/navegacao-02.png) |
| 390 px · Abertura | [Ver](antes/390/catalogo.png) | [Ver](depois/390/catalogo.png) |
| 390 px · Cards | [1](antes/390/cards-01.png) · [2](antes/390/cards-02.png) · [3](antes/390/cards-03.png) · [4](antes/390/cards-04.png) · [5](antes/390/cards-05.png) · [6](antes/390/cards-06.png) · [7](antes/390/cards-07.png) · [8](antes/390/cards-08.png) · [9](antes/390/cards-09.png) · [10](antes/390/cards-10.png) · [11](antes/390/cards-11.png) | [1](depois/390/cards-01.png) · [2](depois/390/cards-02.png) · [3](depois/390/cards-03.png) · [4](depois/390/cards-04.png) · [5](depois/390/cards-05.png) · [6](depois/390/cards-06.png) · [7](depois/390/cards-07.png) · [8](depois/390/cards-08.png) · [9](depois/390/cards-09.png) · [10](depois/390/cards-10.png) · [11](depois/390/cards-11.png) |
| 390 px · Fundamentos | [1](antes/390/fundamentos-01.png) · [2](antes/390/fundamentos-02.png) · [3](antes/390/fundamentos-03.png) · [4](antes/390/fundamentos-04.png) · [5](antes/390/fundamentos-05.png) | [1](depois/390/fundamentos-01.png) · [2](depois/390/fundamentos-02.png) · [3](depois/390/fundamentos-03.png) · [4](depois/390/fundamentos-04.png) · [5](depois/390/fundamentos-05.png) |
| 390 px · Componentes básicos | [1](antes/390/componentes-01.png) · [2](antes/390/componentes-02.png) · [3](antes/390/componentes-03.png) · [4](antes/390/componentes-04.png) · [5](antes/390/componentes-05.png) · [6](antes/390/componentes-06.png) · [7](antes/390/componentes-07.png) · [8](antes/390/componentes-08.png) · [9](antes/390/componentes-09.png) | [1](depois/390/componentes-01.png) · [2](depois/390/componentes-02.png) · [3](depois/390/componentes-03.png) · [4](depois/390/componentes-04.png) · [5](depois/390/componentes-05.png) · [6](depois/390/componentes-06.png) · [7](depois/390/componentes-07.png) · [8](depois/390/componentes-08.png) · [9](depois/390/componentes-09.png) |
| 390 px · Navegação | [1](antes/390/navegacao-01.png) · [2](antes/390/navegacao-02.png) · [3](antes/390/navegacao-03.png) | [1](depois/390/navegacao-01.png) · [2](depois/390/navegacao-02.png) · [3](depois/390/navegacao-03.png) |
| 320 px · Texto ampliado | [Solicitação](antes/320/solicitacao-150.png) · [Categoria](antes/320/categoria-150.png) | [Solicitação](depois/320/solicitacao-150.png) · [Categoria](depois/320/categoria-150.png) |
| Estados interativos | — | [Proposta em desktop](depois/1440/proposta-aberta.png) · [Proposta em mobile](depois/390/proposta-aberta.png) · [Prestador selecionado](depois/390/prestador-selecionado.png) |

## Verificações automatizadas

- Playwright Core 1.65.1, instalado em `/tmp/muv-inspection-tools`, e Chromium 143.0.7499.192, reaproveitado de `/tmp/muv-browser`. O Vite serviu a rota em loopback. A inspeção usou dados fictícios locais.
- Asserções de contagem por seção, fonte carregada e ausência de erro JavaScript. Reflow medido em 320, 390, 768, 1024 e 1440 px, no padrão e com texto a 150%, alto contraste e movimento reduzido.
- Em 390 px, busca sem acento, limpeza de pesquisa, abertura da proposta por teclado, fechamento com Escape, retorno do foco, seleção de prestador e categoria, leitura de notificação, troca da prévia entre 390 e 1440 px e verificação de armazenamento intacto. No desktop, abertura e fechamento do diálogo com devolução do foco.
- `npm run build`, `npm run lint`, `git diff --check` e inspeção de whitespace dos arquivos de texto novos. `git status --short` foi usado para conferir as alterações locais.

A avaliação de composição, cor, leitura e proporção foi feita abrindo as imagens antes e depois. A automação verificou dimensões e comportamentos amostrais. A inspeção de 320 px foi dirigida aos cards de solicitação e categoria. Os demais tamanhos auxiliares e estados interativos fora das capturas ficam fora da cobertura visual. O ensaio usa Chromium com emulação de viewport, e a validação em aparelhos reais, outros navegadores e com leitor de tela externo permanece pendente.

As correções desta revisão estão no catálogo. A aplicação dos padrões às páginas funcionais fica condicionada à aprovação visual do responsável. O incremento seguinte, após a aprovação, é aplicar os padrões aprovados começando pelos cards da jornada de frete.
