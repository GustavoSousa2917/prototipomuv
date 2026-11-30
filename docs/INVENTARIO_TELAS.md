# Inventário de telas

Agrupamento de 39 conjuntos da análise inicial; numeração das capturas em ordem cronológica de nomes. Classificações são propostas de implementação atualizadas conforme decisões; confirmar detalhes visuais ao desenvolver. Os 39 conjuntos descrevem as capturas de referência.

| ID | Interface | Capturas | Classificação |
|---|---|---|---|
| T01 | Página institucional | 09–11 | IMPLEMENTADA na Etapa 07, com conteúdo adaptado à DEC-038. |
| T02 | Login por e-mail e senha | 62 | IMPLEMENTADA na Etapa 08.3, adaptada à DEC-039. |
| T03 | Cadastro único em duas etapas | 56–61 | IMPLEMENTADA nas Etapas 08.1–08.2, adaptada à DEC-039. |
| T04 | Recuperação simulada | 12 | IMPLEMENTADA na Etapa 08.4, adaptada à DEC-039. |
| T05 | Redefinição com token temporário | 13 | IMPLEMENTADA na Etapa 08.4, adaptada à DEC-039. |
| T06 | Conta e perfis | 70–71 | PARCIALMENTE IMPLEMENTADA. Contextos e seletor em 09.1–09.4, conta canônica em 09.5 e navegação pública por sessão em 09.6. Cadastro e edição profissionais em 10.1–10.4. Regiões implementadas na página de A20 em 11.1–11.2. Autorizações por modalidade disponíveis nos ambientes de prestador em 11.3–11.5. |
| T07 | Planejamento e solicitação | 15–16,27–28 | ALTERAR |
| T08 | Pesquisa e estimativas | 17–18,29–30 | ALTERAR |
| T09 | Detalhes de veículo | 31–32 | ALTERAR |
| T10 | Minhas viagens | 01–02 | ALTERAR |
| T11 | Contraproposta recebida | 03–04 | MANTER |
| T12 | Revisão de condições | 05–06 | MANTER |
| T13 | Comparação de propostas | 33–34 | EXCLUIR a comparação entre prestadores na mesma solicitação (DEC-038). A análise das condições permanece em T12. |
| T14 | Confirmação | 35 | MANTER |
| T15 | Cancelamento | 66 | MANTER |
| T16 | Notificações | 42–43 | MANTER |
| T17 | Histórico | 74–75 | MANTER |
| T18 | Pacotes e roteiros | 07–08 | EXCLUIR do MVP |
| T19 | Painel prestador | 19–20 | ALTERAR |
| T20 | Veículo e tarifas | 21–22 | UNIFICAR PARCIALMENTE |
| T21 | Agenda | 23–24 | EXCLUIR do MVP |
| T22 | Gestão de pacotes | 25–26 | EXCLUIR do MVP |
| T23 | Gestão de veículos | 14,44 | IMPLEMENTADA COM ADAPTAÇÃO em 13.1–13.4. |
| T24 | Cadastro de veículo | 45 | IMPLEMENTADA COM ADAPTAÇÃO em 13.1–13.4. |
| T25 | Detalhes de solicitação | 46–47 | ALTERAR |
| T26 | Solicitações na região | 48–49 | ALTERAR para consultar as solicitações recebidas pelo prestador (DEC-038). |
| T27 | Contraproposta | 50–51 | MANTER |
| T28 | Vínculos | 52–53 | IMPLEMENTADA COM ADAPTAÇÃO em 12.3–12.6, com verificação e encerramento em A21. |
| T29 | Cadastro de motorista | 54–55 | IMPLEMENTADA COM ADAPTAÇÃO em 12.1–12.2. Cadastro próprio da conta, com habilitação compartilhada e dados pessoais da conta. |
| T30 | Designação | 67–68 | MANTER |
| T31 | Substituição | 69 | ALTERAR |
| T32 | Ocorrência/interrupção | 63 | ALTERAR |
| T33 | Retomada | 64 | MANTER |
| T34 | Encerramento sem conclusão | 65 | MANTER |
| T35 | Conclusão pessoas | 37 | MANTER |
| T36 | Conclusão encomendas | 36 | MANTER |
| T37 | Achados e perdidos | 38–39 | MANTER |
| T38 | Registro de objeto | 40–41 | MANTER |
| T39 | Autorizações | 72–73 | IMPLEMENTADA em 11.3–11.5 com lista, filtros, análise, decisão e histórico. Notificações seguem em IN-014. |

## Interfaces/estados adicionais

| ID | Interface | Classificação |
|---|---|---|
| A01 | Pesquisa centrada no prestador | ADICIONAR |
| A02 | Perfil público | ADICIONAR |
| A03 | Solicitação de encomendas | ADICIONAR |
| A04 | Escolha aberta/direcionada | RETIRADA pela DEC-038. ID preservado para histórico. |
| A05 | Detalhes e encerramento de solicitação | ADICIONAR |
| A06 | Direcionadas recebidas | ADICIONAR |
| A07 | Proposta inicial | ADICIONAR |
| A08 | Propostas apresentadas | ADICIONAR como consulta da resposta vinculada à solicitação direcionada (DEC-038). |
| A09 | Listagem de fretes | ADICIONAR |
| A10 | Acompanhamento cliente | ADICIONAR |
| A11 | Detalhes operacionais | ADICIONAR |
| A12 | Painel motorista | ADICIONAR |
| A13 | Fretes designados | ADICIONAR |
| A14 | Iniciar execução | ADICIONAR |
| A15 | Solicitar alteração de acordo | ADICIONAR |
| A16 | Analisar alteração | ADICIONAR |
| A17 | Registrar contestação | ADICIONAR |
| A18 | Resposta do prestador | ADICIONAR |
| A19 | Consulta administrativa de contestação | ADICIONAR |
| A20 | Perfil e regiões | IMPLEMENTADA. Cadastro, consulta e edição do autônomo em 10.1–10.2 a partir de T03 (58–59) e T06 (70–71). Cadastro e perfil organizacional em 10.3–10.4, adaptados da variante empresarial de T03 (60–61) e da entrada de empresa de T06 (70–71). Regiões implementadas em 11.1–11.2, acessíveis pelo perfil operacional e separadas por modalidade (DEC-043). |
| A21 | Verificação e encerramento de vínculo | IMPLEMENTADA em 12.5–12.6 |
| A22 | Devolução de objeto | ADICIONAR |
| A23 | Edição da conta | IMPLEMENTADA na Etapa 09.5 em `/conta`, para nome e telefone. |
| A24 | Página não encontrada (404) e acesso negado (403) | 404 implementada na Etapa 06.6 e 403 demonstrativo implementado na Etapa 09.4. |
| A25 | Tarifas | IMPLEMENTADA em 14.1–14.4, com gestão cadastral, histórico e simulação manual. |
| A26 | Edição de veículo | IMPLEMENTADA em 13.1–13.4. |
| A27 | Avaliação do prestador | ADICIONAR |

## Índice de capturas originais

01. `prototipo/Captura de tela de 2026-11-26 13-20-39.png`
02. `prototipo/Captura de tela de 2026-11-26 13-20-51.png`
03. `prototipo/Captura de tela de 2026-11-26 13-22-39.png`
04. `prototipo/Captura de tela de 2026-11-26 13-22-45.png`
05. `prototipo/Captura de tela de 2026-11-26 13-24-12.png`
06. `prototipo/Captura de tela de 2026-11-26 13-24-17.png`
07. `prototipo/Captura de tela de 2026-11-26 13-25-06.png`
08. `prototipo/Captura de tela de 2026-11-26 13-25-12.png`
09. `prototipo/Captura de tela de 2026-11-26 13-31-11.png`
10. `prototipo/Captura de tela de 2026-11-26 13-31-34.png`
11. `prototipo/Captura de tela de 2026-11-26 13-31-52.png`
12. `prototipo/Captura de tela de 2026-11-26 13-34-07.png`
13. `prototipo/Captura de tela de 2026-11-26 13-35-13.png`
14. `prototipo/Captura de tela de 2026-11-26 13-36-01.png`
15. `prototipo/Captura de tela de 2026-11-26 13-37-01.png`
16. `prototipo/Captura de tela de 2026-11-26 13-37-09.png`
17. `prototipo/Captura de tela de 2026-11-26 13-37-25.png`
18. `prototipo/Captura de tela de 2026-11-26 13-37-32.png`
19. `prototipo/Captura de tela de 2026-11-26 13-39-30.png`
20. `prototipo/Captura de tela de 2026-11-26 13-39-35.png`
21. `prototipo/Captura de tela de 2026-11-26 13-40-20.png`
22. `prototipo/Captura de tela de 2026-11-26 13-40-27.png`
23. `prototipo/Captura de tela de 2026-11-26 13-43-09.png`
24. `prototipo/Captura de tela de 2026-11-26 13-43-14.png`
25. `prototipo/Captura de tela de 2026-11-26 13-43-43.png`
26. `prototipo/Captura de tela de 2026-11-26 13-43-49.png`
27. `prototipo/Captura de tela de 2026-11-26 13-44-34.png`
28. `prototipo/Captura de tela de 2026-11-26 13-44-41.png`
29. `prototipo/Captura de tela de 2026-11-26 13-45-31.png`
30. `prototipo/Captura de tela de 2026-11-26 13-45-37.png`
31. `prototipo/Captura de tela de 2026-11-26 13-46-11.png`
32. `prototipo/Captura de tela de 2026-11-26 13-46-15.png`
33. `prototipo/Captura de tela de 2026-11-26 13-46-55.png`
34. `prototipo/Captura de tela de 2026-11-26 13-47-00.png`
35. `prototipo/Captura de tela de 2026-11-26 13-47-28.png`
36. `prototipo/Captura de tela de 2026-11-26 13-48-10.png`
37. `prototipo/Captura de tela de 2026-11-26 13-48-43.png`
38. `prototipo/Captura de tela de 2026-11-26 13-49-18.png`
39. `prototipo/Captura de tela de 2026-11-26 13-49-25.png`
40. `prototipo/Captura de tela de 2026-11-26 13-50-06.png`
41. `prototipo/Captura de tela de 2026-11-26 13-50-13.png`
42. `prototipo/Captura de tela de 2026-11-26 13-50-53.png`
43. `prototipo/Captura de tela de 2026-11-26 13-50-59.png`
44. `prototipo/Captura de tela de 2026-11-26 13-51-32.png`
45. `prototipo/Captura de tela de 2026-11-26 13-52-04.png`
46. `prototipo/Captura de tela de 2026-11-26 13-52-39.png`
47. `prototipo/Captura de tela de 2026-11-26 13-52-47.png`
48. `prototipo/Captura de tela de 2026-11-26 13-53-16.png`
49. `prototipo/Captura de tela de 2026-11-26 13-53-23.png`
50. `prototipo/Captura de tela de 2026-11-26 13-54-12.png`
51. `prototipo/Captura de tela de 2026-11-26 13-54-17.png`
52. `prototipo/Captura de tela de 2026-11-26 13-54-51.png`
53. `prototipo/Captura de tela de 2026-11-26 13-54-56.png`
54. `prototipo/Captura de tela de 2026-11-26 13-55-29.png`
55. `prototipo/Captura de tela de 2026-11-26 13-55-35.png`
56. `prototipo/Captura de tela de 2026-11-26 13-56-23.png`
57. `prototipo/Captura de tela de 2026-11-26 13-56-28.png`
58. `prototipo/Captura de tela de 2026-11-26 13-57-05.png`
59. `prototipo/Captura de tela de 2026-11-26 13-57-11.png`
60. `prototipo/Captura de tela de 2026-11-26 13-57-46.png`
61. `prototipo/Captura de tela de 2026-11-26 13-57-54.png`
62. `prototipo/Captura de tela de 2026-11-26 13-58-32.png`
63. `prototipo/Captura de tela de 2026-11-26 13-59-04.png`
64. `prototipo/Captura de tela de 2026-11-26 13-59-33.png`
65. `prototipo/Captura de tela de 2026-11-26 14-00-05.png`
66. `prototipo/Captura de tela de 2026-11-26 14-00-36.png`
67. `prototipo/Captura de tela de 2026-11-26 14-01-18.png`
68. `prototipo/Captura de tela de 2026-11-26 14-01-23.png`
69. `prototipo/Captura de tela de 2026-11-26 14-02-00.png`
70. `prototipo/Captura de tela de 2026-11-26 14-03-11.png`
71. `prototipo/Captura de tela de 2026-11-26 14-03-18.png`
72. `prototipo/Captura de tela de 2026-11-26 14-03-50.png`
73. `prototipo/Captura de tela de 2026-11-26 14-03-56.png`
74. `prototipo/Captura de tela de 2026-11-26 14-04-28.png`
75. `prototipo/Captura de tela de 2026-11-26 14-04-33.png`

### Etapas 12.3–12.4

T28 foi adaptada para Motoristas no ambiente de empresa, Convites recebidos em `/conta/motorista/convites` e consulta do vínculo selecionado em `/motorista/vinculos`. T29 mantém o cadastro pelo titular conforme DEC-045. A verificação e o encerramento foram entregues em 12.5–12.6.

A21 está implementada nas rotas `/prestador/empresa/motoristas/:linkId`. O motorista acompanha o vínculo selecionado em `/motorista/vinculos` e o histórico próprio em `/conta/motorista/vinculos`. A lista T28 agrupa ativos e encerrados.

### Etapas 13.1–13.4

T19 serve de referência à entrada Veículos, separada de Tarifas. T20 contribui com dados e capacidades, com documentos, fotos e tarifas adiados. T23, T24 e A26 são atendidas pelas rotas de lista, cadastro, detalhe e edição em `/prestador/{autonomo,empresa}/veiculos` e suas subrotas.

A25 usa as rotas `/prestador/{autonomo,empresa}/tarifas` e
suas subrotas de cadastro, detalhe e edição. A entrada de T19 e os
campos de mínimo e preço por km de T20 foram adaptados à DEC-049.
T08 permanece referência para comparação de estimativas na busca.

### Etapas 15.1–15.4

Prontidão está disponível em
`/prestador/{autonomo,empresa}/prontidao`. O diagnóstico
privado agrega a situação administrativa vista em T06 e T39 e
condições relacionadas ao perfil, à equipe, à frota e às tarifas
(T19, T20, T23, T28 e T29). As capturas originais ilustram estados
de seus módulos. A DEC-050 estabelece a avaliação cadastral e a
ressalva explícita de compatibilidade conjunta.

### Etapas 16.0.1–16.0.4

As rotas de Veículos acrescentam o resumo de completude na lista,
os dados técnicos declarados no detalhe e os campos opcionais no
cadastro e edição. Prontidão apresenta uma dimensão adicional de
compatibilidade, com motivos por modalidade e categoria. T23–T24 e
T28–T31 permanecem referências de frota, profissionais, designação
e substituição nos respectivos escopos.

### Etapas 16.1–16.3

T07 passa a ter formulário funcional em `/cliente/solicitar-frete`.
T08 recebe resumo demonstrativo de candidatos e estimativas, ainda
sem a comparação e a seleção completas. T09 permanece referência
para a revisão futura. `/cliente/prestadores` continua reservado
para finalidade posterior.

### Etapas 16.4–16.5

T08 e T09 passam a ter cobertura de comparação, seleção e revisão na
mesma página progressiva de T07. A revisão confirma apenas a seleção
transitória. A finalidade de `/cliente/prestadores` permanece futura.

### Etapas 17.1–17.3

T07 recebe no fluxo existente a preparação operacional e a
confirmação de envio. T10, T25 e T26 permanecem referências
das listas e detalhes funcionais de 17.4–17.5.

### Etapas 17.4–17.5

T10 fundamenta Minhas solicitações. T26 é adaptada à lista privada
do destinatário, e T25 fundamenta o detalhe histórico. O nome do
cliente aparece apenas no detalhe do destinatário. Ações de resposta
não fazem parte deste incremento.

### Resposta comercial em 18.1–18.3

T11 orienta a comparação dos valores e T27 o formulário monetário
com justificativa. O resultado integra os detalhes existentes de
cliente e prestador. T12 e T14 permanecem referências para decisão
do cliente e confirmação da contratação.

### Etapas 18.4–18.6

Os detalhes de solicitação incorporam decisão, justificativa,
histórico e navegação para a tentativa seguinte ou para o frete.
T12 e T14 orientam a confirmação do valor e o resultado comercial.
A09 ganha consulta comercial nas áreas do cliente e dos três tipos
de prestador, com detalhe autorizado e link para a solicitação de origem.

### Etapas 19.1–19.4

T30 e T31 orientam seleção, avaliação, declaração e histórico no
detalhe existente do prestador. T14 orienta a indicação de estado
operacional no cliente. As projeções ampliadas de A10, A11 e A13
permanecem para os próximos incrementos.

### Etapas 19.5–19.6

`/motorista/fretes` e `/motorista/fretes/:freteId` exibem os fretes
designados no vínculo ativo. As consultas do cliente exibem a
identificação operacional e a ocorrência das substituições. O detalhe
do prestador distingue retrato histórico e dados atuais. As confirmações
cadastrais de inativação e encerramento exibem o impacto de designações.

### Etapas 20.1–20.4

A14 e partes de A09–A13 passam a usar os detalhes dos fretes existentes.
Os formulários adaptam T15, T32, T34, T35 e T36. T32 cobre a interrupção
neste incremento. T33, ocorrências e acompanhamento ampliado permanecem
para 20.5–20.7.

## Catálogo navegável da Etapa 23

O catálogo em `/dev/showcase` lista as interfaces vigentes e estados relevantes por módulo. O arquivo `src/dev/showcaseCatalog.ts` identifica as rotas e suas referências T/A. As rotas canônicas de perfil, frete e cadastro têm exemplos para as atuações aplicáveis. Estados transitórios de busca, confirmação e recuperação usam as telas originais dentro da prévia.

A rota de origem de cada etapa transitória inicia o fluxo normal. Notificações rápidas e seletor de atuação são abertos pelos respectivos botões nos cabeçalhos das prévias. Motivos, confirmações e formulários que dependem de eventos anteriores ficam disponíveis na consulta do estado apropriado. A conclusão de Encomendas, por exemplo, pode ser explorada na prévia do motorista após resolver o acordo com o cliente e retomar, ou consultada na evidência da jornada integrada. As entradas de navegação compatíveis que redirecionam para a tela canônica constam abaixo.

| Alias | Destino |
|---|---|
| `/cliente/prestadores` | `/cliente/solicitar-frete` |
| `/cliente/seja-prestador` | `/prestador` |
| `/{cliente,prestador/autonomo,prestador/empresa,motorista,admin}/conta` | `/conta` |
| `/motorista/historico` | `/motorista/fretes` |

`/dev/showcase-preview` é a entrada técnica do quadro da Central. As páginas acadêmicas públicas são `/termos-de-uso` e `/privacidade`. As quatro rotas administrativas provisórias foram removidas.

O catálogo da Etapa 23 registrou 151 entradas e 14 módulos, incluindo exemplos para os seis estados das solicitações, sete estados operacionais e detalhes de achados e perdidos nas quatro atuações autorizadas. As referências T/A continuam apontando às capturas originais e às adaptações aprovadas. A Central é a página que contém o catálogo, e a entrada do quadro é documentada como rota técnica.

## Atualização da Etapa 24

A Central preservava as 151 entradas na Etapa 24 em 14 módulos e as referências T/A.
O catálogo combina pesquisa com seleção de módulo. As prévias apresentam
perfil, navegação anterior e próxima, tela cheia e retorno ao catálogo com
filtros preservados. O Design System inclui a prévia de acessibilidade e
as duas etapas do cadastro. O histórico usa a tabela responsiva em desktop.

## Cobertura visual consolidada

A Etapa 24.8 revisou as 151 interfaces e estados em 390 e 1440 px.
A matriz registra 45 entradas satisfatórias, 18 melhoradas e 88 com
pendência de teste. Os 58 exemplos do Design System pertencem ao
catálogo de componentes. A
[matriz de cobertura](evidencias/design-system/etapa-24-8/MATRIZ.csv)
registra as evidências por entrada e indica onde houve teste em rota real.

## Adequação dos cadastros (DEC-061)

T03 tem três estados demonstráveis, dados pessoais, perfil inicial e
confirmação. T02 autentica e encaminha ao painel Cliente ou ao cadastro
específico. A20 reúne Prestador autônomo e Empresa. T29 é o destino de
Motorista vinculado. T06 e A23 mostram as atuações disponíveis e os
atalhos para novas atuações. As referências T/A e capturas originais
continuam históricas, inclusive onde apresentam a cooperativa.

A Central reúne 125 entradas em 13 módulos, com 110 endereços distintos
e 15 variantes de prévia. O Design System reúne 58 exemplos em quatro categorias, com 23 componentes
básicos, 20 famílias de cards, sete fundamentos e oito exemplos de
navegação. O RadioGroup existente passou a demonstrar os quatro perfis.
