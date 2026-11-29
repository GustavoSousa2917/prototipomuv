# MUV · Auditoria da Etapa 24.8

## Escopo e referências

Continuidade na branch `work/etapa-24-7-design-system`, baseada em `98b4aae`.
A auditoria usou o inventário, as rotas cadastradas na Central, as decisões aprovadas
e as evidências da Etapa 24.7. A consulta ao endereço do Figma retornou indisponível
no ambiente. A comparação visual usou as imagens originais locais e o Design
System aprovado. As capturas usam Playwright e Chromium com sessão demonstrativa
isolada. Os testes funcionais abrem páginas reais em um contexto de navegador
independente e com dados fictícios.

## Ajustes e comparação

| Entrada | Problema observado | Ajuste e resultado |
| --- | --- | --- |
| 006 · Cadastro | Campos de contato e senha empilhados no desktop relegavam a ação abaixo da primeira dobra. | Grade adapta a quantidade de colunas à largura útil. Nome e e-mail mantêm a linha inteira. A ordem dos campos permanece a do formulário. |
| 011 · Minha conta | A lista de atuações repetia as informações do seletor e empurrava a opção ativa para baixo. | O seletor identifica o contexto ativo e concentra as opções. A lista de leitura continua disponível com um único contexto e durante a edição dos dados. |
| 019 · Painel do cliente | O link principal se confundia com links dos indicadores e quase tocava o primeiro card. | A ação existente ocupa o cabeçalho como link primário, com ícone e altura de 44 px. Os indicadores e seus destinos foram preservados. |
| 021 · Escolher categoria | “Candidatos confirmados” podia ser lido como confirmação de disponibilidade. | O texto informa atendimento aos critérios demonstrativos. Os resultados, as categorias e a seleção continuam com os mesmos dados. |

| 001 · Institucional | Cinco caixas isoladas tornavam o exemplo alto em mobile. | O exemplo usa o card de percurso aprovado e agrupa modalidade, passageiros e prestador. A página inteira foi capturada. |
| 022 · Comparação | Três valores em linhas isoladas alongavam os cards. | Valor estimado recebe a primeira linha no celular. Valores auxiliares compartilham a próxima linha quando há espaço. |
| 035, 117 e 120 · Fichas de frete | Repetição da data pretendida na lista e campos contratuais empilhados. | A lista identifica a data no cabeçalho. Ambas as fichas ajustam as colunas ao espaço útil e preservam os três significados dos valores. |
| 045, 059, 062, 073, 076 e 086 · Avaliações e contestações | Estados vazios sem destaque e cabeçalho inconsistente em contestações. | Reutilização do cabeçalho e do estado vazio com ícones semânticos e hierarquia de títulos. |

As comparações do complemento estão em `complemento/` no ZIP. As capturas
nativas registram a composição institucional da primeira seção ao rodapé.
Também foram observados os estados de listagem, filtros e navegação nas
pranchas. O catálogo usa abas no exemplo próprio. A revisão das variantes
aplicáveis restantes e de comportamentos internos continua pendente.

As comparações estão em `antes/` e `depois/` no ZIP, nas duas larguras
principais. As páginas complexas receberam capturas ampliadas da comparação, do histórico e dos detalhes de frete. A matriz identifica o que foi aberto como imagem e o que recebeu
somente captura e medição. A inspeção por pranchas permite avaliar composição
e hierarquia na primeira dobra. Capturas nativas foram abertas em uma amostra,
incluindo ajustes e os resultados funcionais de contratação de pessoas
e entrega de encomendas. Os percursos, os estados e a hierarquia monetária que
já estavam legíveis nas prévias observadas foram preservados.

## Arquivos e Git

Código da etapa em `src/pages/auth/RegisterPage.tsx`,
`src/pages/auth/AccountPage.tsx`, `src/pages/operational/ActivityDashboard.tsx`
`src/pages/client/ProviderSearchResults.tsx`,
`src/pages/client/FreightRequestsPage.tsx`, `src/pages/public/HomePage.tsx`,
`src/pages/operational/AftercareCasesPage.tsx`, `src/pages/operational/ProviderRatingsPage.tsx`
e `src/components/feedback/EmptyState.tsx`. Registro em `docs/PROGRESSO.md`
e nas evidências desta etapa. O estado anterior incluía alterações da integração
e arquivos novos. O arquivo `package-lock.json` preservou o SHA-256 local
`4cf28de75bc2d09ad93b6d5b45ee0cda7c1cf2a98c64bd883fd7b32a918844ea`.
O ZIP fica sob `backups/`, ignorado pelo Git. A área de staging está vazia.

## Cobertura das prévias

- Registradas — **151**.
- Capturadas nas duas larguras principais — **151**.
- Inspecionadas nas duas larguras principais — **151**.
- Revisada e satisfatória — **0**.
- Revisada e melhorada com evidência comparativa — **13**.
- Revisada com pendência — **138**.
- Não revisada — **0**.

**99** entradas inspecionadas foram preservadas fora dos módulos com
mudança compartilhada. A matriz distingue os ajustes observados nas entradas
comparadas das variantes que receberam apenas varredura visual. O inventário mantém
151 entradas. A revisão das áreas fora da primeira dobra e das interações
ainda não exercitadas consta como pendência.

## Verificações de acessibilidade

As medições a 125% e 150% mudaram os atributos de apresentação no navegador. O ensaio de 150% combinou alto contraste e redução de movimento. A largura do documento foi medida separadamente da inspeção visual. Houve inspeção nativa complementar de cadastro a 320 px, conta a 768 px e painel a 1024 px. A ordem de tabulação e o foco visível foram exercitados nos campos de cadastro. A área de toque da ação do painel foi medida. O painel em rota pública confirmou foco inicial, devolução de foco ao acionador e persistência de texto ampliado, alto contraste e movimento reduzido após recarga. As capturas da Central e do cadastro com essas preferências foram abertas. Em uma amostra complementar, lista e fichas de frete renderizaram a 320, 768 e 1024 px com texto ampliado. Permanecem pendentes repetição nos demais layouts, auditoria de nomes acessíveis, contraste medido e foco em todos os estados conforme WCAG 2.2 AA.

## Testes funcionais nas rotas reais

- login-e-guarda · passou.
- contratacao-pessoas · passou.
- conclusao-pessoas · passou.
- autorizacao · passou.
- empresa-e-cooperativa · passou.
- filtro-e-notificacoes · passou.
- entrega-encomendas · passou.
- conta-alternancia-e-acao-principal · passou.
- cadastro-teclado-validacao · passou.
- cadastro-completo · passou.
- redefinicao-e-login-com-nova-senha · passou.
- designacao · passou.
- substituicao · passou.
- registro-e-guarda-de-objeto · passou.
- convite-e-vinculo · passou.
- rejeicao-de-autorizacao · passou.
- cadastro-de-prestador-autonomo · passou.
- cobertura-e-submissao-de-autorizacao · passou.
- necessidade-busca-negociacao-contratacao · passou.
- A jornada contínua de pessoas chegou à designação. O início foi bloqueado pela ocupação de um dos recursos em outro frete da massa de teste.

- Abertura direta da Central e do Design System · passou.
- Persistência das preferências e gerenciamento de foco do painel · passou.

A contratação, a conclusão de pessoas e a retomada de encomendas partiram
de registros fictícios em estados distintos. A encomenda passou por aceite da
alteração acordada, retomada, conclusão e consulta do recebedor pelo cliente
no mesmo registro. A designação e substituição também usaram o mesmo
registro e confirmaram o histórico após recarga. Ficam pendentes as jornadas
integrais de frete a partir da identificação da necessidade, cadastros completos de empresa e cooperativa, edição de frota e tarifas e
as variantes internas sem teste registrado. A revisão automática barrou uma tentativa de alterar o outro frete da fixture para liberar o recurso. Essa tentativa não foi executada. A submissão de autorização no
perfil autônomo novo foi confirmada separadamente das decisões administrativas
em cenários preexistentes.

## Comandos e resultados

- `npm run build` — passou na repetição com paralelismo limitado.
- `npm run lint` — passou.
- `git diff --check` — passou.
- `git status --short --branch` — confirmou a branch de integração e mudanças locais.
- `git diff --stat` — registrou o conjunto cumulativo e está no ZIP.
- `git fsck --full` — saiu com código zero. Listou árvores não alcançáveis.
- `git diff --cached --exit-code` — confirmou área de staging vazia.
- `gh codespace ports` — confirmou a porta 5173 como privada.
- `curl` — recebeu HTTP 200 pela porta local 5173.

## Parecer

O cadastro aproveita melhor a largura útil, o painel separa a ação principal dos indicadores e a comparação descreve com mais precisão o resultado da busca. As capturas mostram uma linguagem visual consistente nas áreas observadas. Ainda há formulários e listas longas em que a inspeção da primeira dobra não cobre todas as ações. A cobertura registrada permite avaliar os refinamentos, com pendências de revisão integral. A entrega segue para avaliação do responsável na branch de integração.


## Rodada de revisão final

Na branch `work/etapa-24-7-design-system`, sobre `2dee7dd`, foram
percorridas e inspecionadas as 151 prévias completas em 390 e 1440 px.
A matriz registra 45 entradas satisfatórias, 18 melhoradas no acumulado
e 88 com pendência de teste. A evidência funcional por entrada distingue
prévia e rota real.

A comparação passou a incluir “Selecionar prestador” no nome acessível
do botão. O motorista passou a consultar um único percurso no primeiro
card. O cliente passou a ver a nota do frete pelo componente compartilhado
de avaliação, com a nota textual e o comentário em linhas próprias. No
pós-serviço, Voltar retorna o foco ao acionador quando há um formulário
aberto pelo usuário.

As jornadas de Pessoas e Encomendas passaram desde a necessidade até
conclusão e avaliação, em contextos e registros separados. O motorista
vinculado declarou a entrega de Encomendas e o cliente verificou o
recebedor. A reserva por ocupação foi verificada em cenário independente.
O cadastro de empresa e cooperativa e a edição de veículo e tarifa
foram conferidos após persistência. A Central confirmou busca, filtro,
navegação, endereço direto, largura, tela cheia, retorno e isolamento.

Houve verificação amostral nas cinco larguras com texto a 125% e 150%,
alto contraste, movimento reduzido, teclado, foco e nomes acessíveis.
A verificação em dispositivos físicos, com leitores de tela externos e
de todas as combinações e ações registradas na matriz permanece pendente.

Build, lint e verificações do Git passaram. A evidência detalhada foi
empacotada em `backups/MUV-Etapa-24-8-Final.zip`, ignorado pelo Git.
A entrega aguarda avaliação do responsável na porta privada 5173.
