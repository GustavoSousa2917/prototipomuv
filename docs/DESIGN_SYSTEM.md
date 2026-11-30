# Design System — MUV

**Referência:** DEC-037

**Situação:** referência visual das Etapas 24.5 e 24.6 aprovada. Integração da Etapa 24.7 implementada. Revisão da Etapa 24.8 aceita para o escopo acadêmico e consolidada na Etapa 24.9.

## 1. Objetivo

Padronizar a identidade visual e os componentes das interfaces do MUV, garantindo consistência, reutilização, acessibilidade e facilidade de manutenção.

## 2. Referência visual

O Design System utiliza como referência as capturas originais do protótipo desenvolvido no Figma.

A identidade visual existente deverá ser preservada, adaptando os conteúdos às regras de negócio aprovadas para o MVP.

## 3. Cores da marca

| Token | Hexadecimal |
|---|---|
| primary | #1D695B |
| primary-dark | #174F45 |
| primary-light | #E4F2ED |
| primary-soft | #CAE1D8 |

## 4. Cores neutras

| Token | Hexadecimal |
|---|---|
| background | #F3F6F5 |
| surface | #FFFFFF |
| foreground | #233135 |
| muted | #53636A |
| border | #DEE6E7 |
| input | #F3F6F5 |
| disabled | #B0B8BB |

## 5. Cores semânticas

| Estado | Texto | Fundo |
|---|---|---|
| Sucesso | #1D695B | #E4F2ED |
| Atenção | #93601E | #FFF3DE |
| Erro | #AF4646 | #FCEDED |
| Informação | #315F94 | #E9F1FA |
| Neutro | #606F74 | #EEF3F4 |

Os estados deverão ser comunicados por textos e, quando pertinente, ícones, evitando depender exclusivamente das cores.

## 6. Tipografia

Família tipográfica: Inter Variable.

Fonte alternativa: Arial, sans-serif.

| Token | Tamanho | Peso |
|---|---:|---:|
| Display | 48 px | 700 |
| H1 | 32 px | 700 |
| H2 | 24 px | 600 |
| H3 | 20 px | 600 |
| H4 | 16 px | 600 |
| Body | 16 px | 400 |
| Label | 14 px | 500 |
| Small | 13 px | 400 |
| Caption | 12 px | 500 |

A família tipográfica exata do Figma não pôde ser confirmada. Inter foi aprovada como referência para o protótipo.

## 7. Espaçamentos

A escala utiliza uma unidade base de quatro pixels.

Valores de referência: 4, 8, 12, 16, 20, 24, 32, 40, 48 e 64 pixels.

## 8. Dimensões estruturais

| Elemento | Dimensão |
|---|---:|
| Cabeçalho | 80 px |
| Menu lateral | 232 px |
| Botão padrão | 44 px |
| Campo de formulário | 46 px |
| Ícone de navegação | 20 px |
| Símbolo da marca | 32 px |

## 9. Arredondamentos

| Elemento | Valor |
|---|---:|
| Inputs | 8 px |
| Botões | 8 px |
| Cards | 12 px |
| Painéis | 16 px |
| Modais | 16 px |
| Badges | Totalmente arredondados |
| Avatares | Circular |

## 10. Organização técnica

- src/styles/theme.css: tokens visuais.
- src/styles/base.css: estilos globais.
- src/index.css: integração dos estilos.
- src/components/ui/: componentes básicos.
- src/components/common/: componentes compartilhados.
- src/pages/dev/DesignSystemPage.tsx: demonstração visual.

## 11. Componentes planejados

Button, Input, Select, Textarea, Checkbox, RadioGroup, Card, Badge, Alert, Modal, ConfirmDialog, Tabs, DataTable, EmptyState, Loading, Pagination, Breadcrumb, Timeline, Logo, Avatar, PageHeader, NotificationBell, Sidebar e Header.

Os componentes serão implementados progressivamente conforme a necessidade.

## 12. Responsividade

As interfaces deverão adaptar-se a smartphones, tablets, notebooks e desktops.

Menus laterais poderão ser recolhidos em dispositivos menores. Formulários e conteúdos deverão adaptar sua distribuição sem comprometer as funcionalidades.

## 13. Acessibilidade

- Indicadores visíveis de foco.
- Navegação por teclado.
- Rótulos associados aos campos.
- Contraste adequado.
- Mensagens de erro compreensíveis.
- Estados identificados por texto.
- Respeito à preferência por movimento reduzido.

## 14. Logotipo

O formato original da marca deverá ser preservado.

A implementação definitiva depende da obtenção do arquivo vetorial original ou da validação de uma reprodução fiel.

## 15. Página de demonstração

Rota interna: /dev/design-system.

A página será utilizada para visualizar e validar os tokens e componentes antes de sua utilização nas interfaces funcionais.

## 16. Decisões aprovadas

Referência: DEC-037.1 a DEC-037.10.

## 17. Evolução

Qualquer alteração relevante nos padrões visuais deverá ser documentada e validada antes de sua aplicação generalizada.

## 18. Componentes implementados

| Componente | Localização | Responsabilidade |
|---|---|---|
| Logo | components/common/Logo.tsx | Identidade visual |
| Button | components/ui/Button.tsx | Ações e interações |
| Card | components/ui/Card.tsx | Superfícies e agrupamentos |
| Badge | components/ui/Badge.tsx | Indicadores de situação |

### Ajustes de acessibilidade

O token semântico neutral foi alterado de
#637378 para #606F74, proporcionando contraste
aproximado de 4,66:1 sobre o fundo neutral-light.

O token muted permanece inalterado.

### Logotipo

O logotipo foi reproduzido provisoriamente em SVG
com base nas capturas originais do Figma.

### Demonstração

Os componentes podem ser avaliados em `/dev/design-system`.

## 19. Componentes de formulário

| Componente | Responsabilidade |
|---|---|
| FormField | Estrutura compartilhada dos campos |
| Input | Campos de entrada |
| Select | Seleção de opções |
| Textarea | Campos de texto extensos |

### Características

- Rótulos associados aos campos.
- Indicadores de obrigatoriedade.
- Mensagens de erro.
- Textos auxiliares.
- Suporte a propriedades nativas do HTML.
- Navegação por teclado.
- Estados desabilitados.
- Suporte a componentes controlados.
- Associação das mensagens aos campos por atributos ARIA.

### Separação de responsabilidades

Os componentes de formulário não implementam
regras de negócio específicas.

As validações de cadastro, contratação e demais
operações serão implementadas nos módulos
responsáveis.

### Demonstração

Categoria Componentes básicos, em `/dev/design-system`.

## 20. Componentes de seleção

| Componente | Responsabilidade |
|---|---|
| Checkbox | Seleção individual e múltipla |
| RadioGroup | Seleção exclusiva |

### Checkbox

- Seleção controlada ou não controlada.
- Rótulo associado ao campo.
- Descrição complementar.
- Mensagens de erro.
- Estado desabilitado.
- Suporte à navegação por teclado.

### RadioGroup

- Seleção exclusiva.
- Variante convencional.
- Variante em cards selecionáveis.
- Orientação vertical ou horizontal.
- Mensagens de validação.
- Agrupamento semântico com fieldset e legend.
- Suporte à navegação por teclado.

### Aplicação das regras do MUV

Prestadores e veículos podem atender a mais
de uma modalidade, respeitando as condições
e autorizações aplicáveis.

Cada solicitação de frete possui apenas uma
modalidade e um tipo de direcionamento.

### Demonstração

Exemplos Checkbox e RadioGroup, em `/dev/design-system`.

## 21. Componentes de feedback

| Componente | Responsabilidade |
|---|---|
| Alert | Comunicação de informações e resultados |
| Modal | Janelas de interação |
| ConfirmDialog | Confirmação de operações |

### Alert

- Variante success.
- Variante warning.
- Variante danger.
- Variante info.
- Ícones semânticos.
- Título opcional.
- Conteúdo personalizável.

### Modal

- Implementação com o elemento nativo dialog.
- Controle de abertura pelo estado da aplicação.
- Fundo escurecido.
- Fechamento por botão ou tecla Esc.
- Restrição do foco ao conteúdo modal.
- Retorno do foco ao elemento anterior.
- Conteúdo e rodapé personalizáveis.
- Tamanhos pequeno, médio e grande.
- Bloqueio de fechamento durante processamento.

### ConfirmDialog

- Reutilização do componente Modal.
- Variante principal.
- Variante de perigo.
- Confirmação explícita.
- Cancelamento da ação.
- Estado de processamento.
- Foco inicial na opção de voltar.

### Regras de utilização

Os componentes de feedback não executam
diretamente regras de negócio.

As operações deverão ser coordenadas pelos
serviços dos módulos responsáveis.

O fechamento por clique externo não será
habilitado inicialmente, evitando o descarte
acidental de informações.

### Demonstração

Exemplos Alert, Modal e ConfirmDialog, em `/dev/design-system`.

Os dados e operações da demonstração são
exclusivamente fictícios.

## 22. Componentes compartilhados

| Componente | Responsabilidade |
|---|---|
| Avatar | Identificação visual de usuários |
| PageHeader | Padronização dos cabeçalhos |
| EmptyState | Apresentação da ausência de registros |
| Loading | Indicação de carregamento |

### Avatar

- Quatro tamanhos disponíveis.
- Geração automática de iniciais.
- Suporte a fotografias.
- Alternativa para imagens indisponíveis.
- Identificação acessível.

### PageHeader

- Título e descrição.
- Identificação contextual.
- Área de ações.
- Hierarquia semântica configurável.
- Organização responsiva.

### EmptyState

- Ícone personalizável.
- Título e descrição.
- Ação opcional.

### Loading

- Três tamanhos.
- Indicador animado.
- Apresentação vertical ou compacta.
- Mensagem personalizável.

## 23. Estados de interface

As interfaces de consulta devem distinguir:

- Carregamento.
- Ausência de registros.
- Erro.
- Dados disponíveis.

A responsabilidade pela consulta e persistência
dos dados pertence às camadas funcionais,
não aos componentes visuais.

### Demonstração

Exemplos PageHeader, Avatar, EmptyState e Loading, em `/dev/design-system`.
## 24. Catálogo acadêmico

Na entrega acadêmica da Etapa 23, em `/dev/design-system`, os exemplos de logotipo, botões, cartões, indicadores, campos, seletores, alertas, modais e estados podem ser abertos pela navegação de seções. A seção de navegação e dados aponta para exemplos reais de cabeçalhos, menus, listas, tabelas, contexto e notificações. O favicon reutiliza o símbolo de percurso e a cor primária do MUV.

O catálogo cobre 25 elementos ou padrões observáveis. São 12 componentes de identidade, dados e entrada (logotipo, botão, link, cartão, indicador, avatar, campo de texto, área de texto, seletor, caixa de seleção, grupo de opções e cabeçalho de página), seis de formulário e feedback (formulário com validação, alerta, modal, confirmação, carregamento e estado vazio) e sete de navegação e exibição (cabeçalho de navegação, menu móvel, menu lateral, seletor de atuação, notificações, lista e tabela semântica). Cores, tipografia, ícones, espaçamento, raios e sombras estão nos fundamentos.

## 25. Refinamento da Etapa 24

O texto principal passou a 1 rem. Rótulos, texto auxiliar e legendas usam
0,875, 0,8125 e 0,75 rem. Os cartões voltaram à borda de 12 px e ganharam
preenchimento responsivo e elevação opcional. Os painéis mantêm 16 px. O
foco de alto contraste usa um contorno azul com separação clara.

A composição de cards usa `CardHeading` para título, ícone, metadados e
situação textual. As famílias revisadas foram indicadores, solicitações,
fretes, prestadores, veículos, motoristas, tarifas, autorizações,
notificações, histórico, avaliações, contestações, achados e perdidos,
perfis de atuação e catálogo. Algumas receberam cabeçalho ou resumo específico.
As demais usam a revisão da superfície compartilhada e preservam suas
projeções autorizadas.

A `DataTable` é usada no histórico em desktop e no Design System. O histórico
usa cards no celular. `StepIndicator` indica as duas etapas do cadastro.
`BottomNavigation` reúne atalhos no fim da página nas áreas mobile do
cliente e do motorista. `AccessibilityPanel` oferece escala de texto,
contraste, movimento reduzido e prévia. O Design System cobre 29 componentes
e padrões, contando a tabela como evolução do padrão semântico existente.


## 26. Etapa 24.5 · Catálogo para aprovação

Em `/dev/design-system`, a pesquisa aceita nomes, finalidades, variantes
e tokens. Cada exemplo tem um endereço por fragmento. A prévia por categoria
usa um quadro com largura própria de 390 ou 1440 px. A abertura em nova aba
permite avaliar a categoria na largura real da janela. As escolhas dos
exemplos ficam em memória durante a demonstração.

O [relatório de inspeção visual](evidencias/design-system/RELATORIO.md)
reúne as capturas antes e depois em desktop e mobile, as referências
originais consultadas e as verificações automatizadas. O catálogo
permanece em avaliação pelo responsável.

| Categoria | Cobertura |
|---|---|
| Cards de informações | 20 famílias organizadas por jornada, visão geral, recursos e acompanhamento. |
| Fundamentos | Paleta de marca e estados, Inter Variable, espaçamentos, bordas, raios, sombras, iconografia, dimensões e reflow. |
| Componentes básicos | 23 exemplos de ações, formulários, feedback, navegação entre dados e apresentação. |
| Navegação | 8 exemplos de cabeçalhos, menus, atalhos móveis, breadcrumbs, notificações e preferências de acessibilidade. |

### Inventário e reaproveitamento

| Padrão | Situação no código |
|---|---|
| Button, Input, Select, Textarea, Checkbox, RadioGroup, Badge, DataTable e Card | Componentes existentes em `components/ui`, usados no catálogo. |
| Alert, Modal, ConfirmDialog, EmptyState e Loading | Componentes existentes em `components/feedback`, usados no catálogo. |
| PageHeader, Avatar, Logo e StepIndicator | Componentes existentes em `components/common`, usados no catálogo. `CardHeading` é a referência operacional para cabeçalhos de cards. |
| Link e Timeline | Link do React Router e âncora nativa, mais a linha do tempo `FreightTimeline` existente. |
| PasswordInput, IconButton, Tabs, FilterPanel, Pagination e Breadcrumbs | Composições demonstrativas. A autenticação e o histórico já contêm padrões funcionais de senha e filtro. |
| Cabeçalhos, menu lateral, navegação inferior, menu de conta e notificações | Padrões existentes nas áreas públicas e autenticadas. As amostras usam navegação fictícia, controles básicos e feedback local para permitir revisão isolada. |
| Painel de acessibilidade | `AccessibilityPanel` existente em modo de amostra, com texto de 100%, 125% ou 150%, alto contraste, redução de movimento e restauração. |

### Famílias de cards

| Grupo | Famílias apresentadas | Ênfase visual |
|---|---|---|
| Jornada | Solicitação, prestador, categoria de veículo, frete, necessidade e monetário | Percurso, modalidade, capacidade, estado, valores destacados e ações contextuais. |
| Visão geral | Indicador e informativo | Medida dominante, orientação contextual e variantes compactas. |
| Recursos e atuação | Identificação, motorista, veículo, tarifa, autorização, convite e vínculo, perfil de atuação | Identidade, detalhes agrupados, estado e seleção explícita. |
| Acompanhamento | Notificação, avaliação, contestação, achados e perdidos e histórico | Registro associado, leitura, nota, última referência e ordem dos eventos. |

O card de frete apresenta versões detalhada e compacta. Prestador, categoria
de veículo e perfil de atuação têm seleção interativa. As categorias de
veículo usam ilustrações fictícias de van e caminhão. Os exemplos reutilizam
os tokens existentes. O CSS do catálogo reúne suas propostas de composição e
densidade. A aprovação da referência visual consta na DEC-060.

## Etapa 24.6 · Refinamento visual do catálogo

A revisão de 58 exemplos, as decisões de composição e a cobertura de
validação estão no [relatório da Etapa 24.6](evidencias/design-system/etapa-24-6/RELATORIO.md).
O responsável aprovou o catálogo como referência visual.

## Etapa 24.7 · Aplicação do Design System aprovado

Os cabeçalhos, fichas, percursos, valores, indicadores e avaliações do
catálogo e das interfaces revisadas usam componentes compartilhados.
As ilustrações locais de Van e Caminhão têm legenda quando apresentadas
junto a registros. Automóvel e Furgão continuam disponíveis com a
identificação por texto e ícone. O conteúdo dos exemplos permanece no
catálogo, e as interfaces consultam seus dados pelas projeções existentes.

Os títulos da Central acompanham mudanças de rota em uma prévia. O título
da entrada ainda identifica a origem da navegação. O modo de largura
mobile limita o quadro a 390 px, respeitando a janela disponível.

## Etapa 24.8 · Refinamentos da auditoria

O percurso do exemplo institucional, o estado vazio de avaliações e
contestações e o agrupamento de valores em fretes e na comparação usam os
padrões aprovados. A [matriz](evidencias/design-system/etapa-24-8/MATRIZ.csv)
e o [relatório](evidencias/design-system/etapa-24-8/RELATORIO.md) registram o
alcance da inspeção visual, as variantes pendentes e os testes funcionais.

A ficha de frete do motorista apresenta o percurso com `CardRoute` no
primeiro card e concentra as medidas no resumo da necessidade. A ficha
do cliente reutiliza `CardRating` para a nota individual, com valor
textual e comentário separado. Os formulários de pós-serviço retornam
o foco ao acionador ao cancelar uma ação iniciada pelo usuário.


## Refinamento das páginas de autenticação

O `AuthLayout` concentra o logotipo no cabeçalho. Em desktop, o painel
institucional usa as ilustrações de veículos do MUV ao lado dos formulários.
Em larguras menores, o conteúdo principal prioriza o formulário.

`PasswordInput` reutiliza `Input` e as associações de rótulo, ajuda e erro
de `FormField`. Cada senha tem um botão próprio de exibição, com nome
acessível atualizado e associação ao campo. O botão participa da ordem
de teclado e mantém o foco ao alternar a visibilidade.

`StepIndicator` identifica a etapa atual com `aria-current="step"` e
indica conclusão por ícone e texto acessível. `RadioGroup` aceita ícones
semânticos decorativos nas opções com descrição. Os cards mantêm seleção
nativa, realce de borda e fundo e navegação pelas setas. O catálogo usa
os mesmos componentes em seus exemplos de senha, etapas e seleção.

## Composição dos cadastros profissionais e organizacionais

Em desktop, o card de identidade fica ao lado dos dados e formulários.
Em mobile, a leitura começa pela identificação do titular e segue pelos
grupos cadastrais. `AccountIdentityCard` reúne dados provenientes da conta
em cadastros de autônomo, motorista e organizações. `CardHeading` organiza
os grupos de habilitação, endereço, responsabilidade, convites e vínculos.
A opção `wrapIdentity` permite deslocar ícones e avatares para a linha
anterior ao título quando o espaço útil é reduzido.

`DriverProfessionalFields` agrupa registro, categoria e validade da CNH
em uma grade que se adapta ao espaço disponível. `IntendedModalityFields`
compartilha a composição dos campos de modalidade entre prestadores. O
`Checkbox` com variante `card` aceita um ícone decorativo e realça a
seleção, mantendo seleção múltipla e o controle nativo.

Os cards do seletor de atuação mostram o ícone de cada tipo e identificam
a atuação em uso separadamente da escolha a confirmar. Convites, vínculos,
verificação e vigência da CNH usam rótulos próprios, pois representam
situações distintas. Minha conta agrupa dados editáveis e ações cadastrais
na mesma área.

## Perfil inicial (DEC-061)

O cadastro e o exemplo RadioGroup reutilizam os mesmos quatro cards,
com ícone específico, rótulo, descrição, indicador nativo, foco de
teclado e destaque visual. Na abertura não há opção marcada. Em telas
estreitas os cards ficam empilhados. Os demais exemplos e a identidade
visual da DEC-060 continuam vigentes. Exemplos organizacionais usam Empresa.

O catálogo oferece 58 exemplos em quatro categorias. O novo seletor foi
incorporado ao exemplo existente de RadioGroup.

## Page Templates · referência visual aprovada

A entrada **Page Templates** do catálogo abre
`/dev/design-system/page-templates`. O seletor alterna oito composições
com quadros de 390 e 1440 px e abertura avulsa. O endereço avulso se
inicia sem o provedor de autenticação. Os campos e seletores usam dados
fictícios em memória. Os botões ilustram a posição e a prioridade das
ações. Os oito modelos, incluindo as variantes refinadas de cadastro,
foram aprovados como referência para a aplicação às interfaces
funcionais ([DEC-062](DECISOES.md#dec-062--page-templates-como-referência-visual)).
A aplicação às páginas funcionais segue pendente.

### Regras comuns de composição

- Cabeçalho com marca, navegação contextual nas páginas operacionais e
  públicas e identificação da atuação no ambiente autenticado simulado.
  Em mobile, a navegação com múltiplas opções passa para o menu.
- Conteúdo centrado até 1200 px na configuração padrão, com margem
  lateral mínima de 16 px. O título principal em Inter varia de acordo
  com a largura da tela. O formulário de autenticação tem largura
  máxima de 528 px e a seleção usa a largura da composição comum.
- Blocos principais separados por 24 px, campos por 14–17 px e cards
  por 12–18 px. As ações principais usam o botão primário aprovado,
  com ações secundárias ao lado ou abaixo conforme o espaço.
- Percurso, situação e próximo passo sustentam a hierarquia
  das telas de transporte. Inter, logotipo MUV, verde primário
  `#1D695B`, tokens, cards e campos aprovados são reutilizados.

| Modelo e referência | Distribuição e ações | Comportamento e variantes |
|---|---|---|
| Autenticação · T02 | Painel editorial e formulário alinhados em duas colunas. Campo compartilhado de senha e ação na largura do formulário. | Entrada, erro de credenciais, recuperação e redefinição. Em mobile, o formulário ocupa a área principal. |
| Cadastro · T03, DEC-061 | Dados pessoais com painel editorial para Pessoas e Encomendas. Escolha de perfil centralizada, com cards amplos, indicador de etapas e aceite legal. Identificação e campos profissionais compartilham a mesma superfície. | Dados pessoais, finalidade da conta, prestador autônomo, empresa, motorista vinculado e confirmação com orientação para cada um dos quatro perfis. |
| Seleção · T03, T07 | RadioGroup com cards amplos, ícones por opção e ilustrações locais de veículos. A seleção mantém a indicação nativa e o foco visível. | Modalidades, modalidade marcada, quatro perfis iniciais, categorias de veículos e atuação. Os cards empilham em telas estreitas. |
| Painel de atuação · T19, A12, T39 | Cliente com próximo frete, autônomo com solicitação recebida, empresa com designação pendente, motorista com percurso atribuído e administrador com autorizações e contestações. | Cinco composições usam apenas indicadores e registros do contexto representado. |
| Listagem · T10, A09 | Pesquisa, filtros recolhíveis e navegação entre fretes contratados e solicitações. Valores e situações seguem o tipo de registro. | Fretes em cards ou tabela, solicitações em cards e resultado vazio. A tabela tem rolagem própria em tela estreita. |
| Detalhamento · T25, A10 | Percurso em destaque, dados e histórico no corpo principal, prestador, valores e ação na coluna complementar. | Em mobile, valor e ação vêm logo após o percurso. Variantes Pronto para iniciar e Concluído. |
| Jornada · T07, T12 | Indicador com etapa atual, formulário à esquerda e resumo do percurso à direita. | Detalhes e revisão da mesma necessidade fictícia. Em mobile, o resumo segue o formulário. |
| Institucional · T01 | Duas fotografias de peso equivalente na abertura, ações Solicitar frete e Oferecer serviços e orientação em três passos. | Em mobile, o texto e as ações precedem as duas modalidades. |

### Variantes de cadastro no catálogo

- Nos dados pessoais, campos relacionados dividem uma linha quando há
  espaço. Em telas estreitas, as fotos ilustrativas vêm depois do
  formulário. O campo de senha permanece compartilhado.
- Na escolha do perfil inicial, os quatro cards usam o RadioGroup com
  ícones, indicador nativo, borda de hover, contorno de foco e destaque
  de seleção. São duas colunas no desktop e uma no mobile. O aceite
  legal e as ações ficam abaixo das opções.
- Autônomo e motorista apresentam a identificação acima da habilitação.
  No autônomo, os cards de Pessoas e Encomendas podem ser marcados
  juntos. No motorista, a orientação distingue habilitação, vínculo e
  autorização. Na empresa, uma superfície agrupa identificação,
  contato, endereço, modalidades pretendidas e responsabilidade.
- A confirmação destaca a criação da conta e orienta o próximo passo
  para cada perfil conforme a DEC-061. A ação de acesso aponta para a
  prévia de autenticação. Na aplicação funcional, a autenticação
  precede o encaminhamento conforme a DEC-061.

### Recursos gráficos locais

- `passenger-photo.webp` foi gerada com OpenAI ImageGen para este
  incremento. A cena de embarque é fictícia e tem uso editorial nas
  prévias e nas evidências do protótipo.
- `freight-photo.webp` foi incorporada ao repositório em `478d0d6`.
  A origem externa e a licença não constam do histórico consultado.
  O uso neste incremento fica restrito à revisão do protótipo e às
  evidências solicitadas. A cena é apresentada como ilustrativa.
- `passenger-van.webp` e `cargo-truck.webp` são ilustrações existentes
  no MUV desde `2dee7dd`, reaproveitadas para indicar categorias.
  A origem externa e a licença não constam do histórico consultado.
  O uso neste incremento fica restrito às prévias e suas evidências.

As referências de composição foram conferidas nas capturas originais
do inventário e de `prototipo.zip`. O estado do catálogo de componentes
permanece com 58 exemplos. Os oito modelos são contados à parte.

### Aprovação visual de acesso, cadastro e conta

O responsável aprovou em 30/11/2026 os seguintes grupos do catálogo,
incluindo suas variantes, nos termos da [DEC-062](DECISOES.md#dec-062--page-templates-como-referência-visual)
e respeitando os perfis e fluxos da DEC-061.

| Grupo | Variantes aprovadas |
|---|---|
| Login | Entrada e erro de credenciais |
| Cadastro de dados pessoais | Primeira etapa |
| Recuperação de senha | Solicitação de recuperação |
| Redefinição de senha | Definição da nova senha |
| Escolha do perfil inicial | Cliente, Prestador autônomo, Empresa e Motorista vinculado, com aceite legal |
| Confirmação do cadastro | Uma orientação para cada um dos quatro perfis |
| Prestador autônomo | Cadastro e edição |
| Empresa | Cadastro e edição |
| Motorista vinculado | Cadastro e edição |
| Minha conta | Um perfil, múltiplos perfis e edição de dados |
| Área do prestador | Com e sem perfis profissionais |
| Seleção e troca de perfil | Seleção em página e diálogo de troca, com organizações e vínculos distintos |

A referência aprovada usa painel tipográfico nas prévias de autenticação
e dados pessoais em desktop e cabeçalho verde em mobile. Nas prévias
profissionais, as modalidades usam ícones e os formulários não têm
fotografias. Em Minha conta, **Adicionar perfil** aparece após
**Meus perfis** em mobile. A seleção distingue **Perfil em uso**
da opção marcada.

**Perfil** é o termo aprovado na interface. **Conta** continua sendo
a identidade única. **Contexto de atuação** continua sendo o conceito
técnico para o perfil e a organização ou vínculo específico. O catálogo
usa dados fictícios e interações demonstrativas.
