# Progresso

## Etapas registradas

| Etapa | Situação | Entrega |
|---|---|---|
| 00 | Concluída | Análise inicial, decisões e inventário |
| 01 | Concluída | Configuração inicial |
| 02 | Concluída | Arquitetura inicial |
| 03–04 | Concluídas | Identidade visual e Design System |
| 05.1–05.6 | Concluídas | Componentes compartilhados |
| 06.1–06.6 | Concluídas | Layouts, navegação e página 404 |
| 07 | Concluída | Página institucional |
| 08.1–08.4 | Concluídas e sincronizadas | Cadastro, login, sessão, logout e recuperação |
| 09.1–09.2 | Implementadas, validadas e sincronizadas | Contextos de atuação, cliente automático e sessão entre abas |
| 09.3–09.4 | Implementadas, validadas e sincronizadas | Alternância, guardas e controle de acesso demonstrativo |
| 09.5 | Implementada, validada e sincronizada | Gerenciamento básico da conta |
| 09.6–09.7 | Implementadas, validadas e sincronizadas | Integração de layouts e validação integrada |
| 10.1–10.2 | Implementadas, validadas e sincronizadas | Fundação de prestadores e cadastro autônomo |
| 10.3–10.4 | Implementadas, validadas e sincronizadas | Empresas, cooperativas e contextos organizacionais |
| 10.5 | Validação concluída, versionamento pendente | Encerramento técnico dos cadastros de prestadores |

## Planejamento inicial (registro histórico)

A tabela abaixo preserva a numeração de planejamento de 26/11/2026.
A tabela acima acompanha os registros efetivos de implementação.

Atualização: 26/11/2026. Análise conceitual inicial encerrada; 91 decisões específicas aprovadas. Nenhuma instalação no computador do usuário confirmada. Nenhuma tela implementada ou testada. PDF/Figma originais não modificados.

| Etapa | Situação | Entrega |
|---|---|---|
| 00 | Concluída (análise inicial) | Inventário, decisões, escopo e pendências |
| 01 | Próxima | Ambiente, Vite, React, TypeScript, Tailwind, Router, Lucide |
| 02 | Pendente | Componentes e identidade visual |
| 03 | Pendente | Página institucional |
| 04–05 | Pendente | Autenticação, conta e perfis |
| 06–07 | Pendente | Prestadores e autorizações administrativas |
| 08 | Pendente | Veículos, motoristas, vínculos, tarifas |
| 09–12 | Pendente | Pesquisa, solicitações, propostas, contratação |
| 13–17 | Pendente | Designação, execução, ocorrências, acordo, cancelamento e conclusão |
| 18 | Pendente | Consolidar notificações e históricos (gerar eventos desde o início) |
| 19–21 | Pendente | Contestações, achados e perdidos, avaliações |
| 22 | Pendente | Testes integrados e revisão documental |

## Critério de conclusão
Fluxo navegável, validações, permissões, estados, dados compartilhados, erros e listas vazias, responsividade, testes e rastreabilidade. Registrar arquivos alterados e comandos realmente executados. Atualizar este arquivo, DECISOES e PENDENCIAS a cada módulo.

## Registro de desenvolvimento — 26/11/2026

### Etapa 01 — Configuração inicial

Status: concluída tecnicamente.

#### Ambiente

- Node.js: 24.20.0
- npm: 11.19.0
- Git: 2.53.0
- Sistema operacional: Linux

#### Tecnologias instaladas

- React: 19.3.1
- React DOM: 19.3.1
- TypeScript: 6.0.3
- Vite: 8.4.0
- Tailwind CSS: 4.3.5
- React Router: 8.5.3
- Lucide React: 1.81.0
- ESLint: 10.15.0

#### Atividades realizadas

- [x] Verificação do ambiente de desenvolvimento.
- [x] Criação do projeto React com TypeScript.
- [x] Instalação das dependências.
- [x] Configuração do Tailwind CSS.
- [x] Configuração do React Router.
- [x] Integração do Lucide React.
- [x] Criação da interface temporária de teste.
- [x] Renderização das rotas inicial e de teste.
- [x] Validação visual.
- [x] Execução de npm run build sem erros.
- [x] Execução de npm run lint sem erros.
- [x] Inclusão da documentação inicial.
- [x] Inicialização do repositório Git.
- [x] Primeiro commit: 041a853.

#### Observações

A identidade visual utilizada na interface de teste
é provisória e não representa o Design System definitivo.

Nenhuma funcionalidade de negócio foi implementada.

#### Próxima etapa

Organização da arquitetura de pastas e definição
das responsabilidades de cada camada do protótipo.

## Etapa 02 — Arquitetura inicial

Data: 26/11/2026

Status: concluída.

### Atividades realizadas

- [x] Definição da arquitetura de diretórios.
- [x] Separação das páginas temporárias.
- [x] Criação do EnvironmentPage.
- [x] Criação do NavigationTestPage.
- [x] Centralização das rotas em AppRoutes.
- [x] Simplificação do App.tsx.
- [x] Validação da compilação.
- [x] Validação do ESLint.
- [x] Teste de navegação após refatoração.
- [x] Criação do documento ARQUITETURA.md.

### Resultados

- Build executado sem erros.
- ESLint executado sem erros ou avisos.
- Estrutura de arquivos validada.
- Comportamento das páginas temporárias preservado.

### Próxima etapa

Análise da identidade visual das capturas originais
do Figma e construção do Design System do MUV.

## Etapas 03 e 04 — Identidade visual e Design System

### Etapa 03 — Análise visual

Status: concluída.

- [x] Análise das capturas originais do Figma.
- [x] Identificação dos padrões visuais.
- [x] Definição da paleta de cores.
- [x] Definição da escala tipográfica.
- [x] Definição dos espaçamentos.
- [x] Aprovação das decisões DEC-037.1 a DEC-037.10.

### Etapa 04 — Implementação do Design System

Status: concluída após validação responsiva.

- [x] Instalação da fonte Inter.
- [x] Configuração dos tokens visuais.
- [x] Configuração dos estilos globais.
- [x] Criação da página de demonstração.
- [x] Documentação do Design System.
- [x] Validação visual.
- [ ] Validação completa da responsividade.
- [x] Validação do build e lint.
- [x] Implementação provisória do logotipo.
- [ ] Registro no Git.

### Etapa 05.1 — Componentes reutilizáveis

- [x] Implementação do Logo.
- [x] Implementação do Button.
- [x] Implementação do Card.
- [x] Implementação do Badge.
- [x] Criação do CoreComponentsDemo.
- [x] Validação visual.
- [x] Validação do build.
- [x] Validação do ESLint.

### Próximo incremento

Implementação dos componentes reutilizáveis
de formulário.

### Etapa 05.2 — Componentes de formulário

Status: concluída após validação funcional.

- [x] Implementação do FormField.
- [x] Implementação do Input.
- [x] Implementação do Select.
- [x] Implementação do Textarea.
- [x] Criação do FormComponentsDemo.
- [x] Validação visual.
- [x] Validação do build.
- [x] Validação do ESLint.
- [ ] Teste de submissão inválida.
- [ ] Teste de submissão válida.
- [ ] Teste de limpeza dos campos.
- [ ] Validação da responsividade.

### Próximo incremento

Implementação dos componentes Checkbox e RadioGroup.

## Registro de incidente — 26/11/2026

### Problema identificado

Uma interrupção no fornecimento de energia provocou
a corrupção de um objeto interno do repositório Git.

Durante a tentativa de recuperação, o repositório
local e três arquivos não versionados foram excluídos.

### Arquivos restaurados

- src/components/ui/Checkbox.tsx
- src/components/ui/RadioGroup.tsx
- src/pages/dev/SelectionComponentsDemo.tsx

### Resultado da recuperação

- [x] Código-fonte recuperado.
- [x] Documentação preservada.
- [x] Componentes restaurados.
- [x] Integração dos componentes verificada.
- [x] Build executado sem erros.
- [x] ESLint executado sem erros.
- [ ] Nova validação funcional no navegador.
- [ ] Nova cópia de segurança.
- [x] Restabelecimento do Git.
- [x] Configuração de repositório remoto.

### Histórico anterior conhecido

- 041a853 — Inicialização do protótipo.
- aa31351 — Organização da arquitetura.
- 8f18214 — Design System e componentes iniciais.

Os identificadores anteriores foram preservados
para fins de rastreabilidade documental.

### Situação do desenvolvimento

O projeto permanece na Etapa 05.3.

Próxima etapa: implementação dos componentes
Alert, Modal e ConfirmDialog.

### Restabelecimento do versionamento

- Novo commit de referência: 49c8208.
- Branch principal: main.
- Repositório remoto: GustavoSousa2917/prototipomuv.
- Sincronização com origin/main concluída.
- Integridade do Git verificada com git fsck --full.
- Histórico original preservado apenas como referência documental.

O desenvolvimento será retomado a partir da Etapa 05.4.

## Etapa 05.4 — Componentes de feedback

Status: implementada, em validação final.

- [x] Implementação do Alert.
- [x] Implementação do Modal.
- [x] Implementação do ConfirmDialog.
- [x] Criação do FeedbackComponentsDemo.
- [x] Validação visual.
- [x] Validação das mensagens.
- [x] Teste de abertura do modal.
- [x] Teste de confirmação de contratação.
- [x] Teste de confirmação de cancelamento.
- [x] Teste de processamento.
- [x] Validação do build.
- [x] Validação do ESLint.
- [ ] Teste de fechamento e desistência da operação.
- [ ] Validação da navegação por teclado.
- [ ] Validação da responsividade.
- [ ] Registro no Git.
- [ ] Sincronização com GitHub.

### Próximo incremento

Implementação dos componentes Avatar,
PageHeader, EmptyState e Loading.

## Etapas 05.5 e 05.6 — Componentes compartilhados

Status: implementadas e validadas em desktop.

- [x] Implementação do Avatar.
- [x] Implementação do PageHeader.
- [x] Implementação do EmptyState.
- [x] Implementação do Loading.
- [x] Criação do SharedComponentsDemo.
- [x] Integração ao Design System.
- [x] Validação visual.
- [x] Validação dos quatro estados da listagem.
- [x] Validação das ações dos cabeçalhos.
- [x] Validação do build.
- [x] Validação do ESLint.
- [ ] Teste de falha de carregamento da imagem do Avatar.
- [ ] Validação da responsividade.
- [ ] Registro no Git.
- [ ] Sincronização com GitHub.

### Resultado

Biblioteca inicial composta por 17 componentes
reutilizáveis, organizados em quatro categorias:

- Common.
- UI.
- Forms.
- Feedback.

### Próximo incremento

Etapa 06.1 — Layout público e navegação institucional.

## Etapa 06.1 — Layout público

Status: implementada e validada em desktop.

- [x] Criação do MobileMenu.
- [x] Criação do PublicHeader.
- [x] Criação do PublicFooter.
- [x] Criação do PublicLayout.
- [x] Criação da HomePage provisória.
- [x] Criação da PublicPlaceholderPage.
- [x] Configuração das rotas aninhadas.
- [x] Validação visual em desktop.
- [x] Validação da página de login provisória.
- [x] Validação da página de cadastro provisória.
- [x] Validação do cabeçalho e rodapé.
- [x] Validação do build.
- [x] Validação do ESLint.
- [ ] Validação das rotas de desenvolvimento.
- [ ] Validação da navegação por âncoras.
- [ ] Validação das demais rotas públicas.
- [ ] Validação do menu mobile.
- [ ] Validação da responsividade.
- [ ] Validação da navegação por teclado.
- [ ] Registro no Git.
- [ ] Sincronização com GitHub.

### Resultado

Estrutura pública implementada com componentes
compartilhados e navegação institucional.

A página inicial permanece provisória.

A autenticação e o cadastro serão implementados
posteriormente.

### Próximo incremento

Etapa 06.2 — Layout do cliente.

## Etapa 06.2 — Layout do cliente

Status: em implementação.

### Implementação

- [x] Criação do ClientHeader.
- [x] Criação do ClientLayout.
- [x] Criação do ClientPlaceholderPage.
- [x] Configuração das rotas do cliente.
- [x] Redirecionamento da rota inicial.
- [x] Indicador de navegação ativa.
- [x] Menu da conta.
- [x] Acesso às notificações.
- [x] Navegação mobile.
- [x] Acesso ao módulo Seja prestador.

### Validação

- [x] Navegação desktop.
- [x] Navegação mobile.
- [x] Responsividade.
- [x] Navegação por teclado.
- [x] Preservação das rotas anteriores.
- [x] Build.
- [x] ESLint.
- [x] Commit.
- [x] Sincronização com GitHub.

### Próximo incremento

Etapa 06.3 — Layout operacional compartilhado.

## Etapa 06.3 — Layout operacional compartilhado

Status: implementada e validada.

### Implementação

- [x] Criação do SidebarItem.
- [x] Criação do Sidebar.
- [x] Criação do OperationalHeader.
- [x] Criação do OperationalLayout.
- [x] Criação do OperationalLayoutDemo.
- [x] Configuração das rotas demonstrativas.
- [x] Navegação lateral configurável.
- [x] Identificação da rota ativa.
- [x] Navegação mobile.
- [x] Fechamento por Escape.
- [x] Reutilização do Design System.

### Validação

- [x] Navegação desktop.
- [x] Navegação mobile.
- [x] Responsividade em 320 px.
- [x] Responsividade em 390 px.
- [x] Responsividade em tablet.
- [x] Navegação por teclado.
- [x] Preservação das rotas anteriores.
- [x] Build.
- [x] ESLint.
- [x] Commit `7c287e9` confirmado no histórico local.
- [x] Incluída na `main` remota anteriormente confirmada em `3cd6f14`. A referência local `origin/main` aponta para esse commit. A nova consulta direta falhou na resolução de `github.com`.

### Resultado

Estrutura operacional compartilhada implementada,
permitindo a configuração de diferentes ambientes
sem duplicação dos componentes de navegação.

O layout contempla cabeçalho persistente,
barra lateral configurável, identificação do
perfil ativo, navegação responsiva e recursos
de acessibilidade.

A navegação mobile utiliza o elemento dialog
nativo do HTML.

As rotas demonstrativas permanecem disponíveis
para testes independentes.

### Limitações temporárias

- Identificação fictícia do usuário.
- Conteúdo provisório das páginas.
- Ausência de autenticação.
- Ausência de controle de permissões.
- Ausência de alternância entre perfis.

### Próximo incremento

Etapa 06.4 — Navegação específica por perfil.

## Etapa 06.4 — Navegação específica por perfil

Status: implementada, em validação final.

### Implementação

- [x] Configuração da navegação por perfil.
- [x] Criação do ProfileOperationalLayout.
- [x] Criação das páginas operacionais provisórias.
- [x] Configuração do ambiente do prestador autônomo.
- [x] Configuração do ambiente da empresa.
- [x] Configuração do ambiente da cooperativa.
- [x] Configuração do ambiente do motorista.
- [x] Configuração do ambiente administrativo.
- [x] Reutilização do OperationalLayout.
- [x] Preservação da demonstração operacional.

### Etapa 06.4.1 — Refinamento da navegação

- [x] Rolagem independente da navegação desktop.
- [x] Identificação persistente do perfil.
- [x] Navegação secundária persistente em desktop.
- [x] Quebra de linha dos nomes dos prestadores.
- [x] Cabeçalho persistente no menu mobile.
- [x] Validação visual em 1440 x 900.
- [x] Validação visual em 1280 x 720.
- [x] Validação visual em 768 x 1024.
- [x] Validação visual do conteúdo em 320 x 568.

### Validação final

- [x] Build.
- [x] ESLint.
- [ ] Revisão da formatação.
- [ ] Validação completa da navegação mobile.
- [ ] Validação em 1024 x 768.
- [ ] Navegação por teclado.
- [ ] Testes de regressão.
- [x] Commit `3cd6f14` confirmado no histórico local.
- [x] Incluída na `main` remota anteriormente confirmada em `3cd6f14`. A referência local `origin/main` aponta para esse commit. A nova consulta direta falhou na resolução de `github.com`.

### Resultado

Estrutura de navegação específica para os ambientes
operacionais do MUV, utilizando componentes
compartilhados e configurações por perfil.

A autenticação e as permissões permanecem pendentes.

### Próximo incremento

Etapa 06.5 — Layout de autenticação.

## Etapa 06.5 — Layout de autenticação

Status: validada, versionada e sincronizada com o GitHub.

- `src/layouts/AuthLayout.tsx` fornece o layout responsivo compartilhado.
- `src/pages/auth/LoginPage.tsx` e `src/pages/auth/RegisterPage.tsx`
  reutilizam `src/pages/auth/AuthPlaceholderPage.tsx`.
- `src/routes/AppRoutes.tsx` associa `/login` e `/cadastro` ao layout de
  autenticação. As páginas são provisórias. Autenticação, formulário
  funcional, sessão e controle de acesso permanecem pendentes.
- `src/styles/base.css` deixa o corpo ocupar a largura útil da janela. A
  largura mínima fixa de 320 px causava rolagem horizontal quando a
  barra vertical reduzia a largura útil.

### Validação

- Chromium headless com capturas e medições em ambas as rotas. Duas
  colunas em 1440 × 900, 1280 × 720 e 1024 × 768. Coluna única em
  768 × 1024, 390 × 844 e 320 × 568. Sem rolagem horizontal nos 12
  cenários após a correção.
- Layouts público, cliente e operacional do autônomo inspecionados em
  320 e 390 px, sem cortes visíveis ou rolagem horizontal.
- Acesso direto, links entre login e cadastro, retorno ao site, links
  legais, acesso pelo site, histórico, rolagem, foco, Tab, Shift+Tab,
  Enter e atalho para o conteúdo passaram na sessão anterior e na
  revalidação automatizada.
- Renderização inicial dos ambientes público, cliente, autônomo,
  empresa, cooperativa, motorista, administrador e quatro rotas de
  desenvolvimento confirmada. Os redirecionamentos de `/cliente` e
  `/prestador` também passaram.
- Build com TypeScript, ESLint e verificação de whitespace passaram.
  `git fsck --full` terminou com código 0 e reportou uma árvore sem
  referência.
- O console registrou apenas o HTTP 404 de `/favicon.ico`, pendência
  técnica separada. A consulta remota anterior falhou e foi sucedida
  pela confirmação do responsável.

### Versionamento

- [x] `6e9c2d1` — docs: adiciona instrucoes de desenvolvimento para o Codex.
- [x] `ab4f2bb` — feat: implementa layout de autenticacao.
- [x] Integração à `main` por fast-forward.
- [x] Push confirmado pelo responsável. `HEAD`, `origin/main` e a
  referência remota `refs/heads/main` foram confirmados em
  `ab4f2bb9ef4f12096eca276e47b6142be22ab93d`. As referências locais
  coincidiram na preparação da Etapa 06.6.

## Etapa 06.6 — Página de erro 404

Status: implementada, validada no Chromium headless e versionada.

Commit `94470a77aa6d536faa65ff8414545f950968b7b0` —
feat: implementa pagina de erro 404. Integração à `main` e sincronização
remota confirmadas pelo responsável. As referências locais `main` e
`origin/main` coincidiram na preparação da revisão do modelo.

- `src/pages/errors/NotFoundPage.tsx` apresenta logotipo, código 404,
  mensagem e link para a página inicial.
- `src/routes/AppRoutes.tsx` usa a rota global `*` para endereços
  desconhecidos, inclusive subrotas. O preview da SPA retorna HTTP 200
  para o documento que renderiza a página 404. Acesso negado (403)
  permanece pendente.

### Validação

- Capturas e medições em 1440 × 900, 1280 × 720, 1024 × 768,
  768 × 1024, 390 × 844 e 320 × 568, sem cortes nem rolagem horizontal.
- Acesso direto e 12 subrotas inexistentes passaram. Tab exibiu o
  indicador de foco no link. Enter levou à página inicial, e o histórico
  restaurou as páginas esperadas ao voltar e avançar.
- As 17 verificações de regressão abrangeram rotas públicas, de
  autenticação, cliente, prestadores, motorista, administrador e
  desenvolvimento, incluindo os redirecionamentos de `/cliente` e
  `/prestador`.
- Console sem erros novos. O HTTP 404 de `/favicon.ico` permanece
  registrado em `PENDENCIAS.md`.
- Build com TypeScript, ESLint e verificações de whitespace passaram.
  `git fsck --full` terminou com código 0 e reportou a árvore sem
  referência já conhecida.

## Alinhamento anterior à Etapa 07 — Solicitações direcionadas

A DEC-038 consolida a revisão aprovada pelo responsável. A documentação
passa a prever um prestador escolhido por solicitação, valor base pelas
tarifas desse prestador, encerramento por recusa e reaproveitamento dos
dados em nova solicitação com histórico preservado. A matriz de
rastreabilidade registra as divergências com o PDF original por página.

A interface provisória foi alinhada no texto de Solicitações para
autônomos, empresas e cooperativas, no texto institucional e na
demonstração de seleção do Design System. Os menus e as rotas foram
preservados. Solicitação e contratação funcionais permanecem pendentes.

- Chromium headless confirmou os links dos menus e a descrição
  atualizada nas três rotas de solicitações. Também confirmou navegação
  nos ambientes de cliente, motorista e administrador e o texto
  institucional atualizado.
- No demonstrador, passaram a ausência da escolha de tipo, a validação
  sem seleções, a validação com checkbox e modalidade selecionados e a
  limpeza. O console registrou somente o 404 conhecido de `/favicon.ico`.
- Build com TypeScript, ESLint e `git diff --check` passaram.
  `git fsck --full` terminou com código 0 e reportou a árvore sem
  referência já conhecida.

Permanece pendente a definição dos critérios técnicos para identificar
a mesma necessidade de frete.

O commit `aee048a7c4f4b20984b6f7b1cc1cfef1ea30d124` registrou a revisão.
Integração à `main` e sincronização remota confirmadas pelo responsável.

## Etapa 07 — Página institucional definitiva

Status: T01 implementada, validada e versionada em
`e3391be01fd6ab659c5b463316a2ebc7316cde15`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

A página inicial reúne hero, públicos, benefícios, cinco passos,
exemplo de solicitação direcionada, seção de prestadores, seis perguntas
frequentes, banner final e rodapé. As cinco chamadas da página apontam
para a rota de cadastro, que ainda era provisória na Etapa 07. O rodapé identifica o caráter acadêmico e
demonstrativo do protótipo.

As capturas T01 09, 10 e 11 do `prototipo.zip` orientaram a composição.
Os painéis gráficos usam ícones Lucide e tokens do Design System. Os
recursos locais foram inspecionados e não incluem fotografias adequadas.
O arquivo `src/assets/hero.png` é uma ilustração do projeto inicial.

### Validação

- Capturas inspecionadas e dimensões verificadas em 1440 × 900,
  1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e 320 × 568.
  Hero em duas colunas a partir de 1024 px e coluna única abaixo
  desse limite, sem rolagem horizontal.
- Menu mobile abriu, fechou por Escape com retorno de foco e fechou
  após navegação. As âncoras posicionaram a seção abaixo do cabeçalho
  e transferiram o foco. Passaram os testes a partir da página
  inicial, de termos e de privacidade.
- As seis perguntas abriram por clique. A primeira recebeu foco
  visível por Tab e abriu e fechou com Enter. Login, cadastro, termos,
  privacidade e as cinco chamadas da T01 foram verificados.
- Passaram dez verificações pontuais nas rotas de autenticação,
  página 404, cliente, autônomo, empresa, cooperativa, motorista,
  administrador e demonstração operacional. O console registrou
  somente o HTTP 404 de favicon já conhecido.
- Build com TypeScript, ESLint e `git diff --check` passaram.
  `git fsck --full` terminou com código 0 e reportou duas árvores sem
  referência.

## Etapas 08.1 e 08.2 — Fundação funcional e cadastro

A DEC-039 registra P08-01 a P08-10. O cadastro único da T03 adapta as
capturas 56 a 61 ao fluxo em duas etapas, reutilizando componentes do
Design System e o AuthLayout. O formulário valida os dados pessoais,
registra uma finalidade inicial e exige aceite dos termos e da
privacidade. O sucesso oferece acesso ao login provisório.

O domínio valida e normaliza os dados. O serviço coordena a unicidade,
o UUID, as datas e a derivação PBKDF2 com SHA-256 e salt individual. O
repositório persiste o registro em `muv.users.v1`. A persistência é
demonstrativa. As páginas legais permanecem provisórias.

### Validação

- Domínio: foram verificados dados válidos, campos vazios, nome só com
  espaços, CPF inválido e repetido, telefone e e-mail inválidos, senha
  curta ou sem letra ou número, confirmação divergente, finalidade
  ausente ou inválida e falta de aceite.
- Serviço e repositório: em armazenamento simulado com Node.js e Web
  Crypto, passaram consultas por ID, CPF e e-mail, normalização,
  duplicidade com diferenças de formato, concorrência no mesmo
  contexto, verificação da derivação, salt individual e preservação de
  registros em falhas de leitura, gravação e dados inválidos.
- Chromium headless em perfil isolado: foram inspecionadas capturas
  das duas etapas em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024,
  390 × 844 e 320 × 568, sem cortes horizontais ou rolagem indevida.
- Passaram os testes de formatação, erros associados aos campos,
  visibilidade de senha, foco, seleção por teclado, volta com dados
  preservados e consulta aos dois links legais em outra aba.
- Cadastro, processamento, tentativa dupla, duplicidade por CPF e
  e-mail, persistência após recarga e falha simulada de gravação
  passaram. A inspeção do registro confirmou ausência de senha em
  claro, confirmação, perfil ou sessão. A finalidade de administrador
  foi rejeitada no domínio e está ausente no formulário.
- Regressão de 12 rotas na página institucional, login provisório,
  páginas legais, 404 e ambientes existentes. O console apresentou
  apenas o HTTP 404 de favicon já conhecido.
- Build com TypeScript, ESLint e verificações de whitespace passaram.
  `git fsck --full` retornou código 0 e listou duas árvores sem referência.

RF001 está parcialmente implementado. Próximos incrementos previstos:
login e sessão (08.3), recuperação simulada (08.4) e integração do
perfil cliente (09). As Etapas 08.1 e 08.2 foram registradas no commit
`2ca3b2c62ac6e6147f17d35aab4870cf4d2930cf`, integradas à `main` e
sincronizadas conforme confirmação do responsável.

## Etapa 08.3 — Login, sessão e logout

Status: implementada, validada e versionada em
`14655e518f76dbc1b1e79fca8950ccb46f7174ae`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

A T02 segue a captura 62 e a DEC-039. A conta é acessada por e-mail e
senha. A derivação PBKDF2 foi compartilhada com o cadastro e verifica
os parâmetros e o salt persistidos, preservando `muv.users.v1`.
A sessão simulada guarda apenas o ID da conta em `muv.session.v1`.
O contexto restaura a identidade na recarga quando encontra o usuário.
O cabeçalho do cliente apresenta nome, iniciais e a ação de saída.

### Validação

- Serviços e repositórios: passaram a compatibilidade com uma
  credencial sintética no formato anterior, conferida por PBKDF2
  independente, e o login de conta nova. Foram verificadas a
  normalização do e-mail, as validações, credenciais incorretas,
  restauração com dados inválidos ou usuário ausente e falhas de
  leitura, gravação e remoção.
- Chromium headless com perfil isolado: capturas do login inspecionadas
  em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e
  320 × 568, sem rolagem horizontal.
- Cadastro → login → cliente → recarga → logout passou. Foram
  verificados o foco após erros, o controle de visibilidade de senha,
  a mensagem genérica para credenciais inválidas, o envio único,
  a falha de gravação, o nome e as iniciais, o login por teclado e
  o logout em desktop e mobile. Uma recarga após logout permaneceu
  sem sessão, e a conta foi preservada.
- As verificações pontuais cobriram a página institucional, cadastro,
  páginas legais, 404 e ambientes operacionais. O console registrou
  somente o 404 de favicon já conhecido.
- Build com TypeScript, ESLint e verificação de whitespace passaram.
  `git fsck --full` retornou código 0 e listou as duas árvores sem
  referência já registradas.

A sessão é demonstrativa e manipulável. O contexto é local à aba e
reflete a sessão persistida na próxima recarga. RF001 segue parcialmente
implementado. A recuperação fica para a Etapa 08.4 e a integração de
conta e perfis para a Etapa 09.

## Etapa 08.4 — Recuperação e redefinição de senha

Status: implementada, validada e versionada em
`2af5212a789420dc12be66505a9d8775056fd22a`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

As telas T04 e T05 seguem as capturas 12 e 13 e a DEC-039. As rotas
`/recuperar-senha` e `/redefinir-senha` reutilizam o AuthLayout. O
link de redefinição é apresentado na caixa de entrada demonstrativa
apenas quando existe conta. Nenhum e-mail é enviado.

O serviço gera um token aleatório de uso único, com validade de 15
minutos. O repositório guarda o resumo SHA-256 em
`muv.passwordRecovery.v1`. A redefinição consome o token, remove a
sessão persistida da conta recuperada e atualiza a credencial PBKDF2
e a data de alteração. Se uma operação posterior ao consumo falhar,
é necessário solicitar um novo link. A senha anterior permanece
válida e a sessão pode ter sido encerrada.

### Validação

- Serviços e repositórios: passou a normalização de e-mail, conta
  inexistente, validade no limite de expiração com relógio simulado,
  invalidação de pedidos anteriores, rejeição de token ausente,
  inválido, expirado ou usado e validação de nova senha e confirmação.
- Duas tentativas concorrentes no mesmo contexto produziram uma única
  alteração. Foram verificados dados cadastrais preservados,
  isolamento de tokens e sessões de outras contas, ausência de senha
  em claro e falhas simuladas de leitura, gravação e remoção.
- Chromium headless em perfil isolado: ambas as interfaces foram
  inspecionadas em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024,
  390 × 844 e 320 × 568, sem rolagem horizontal indevida.
- Passaram mensagens, foco, teclado, visibilidade da senha, link
  demonstrativo, processamento da redefinição, prevenção de envio
  duplicado, retorno ao login, rejeição da senha antiga, login com a
  nova, encerramento da sessão anterior e logout.
- Regressões passaram no cadastro, login, sessão, logout, página
  institucional, 404 e ambientes existentes. O texto do console
  não continha senhas ou tokens completos. O erro observado foi o
  404 de favicon já conhecido.
- Build com TypeScript, ESLint e verificações de whitespace passaram.
  `git fsck --full` terminou com código 0 e listou as duas árvores
  sem referência já registradas.

RF001, RU001 e US-001 estão funcionalmente atendidos no escopo
demonstrativo da Etapa 08. A segurança de produção e o atendimento
integral ao RNF003 permanecem fora desta entrega. Integração de conta
e perfis, permissões e controle de acesso continuam para a Etapa 09.

## Etapas 09.1 e 09.2 — Fundação de contas e contextos de atuação

Status: implementadas, validadas e versionadas em
`32b4d108b25cb658950d112b45d219a4fed419c6`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

A DEC-040 registra P09-01 a P09-11. Nesta entrega, contas comuns
novas e legadas recebem contexto cliente derivado. Atribuições
explícitas são lidas separadamente e identificam a organização ou o
vínculo, quando aplicável. Administração exclusiva requer atribuição
válida. As capacidades indicam acesso conceitual aos ambientes.
Os formatos de `muv.users.v1` e `muv.session.v1` foram preservados.

A seleção é validada por conta e por aba em `muv.activeContext.v1`
no sessionStorage. Eventos de armazenamento propagam autenticação,
mudanças de conta e atribuições. Logout confere a conta sob o mesmo
bloqueio das outras mutações de autenticação. O contexto expõe
identidade resumida e capacidades, sem credenciais.

### Validação

- Testes isolados de domínio e serviços passaram para conta legada e
  nova, atribuições organizacionais distintas, rejeição de dados
  inválidos, inconsistentes ou de outra conta, administração exclusiva,
  ausência de administração no cadastro público, resolução e restauração
  da seleção, destinos iniciais, logout condicionado e falhas de
  armazenamento.
- No Chromium headless, duas abas de um perfil isolado confirmaram
  login, logout, substituição e atualização da conta, revalidação ao
  remover atribuição e invalidação após recuperação. As seleções
  permaneceram independentes. Uma operação de logout iniciada por A
  antes da substituição por B preservou a sessão de B.
- O cabeçalho do cliente foi inspecionado em 1440 × 900, 1280 × 720,
  1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Nome, iniciais,
  contexto, foco, teclado e saída foram verificados, sem rolagem
  horizontal indevida.
- Passaram as regressões direcionadas de cadastro, login, recuperação
  e redefinição, restauração, logout, página institucional, 404 e
  ambientes existentes. O console apresentou apenas o 404 de favicon
  já conhecido.
- Build com TypeScript, ESLint e verificações de whitespace passaram.
  `git fsck --full` retornou código 0 e listou duas árvores sem
  referência já conhecidas.

Sem Web Locks a fila serializa apenas a aba atual. Não há transações
entre chaves nem distinção entre sessões consecutivas da mesma conta.
O armazenamento é demonstrativo. Seletor, guardas, 403, conta canônica,
atribuições demonstrativas permanentes e autorização operacional
permanecem pendentes.

## Etapas 09.3 e 09.4 — Alternância e controle de acesso

Status: implementadas, validadas e versionadas em
`957c99795f97bc1b60a78d72a486411ea9ef4f49`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

O seletor segue a referência T06 (capturas 70–71). A seleção explícita
revalida a conta e as atribuições e persiste apenas na aba atual.
Cabeçalhos apresentam identidade e contexto separadamente e oferecem
logout. A saída explícita descarta o destino de retorno.

A política central verifica conta, contexto, capacidade e escopo
opcional. As rotas válidas de cliente, autônomo, empresa, cooperativa,
motorista e administração têm guardas. A entrada `/prestador` lista
atuações profissionais ou orienta sobre o cadastro futuro. O 403 do
item A24 mantém a URL solicitada. Endereços desconhecidos continuam
no 404. Rotas públicas e demonstradores permanecem acessíveis.

O provisionamento idempotente fica em `/dev/contas`, apenas em modo
de desenvolvimento. As instruções de acesso estão em ARQUITETURA.md.
Contas existentes e sessões são preservadas. Uma colisão não promove
uma conta comum. O bundle de produção foi conferido e não contém a
rota de provisionamento nem a senha fictícia.

### Validação

- Testes isolados passaram para política de acesso, escopo entre
  empresas e cooperativas, vínculo incompatível, troca inválida ou
  de outra conta, falha de persistência da seleção, revogação,
  provisionamento inicial e idempotente e colisão administrativa.
- Chromium headless em perfis isolados: passaram as jornadas dos
  seis ambientes protegidos, retorno interno e rejeição de destino
  externo, troca explícita, 403/404, entrada de prestador com zero,
  um ou vários contextos, logout e destino administrativo após a saída.
- Duas abas confirmaram seleção independente, recarga, revogação e
  invalidação de sessão após recuperação de senha.
- Foram inspecionadas capturas do seletor, dos cabeçalhos com a conta
  aberta, do 403, da troca necessária e da entrada de prestadores em
  1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e
  320 × 568. Passaram foco, Escape e verificação de rolagem horizontal.
- Passaram regressões na estrutura pública, cadastro, login, sessão,
  recuperação, 404, páginas legais e demonstradores. O console
  apresentou somente o 404 de favicon já conhecido.
- Build, lint e verificações de whitespace passaram. `git fsck --full`
  terminou com código 0 e reportou as duas árvores sem referência
  já conhecidas.

A política de escopo foi verificada com dados isolados. Autorização
por modalidade, prontidão e proteção de registros de negócio ficam
nos seus módulos. A proteção cliente-side é demonstrativa e o RNF003
permanece pendente. A próxima etapa prevista é 09.5.

## Etapa 09.5 — Gerenciamento básico da conta

Versionada em `dda58d0b5e8a529d2994c78fa314d2fcf0798e7a`.
Integração à `main` e sincronização remota confirmadas pelo responsável.

A rota autenticada `/conta` atende contas comuns e administrativas
e implementa A23 conforme DEC-040.10. As capturas 70–71 de T06
orientaram a apresentação separada dos dados e contextos de uma conta
única. A entrega cobre consulta dos dados básicos, edição de nome e
telefone, identificação do contexto ativo e alternância existente.
Cadastro profissional, autorização por modalidade e prontidão
operacional permanecem nos módulos próprios.

A edição preserva os demais campos, as atribuições, a sessão e a
seleção da aba. A sincronização por eventos de armazenamento atualiza
a identidade em outras abas. O protótipo mantém as limitações de
concorrência e segurança documentadas em PENDENCIAS.md.

### Validação

- Testes isolados com dados fictícios verificaram contas legadas e
  recém-cadastradas, projeção sem credenciais, validação, atualização
  individual de nome e telefone, normalização, rejeição de campos
  adicionais, falha de gravação, preservação dos demais dados e recusa
  de gravação quando a conta muda antes da persistência.
- No Chromium, contas demonstrativas comuns e administrativas
  acessaram a própria conta. Foram verificados retorno após login,
  atalhos dos cabeçalhos, alias administrativo, rótulos de contextos
  distintos, validação de campos, cancelamento, falha de gravação,
  submissão duplicada, confirmação e persistência após recarga.
- Duas abas confirmaram a atualização do nome e das iniciais e a
  preservação dos contextos independentes. As regressões abrangeram
  cadastro, login, logout, recuperação após edição, alternância,
  guardas, 403 e 404. O navegador reportou o 404 de favicon já conhecido.
- Visualização e edição foram inspecionadas em 1440 × 900, 1280 × 720,
  1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Foram verificados
  foco de entrada e de retorno, acionamento por teclado e ausência
  de rolagem horizontal indevida.
- Build, lint e verificações de whitespace passaram. `git fsck --full`
  terminou com código 0 e reportou três árvores sem referência já
  identificadas.

## Etapas 09.6 e 09.7 — Integração e validação da Etapa 09

O cabeçalho público, o menu mobile, o rodapé e as chamadas da Home
passaram a considerar a sessão. O acesso ao ambiente usa o contexto
ativo da aba. A chamada de cliente passa pela guarda e a de prestador
leva à seleção em `/prestador`. A administração exclusiva vê apenas
os destinos de conta e administração. O cabeçalho cliente usa a
mesma entrada para prestadores. As demais guardas, os ambientes, a
conta canônica e os demonstradores públicos foram preservados.

### Jornadas verificadas

| Jornada | Evidência |
|---|---|
| A — Conta nova | No Chromium, cadastro pelo site, entrada no cliente, edição, recarga, logout e novo login. Finalidade profissional sem atribuição adicional. |
| B — Múltiplos contextos | No Chromium, seleção explícita, abertura da conta, retorno ao ambiente, recarga, troca para motorista e cliente com a mesma sessão. |
| C — Organizações | No Chromium, seleção de empresas distintas por ID e persistência após recarga. Em testes isolados, a política rejeitou escopos incompatíveis de organização e vínculo. |
| D — Administração | No Chromium, entrada em `/admin`, edição da própria conta, ausência de chamadas comerciais, 403 com retorno à administração e logout. |
| E — Controle de acesso | No Chromium, rotas públicas e demonstradores, retorno interno, rejeição de destino externo, troca explícita, 403, 404 e ausência de conteúdo protegido enquanto a restauração estava suspensa. |
| F — Abas | No Chromium, login, atualização de identidade, seleção independente, recuperação e logout entre abas. Em testes isolados, edição e logout desatualizados preservaram a outra conta e sua sessão. |
| G — Recuperação | No Chromium, redefinição, invalidação da sessão, recusa da senha anterior, login com a nova senha e preservação dos demais dados e atribuições. |

Foram percorridos os seis ambientes e conferidos os menus operacionais
móveis e os atalhos de conta. As capturas de cabeçalho público, menu
mobile, cabeçalho operacional, Minha conta, seletor e 403 foram
inspecionadas em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024,
390 × 844 e 320 × 568. Foram verificados Escape, retorno de foco,
âncoras institucionais e ausência de rolagem horizontal indevida.
O console apresentou apenas o 404 de favicon já conhecido.

O provisionamento criou os oito cenários, preservou cadastros,
credenciais e sessão na reexecução e recusou colisões. O bundle de
produção foi examinado após o build e não contém a rota, os dados de
provisionamento ou a senha fictícia. As instruções de uso ficam em
ARQUITETURA.md.

A Etapa 09 encerra o escopo técnico de conta e contextos do protótipo.
Permanecem as limitações da persistência simulada, da concorrência
e da distinção entre sessões sucessivas da mesma conta. RNF003,
autorização por modalidade, prontidão e proteção de registros de
negócio seguem pendentes. As etapas 09.6 e 09.7 foram versionadas em
`436183e8cc60b6e4441dffa36430be5e41128751`. Integração à `main` e
sincronização remota confirmadas pelo responsável.

## Etapas 10.1 e 10.2 — Fundação de prestadores e cadastro autônomo

Versionadas em `f7e8645d82ec842cba29fd69a8e690a7205ae412`.
A integração à main e a sincronização remota foram confirmadas
pelo responsável.

Implementadas conforme DEC-041. A entrada de prestadores oferece
cadastro autônomo, e a rota de perfil permite consulta e edição pelo
titular. O contexto deriva da chave profissional e é selecionado
explicitamente. Os formatos da conta, sessão, atribuições demonstrativas
e seleção por aba são preservados. RF002 permanece parcial.

### Validação

- Testes isolados cobriram CNH obrigatória, estrutura, dígitos e
  sequências inválidas, categorias, datas e vigência, EAR explícita e
  modalidades vazias, inválidas, duplicadas e válidas. Verificaram
  unicidade por conta e CNH, normalização, erros de leitura e gravação,
  integridade dos registros e rejeição de alterações de titularidade.
- Testes isolados confirmaram bloqueio de outra conta e de uma sessão
  substituída, exclusividade administrativa, ausência de contexto
  derivado de dados inválidos, manutenção do contexto após expiração
  posterior, criação a partir de outro contexto e deduplicação com
  atribuições demonstrativas.
- No Chromium, a jornada percorreu cadastro básico, login com retorno
  à rota protegida, formulário, falha simulada de gravação, cadastro
  válido, sincronização em outra aba, seleção explícita, consulta,
  cancelamento, edição e recarga. A conta demonstrativa sem cadastro
  mostrou estado informativo. Administrador recebeu 403.
- Capturas de entrada, formulário, consulta e edição foram revisadas
  em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e
  320 × 568. Verificou-se foco e ausência de rolagem lateral.
- Regressões no Chromium cobriram cadastro básico, login, recuperação,
  logout, Minha conta, alternância, sincronização, guardas,
  administração, 403, 404, contas demonstrativas e página institucional.
  O console reportou somente o 404 conhecido do favicon.
- Tab, Espaço e Enter foram usados para navegar, selecionar EAR e ambas
  as modalidades e submeter. A confirmação recebeu foco e ficou sem
  rolagem lateral nas seis resoluções.
- Build e lint passaram. O bundle de produção não apresentou a rota de
  provisionamento, seus identificadores ou a senha fictícia.
  `git diff --check` passou e os quatro arquivos novos foram revisados
  separadamente. `git fsck --full` terminou com código 0, com as três
  árvores sem referência já conhecidas.

## Etapas 10.3 e 10.4 — Empresas, cooperativas e contextos organizacionais

Versionadas em `448cc59afe7ebb2a6087515c7bae023662cc5811`.
A integração à `main` e a sincronização remota foram confirmadas
pelo responsável.

DEC-042 registra as propostas P10-15 a P10-32. A conta comum cria
organizações com CNPJ numérico ou alfanumérico, contato comercial,
endereço cadastral, intenção por modalidade e responsabilidade
declarada. Consulta e edição revalidam sessão, associação, capacidade,
tipo e ID da organização ativa. A conta mantém seus contextos
anteriores e escolhe explicitamente cada organização. Os rótulos são
sincronizados entre abas. RF002 continua parcialmente implementado,
com regiões e autorização pendentes. RNF003 permanece pendente.

### Validação

- Testes isolados verificaram as duas variantes de CNPJ, incluindo o
  vetor alfanumérico do manual oficial, zeros iniciais e máscara.
  Foram cobertos campos inválidos, unicidade entre os dois tipos,
  gravação conjunta, associações inconsistentes, falhas de leitura e
  escrita e preservação dos dados imutáveis.
- Testes isolados confirmaram bloqueio para visitante, administrador,
  outra conta, contexto cliente e organização ativa incompatível.
  Uma atribuição demonstrativa isolada não deu acesso ao cadastro de
  terceiros. Múltiplas fontes de contextos coexistiram sem alterar a
  seleção da aba.
- No Chromium, as jornadas de empresa e cooperativa passaram por
  cadastro, seleção explícita, edição e recarga. Uma mesma conta
  reuniu cliente, autônomo, duas empresas e cooperativa. Empresas
  homônimas foram distinguidas pelo CNPJ. A criação e a edição do
  nome foram refletidas na outra aba, que manteve o contexto cliente.
- Foram inspecionados entrada, formulário, consulta, edição e seletor
  em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e
  320 × 568. Foram verificados Tab, foco do primeiro erro, cancelamento,
  confirmação e quebra de nomes longos sem rolagem horizontal.
- Regressões no Chromium abrangeram cadastro básico, login, logout,
  recuperação, Minha conta, cadastro e edição autônomos, troca de
  contexto, sincronização, administração, guardas, 403, 404 e página
  institucional. O console apresentou somente o 404 conhecido do
  favicon.
- Build, lint, verificação de whitespace e revisão separada dos quatro
  arquivos novos passaram. O bundle de produção ficou sem a rota e os
  dados de provisionamento privilegiado. `git fsck --full` retornou
  código 0 e reportou as três árvores sem referência já conhecidas.
- Os oito cenários demonstrativos ficaram disponíveis. O perfil de
  empresa sem cadastro mostrou orientação e não gravou organização.
  Uma URL com ID arbitrário retornou 404.

## Etapa 10.5 — Validação integrada dos cadastros de prestadores

A revisão confirmou as DEC-039 a DEC-042. Conta pessoal, cadastro
autônomo, organização e responsabilidade são registros separados.
Os perfis consultam os dados pessoais da conta, e as edições preservam
IDs, titularidade, responsabilidade, CNPJ e tipo. A resolução combina
as fontes válidas sem duplicar contextos ou substituir a seleção da
aba. Os serviços verificam a sessão e o escopo do registro.
A implementação validada nas etapas anteriores foi suficiente.

| Jornada | Evidência da validação |
|---|---|
| A — Conta multiperfil | Chromium. Cadastro básico, login, autônomo, duas empresas e cooperativa na mesma conta. Cinco contextos selecionáveis, troca sem novo login, recarga e novo login no cliente com todos os cadastros disponíveis. |
| B — Isolamento | Chromium. Perfis distintos após seleção e 403 para outra conta. Testes isolados rejeitaram edição fora da organização ativa, tentativa com tipo incompatível, sessão ou contexto substituído e atribuição demonstrativa sem responsabilidade. |
| C — Edição e identidade | Chromium. Nome e telefone atualizados em Minha conta apareceram nos três perfis. Edição dos três tipos de cadastro, alteração do nome fantasia e cancelamento sem gravação. Testes isolados confirmaram preservação dos identificadores e campos imutáveis. |
| D — Abas | Chromium. Criação de cadastro autônomo e empresa apareceu na segunda aba. Mudança de nome foi sincronizada, as seleções permaneceram independentes e logout se propagou. |
| E — Inconsistências e falhas | Testes isolados. Cadastro autônomo, CNH e CNPJ duplicados, CNPJ numérico e alfanumérico, falhas de leitura e escrita e associação órfã. Uma fonte inconsistente não concedeu seus contextos nem alterou os dados da outra. No Chromium, falha de escrita preservou os registros e exibiu erro sem confirmação. |
| F — Administração e demonstração | Chromium. Administração exclusiva recebeu 403 ao tentar cadastrar. O provisionamento disponibilizou os oito cenários e preservou os registros funcionais. Um perfil demonstrativo sem cadastro exibiu orientação. A inspeção do bundle confirmou a ausência da rota e dos dados do provisionamento. |

No Chromium foram conferidos entrada, formulário, seletor,
organizações homônimas, cabeçalhos e menu mobile, perfis e Minha conta.
As larguras priorizadas foram 1440, 768, 390 e 320 px, sem rolagem
horizontal indevida. Foram verificados Tab, foco dos erros e
legibilidade com nomes extensos. O console registrou o 404 conhecido
do favicon.

Os cadastros registram intenção por modalidade e dão acesso à
preparação pelo contexto selecionado. Autorização administrativa,
prontidão, elegibilidade, recebimento de solicitações e contratação
continuam fora do cadastro. A expiração posterior da CNH preserva o
contexto de preparação, conforme teste isolado.

Build, lint e verificação de whitespace passaram. `git fsck --full`
retornou código 0 e reportou três árvores sem referência já conhecidas.
A Etapa 10 está tecnicamente concluída no escopo de cadastro.
RF002 permanece parcial e RNF003 continua pendente. O encerramento de 10.5 foi versionado e sincronizado na `main` em
`f4e4a303b0da4b5238c9469212523eb514335aa5`. O PDF e o ZIP originais
foram incluídos depois em `d3268a5d5cfe5abe452e74149d83adbf1dc95f03`.

## Etapas 11.1 e 11.2 — Regiões de atendimento

A DEC-043 registra as propostas P11-01 a P11-18. Perfis de autônomo,
empresa e cooperativa dão acesso à página compartilhada de regiões.
A cobertura é independente por modalidade e persistida por referência
de prestador e código IBGE. É possível consultar, incluir e remover
municípios. Ao retirar uma modalidade da intenção, a cobertura fica
preservada para consulta e volta a ser editável quando a intenção é
restaurada. A configuração territorial é uma etapa de preparação.
RF002 permanece parcial, RF005 e RNF003 seguem pendentes e IN-017
ainda requer os critérios de origem, destino e trajetos.

Validação no GitHub Codespaces com Node.js v24.22.2, npm 11.19.1,
Playwright 1.65.1 externo em `/workspaces/muv-test-tools` e Chromium
Headless Shell 159.0.8154.6, revisão 1255. O Vite foi executado em
loopback na porta 41731 com `strictPort`. As capturas foram salvas
em `/workspaces/muv-test-tools/screenshots/etapa-11.1-11.2/`.

| Verificação | Evidência |
|---|---|
| Catálogo e testes isolados | Geração reproduzível do JSON da DTB 2025. Validados 5.571 códigos únicos, 27 UFs, homônimos, filtros por UF, código desconhecido e unidades de referência. As operações de serviço foram exercitadas com armazenamento isolado e dados fictícios, incluindo unicidade, cobertura vazia, registros inválidos, falhas de leitura e gravação, intenção vigente, escopo e operações enfileiradas antes de mudanças de conta, contexto ou intenção. |
| Chromium | Cadastro e edição profissionais e organizacionais, mesma cidade em duas modalidades, remoção isolada, recarga, duas empresas na mesma conta, cooperativa, duas abas com contextos independentes, sincronização bidirecional, inclusão concorrente do mesmo município com um único registro, preservação da cobertura ao alterar a intenção, erro de leitura de coleção inconsistente, falha de gravação sem perda, administração exclusiva e demonstração sem cadastro. |
| Visual e teclado | Seis dimensões entre 1440 × 900 e 320 × 568. Inspeção de seleção, listagem, nome longo, estado vazio, cobertura preservada, erro e confirmação. Verificados Tab, foco visível, Escape, retorno de foco após cancelar e foco após confirmar. Sem rolagem horizontal indevida nas dimensões verificadas. |
| Regressões | Cadastro básico, login, Minha conta, logout, alteração da intenção, troca de contexto, 403 e 404. Confirmação estática da ausência de provisionamento e dados privilegiados no bundle de produção. |
| Verificações técnicas | Build, lint e whitespace passaram. O chunk sob demanda de regiões, incluindo o catálogo, ficou em 188,31 kB, ou 56,17 kB com gzip. O JSON de origem ocupa 185.043 bytes. `git fsck --full` retornou código zero e registrou uma árvore sem referência. |

A entrega de 11.1 e 11.2 foi versionada e sincronizada na `main` em
`34bec213625b24480fa23ab04c3e362751dfaac3`. A etapa seguinte reúne
11.3 a 11.5 conforme DEC-044.

## Etapas 11.3 a 11.5 — Autorizações administrativas

DEC-044 registra as propostas P11-19 a P11-50. As páginas antes
provisórias de autorizações dos prestadores e da administração
agora permitem acompanhar ou decidir tentativas, conforme sessão
e contexto. A solicitação valida intenção, cobertura e CNH vigente
do autônomo. A aprovação revalida os requisitos e a ciência das
diferenças. A rejeição fundamentada mantém a tentativa anterior
e permite reenvio com novo retrato. O cadastro e as regiões mantêm
seus próprios registros e a intenção pendente é protegida na edição.

| Verificação | Evidência executada |
|---|---|
| Isolada | Serviços e repositórios com armazenamento simulado e cadastros fictícios. Verificados estados, transições, independência, escopo, requisições enfileiradas, vigência, intenção, retrato, comparação, confirmação desatualizada, justificativa, reenvio e falhas de leitura e escrita. Projeções conferidas sem material de autenticação. |
| Chromium A–D | Autônomo aprovado com EAR negativa, empresa rejeitada e reenviada com novo ID, cooperativa com decisões independentes e análise com alterações cadastrais e territoriais. Uma nova alteração após a ciência invalidou a confirmação. |
| Chromium E–H | Cobertura vazia e CNH vencida bloqueiam a etapa pertinente. A retirada da intenção pendente foi bloqueada. A retirada de cobertura ou intenção depois da aprovação preservou a situação. Duas organizações da mesma conta mantiveram históricos distintos. Duas solicitações e duas decisões foram efetivamente enfileiradas e só uma de cada foi registrada. Verificados também erros simulados, acesso administrativo impróprio, contexto demonstrativo sem cadastro, tentativa inexistente e logout entre abas. |
| Visual e teclado | Autorizações do prestador, listagem e detalhe administrativo em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Foram conferidos filtros, histórico, diferenças, textos extensos, estado vazio, falha de envio e diálogos. A automação verificou ausência de rolagem horizontal, Tab, foco visível, Escape e retorno de foco. |
| Verificações técnicas | Build, lint, whitespace e revisão separada dos arquivos novos passaram. O JS inicial ficou em 448,35 kB (130,15 kB gzip). O chunk compartilhado sob demanda com o catálogo ficou em 181,74 kB (53,58 kB gzip). O catálogo ficou fora do JS inicial e da dependência estática da lista administrativa. O provisionamento privilegiado permaneceu fora do bundle. Git fsck concluiu com código zero e registrou a árvore sem referência já conhecida. |
| Regressões | Cadastro básico e profissional, login, Minha conta, edição autônoma e organizacional, gerenciamento territorial, preservação da cobertura fora da intenção, troca explícita de contexto, demonstração, administração exclusiva e 403/404. As organizações das jornadas principais foram preparadas pelo serviço de cadastro. Uma verificação adicional exerceu criação e edição organizacional pela interface. |

Playwright externo e Chromium foram executados no ambiente registrado
em 11.2, com Vite em loopback na porta 41732 e `strictPort`. Os usuários
de teste foram alternados no mesmo armazenamento para compartilhar os
registros simulados. As abas simultâneas compartilharam a sessão,
mantendo seleções individuais de contexto. Capturas em
`/workspaces/muv-test-tools/screenshots/etapa-11.3-11.5/`.

RF002 tem fluxo demonstrativo de cadastro, território e autorizações.
Neste incremento, a cobertura do requisito original permaneceu
parcial e a validação integrada estava reservada para 11.6. RF005 e RNF003
permanecem pendentes. IN-014 trata das notificações. IN-017 ainda
requer os critérios de origem, destino e trajetos. O incremento 11.6
fica reservado para a validação integrada da Etapa 11.

## Etapa 11.6 — Validação integrada e encerramento funcional

A `main` remota foi conferida em `6e8edaa4b42fe8025d16a484faacd6e5041ca071`,
commit sincronizado de 11.3–11.5. O commit de 11.1–11.2,
`34bec213625b24480fa23ab04c3e362751dfaac3`, integra esse histórico.

As jornadas usaram dados fictícios em contexto isolado do Playwright
externo 1.65.1, com Chromium Headless Shell 159.0.8154.6 (rev. 1255)
e Vite em loopback na porta 41736 com `strictPort`. A conta comum e a
administrativa foram autenticadas em momentos diferentes no mesmo
armazenamento. As organizações da massa de teste foram criadas pelos
serviços de cadastro. O cadastro autônomo e as transições operacionais
foram exercitados pela interface.

| Jornada | Evidência da validação integrada |
|---|---|
| 1 — Autônomo | A criação manteve o contexto cliente até a seleção explícita. A cobertura foi configurada nas duas modalidades. Pessoas foi aprovada e manteve histórico após recarga. Encomendas permaneceu Não solicitada nesse ciclo. A aprovação exibiu a ressalva de prontidão e persistiu somente os dados da decisão administrativa. |
| 2 — Empresa | A rejeição fundamentada foi consultada pelo prestador. Depois da correção cadastral, o reenvio criou novo ID e novo retrato. A aprovação da nova tentativa preservou o retrato, a justificativa e a situação da primeira. |
| 3 — Cooperativa | As modalidades tiveram coberturas distintas e decisões independentes. Pessoas foi aprovada e encomendas, rejeitada. A alteração da cobertura de pessoas preservou a cobertura de encomendas e os dois históricos. |
| 4 — Contextos | A mesma conta apresentou cliente, autônomo, duas empresas e cooperativa. A alternância, o isolamento e a seleção após recarga foram conferidos. Uma solicitação com a referência do contexto anterior foi bloqueada pelo serviço. |
| 5 — Alterações | Retirar a intenção pendente foi bloqueado. Edições de cadastro e cobertura preservaram a submissão. A aprovação exigiu ciência e uma nova mudança invalidou a confirmação anterior. Cobertura vazia e CNH vencida impediram aprovação até regularização. Após a decisão, esvaziar a cobertura, retirar e restaurar intenção e simular vencimento preservaram o histórico. A cobertura continuou consultável fora da intenção e voltou a ser editável após a restauração. |
| 6 — Administração e abas | A rota direta e os serviços impediram consulta ou decisão indevida. Contexto demonstrativo sem cadastro não permitiu operação. Duas abas sincronizaram envio, decisão e logout, com seleções próprias de contexto. Falhas de escrita simuladas preservaram cadastro, regiões e histórico. A concorrência com Web Locks reaproveita as evidências de 11.1–11.5. |

A inspeção estática confirmou a separação entre conta e prestador,
o uso de `ProviderReference` com modalidade, a preservação dos
formatos anteriores e a autorização nos serviços. Retratos e
projeções administrativas selecionam campos explicitamente, sem
material de autenticação. O catálogo municipal continua local e a
execução no Chromium não registrou requisições externas.

A verificação visual complementar cobriu 1440 × 900, 768 × 1024,
390 × 844 e 320 × 568 nas transições entre perfil, regiões,
autorizações e administração. Foram conferidos foco visível,
navegação por teclado, identificação do prestador, largura das telas
e ausência de ações incompatíveis. Capturas em
`/workspaces/muv-test-tools/screenshots/etapa-11.6/`.

Build, lint e verificações Git passaram. `git fsck --full` retornou
código zero e informou a árvore sem referência já conhecida.
Nenhum defeito funcional reproduzível exigiu alteração de código.

A Etapa 11 está funcionalmente encerrada no escopo demonstrativo.
A Etapa 11.6 foi versionada e sincronizada na `main` em
`92daed1bdc71ab2f117e11b7470017f1f5ae4ab5`.
O próximo módulo planejado é motoristas e vínculos organizacionais.

## Etapas 12.1 e 12.2 — Identidade e perfil profissional

A DEC-045 registra P12-01 a P12-05. A rota `/conta/motorista`,
acessível por Minha conta para contas comuns, permite cadastrar,
consultar e editar a habilitação. O perfil por si só não concede
contexto profissional. A atuação autônoma compartilha os campos
da habilitação e preserva ID, datas e modalidades. A transição
publica a coleção integral em uma gravação e preserva a origem
histórica. O repositório profissional garante unicidade de CNH
entre todas as contas. A descrição da transição, o procedimento
de recuperação e as limitações entre versões estão em ARQUITETURA.md.

| Verificação executada | Resultado |
|---|---|
| Isolada | Validados campos, titularidade, unicidade entre contas, CNH vencida, projeção estável, transição vazia ou com múltiplos legados, estruturas inválidas, referências cruzadas, falhas de leitura e gravação, concorrência, proteção da intenção e revisão do formulário. Falhas preservaram registros anteriores. A expiração durante análise bloqueou aprovação. |
| Chromium A–D | Cadastro e edição sem vínculo, persistência após recarga, transição de autônomo fictício com regiões e autorização existentes, ID estável, legado preservado, reaproveitamento de habilitação na criação autônoma e edição convergente pelas duas interfaces. |
| Chromium E–H | Perfil atualizado apareceu na análise administrativa e invalidou ciência antiga, com retrato histórico preservado. Uma aprovação continuou registrada após nova edição e expiração simulada. Duas abas sincronizaram a projeção e rejeitaram formulário obsoleto, sem alterar outras seleções. Foram verificados troca de conta, logout, unicidade, conta demonstrativa, visitante, administração e 403/404. Falhas simuladas de transição, leitura e escrita preservaram os dados. |
| Chromium complementar | Duas transições foram enfileiradas com Web Locks e somente uma publicou a coleção ativa. Cadastro organizacional pela interface e edição do perfil a partir do contexto organizacional foram conferidos. |
| Visual e acessibilidade | Minha conta, cadastro, consulta, edição e reaproveitamento autônomo em 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Sem rolagem horizontal indevida. Conferidos teclado, foco, rótulos, associação de erro, vigência e falha de transição. |
| Verificações técnicas | Build, lint e whitespace passaram. A revisão de integridade do Git retornou código zero com a árvore sem referência já conhecida. O JS inicial ficou em 456,51 kB (132,29 kB gzip) e o perfil sob demanda em 6,30 kB (2,35 kB gzip). O catálogo municipal permaneceu fora do carregamento inicial e da página de perfil. O provisionamento privilegiado permaneceu fora do bundle. |

Foi usado o Playwright externo no Chromium Headless Shell 159.0.8154.6,
com Vite em loopback na porta 41738 e `strictPort`. Os testes
usaram contas fictícias e armazenamento isolado. As capturas estão em
`/workspaces/muv-test-tools/screenshots/etapa-12.1-12.2/`.

RF003 continua parcial. RF002, RNF003, IN-014, IN-016 e IN-017
mantêm as pendências registradas. P12-06 a P12-17 seguem em discussão.
O próximo incremento previsto envolve convites e depende de aprovação.

## Etapas 12.3 e 12.4 — Convites e vínculos

A sincronização de 12.1–12.2 foi confirmada em `263e982511c78e53bbfd8fe5b33b8b054de26782`. A DEC-046 registra o fluxo demonstrativo de convite, aceite, recusa, cancelamento e seleção do vínculo ativo. A Etapa 12 segue aberta para verificação e encerramento.

A suíte isolada verificou envio normalizado e resposta genérica, escopos de conta e organização, histórico, aceite com CNH vencida, integridade referencial e falhas simuladas de leitura e escrita. Foram exercitadas disputas de envio e decisão, inclusive aceite contra cancelamento, e mudanças de sessão ou contexto durante a espera pelo bloqueio. Também passou a regressão isolada da identidade profissional, com regiões, autorizações e retratos preservados.

O Chromium executou as jornadas A–H com contas fictícias e armazenamento isolado. Verificou empresa sem autorização administrativa, cooperativa convidando conta sem perfil, recusa, cancelamento, reenvio, três vínculos concorrentes com a atuação autônoma, CNH vencida, isolamento por contexto, demonstração sem vínculo de negócio e sincronização por aba. A concorrência em duas abas produziu um convite no envio duplicado e uma decisão na disputa entre aceite e recusa. A falha de persistência deixou a coleção intacta. Cadastro básico e organizacional e edição do perfil foram exercitados no teste complementar.

As capturas externas de Motoristas, convites sem perfil, vínculo ativo e seleção de contextos cobrem 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. As verificações incluíram largura do conteúdo, rótulos, estados em texto, Escape e retorno de foco. Evidências em `/workspaces/muv-test-tools/screenshots/etapa-12.3-12.4/`.

Build, lint e `git diff --check` passaram. A guarda de visitante e a página 404 foram verificadas no Chromium. O JS inicial mede 461,21 kB (133,46 kB gzip), com a interface de vínculos sob demanda em 12,40 kB (4,08 kB gzip) e o perfil em 6,37 kB (2,38 kB gzip). O catálogo municipal permanece em chunk separado e o provisionamento privilegiado permanece ausente do build de produção.

## Etapas 12.5 e 12.6 — Verificação e encerramento

A sincronização de 12.3–12.4 foi confirmada no commit `d7f709078c4ad8588f33914d30730fb51985efe3`. A DEC-047 põe em funcionamento análise, histórico de verificações e encerramento por ambas as partes. A validação integrada da Etapa 12 continua prevista para 12.7.

Os testes isolados passaram para revisão de dados e histórico, CNH vencida, rejeição com cadastro inconsistente, autoria e escopo, preservação dos registros em falhas, disputas entre decisões e encerramentos, revalidação de sessão e contexto e privacidade pós-encerramento. A projeção histórica permaneceu consultável com a leitura da fonte profissional interrompida. A regressão isolada de identidade profissional, regiões, autorizações e retratos da Etapa 11 também passou.

As jornadas A–H foram verificadas no Chromium com contas fictícias em sessões isoladas, em duas execuções complementares. As verificações incluíram aprovação empresarial, rejeição e nova análise na cooperativa, independência dos vínculos, vencimento e confirmação obsoleta, encerramento por ambas as partes, retirada de contexto, novo convite com vínculo pendente, escopo e concorrência por Web Locks. As falhas de gravação preservaram as chaves anteriores. Cadastro básico e organizacional, perfil profissional, visitante e 404 passaram nos testes complementares.

Nos seis tamanhos previstos, a verificação visual incluiu equipe, diálogo de encerramento, comparação, justificativa longa e histórico encerrado. Os testes conferiram largura, rótulo, foco inicial, Escape e retorno de foco. Capturas em `/workspaces/muv-test-tools/screenshots/etapa-12.5-12.6/`.

Build, lint e verificações Git passaram. O JS inicial mede 464,26 kB (134,27 kB gzip), o chunk de verificações 15,79 kB (5,24 kB gzip) e o chunk de convites 7,54 kB (2,77 kB gzip). As telas seguem sob demanda, o catálogo municipal permanece separado e o provisionamento privilegiado permanece ausente do bundle.

## Etapa 12.7 — Validação integrada e encerramento

A `main` remota foi confirmada em `4e2435150b8199faef60944e07d61374e8c3f63f` (12.5–12.6), contendo `263e982511c78e53bbfd8fe5b33b8b054de26782` (12.1–12.2) e `d7f709078c4ad8588f33914d30730fb51985efe3` (12.3–12.4). Os testes usaram Chromium Headless Shell 159.0.8154.6 e dados fictícios, com Vite local na porta 41741 em modo strictPort.

| Jornada executada | Resultado |
|---|---|
| A — Identidade compartilhada | As interfaces convergiram após edição. Uma CNH já usada foi bloqueada em outra conta. ID autônomo, modalidades, regiões e retratos da Etapa 11 foram preservados. A administração viu a habilitação atual e bloqueou ciência obsoleta. A intenção pendente permaneceu protegida. |
| B — Empresa | Convite e aceite disponibilizaram contexto selecionável. A verificação iniciou pendente. O motorista consultou a aprovação e a organização encerrou o vínculo sem perder convite ou retrato. |
| C — Cooperativa | Recusa sem perfil, cancelamento e reenvio preservaram o histórico. O aceite exigiu perfil; a rejeição fundamentada manteve o vínculo ativo e a nova aprovação acrescentou outra decisão. |
| D — Múltiplos contextos | Cliente, autônomo, duas empresas e cooperativa coexistiram com uma habilitação. Seleção explícita, recarga, escopo e verificações independentes foram conferidos. A organização verificou sem autorização administrativa aprovada. |
| E — Encerramento e privacidade | Encerramento pelo titular retirou um contexto, preservando os demais. O histórico da organização permaneceu acessível com a fonte profissional indisponível. A nova habilitação ficou fora da projeção encerrada. Outro aceite gerou ID distinto e estado Pendente. |
| F — Escopo e sincronização | Contextos demonstrativos, administração exclusiva, visitante, 403, 404, falhas de leitura e gravação e logout entre abas foram exercitados. O encerramento removeu o contexto da aba receptora mantendo sua seleção válida. |

A análise estática confirmou as validações de `muv.driverProfessionals.v1`, `muv.driverLinks.v1` e `muv.driverVerifications.v1`. A chave `muv.autonomousProviders.v1` permanece como origem legada preservada. Foram reaproveitadas as evidências anteriores de transição e recuperação do legado, disputa com Web Locks, revalidação após mudança de sessão ou contexto e cobertura dos campos de CNH, categoria, validade e EAR. O cadastro básico e a edição de conta foram executados em 12.7. Para a criação de organizações, a validação atual usou registros fictícios preparados pelos serviços e reaproveitou a evidência anterior das telas de cadastro.

O Chromium também confirmou aceite com CNH vencida, bloqueio de nova aprovação, rejeição fundamentada com CNH vencida e manutenção do retrato anterior. Uma mudança durante a confirmação bloqueou a decisão, e a nova análise deliberada foi registrada. A edição de telefone manteve as decisões.

As capturas complementares cobrem 1440 × 900, 768 × 1024, 390 × 844 e 320 × 568. Foram verificados os fluxos representativos de perfil, convites, equipe, verificação, histórico e seleção de contextos, com testes de teclado, foco, Escape e retorno de foco. Capturas em `/workspaces/muv-test-tools/screenshots/etapa-12.7/`.

Build, lint, verificação de whitespace e integridade do Git passaram. A inspeção do bundle confirmou catálogo municipal em chunk sob demanda e ausência de provisionamento privilegiado. Nenhum defeito funcional reproduzível exigiu correção. As alterações são documentais. A Etapa 12 está funcionalmente encerrada no escopo demonstrativo e o versionamento de 12.7 aguarda autorização. O próximo módulo planejado é veículos e capacidades.

## Etapas 13.1–13.4 — Veículos e capacidades

O encerramento da Etapa 12 foi confirmado na `main` remota em `3485ebf82a4ce02aace03092b45814489891df94`. A DEC-048 entrega frota por prestador, placa única entre registros atuais, capacidades por modalidade e histórico mínimo.

Os testes isolados passaram para identificação, placa, limites de ano, unidades, precisão, modalidades condicionais, preservação de capacidades, transições, histórico, isolamento, erros de leitura e gravação e operações obsoletas. Os cenários concorrentes incluíram unicidade, correção de placa, edição contra inativação e mudança de sessão ou contexto.

No Chromium Headless Shell 159.0.8154.6, as jornadas A–H passaram com dados fictícios e Vite local na porta 41742 em modo strictPort. A–C cobriram autônomo, empresa, cooperativa, medidas exatas e divergência de intenção. D–F cobriram correção de placa, reserva em inativos, reativação e isolamento entre dois contextos empresariais da mesma conta. G confirmou a preservação byte a byte de regiões, decisões, retratos, vínculos e verificações. H cobriu sincronização, Web Locks, falhas, revisão obsoleta, troca de contexto, logout e guardas 403/404. As evidências anteriores de cadastro, identidade compartilhada e proteção da intenção foram reaproveitadas; os cadastros de base das jornadas foram preparados pelos serviços existentes.

A validação visual em seis resoluções cobriu estados vazios, lista e filtros, formulário, detalhe e confirmação. O foco do primeiro erro foi ajustado para ocorrer após a renderização da mensagem, e a regressão passou. Rótulos, associação do erro, foco visível, Escape, retorno de foco e largura foram verificados. Capturas em `/workspaces/muv-test-tools/screenshots/etapa-13.1-13.4/`.

Build, lint, whitespace e integridade do Git passaram. O JS inicial mede 465,12 kB (134,44 kB gzip) e o chunk de veículos 20,29 kB (6,77 kB gzip). O provisionamento privilegiado ficou fora do bundle, com o catálogo municipal em chunk separado. As etapas 13.1–13.4 foram versionadas e sincronizadas na `main` em `df4159793dc7828662b037f3687c6619e0671bed`, conforme consulta ao remoto na Etapa 13.5.

## Etapa 13.5 — Validação integrada e encerramento funcional

A validação partiu da `main` limpa, com o mesmo commit local e remoto
de 13.1–13.4, e seguiu na branch
`work/etapa-13.5-validacao-integrada`. O Playwright externo 1.65.1
executou as jornadas no Chromium Headless Shell 159.0.8154.6 (rev. 1255),
com Vite em loopback na porta 41753 e `strictPort`. Os cadastros fictícios
de base foram preparados pelos serviços existentes em contextos isolados
do navegador. As abas da mesma origem compartilharam a sessão e mantiveram
seleções de contexto próprias.

| Jornada executada | Resultado |
|---|---|
| A — Autônomo | Seleção explícita, cadastro de Pessoas, consulta, edição, recarga e filtro. Passageiros excluem o condutor. O ID e o prestador foram preservados e a autorização continuou sem solicitação. |
| B — Empresa | Carga e volume obrigatórios. Ponto e vírgula aceitos. Zero, negativo, precisão excessiva e trio incompleto rejeitados. A menor entrada positiva persistiu como 1 g e 1 L, com dimensões ausentes. A edição e a recarga preservaram 750.500 g, 3.250 L e 2.405 × 1.200 × 1.102 mm, com apresentação em kg, m³ e cm. |
| C — Cooperativa | As duas modalidades foram declaradas. Desmarcar Encomendas retirou a declaração ativa e preservou o bloco de carga após recarga. A nova seleção recuperou os valores. A mudança de intenção em outra aba sinalizou divergência e preservou integralmente a coleção veicular. |
| D — Identidade e histórico | Duplicidades no mesmo prestador e em outro contexto foram rejeitadas com mensagem genérica. A correção confirmada preservou ID e responsabilidade, com placas anterior e nova, autoria e data no histórico. Uma mudança só de apresentação não criou evento. A placa anterior ficou reutilizável e a atual ficou reservada durante a inativação. Edição do inativo, reativação explícita e preservação das capacidades foram conferidas. |
| E — Isolamento e integração | Uma conta alternou autônomo e duas empresas com frotas separadas. A recarga conservou a seleção, e o escopo bloqueou consulta, edição e transição alheias. Cadastros antes da solicitação foram aceitos. Regiões, autorização e retrato, convites, vínculos, verificações, perfil profissional e cadastro organizacional foram preservados byte a byte nas operações veiculares. |
| F — Acesso e integridade | Visitante, cliente, motorista vinculado, administração exclusiva, contextos demonstrativos sem cadastro e guardas 403/404. Atualização entre abas, revisão obsoleta, contexto e sessão desatualizados e logout compartilhado foram exercitados. Coleções inválidas foram rejeitadas. Falhas simuladas de leitura e escrita preservaram os registros com seus eventos. |

Na auditoria estática, o domínio e o repositório confirmaram catálogo
aprovado, formatos normalizados, medidas positivas em inteiros seguros,
unicidade da placa atual e validação de coerência do histórico. O serviço
preserva ID, responsabilidade e eventos já gravados, revalida conta,
contexto, responsabilidade, escopo e revisão, e grava veículo e os eventos
obrigatórios juntos em `muv.vehicles.v1`. Rotas, página e sincronização
aplicam a seleção vigente. As gravações veiculares se limitam à frota,
sem atribuir autorização, prontidão ou designação.

Foram executadas regressões de login, Minha conta, seleção de contextos,
logout, guardas e preservação das coleções das Etapas 11 e 12. A massa de
integração exercitou, pelos serviços, cadastro profissional e
organizacional, região, autorização com retrato, convite, aceite, vínculo
e verificação. Foram reaproveitadas evidências anteriores das telas de
cadastro, da identidade profissional compartilhada e da proteção da
intenção durante autorização pendente. Os limites numéricos e as disputas
com Web Locks, inclusive cadastro concorrente de placa duplicada, usam
as evidências de 13.1–13.4. A nova execução conferiu a revalidação de
contexto durante espera pelo bloqueio, com seleção preservada na outra aba.

A revisão visual complementar cobriu lista e filtros, estado vazio,
cadastro, edição, ambas as modalidades, unidades, histórico, confirmações,
divergência e falha de leitura, em 1440 × 900, 768 × 1024, 390 × 844 e
320 × 568. A automação verificou largura sem rolagem horizontal indevida,
navegação por teclado, foco visível, foco no primeiro erro renderizado,
associação dos erros, Escape e retorno do foco. As situações cadastrais
estão identificadas em texto. Capturas em
`/workspaces/muv-test-tools/screenshots/etapa-13.5/`.

Build, lint e verificações Git passaram. A inspeção do build confirmou
veículos e catálogo municipal sob demanda e ausência do provisionamento
privilegiado. O código e os formatos persistidos foram preservados.
Não foi encontrado defeito funcional reproduzível que exigisse correção.

A Etapa 13 está funcionalmente encerrada no escopo demonstrativo.
RF004 cobre gerenciamento cadastral. Disponibilidade, compatibilidade,
prontidão e designação permanecem em aberto. RF002 e RF003 continuam
parciais e RF005 e RNF003 pendentes. O encerramento foi versionado e
sincronizado na `main` em `abea97662e629e5c471d33975de5c530bd1e0e5b`,
conforme consulta ao remoto antes da Etapa 14.

## Etapas 14.1–14.4 — Tarifas

A DEC-049 registra P14-01 a P14-14. As rotas de Tarifas nos ambientes
autônomo, empresarial e cooperativo oferecem cadastro, consulta, edição
de valores, transições confirmadas, histórico e simulação manual. O
cadastro combina prestador, modalidade individual e categoria. A tarifa
é independente da frota, da intenção e da autorização. A simulação usa
distância manual e não grava consulta ou solicitação comercial.

O domínio converte texto decimal em inteiros seguros, mantém centavos
exatos inclusive na apresentação extrema e calcula o maior valor
antes de arredondar uma vez. O repositório valida e grava tarifa e
eventos juntos em `muv.tariffs.v1`. O serviço revalida sessão, contexto,
escopo e revisão dentro do bloqueio. A simulação exige tarifa própria
ativa, e uma alteração recebida de outra aba invalida o resultado
anterior. Indicações de intenção e frota permanecem complementares.

| Evidência | Resultado |
|---|---|
| Testes isolados | Oito combinações, ID estável, integridade dos eventos, situação, gravação sem falso evento, valores extremos, distâncias, empate, arredondamento em torno de meio centavo, produto intermediário grande, estouro final, escopo, revisão e falhas foram exercitados em armazenamento em memória. A serialização foi simulada nessa suíte. |
| Chromium A–B | Autônomo antes de autorização, edição com recarga e simulação de mínimo, distância e empate. Empresa sem frota, entradas inválidas, 25,125 km, histórico monetário e gravação equivalente sem revisão. |
| Chromium C–D | Cooperativa com combinações distintas, duplicidade, intenção atualizada noutra aba e valores extensos. Inativação reserva a combinação e bloqueia simulação. Edição de inativo e reativação preservam o ID e o histórico. |
| Chromium E–F | A frota passou por cadastro, inativação, reativação, retirada de modalidade e falha de leitura. A gestão tarifária permaneceu disponível. As operações tarifárias preservaram byte a byte frota, regiões, autorizações com retratos, identidade profissional, organizações, convites, vínculos e verificações. Autônomo e duas empresas na mesma conta mantiveram contextos e tarifas independentes. |
| Chromium G–H | Visitante, cliente, motorista vinculado, administração exclusiva, conta demonstrativa e 403/404. Duas abas reais com Web Locks testaram cadastro duplicado, duas edições concorrentes, edição contra inativação, formulário obsoleto, troca de contexto e sessão durante espera pelo bloqueio, invalidação de simulação, falhas de gravação e leitura e logout compartilhado. |
| Visual | 1440 × 900, 1280 × 720, 1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Verificados largura, foco visível, primeiro erro e associação, Escape, retorno de foco, unidades e situação em texto. |

Playwright externo 1.65.1, Chromium Headless Shell 159.0.8154.6
(rev. 1255) e Vite em loopback na porta 41754 com `strictPort`.
As jornadas usaram cadastros fictícios em armazenamento isolado e
sessão compartilhada pelas abas da mesma origem. Login, edição de Minha conta e logout foram exercitados. As ações de
frota e a preparação das coleções protegidas ocorreram pelos serviços
existentes. Os fluxos completos de cadastro, identidade compartilhada,
proteção da intenção pendente e operação veicular reaproveitam a
evidência anterior. Capturas externas em
`/workspaces/muv-test-tools/screenshots/etapa-14.1-14.4/`.

O build e o lint passaram. O JS inicial ficou em 465,99 kB
(134,58 kB gzip). O chunk de Tarifas tem 18,19 kB (5,92 kB gzip),
o de Veículos tem 13,44 kB (4,30 kB gzip) e o código veicular
compartilhado tem 7,05 kB (2,91 kB gzip). O catálogo municipal
permanece sob demanda e o provisionamento privilegiado está ausente
do bundle de produção.

As Etapas 14.1–14.4 foram versionadas. A confirmação da sincronização
e o encerramento funcional constam em 14.5.

## Etapa 14.5 — Validação integrada e encerramento funcional

A `main` local estava limpa e coincidiu com a consulta ao GitHub em
`a4c529022a2f3751e1fa181a3c187468063b8c19`, confirmando a sincronização
de 14.1–14.4. A validação ocorreu em
`work/etapa-14.5-validacao-integrada`, usando Playwright 1.65.1,
Chromium Headless Shell 159.0.8154.6 (rev. 1255) e Vite em loopback
na porta 41755 com `strictPort`. A massa fictícia foi preparada pelos
serviços existentes em armazenamento isolado. Abas da mesma origem
compartilharam sessão e mantiveram seleções próprias.

| Jornada executada | Resultado |
|---|---|
| A — Autônomo | Contexto explícito, cadastro para Pessoas antes de solicitar autorização, consulta, edição e recarga preservaram ID e combinação. As três bases de cálculo foram exibidas. A comparação dos armazenamentos e a recarga confirmaram que distância e resultado da simulação não persistem. |
| B — Empresa | Centavos inteiros, com vírgula e ponto aceitos e entradas vazias, zero, negativas, ambíguas e de precisão excessiva bloqueadas. Valores permaneceram exatos após editar e recarregar. Os cinco casos de referência produziram R$ 40,00, R$ 40,00 em empate, R$ 62,50, R$ 62,81 e R$ 0,02. Distâncias vazia, zero, negativa ou com precisão excessiva ficaram sem estimativa. |
| C — Cooperativa | Duas combinações independentes foram cadastradas, uma delas fora da intenção. A duplicidade foi rejeitada. A nova intenção atualizou a indicação e preservou a coleção byte a byte. Totais, filtros e estado sem resultados foram conferidos. |
| D — Situação e histórico | Valores iniciais, autoria, data, valores anteriores e novos e transições foram conferidos. Edição equivalente preservou o conteúdo persistido e a revisão. A inativação reservou a combinação e retirou a simulação. A edição de inativo manteve a situação. Reativação explícita preservou ID e combinação e liberou simulação com os valores atuais. |
| E — Integração | Duas empresas da mesma conta mantiveram tarifas próprias e seleção após recarga. Consulta, edição, transição e simulação fora do escopo foram bloqueadas. Cadastro, inativação, reativação e mudança de modalidade veicular afetaram apenas a indicação. A falha de leitura da frota teve aviso próprio e permitiu editar a tarifa. Tarifas preservaram byte a byte veículos e capacidades, identidade profissional, cadastros, regiões, autorizações e retratos, convites, vínculos e verificações. |
| F — Integridade e acesso | Visitante, cliente, motorista vinculado, administração exclusiva, conta demonstrativa e guardas 403/404 foram exercitados. Duas abas confirmaram atualização, edição obsoleta, invalidação de estimativa, retirada da simulação e logout compartilhado. Operações aguardando o bloqueio foram rejeitadas após mudança de sessão ou contexto. Falhas de leitura e gravação foram controladas, e uma coleção estruturalmente inválida permaneceu protegida contra sobrescrita. |

A auditoria estática confirmou ID e combinação imutáveis, uso de
`ProviderReference` e do catálogo da DEC-048, unicidade inclusive em
inativos, transformação textual exata e comparação por BigInt antes
do arredondamento único. Serviço e repositório revalidam escopo,
responsabilidade, revisão e estrutura e gravam configuração e eventos
juntos em `muv.tariffs.v1`. O estado da simulação pertence à interface.
A leitura da frota é complementar e a tarifa não produz prontidão,
autorização ou efeito comercial automático.

Foram executadas regressões de login, logout, edição de Minha conta,
guardas e seleção de contextos. Os serviços existentes prepararam a
massa com cadastros, região, tentativa e retrato de autorização,
convite, vínculo e verificação. O gerenciamento veicular foi
exercitado pelo serviço, incluindo a retirada de modalidade declarada.
Um cenário complementar confirmou solicitação de autorização sem tarifa,
gestão tarifária durante análise pendente, filtros por modalidade e
situação e preservação de valores e eventos em falha de edição monetária.
Foram reaproveitadas as evidências dos fluxos
completos de cadastro, identidade profissional compartilhada e
proteção de intenção pendente, além dos testes isolados de precisão,
limites e oito combinações. Cadastro duplicado, duas edições
concorrentes e edição versus inativação usam as evidências anteriores
de Web Locks.

A validação visual verificou 1440 × 900, 768 × 1024, 390 × 844 e
320 × 568 em lista, filtros, cadastro, edição, histórico, simulação,
diálogos, divergência de intenção e falhas. Teclado, foco visível,
primeiro erro renderizado, associação de rótulos e mensagens, Escape,
retorno de foco e largura foram conferidos. Situação e unidades
estão expressas em texto. Foram salvas 40 capturas em
`/workspaces/muv-test-tools/screenshots/etapa-14.5/`.

Build, lint e verificações Git passaram. A análise do bundle confirmou
Tarifas, Veículos e catálogo municipal sob demanda, código veicular
compartilhado sem dependência circular e provisionamento privilegiado
ausente. Nenhum defeito funcional reproduzível exigiu correção.
As alterações foram documentais e preservam DEC-049, código e formatos
persistidos.

A Etapa 14 está funcionalmente encerrada no escopo demonstrativo de
gerenciamento tarifário. O encerramento foi versionado e sincronizado em
`6581d495bf254c78d96df3e37998967c0534818d`.


## Etapas 15.1–15.4 — Diagnóstico privado de prontidão

A DEC-050 foi implementada nas áreas de autônomo, empresa e cooperativa.
A avaliação deriva o resultado por modalidade e categoria, reúne condições
cadastrais, profissionais, territoriais, veiculares e tarifárias e apresenta
a autorização administrativa separadamente. Um resultado cadastral
positivo mantém a ressalva de compatibilidade motorista–veículo não
verificada. O diagnóstico usa as coleções existentes em modo somente
leitura e reavalia ao mudar o contexto, ao retornar à página, ao receber
alterações de armazenamento e na virada da data civil local.

Os testes isolados exercitaram a precedência dos estados, a vigência
inclusiva da CNH, a correspondência com a verificação, o isolamento, falhas
de origem e a ausência de escrita, inclusive na leitura do legado profissional.

No Chromium, com dados fictícios isolados e preparação pelos serviços
existentes, foram verificadas as jornadas A–H de autorização do autônomo,
condição profissional na empresa, isolamento na cooperativa, modalidades
e categorias, perda e restauração de condições, acesso em múltiplos
contextos, falhas e precedência, sincronização em duas abas e mudança
da data civil com relógio de navegador controlado. Foram comparados os
conteúdos persistidos antes e depois de consultas ao diagnóstico. A
validação atual também percorreu login, Minha conta, logout, guardas e
alterações representativas nos módulos de origem. Os fluxos completos
de cadastro, migração profissional, proteção da intenção pendente e
simulação tarifária permanecem cobertos pelas evidências anteriores.

A validação visual usou seis resoluções de 320 × 568 a 1440 × 900.
Foram conferidos largura, navegação por teclado, foco, títulos, links,
estado em texto e atualização anunciável. As 24 capturas estão em
`/workspaces/muv-test-tools/screenshots/etapa-15.1-15.4/`.

Build e lint passaram. O JavaScript de entrada passou de 465,99 kB para
466,63 kB. Os chunks sob demanda de Prontidão, Veículos, Tarifas e da
origem do catálogo municipal têm respectivamente 14,39 kB, 13,48 kB,
15,37 kB e 180,65 kB.

As etapas 15.1–15.4 foram versionadas e sincronizadas em
`731cc60db59069e939b40f24b664e8be52385b4d`.

## Etapa 15.5 — Validação integrada do diagnóstico cadastral

A auditoria confirmou que a avaliação recebe fatos e data explícitos,
independe de React, sessão e armazenamento e aplica a DEC-050 às duas
modalidades e às quatro categorias da DEC-048. O serviço restringe a
coleta ao prestador ativo e revalida sessão, contexto e responsabilidade.
A projeção do legado profissional permanece em memória. A publicação
dos dados migrados continua no fluxo profissional anterior.

### Execução atual

As jornadas foram executadas no Chromium 159.0.8154.6, com Playwright
1.65.1, Vite em porta estrita e armazenamento fictício isolado.
A preparação e parte das transições usaram os serviços existentes
dentro do navegador. O log registrou a conclusão de todas as
asserções. O processo recebeu SIGTERM após o último resultado,
antes de confirmar saída normal.

| Jornada | Resultado |
|---|---|
| A — Autônomo | Autorização não solicitada, pendente e aprovada. Resultado cadastral por modalidade, ressalva de compatibilidade e ausência de exigência de vínculo. |
| B — Empresa | Vínculo sem verificação, aprovação, divergência e restauração, rejeição posterior, encerramento e suficiência de outro profissional. As verificações históricas permaneceram intactas após as consultas. |
| C — Cooperativa | Vínculos, verificações, frota e tarifas específicos de cada organização. O encerramento de um vínculo preservou o outro. |
| D — Modalidades e categorias | Categoria suficiente após correspondência de veículo e tarifa. Demais categorias preservaram resultados próprios. Modalidade desmarcada deixou de contar mesmo com capacidade preservada. |
| E — Perda e restauração | Região, tarifa, veículo e intenção alteraram somente os fatos de origem esperados e os resultados derivados. Autorizações e retratos permaneceram idênticos. Duas empresas da mesma conta mantiveram contextos independentes. |
| F — Integridade e data | Guardas 403 e 404, contexto demonstrativo, acesso incompatível, falha de leitura, coleção inválida, precedência e recuperação. Duas abas confirmaram sincronização, seleções válidas e logout compartilhado. |

Consultas e atualizações repetidas mantiveram iguais as chaves e os
valores completos de LocalStorage e SessionStorage, inclusive na
virada da data civil. O teste avançou o relógio do navegador do dia
anterior ao vencimento até o dia posterior. A CNH permaneceu vigente
no dia do vencimento e passou a vencida sem evento de armazenamento.
Foco, retorno à página, notificação de visibilidade e atualização
manual também foram exercitados.

### Evidências reaproveitadas

Os testes isolados de 15.1–15.4 cobrem as quatro divergências de CNH,
o nome fora da comparação, candidatos parcialmente avaliáveis,
consolidação com categoria inconclusiva, referências inconsistentes
e legado sem publicação. A auditoria confirma que telefone também
fica fora da comparação. Os fluxos completos de cadastro e migração
profissional, proteção da intenção durante análise, solicitação sem
recursos operacionais e simulação de tarifa mantêm as evidências dos
incrementos anteriores. A regressão atual percorreu login, Minha conta,
logout, seleção de contextos, convites, vínculos, verificações,
autorizações, regiões, frota e tarifas nas transições das jornadas.

### Interface e encerramento

Quatro estados representativos foram capturados em 1440 × 900,
768 × 1024, 390 × 844 e 320 × 568. Foram conferidos teclado, foco
visível e preservado, títulos e agrupamentos, links nomeados,
situações em texto, atualização via região de status e ausência
de rolagem horizontal indevida. As 16 capturas estão em
`/workspaces/muv-test-tools/screenshots/etapa-15.5/`.

Build, lint e verificações Git passaram. Prontidão, Veículos, Tarifas
e catálogo municipal permanecem sob demanda. A inspeção dos chunks
confirmou ausência de ciclos pertinentes e de provisionamento
privilegiado na produção. Nenhum defeito funcional reproduzível
exigiu correção. Os ajustes desta etapa são documentais.

A Etapa 15 está funcionalmente encerrada no escopo cadastral
demonstrativo. O encerramento da 15.5 foi versionado e sincronizado
em `dd9cb7e77cc7ca929662502ba03b863413a5f8d0`.


## Etapas 16.0.1–16.0.4 — Compatibilidade motorista–veículo

Registrada a DEC-051. Os atributos técnicos declarados são opcionais
no cadastro e necessários para confirmar a compatibilidade do par.
A política separa insuficiência confirmada, informação insuficiente
e condições atendidas. O diagnóstico reutiliza as condições
profissionais da DEC-050 sem alterar seu resultado cadastral.
A avaliação não grava pares, aptidão ou resultados.

Os testes isolados passaram para cadastro anterior, conversões, regras
cruzadas, nove categorias da CNH, EAR, vigência, limites em gramas,
consolidação, isolamento, fontes indisponíveis e revisão obsoleta.
A leitura do legado profissional e a consulta ao diagnóstico mantiveram
os registros intactos.

A execução integrada usou Playwright 1.65.1 e Chromium 159.0.8154.6,
Vite com porta estrita e armazenamento fictício isolado. A preparação e
parte das transições usaram serviços existentes no navegador.

| Jornada | Resultado |
|---|---|
| A | Veículo anterior, edição parcial e completa, recarga, correção de placa e transições com identidade, capacidades, histórico e complemento preservados. |
| B | Pessoas, resultado conjunto positivo, EAR negativa com avaliação cadastral preservada, lotação inconsistente e configuração fora do recorte. |
| C | Limites de Encomendas em B e candidato C no cenário pesado, sem alteração tarifária pela complementação. |
| D | Dois profissionais com critérios desencontrados, par suficiente coexistindo com veículo incompleto e isolamento entre organizações. |
| E | Correspondência entre modalidade, categoria e tarifa, capacidade preservada de modalidade desmarcada e perda e restauração de condições com retratos intactos. |
| F | Dois contextos empresariais, contexto demonstrativo, guardas e papéis incompatíveis. |
| G | Falha de leitura, coleção inválida, falha de gravação e concorrência em duas abas com revisão comum, inclusive alteração de situação. |
| H | Alterações entre abas, contexto, logout e passagem controlada da data de vencimento sem evento de armazenamento. |

O executor integrado fechou o Chromium e retornou código zero. A
regressão atual percorreu conta, login e logout, contexto, guardas,
regiões, autorização, vínculos, verificações, frota e tarifas. Foram
reaproveitadas evidências dos fluxos completos de cadastro, migração,
proteção de intenção e simulação tarifária.

A verificação de interface cobriu 1440 × 900, 1280 × 720,
1024 × 768, 768 × 1024, 390 × 844 e 320 × 568. Foram testados
largura, rótulos, foco no primeiro erro, Escape e retorno de foco na
correção de placa, atualização anunciável e situações em texto.
A inspeção visual foi representativa. Foram salvas 48 capturas em
`/workspaces/muv-test-tools/screenshots/etapa-16.0.1-16.0.4/`.
O executor da checagem focada também encerrou com código zero.

Build e lint passaram. O JS inicial permaneceu em 466,63 kB. Prontidão,
Veículos e Tarifas mediram 19,80 kB, 16,03 kB e 15,37 kB. O código
veicular compartilhado pelo repositório ficou em 7,60 kB. O catálogo
municipal permanece sob demanda em 180,65 kB. A inspeção do bundle
confirmou ausência de ciclos pertinentes e ausência do provisionamento
privilegiado na produção.

As etapas 16.0.1–16.0.4 foram versionadas e sincronizadas em
`b915f2d59ad82d96870170ea5b1cceac831ae9cc`.

## Etapa 16.0.5 — Validação integrada da compatibilidade

A auditoria confirmou a extensão opcional de `muv.vehicles.v1` e a
leitura sem gravação de veículos anteriores. Na base da Etapa 15, o
validador exigia exatamente 17 campos e rejeita o registro estendido.
A documentação preserva a orientação de encerrar ou recarregar abas
antigas. Não há garantia de edição bidirecional entre versões.

A política pura `MUV-DEC-051-v1` preserva as condições profissionais
e os quatro estados da DEC-050. A conclusão conjunta exige um par
suficiente e a tarifa ativa correspondente, no mesmo prestador,
modalidade e categoria. As fontes indisponíveis e os dados fora da
cobertura têm tratamento próprio.

### Execução atual

As jornadas usaram Playwright 1.65.1 e Chromium Headless Shell
159.0.8154.6, revisão 1255, com Vite em porta estrita e dados fictícios
em armazenamento isolado. A preparação e parte das transições
acionaram os serviços do aplicativo no navegador.

| Jornada | Resultado |
|---|---|
| A — Legado | Consulta, edição, PBT individual após recarga, complemento completo e remoção individual. Identidade, prestador, modalidades, capacidades e situação foram preservados. Correção de placa e transições conservaram o complemento e registraram os eventos esperados. |
| B — Pessoas | Resultado conjunto com EAR afirmativa, perda com EAR negativa e restauração sem mudar a DEC-050 ou a autorização. Oito passageiros em nove lugares foram aceitos. Dez lugares são cadastráveis e ficam fora do recorte. A inconsistência entre capacidade e lotação foi rejeitada. |
| C — Encomendas | B atendeu em 3.500.000 g, ficou não avaliável em 3.500.001 e 4.250.000 g e não atendeu em 4.250.001 g. C atendeu no cenário pesado de carga. Misto pesado e destinação Passageiros seguiram suas regras próprias. Tarifas foram preservadas. |
| D — Cooperativa | Categoria e EAR de profissionais diferentes não formaram par. Um par suficiente coexistiu com veículo incompleto. Rejeição posterior, divergência e encerramento excluíram o candidato. Restaurar o retrato recuperou a condição e preservou o histórico. |
| E — Modalidades e categorias | Tarifa de outra categoria não supriu o par. Foram verificadas situação, declaração de modalidade, capacidade preservada e revalidação ao restaurar. Autorizações e retratos permaneceram intactos. |
| F — Integridade | Guardas, contexto demonstrativo, isolamento, revisão obsoleta, leitura e gravação indisponíveis e coleção inválida foram exercitados. Duas abas verificaram atualização, seleções válidas e logout compartilhado. |

Consultas repetidas e a virada da data mantiveram idênticas as chaves
e os valores de LocalStorage e SessionStorage. A complementação
explícita alterou a coleção veicular. A verificação dos demais
registros foi feita separadamente das mutações de preparação.
A CNH permaneceu vigente no dia anterior e no dia do vencimento.
A perda posterior foi observada com relógio controlado no navegador,
sem evento de armazenamento. Retorno, foco, visibilidade e
atualização manual também foram exercitados.

Os três executores chegaram aos últimos registros de sucesso depois
do fechamento dos navegadores, sem asserções funcionais pendentes.
O processo da execução principal foi reportado com código 143
(SIGTERM), após esse registro. Os dois executores complementares,
D/E e temporal, retornaram código zero. A ressalva histórica sobre
SIGTERM na 15.5 foi preservada.

### Evidências reaproveitadas e regressões

A cobertura de 16.0.1–16.0.4 foi reaproveitada para conversões,
entradas inválidas, nove códigos de CNH, demais pontos de fronteira
e concorrência real sob Web Locks. A regressão atual abrangeu
autenticação, Minha conta, contextos, guardas, identidade
profissional, regiões, autorização, convites, vínculos, verificações,
veículos, capacidades, correção de placa, situação, tarifas e DEC-050.
As jornadas completas de cadastro, migração profissional, proteção
da intenção pendente, autorização sem recursos e simulação tarifária
mantêm as evidências anteriores.


### Interface e encerramento

A execução temporal confirmou diretamente a perda do resultado de
compatibilidade em duas abas após alteração de configuração e EAR e,
com os critérios restaurados, após a virada da data de validade. Os
valores persistidos ficaram intactos durante a passagem da data.

As verificações em 1440 × 900, 768 × 1024, 390 × 844 e 320 × 568
cobriram largura, rótulos, associação da mensagem ao campo, foco no
primeiro erro, foco visível, Escape e retorno de foco, títulos e
agrupamentos, estados em texto e anúncios da região de status.
A inspeção visual foi representativa e verificou legibilidade dos
dados técnicos declarados e distinção dos estados. Foram salvas
44 capturas em `/workspaces/muv-test-tools/screenshots/etapa-16.0.5/`.

Build, lint e verificações Git passaram. Prontidão, Veículos, Tarifas e
catálogo municipal permanecem sob demanda. A inspeção dos chunks
confirmou ausência de ciclos pertinentes e de provisionamento
privilegiado em produção. Nenhum defeito funcional reproduzível foi
identificado. As alterações desta etapa são documentais e preservam
código, decisões e formatos persistidos.

A Etapa 16.0 está funcionalmente encerrada no escopo demonstrativo.
A próxima atividade é o diagnóstico da busca e seleção de
prestadores, com preparação da futura DEC-052.

## Etapas 16.1–16.3 — Necessidade, distância e pesquisa

O encerramento da Etapa 16.0 foi versionado e sincronizado em
`50a353df40f34b189fba541da0a21c5052729508`. A DEC-052 registra
P16-01 a P16-19. A cobertura atual é parcial para P16-15, P16-18
e P16-19, com comparação completa, seleção e revisão reservadas
a 16.4–16.5. O envio permanece na Etapa 17.

O formulário funcional usa `/cliente/solicitar-frete` no contexto
Cliente. O catálogo versionado contém cinco pontos fictícios, três
em Fortaleza e um em cada um dos municípios de Caucaia e Natal.
Há cinco percursos direcionais com distâncias simuladas, incluindo
dois sentidos entre pontos de Fortaleza com distâncias distintas.
A fonte resolve a distância automaticamente e a interface exibe
o valor sem edição. As regiões dos prestadores seguem usando
o catálogo municipal nacional existente.

A coleta somente leitura parte de registros de negócio e agrupa
dados por prestador. A pesquisa filtra as duas extremidades, exige
a capacidade específica no mesmo veículo, o par da DEC-051 e a
vigência da CNH na data informada. A projeção mínima reúne a
identidade comercial e a referência transitória da estimativa da
DEC-049. A consulta não confirma disponibilidade. Alterar o
formulário invalida a pesquisa anterior.

### Validação

Os testes isolados de catálogo, validações e conversões, território,
capacidade, pares, vigência, incerteza e estimativas passaram. A
regressão dos testes isolados da DEC-050 e da DEC-051 também passou.

| Jornada | Resultado |
|---|---|
| A — Pessoas | Validação, associação de mensagem, foco inicial, distância automática, três tipos de prestador e nenhuma gravação por consultas repetidas. |
| B — Encomendas | Declaração obrigatória, trio de medidas completo, igualdade de capacidade e preço invariável após alteração informativa. |
| C — Percursos | Dois deslocamentos intramunicipais, intermunicipal, interestadual, pontos iguais, sentido ausente e invalidação ao editar. |
| D — Elegibilidade | Cobertura das duas extremidades, isolamento e capacidade no mesmo par. |
| E — Vigência e estimativas | Data de vencimento inclusiva, exclusão posterior, tarifa mínima, preço por km, arredondamento e referência transitória. |
| F — Acesso e falhas | Guardas, troca de conta e contexto, logout, recarga, coleção inválida e projeção mínima. |

Os dados fictícios foram preparados pelos serviços existentes, em
armazenamento isolado. As consultas preservaram LocalStorage e
SessionStorage. A execução complementar verificou tarifa inativa,
tarifa de outra categoria, falha de leitura e candidato confirmado
coexistindo com fonte indisponível. O Chromium da bateria principal
e os complementares foram fechados e retornaram código zero. A
checagem de teclado confirmou Enter, Tab, foco visível, foco no primeiro
erro e região de anúncio. As ressalvas históricas de 15.5 e 16.0.5 seguem
registradas. As guardas de motorista vinculado e contexto demonstrativo
foram conferidas estaticamente, com jornadas dedicadas previstas em 16.6.
Houve medição de largura em seis resoluções e inspeção visual direta
amostral em 320 × 568. A inspeção direta complementar fica para 16.6.
As 30 capturas externas ao Git ficam em
`/workspaces/muv-test-tools/screenshots/etapa-16.1-16.3/`.

Build e lint passaram. O JavaScript inicial passou de 466,63 para
466,87 kB. O formulário e a pesquisa ficaram em 15,01 kB sob
demanda, com 10,83 kB no chunk de fatos compartilhados. Prontidão,
Veículos, Tarifas e catálogo municipal permanecem sob demanda.
A inspeção confirmou ausência de ciclos pertinentes e ausência de
provisionamento privilegiado na produção.

## Etapas 16.4–16.5 — Comparação, seleção e revisão

As etapas 16.1–16.3 foram sincronizadas em
`7f1cb5c7ecbe0624f8291ce6641cdc1d0fe9312e`. A jornada progressiva
de `/cliente/solicitar-frete` abrange necessidade, escolha explícita
de uma categoria, comparação, seleção única e revisão transitória.
Comparação e revisão incluem resumo da necessidade, valores em BRL,
distância simulada e disponibilidade não verificada. Não há envio,
reserva, contratação ou gravação da jornada.

A revalidação reutiliza a pesquisa comercial na seleção, revisão,
atualização e confirmação. Mudança monetária ou de distância exige
aceite explícito, reavaliado no momento da confirmação. Alteração
de referência com os mesmos valores atualiza a referência. Perda
conclusiva descarta a seleção e fontes obrigatórias indisponíveis
suspendem a conclusão. Mudanças nas fontes e na data civil sinalizam
desatualização sem substituir prestador ou preço. A segurança e o
isolamento são demonstrativos e LocalStorage não fornece transação
global entre coleções.

Os testes isolados cobriram referência estável do prestador, revisão
tarifária equivalente, aumento, redução, nova mudança antes do aceite
e sessão ausente. Catálogos controlados cobriram distância alterada
com e sem impacto monetário e percurso ausente. O catálogo de produção
permaneceu intacto. A regressão isolada da pesquisa de 16.1–16.3
passou nesta etapa. Evidências anteriores de tarifa, preparação e
pares foram reaproveitadas.

| Jornada Chromium | Evidência atual |
|---|---|
| A — Pessoas | Categorias e prestador explicitamente selecionados, ordenação, retorno preservando os campos e observação atualizada na revisão. |
| B — Encomendas | Categoria e prestador únicos ainda exigem escolha. Resumo inclui medidas informativas e ressalva de acomodação. |
| C — Tarifas | Duas abas e alteração pelo serviço do prestador. Aumento, segunda alteração antes do aceite, redução, revisão equivalente, retorno de foco e inativação. |
| D — Elegibilidade | Um par alternativo mantém a escolha, a perda do último par invalida a seleção e a restauração exige nova ação explícita. |
| E — Falhas e percurso | Fonte obrigatória inconsistente suspende revisão. Recuperação, troca de categoria e mudança para percurso não contemplado. |
| F — Contexto e tempo | Abas independentes, recarga, troca de conta e contexto, guarda de motorista vinculado, logout, projeção mínima, virada civil e vencimento. |

Os executores principal e complementar fecharam o Chromium e
retornaram código zero. O complementar verificou foco visível por
teclado, invalidação por capacidade e data, continuidade com falha
alheia e guarda e exclusão comercial de contexto demonstrativo sem
cadastro de negócio. As capturas abrangeram sete estados nas seis
resoluções, sem rolagem
horizontal indevida. Houve inspeção visual amostral de confirmação
em 320 × 568 e revisão de encomendas em 1440 × 900. As 42 capturas
ficam em `/workspaces/muv-test-tools/screenshots/etapa-16.4-16.5/`.
Comparações integrais dos dois armazenamentos confirmaram ausência
de gravação por pesquisa, comparação, seleção, confirmação e revisão.
As alterações de cenário foram feitas separadamente. As ressalvas
históricas de 15.5 e 16.0.5 permanecem preservadas.

Build e lint passaram. O JavaScript inicial permanece em 466,87 kB.
A pesquisa passou de 15,01 para 26,04 kB com a jornada completa. A
coleta compartilhada, agora no chunk `providerReadiness`, passou de
10,83 para 11,39 kB, incluindo reuso das chaves observadas.
Busca, catálogo municipal e módulos operacionais seguem sob demanda.

RF005 e IN-005 agora abrangem comparação, seleção e revisão
demonstrativas e aguardam o encerramento integrado em 16.6. IN-017
mantém cobertura parcial. Envio e sua revalidação pertencem à
Etapa 17, com decisão de autocontratação pendente.

## Etapa 16.6 — Validação integrada da busca comercial

16.4–16.5 foram sincronizadas no commit
`65072e81613ab5b3f8460f2ac069839437cee92f`. A auditoria confirmou
os contratos da DEC-052, a coleta somente leitura e sem migração
automática, o catálogo 2026-11-v1 com cinco pontos IBGE e cinco
percursos direcionais e a distância simulada em metros inteiros.
Foram conferidas as fronteiras comerciais e privadas, a composição
de capacidade e compatibilidade no mesmo par, a vigência inclusiva
da CNH, a projeção comercial mínima e a limpeza de listeners e timers.

| Jornada | Evidência executada em 16.6 |
|---|---|
| A — Pessoas | Jornada completa pela interface, quatro categorias, ordenação, seleção explícita mesmo com opção única, retorno com campos preservados e invalidação após edição. Capacidade superior à do veículo compatível exclui o par, ainda que exista outro veículo com lotação suficiente. |
| B — Encomendas | Peso e volume no mesmo veículo, igualdade nos limites, exclusão de capacidade repartida, medidas informativas, resumo, estimativa e ressalvas de acomodação, contratação e reserva. |
| C — Território e distância | Percursos intra, intermunicipal e interestadual, pontos iguais, sentido ausente, alteração das extremidades, mesma distância em todas as estimativas e cobertura por prestador e modalidade. |
| D — Revalidação comercial | Duas abas, aumento e nova alteração antes do aceite, redução, revisão tarifária equivalente, tarifa inativa, par alternativo e nova seleção após perda e restauração. |
| E — Acesso | Visitante, administração exclusiva, prestação e motorista vinculado. Trocas de conta e contexto, logout compartilhado, recarga, desmontagem, abas independentes e projeção comercial mínima. |
| F — Integridade e tempo | Vazio conclusivo, pesquisa incompleta com e sem candidatos confirmados, fonte obrigatória inválida, estimativa indisponível, recuperação, sincronização, atualização explícita, vencimento inclusivo e virada da data civil com relógio controlado no navegador. |

A checagem complementar confirmou a autorização privada da Prontidão,
isolamento entre organizações da mesma conta, guarda e exclusão
comercial de atribuição demonstrativa sem cadastro, continuidade de
candidato confirmado diante de falha alheia e invalidação por capacidade
e data. A execução também conferiu foco visível por teclado, primeiro erro,
retorno de foco, estado selecionado e regiões de status.
Foram reaproveitadas as evidências isoladas já suficientes de conversões
e entradas inválidas, mudança de distância com e sem mudança de preço
e percurso removido em catálogos controlados. As regressões de cadastro,
regiões, autorização, vínculo, verificação, veículos e tarifas foram
exercitadas na preparação e nos cenários. A simulação tarifária privada
reaproveita evidência anterior.

Os dois executores fecharam o Chromium 159.0.8154.6 e retornaram código
zero. Os últimos registros foram “Chromium fechado; jornadas A–F
concluídas” e “Chromium complementar fechado”. As comparações
integrais de LocalStorage e SessionStorage cobriram a jornada completa,
consultas repetidas, confirmação e atualização temporal. As operações
explícitas de preparação e mudança de fonte foram isoladas dessas
comparações. As consultas comerciais não produziram gravações.
As ressalvas históricas de SIGTERM das etapas 15.5 e 16.0.5 permanecem.

As medições automatizadas cobriram dez estados nas seis resoluções,
sem rolagem horizontal indevida. A inspeção visual direta complementar
abrangeu 1280 × 720, 1024 × 768, 768 × 1024 e 390 × 844, com formulários,
categorias, nomes longos, pesquisa incompleta, percurso ausente,
confirmação, perda e revisão. As inspeções de 320 × 568 e 1440 × 900
foram reaproveitadas. As 60 capturas ficam em
`/workspaces/muv-test-tools/screenshots/etapa-16.6/`.

Nenhum defeito funcional reproduzível foi identificado. O diff é
exclusivamente documental. Build e lint passaram. O JavaScript inicial
ficou em 466,87 kB, a pesquisa em 26,04 kB e a coleta compartilhada em
11,39 kB. O carregamento sob demanda permanece. A produção segue sem
provisionamento privilegiado.

A Etapa 16 está validada no escopo demonstrativo aprovado. RF005,
IN-005 e US-002 abrangem a busca demonstrativa. US-003 cobre a
caracterização sem envio. IN-017 permanece parcial pelo critério
conservador das duas extremidades, sem avaliar municípios intermediários.
RN012 e US-011 mantêm cobertura parcial de pares. As distâncias são
fictícias, restritas ao catálogo e sem geocodificação, roteirização
real ou APIs externas. Dados profissionais e veiculares são declarados.
A seleção não comprova aptidão legal, disponibilidade, acomodação ou
aceitação e não gera reserva, designação ou envio. O estado comercial é
transitório, a segurança é demonstrativa e LocalStorage não oferece
transação global. Versões antigas permanecem incompatíveis com
registros veiculares estendidos.

Próxima atividade prevista: diagnóstico da Etapa 17, Solicitações
direcionadas, com decisões pendentes registradas em PENDENCIAS.md.

## Etapas 17.1–17.3 — Envio de solicitações direcionadas

O encerramento da Etapa 16 foi sincronizado em
`42747bcc6d80b45a25c40853438cc3265497d47f`. A DEC-053 registra
P17-01 a P17-11. A revisão comercial agora permite preparar o envio
a um único destinatário. Referências e instruções fictícias são
opcionais e limitadas a 120 e 300 caracteres por ponto.

O envio reautoriza a sessão Cliente e verifica titularidade, responsabilidade,
idempotência e tentativa ativa dentro de `withAuthMutation`. A cada
envio explícito, revalida a necessidade, a seleção e os termos comerciais.
Alterar preço ou distância exige aceite e uma nova ação de envio.
Revisão tarifária com os mesmos termos usa a referência vigente.
A necessidade mantém o ID durante toda a jornada. ID de operação
identifica o conteúdo aceito e ID de solicitação identifica a publicação.
Em caso de resultado indeterminado, a recuperação usa a operação
congelada e suspende novos envios até confirmação.

O agregado em `muv.freightRequests.v1` contém o retrato da necessidade,
dos pontos e da estimativa, a identidade do cliente e destinatário,
o estado Aguardando resposta do prestador e o evento inicial.
A confirmação depende de leitura do registro publicado. Recuperação
autorizada é somente leitura e independe da elegibilidade atual.
O Web Lock coordena abas cooperantes, com fallback restrito à aba.
A sessão simulada não distingue necessariamente logins sucessivos
da mesma conta. LocalStorage não fornece transação global.

### Validação de 17.1–17.3

| Jornada | Evidência executada no Chromium |
|---|---|
| A — Pessoas | Envio a autônomo, complementos normalizados, duplo clique, confirmação e um único evento. |
| B — Encomendas | Envios a empresa e cooperativa, capacidade no limite e retrato com unidades inteiras. |
| C — Autocontratação | Titular e responsáveis impedidos sem retirar opções da busca. Vínculo ativo sem responsabilidade permitiu envio. |
| D — Concorrência | Duas abas reais sob Web Locks, operações repetidas e conflitantes, tentativa ativa e contexto trocado durante a espera. |
| E — Revalidação | Mudança de tarifa, nova alteração depois do aceite, nova ação explícita, revisão equivalente e perda de elegibilidade. A tarifa foi editada pelo serviço em perfil isolado e transferida pela segunda aba. |
| F — Falhas | Coleção inválida, falha confirmada, resultado indeterminado, recuperação autorizada, histórico após mudança de fontes e acesso indevido rejeitado. |

Os testes isolados cobriram Pessoas e Encomendas, os três tipos de
destinatário, IDs, estrutura, evento, duplicidade e falhas de leitura
e escrita. O Chromium complementar confirmou identidade após edição,
necessidades independentes com campos iguais, mudança de distância
com preço igual em catálogo controlado, percurso ausente, data
passada, sessão trocada durante o lock, administração exclusiva,
responsabilidade adquirida antes do envio e fonte indisponível. O
executor de guardas e acessibilidade cobriu convite pendente,
vínculo encerrado, foco no primeiro erro e espera pelo lock.

Os três executores fecharam o Chromium 159.0.8154.6 e retornaram
código zero. As comparações integrais de LocalStorage e SessionStorage
confirmaram pesquisa e revisão sem gravações, publicação exclusiva
do agregado aprovado e preservação dos registros anteriores.
As comparações de registros e evento também cobriram repetição e
recuperação. Cenários de preparação e falha usaram dados fictícios
em armazenamento isolado. As ressalvas históricas de SIGTERM
permanecem preservadas.

Foram medidas seis resoluções de 320 × 568 a 1440 × 900 em sete
estados, sem rolagem horizontal indevida. Inspeção visual direta
amostral abrangeu 320 × 568, 390 × 844, 768 × 1024, 1024 × 768
e 1440 × 900. A inspeção direta de 1280 × 720 fica para próximo incremento.
Teclado, foco, primeiro erro, processamento e regiões de status foram verificados.
As 42 capturas ficam em `/workspaces/muv-test-tools/screenshots/etapa-17.1-17.3/`.

Build e lint passaram. O JavaScript inicial permanece em 466,87 kB
e a coleta compartilhada em 11,39 kB. A jornada sob demanda passou
de 26,04 para 41,80 kB com interface, validação, persistência e
recuperação. As evidências anteriores de prontidão, compatibilidade
e simulação tarifária privada foram reaproveitadas. Listas, detalhes
e recebimento permanecem em 17.4–17.5.

## Etapas 17.4–17.5 — Consulta e recebimento de solicitações

17.1–17.3 foram sincronizadas no commit
`b688a1c85efff1a231ea752342a5d085cb83719f`. O cliente e o
destinatário passam a consultar listas e detalhes sob demanda.
As quatro listas e quatro rotas de detalhe usam a mesma coleção
`muv.freightRequests.v1`. O nome histórico do cliente aparece
somente no detalhe do destinatário. A confirmação usa links para
o registro persistido e a lista do cliente.

Os serviços filtram a lista e o detalhe pela sessão, contexto
explícito e identidade ou responsabilidade atuais. A consulta
preserva o retrato, mesmo após perda de elegibilidade operacional.
A UI reage a eventos de armazenamento, foco, retorno e visibilidade,
sem polling. Ausência ou falta de acesso ao registro usa uma mensagem
única. Coleção inválida e fonte indisponível recebem mensagens
distintas e nova tentativa. Não há escritas ou reparo automático.

| Jornada Chromium | Resultado |
|---|---|
| A — Cliente | Envio real, detalhe pela confirmação, lista, teclado, recarga, novo login, retorno direto e isolamento entre contas. |
| B — Autônomo | Recebimento pelo destinatário, retrato comum às duas pontas, nome de cliente só no detalhe e exclusão de outro autônomo. |
| C — Organizações | Dois contextos de empresa e um de cooperativa, acesso exclusivo, troca explícita e atualização em segunda aba por republicação controlada da coleção. |
| D — Histórico | Tarifa, nome, região, intenção e veículo alterados pelos serviços. Mudança de data controlada sem expiração. Responsabilidade trocada por fixture, com perda e aquisição de acesso e preservação do registro. |
| E — Acesso | Atualização da lista do cliente após envio real em outra aba, logout compartilhado, visitante, administração exclusiva, motorista vinculado, contexto demonstrativo e retorno após login. |
| F — Falhas | Lista vazia, coleção inválida e leitura indisponível, recuperação, repetição idempotente e comparação integral dos armazenamentos. |

O executor fechou o Chromium 159.0.8154.6 e retornou código zero.
Testes isolados das consultas verificaram todos os escopos,
ordenação e desempate por ID, ausência de campos privados, coleção
inválida, responsabilidade atual, nomes alterados, CNH vencida e
independência de fontes operacionais como autorização, vínculos e
frota. Comparações integrais de LocalStorage e SessionStorage
confirmaram consultas sem gravações e preservação do evento.
As escritas de preparação e a alteração de responsabilidade foram
feitas separadamente. O comportamento de envio e idempotência
reaproveita evidências anteriores, com regressão pelo envio real e
pela repetição da operação. As ressalvas históricas de SIGTERM
permanecem preservadas.

Oito estados foram medidos nas seis resoluções sem rolagem horizontal
indevida. A inspeção direta foi representativa e incluiu nomes
longos, instruções extensas, listas, detalhe, acesso impedido e
indisponibilidade. Teclado, foco visível, hierarquia e regiões de
status foram verificados. A inspeção complementar do envio em
1280 × 720 foi realizada. As 49 capturas ficam em
`/workspaces/muv-test-tools/screenshots/etapa-17.4-17.5/`.
A alteração tarifária integral pela interface do prestador seguida
de envio por cliente em outra aba fica prevista para 17.6.
A sessão é compartilhada entre abas do mesmo armazenamento, por
isso o recebimento em outra aba foi verificado com fonte controlada
e o envio real entre abas foi verificado na lista do cliente.

Build e lint passaram. O JavaScript inicial passou de 466,87 para
467,94 kB com rotas e referências de carregamento. A jornada ficou
em 32,79 kB, a consulta em 8,68 kB e o trecho compartilhado de
resumo, domínio e repositório em 9,97 kB. Os chunks da coleta e do
domínio de prontidão somam 11,60 kB. Consulta e envio permanecem sob
demanda, com grafo estático inicial livre desses módulos.

P17-10 e P17-11 têm cobertura demonstrativa em ambas as pontas.
US-003 inclui envio e consulta, e RF006 inclui recebimento exclusivo
da DEC-038. A validação integrada do incremento permanece em 17.6.

## Etapa 17.6 — Validação integrada das solicitações direcionadas

A base de 17.4–17.5 foi confirmada em main e origin/main no commit
`fe1a341c5d7e3e5bbab86f9d202d44de7ed46c55`. A auditoria da DEC-053
confirmou o fluxo de P17-01 a P17-11, incluindo identidades distintas,
complementos opcionais de 120 e 300 caracteres por ponto, reautorização
sob lock, publicação conjunta em `muv.freightRequests.v1` e projeções
filtradas por participante. A consulta histórica é independente da
elegibilidade operacional e depende das relações atuais. O código e
os formatos persistidos permaneceram intactos.

| Jornada | Evidência de 17.6 |
|---|---|
| A — Pessoas | Envio pela interface, detalhe pela confirmação, lista, recarga, novo login e recebimento pelo autônomo. Um registro e um evento no envio, com estimativa histórica nas duas pontas. |
| B — Encomendas | Envio para duas empresas e uma cooperativa, complementos operacionais, dimensão opcional de 80,5 cm registrada como 805 mm, e 750 kg e 3 m³ convertidos para 750.000 g e 3.000 L. Ressalva de acomodação e consulta nos contextos destinatários. |
| C — Autocontratação e concorrência | Contratos no Chromium para titularidade e responsabilidade, vínculo de motorista, repetições, conflitos de conteúdo e tentativa ativa, e mudança de contexto durante espera pelo Web Lock. Duas abas cooperantes produziram uma publicação e uma recuperação da mesma operação. Necessidades independentes com campos iguais foram aceitas. O envio também foi acionado por duplo clique. |
| D — Tarifa | Edição pela interface do prestador em perfil isolado. Transferência controlada somente de `muv.tariffs.v1` para o perfil do cliente. As mudanças de R$ 40,00 para R$ 75,00 e depois R$ 95,00 interromperam o envio. Cada aceite preservou integralmente os armazenamentos e exigiu novo clique. A revisão seguinte, com alteração da taxa por km e preço final mantido pelo mínimo, foi publicada com a referência vigente. |
| E — Histórico e autorização | Contas e prestadores distintos, organizações do mesmo tipo, troca explícita, visitante, administrador exclusivo, motorista vinculado, contexto demonstrativo e retorno após login. Alterações operacionais e transferência controlada de responsabilidade preservaram o retrato, com retirada do acesso anterior e concessão no contexto autorizado. |
| F — Falhas e sincronização | Lista vazia, coleção inconsistente, indisponibilidade, falha de escrita, confirmação indeterminada, recuperação e repetição idempotente. Atualização da lista do cliente após envio real em outra aba e da área destinatária por alteração controlada da coleção. Relógio controlado verificou a passagem da data sem expiração automática. |

A suíte integrada final e as duas checagens complementares fecharam
o Chromium 159.0.8154.6 e saíram com código zero. Tentativas preliminares
do executor complementar saíram com código um por seletores da
automação e passaram depois de ajustadas.

As comparações integrais de LocalStorage e SessionStorage confirmaram
consulta, revisão, aceite e recuperação idempotente sem gravações
comerciais nesses cenários. O envio alterou apenas a coleção aprovada.
A injeção de falha de escrita preservou os registros anteriores. A falha
de leitura após escrita levou a resultado indeterminado e recuperação
posterior sem nova publicação. Não foram criados propostas, negociações,
fretes, reservas, designações, rascunhos ou estados de leitura.

Foram reaproveitadas as evidências de distância com catálogos controlados,
fronteiras de capacidade, troca de sessão durante espera pelo lock,
CNH vencida e fontes operacionais inválidas na consulta histórica.
O cenário tarifário anterior, calculado por serviço e aplicado por
segunda aba, permanece identificado como evidência de 17.1–17.3.
A indisponibilidade anterior dos scripts temporários desse incremento
e os registros históricos de SIGTERM de 15.5 e 16.0.5 foram preservados.

As medições cobriram 12 estados em seis resoluções de 320 × 568 a
1440 × 900, sem rolagem horizontal indevida, com 73 capturas externas em
`/workspaces/muv-test-tools/screenshots/etapa-17.6/`, incluindo a
captura adicional do envio em 1280 × 720. A inspeção visual direta
foi amostral em 320 × 568 na confirmação de tarifa e em 390 × 844
na lista do destinatário. As verificações no navegador abrangeram navegação pelo
teclado, foco visível e foco no detalhe após navegação, links e mensagens
de estado. A inspeção anterior de 1280 × 720 continua válida.

Build e lint passaram. Os tamanhos de referência permaneceram em
467,94 kB no JavaScript inicial, 32,79 kB na jornada, 8,68 kB na
consulta, 9,97 kB no chunk compartilhado e 11,60 kB em coleta e
domínio de Prontidão. O carregamento sob demanda foi preservado.

A Etapa 17 encerra no escopo demonstrativo de envio e consulta da
DEC-053. A próxima atividade é o Diagnóstico da Etapa 18 — Negociação
e contratação.

## Etapas 18.1–18.3 — Resposta comercial

O encerramento da Etapa 17 estava sincronizado em
`6d6f2be40d89b07c7fc1458ba8d59297cf347f1a` ao iniciar a branch.
A DEC-054 registra P18-01 a P18-11. Este bloco entrega
concordância, contraproposta e recusa, com resposta imutável,
revisão, evento e consulta nas duas pontas. As ações do cliente,
as novas tentativas e o frete aguardam os blocos seguintes.

A preparação de v2 a partir de v1 ocorre em memória. Apenas uma
mutação válida publica a coleção nova; v1 permanece intacta. v2
inválida ou divergência posterior no legado suspende acesso à
coleção. O Web Lock coordena abas cooperantes e o fallback é
local à aba, sem transação global. É necessário recarregar ou
fechar versões antigas antes da transição.

| Jornada Chromium | Evidência atual |
|---|---|
| A | Consulta de v1 sem escrita, rejeição sem migração, falha na primeira publicação, concordância pela interface e consulta pelo cliente após novo login. |
| B | Contrapropostas superior e inferior pela interface, rejeição de valor igual ou inválido, justificativa obrigatória, foco e comparação dos valores. |
| C | Recusa pela interface com e sem justificativa depois da data pretendida. |
| D | Contratos da resposta com tarifa alterada, inativa ou ilegível. Perda de cobertura bloqueou resposta positiva e permitiu recusa. Autorização ausente e frota ausente ou inválida bloquearam avanço. |
| E | Duas abas com a mesma sessão de prestador e escopo explícito disputaram a resposta. Uma publicação venceu. Repetição, colisão de conteúdo, contexto alterado durante o lock e troca controlada de responsabilidade foram verificados por contrato. |
| F | Falha de escrita, publicação indeterminada, recuperação, v2 inválida, divergência v1, envio legado recuperado e envio independente após transição. |

O executor final das seis jornadas e a checagem complementar de
contratos fecharam o Chromium e saíram com código zero. A checagem
isolada cobriu capacidade insuficiente, CNH vencida, par suficiente,
normalização monetária e estouro. Uma execução preliminar falhou
porque a fixture alterava um retrato migrado; a verificação final
alterou a responsabilidade atual em fonte controlada.

Os participantes distintos usaram alternância explícita de sessão.
A concorrência entre abas foi exercitada sob a mesma sessão. As
comparações integrais de LocalStorage e SessionStorage confirmaram
ausência de gravação nas operações rejeitadas e na recuperação
idempotente nos cenários medidos. O envio e a resposta conservaram
uma única coleção comercial ativa. Nenhum frete foi criado.

Foram medidos oito estados nas seis resoluções, com 48 capturas
fora do repositório em
`/workspaces/muv-test-tools/screenshots/etapa-18.1-18.3/`. A inspeção
visual direta foi amostral no formulário a 320 × 568 e na resposta
do cliente a 1440 × 900. A regressão executada do envio, da consulta
e da recuperação complementa as evidências anteriores da DEC-049
à DEC-053. As ressalvas históricas de SIGTERM permanecem.

Build e lint aprovados. Bundle em kB antes e depois da mudança.
Entrada 467,94 para 467,86; jornada 32,79 para 23,12; consulta
8,68 para 17,61; compartilhado 9,97 para 23,10; coleta e Prontidão
11,60 para 11,66 no total. A distribuição mudou com a reutilização
do domínio, repositório e serviços pela jornada e pelas consultas,
além do formulário de resposta. Os pontos de entrada comerciais
continuam sob demanda e a rota de provisionamento ficou fora do bundle.

## Etapas 18.4–18.6 — Contratação e consulta de fretes

A base de 18.1–18.3 estava sincronizada em
`9497724c1cb1d1b51465f9416a095fb43b2f58de`. Cliente titular
confirma contratação pelo valor da resposta, recusa condições ou
encerra a tentativa ativa. Recusa e encerramento registram decisão,
revisão e motivo opcional. As tentativas encadeadas reutilizam
dados editáveis e exigem pesquisa atual. A referência ao último
registro e a restrição de destinatário são conferidas no envio.

O frete em Aguardando designação é incorporado à solicitação
contratada, com decisão e eventos na mesma publicação em v2.
Os retratos e referências do envio e da resposta permanecem
preservados. v1 fica intacta. A versão anterior de v2 é lida
sem transformação persistida durante a consulta. Os fretes do
cliente e do prestador têm listas e detalhes em suas áreas
protegidas. Eventos de armazenamento, foco e visibilidade atualizam
as projeções, usando a autorização atual.

| Jornada Chromium | Evidência atual |
|---|---|
| A | Concordância e contratação pela interface, publicação apenas na coleção aprovada, listas e detalhes nas duas pontas, recarga e bloqueio de nova tentativa após contratação. |
| B | Contraproposta contratada pelo valor persistido com fonte tarifária inválida; estimativa original preservada. O complementar cobriu Encomendas para empresa e cooperativa com contraproposta inferior. |
| C | Recusa de contraproposta com justificativa extensa, reutilização sem gravação até o novo envio, outro prestador após recusa, encerramento antes da resposta e mesma contraparte após encerramento. |
| D | Frota insuficiente ou ilegível, CNH vencida e data passada impediram confirmação. Encerramento após resposta continuou possível. O complementar verificou autocontratação superveniente e troca de responsabilidade sem alteração do frete. |
| E | Duas confirmações em abas cooperantes devolveram o mesmo frete; duas tentativas simultâneas tiveram uma vencedora. Revisão obsoleta, operação com conteúdo conflitante e troca de contexto durante espera foram exercitadas por contrato. |
| F | Falha de escrita preservou a coleção; resultado indeterminado foi recuperado sem nova escrita. v2 inválida, divergência de v1, acesso de terceiro e replays de envio e resposta anteriores foram exercitados. |

Os três executores finais fecharam o Chromium e saíram com código
zero. A checagem de transições cobriu recusa do prestador, recusa de
concordância, encerramento com revisão anterior à resposta, troca de
sessão durante o lock, duplo clique e estados terminais. Um teste preliminar falhou ao aguardar texto que também
aparecia na mensagem anterior à contratação. O executor final
aguardou Aguardando designação. Participantes distintos alternaram
sessão explicitamente; as disputas entre abas usaram a mesma sessão.
Comparações completas de LocalStorage e SessionStorage cobriram
abertura da tentativa, consulta após recarga, confirmação e
recuperação nos cenários medidos. As fixtures de falha e de
responsabilidade foram alterações intencionais de teste.
As ressalvas históricas de SIGTERM permanecem preservadas.

Foram medidos sete estados nas seis resoluções, sem rolagem horizontal
indevida, com 42 capturas e os logs finais em
`/workspaces/muv-test-tools/screenshots/etapa-18.4-18.6/`.
A inspeção visual direta foi amostral em 320 × 568, 390 × 844,
768 × 1024, 1024 × 768 e 1280 × 720. Teclado, foco na confirmação,
retorno de foco, links e mensagens de estado foram conferidos no
fluxo exercitado. Disputas de revisão e recuperação indeterminada
foram cobertas por contrato.

Build e lint passaram. O JavaScript inicial ficou em 469,48 kB.
A jornada ficou em 24,53 kB, a consulta em 27,71 kB e o chunk
compartilhado em 26,78 kB. Coleta e Prontidão ficaram em 11,66 kB.
O aumento concentra a validação do agregado e a interface de
decisão e consulta. As páginas continuam carregadas sob demanda.
A validação integrada do fechamento permanece em 18.7.

## Etapa 18.7 — Validação integrada e encerramento demonstrativo

O incremento 18.4–18.6 estava sincronizado em
`f6a0cdb81ea1a0f55c07fe568cdaba1231b85940`. A auditoria de P18-01
a P18-11 confirmou os estados e revisões comerciais, a resposta
imutável, a decisão explícita do cliente e a publicação conjunta da
contratação. A confirmação mantém o valor da resposta e cria um único
frete em Aguardando designação. A revisão também confirmou a verificação
da última tentativa, o encadeamento linear, a ausência de reabertura de
estados terminais e a autorização pelo destinatário exato ou cliente
titular em consultas sem escrita.

| Jornada Chromium | Evidência executada em 18.7 |
|---|---|
| A | Pesquisa, envio, concordância, confirmação, lista e detalhe pelas duas partes, recarga e nova autenticação. A estimativa e a concordância permaneceram preservadas. |
| B | Contraproposta superior para Pessoas e inferior para Encomendas, com autônomo, empresa e cooperativa. Os centavos e justificativas foram preservados. Uma fonte tarifária inválida ou inativa não impediu contratar o valor da resposta. |
| C | Recusa de prestador e cliente, encerramento antes e depois da resposta, reutilização sem gravação, novo destinatário após recusa e mesmo destinatário após encerramento. A revisão obsoleta e a tentativa após contratação foram bloqueadas. |
| D | Perdas de cobertura territorial, autorização administrativa, intenção, frota e vigência de CNH, autorização por responsabilidade, autocontratação superveniente e data passada. A fonte operacional inconclusiva impediu confirmação. A perda de prontidão manteve permitido o encerramento autorizado e a consulta histórica. |
| E | Disputas reais de respostas incompatíveis e de decisões do cliente em abas cooperantes, dupla confirmação idempotente e duas tentativas simultâneas. Checagens de troca de sessão e contexto no lock, duplo clique, revisão obsoleta e ID com conteúdo conflitante. |
| F | Consulta de v1 sem migração, primeira mutação com publicação de v2, registros v2 anteriores, divergência posterior de v1, coleção inválida, falha de escrita e resultado indeterminado. Recuperação do mesmo frete e replays de envio e resposta preservaram os registros. |

Os cinco executores Chromium fecharam o navegador e saíram com código
zero. Os scripts da etapa anterior serviram de base para novas execuções.
O encerramento com revisão anterior à resposta foi exercitado com
alternância de sessão. As disputas entre abas com Web Locks usaram a
mesma sessão. Participantes diferentes alternaram sessão explicitamente.
Fixtures de responsabilidade, autorização, intenção, frota e escrita
foram alterações controladas das fontes. Não houve transferência de
chaves entre perfis isolados.

A instrumentação registrou uma única escrita em
`muv.freightRequests.v2` na contratação. As comparações de
LocalStorage e SessionStorage cobriram consulta, recarga, abertura da
nova tentativa, impedimentos e recuperação, sem gravações indevidas
nos cenários medidos. A consulta reagiu a resposta em outra aba e
a perda de responsabilidade retirou conteúdo obsoleto. A reconsulta
por foco e visibilidade foi auditada, com exercício de retorno à aba.
A regressão dirigida cobriu o cálculo da DEC-049, Prontidão privada,
tarifa inativa bloqueando novo envio, revalidação sem tarifa e
independência da consulta histórica.

Foram medidos oito estados em seis resoluções, sem rolagem horizontal
indevida. Verificaram-se teclado, foco visível, primeiro erro da
contraproposta, retorno de foco, links e mensagens de estado.
A inspeção visual direta foi amostral na contraproposta em
1440 × 900 e no detalhe do frete em 320 × 568, complementada pelas
evidências anteriores. As 48 capturas e os logs, com os códigos de
saída, estão em `/workspaces/muv-test-tools/screenshots/etapa-18.7/`.

Foram reaproveitadas as evidências anteriores de compatibilidade do
mesmo par e as inspeções visuais de 18.1–18.6. As 48 capturas de
18.1–18.3 estavam disponíveis, com a indisponibilidade anterior dos
logs temporários preservada. Os três logs externos de 18.4–18.6
foram conferidos diretamente. Permanecem os registros históricos
da fixture de retrato migrado, do seletor textual ambíguo e de SIGTERM.

Build e lint passaram. Bundle em kB com 469,48 na entrada,
24,53 na jornada, 27,71 na consulta, 26,78 no compartilhado e
11,66 em Coleta e Prontidão, com carregamento sob demanda e sem
provisionamento privilegiado. Não foi reproduzido defeito funcional.
Código, decisões, fontes oficiais e formatos permanecem intactos.

A Etapa 18 está encerrada no escopo demonstrativo. A próxima atividade
é o Diagnóstico da Etapa 19 — Gestão operacional dos fretes.

## Etapas 19.1–19.4 — Designação operacional

O encerramento da Etapa 18 está sincronizado em
`aaca3eeb4c5efa03e251760148b5462571278e2e`. A DEC-055 registra P19-01 a
P19-11. Este incremento cobre a designação inicial, a substituição equivalente
e a atualização do estado para Pronto para iniciar. Avisos cadastrais, alertas
completos e novas projeções operacionais continuam em 19.5–19.6. A validação
integrada está prevista para 19.7.

O frete mantém um histórico linear de designações e revisão operacional própria
na coleção `muv.freightRequests.v2`. Registros anteriores à designação têm
revisão inicial zero em leitura. Cada mutação confirma o par concreto e a
declaração de disponibilidade e publica uma vez. A política de conflito usa
a data civil, o identificador profissional global e o identificador persistido
do veículo. A troca preserva o histórico e libera os recursos que deixaram a
designação vigente. A consulta histórica é independente de aptidão atual.
O valor, os retratos, os eventos e a revisão comerciais permanecem preservados.

### Evidências executadas

- A e B: designação de autônomo, empresa e cooperativa, com Pessoas e
  Encomendas, motorista fixo do autônomo, substituição de veículo, motorista
  e ambos os recursos, além de isolamento de vínculos e veículos.
- C e D: conflito entre contextos, horários distintos na mesma data,
  ausência de horário, datas distintas, correção de placa, designação inapta
  mantendo conflito, liberação após troca, CNH vencida, verificação divergente,
  capacidade alterada, avaliação inconclusiva, declaração ausente e
  indisponibilidade exclusivamente tarifária.
- E e F: concorrência em abas com a mesma sessão, troca de contexto e
  atualização cadastral durante a espera, revisão obsoleta, operação repetida,
  conteúdo incompatível, falha de escrita, publicação indeterminada e
  recuperação operacional e comercial. Consultas e recuperações comparadas
  integralmente em LocalStorage e SessionStorage nos cenários instrumentados.
- Contratos testados no Chromium distinguiram avaliação negativa, coleção
  inconsistente, histórico linear e conflito persistido. Participantes distintos
  foram exercitados por alternância explícita da sessão. O histórico de v1
  da Etapa 18 foi reaproveitado como evidência complementar; os testes desta
  rodada usaram fretes v2 anteriores à designação.
- Os três executores finais fecharam o Chromium e saíram com código zero.
  Houve tentativas preliminares com código um por uma asserção incorreta sobre
  o retorno da fixture, um nome incorreto de função no roteiro e uma tentativa
  de iniciar Chromium sem a permissão necessária no ambiente.
- Cinco estados medidos nas seis resoluções solicitadas, com 30 capturas e
  cinco logs externos em `/workspaces/muv-test-tools/screenshots/etapa-19.1-19.4/`.
  Inspeção visual amostral em 320 × 568, 390 × 844 e 1440 × 900. A automação
  verificou teclado, primeiro erro, retorno de foco e largura da página.

Build e lint passaram. Bundle em kB com 469,48 na entrada, 24,53 na
jornada, 40,34 na consulta, 29,80 no compartilhado e 11,72 em Coleta e
Prontidão. O formulário operacional e suas dependências ampliam os módulos
carregados sob demanda. O controle por data civil e a declaração do responsável
continuam demonstrativos. A sessão é compartilhada, os contextos são por aba,
o fallback de mutação é local e as abas antigas devem ser recarregadas.

## Etapas 19.5–19.6 — Alertas e consultas operacionais

As etapas 19.1–19.4 estão sincronizadas em
`2d49528df43a8fa9c14541c2b2f8916df0674da9`. A DEC-055 permanece intacta.
A avaliação do par vigente é derivada em leitura e independe de tarifa.
Alertas preservam PRONTO_INICIO, conflitos, valor, revisões e retratos.
A inativação de veículo e o encerramento de vínculo conferem o impacto
antes e durante a confirmação, com reconfirmação quando o aviso muda.

O cliente consulta identificação atual e datas das substituições.
O motorista consulta apenas os fretes da designação vigente e do
vínculo ativo exato, por lista e detalhe com retorno após login e
seleção explícita de contexto. A projeção do motorista exclui valores,
negociação, histórico de outras designações e justificativas privadas.
O prestador dispõe das condições atuais e dos caminhos de regularização.

Os executores Chromium principal e complementar fecharam o navegador
e saíram com código zero. Foram testados pela interface os alertas,
o fluxo de inativação e reativação, os encerramentos pelo responsável
e pelo motorista, a identificação para o cliente e as consultas e
guardas do motorista. As checagens de contrato e fixtures controladas
cobriram CNH, divergência de verificação, capacidade, incompatibilidade,
autorização, cobertura, responsabilidade, coleção inconsistente,
reconfirmação de impacto, privacidade e idempotência. Participantes
distintos alternaram sessão. Consultas instrumentadas compararam
integralmente LocalStorage e SessionStorage. Os cenários de alteração
cadastral foram conferidos contra o conteúdo comercial original.

As tentativas preliminares evidenciaram ambiente de navegador e Vite
isolados, navegação concorrente do roteiro e massa de PBT que classificava
o caso como inconclusivo. O roteiro final distingue a faixa excepcional
de PBT de uma incompatibilidade demonstrável.

Cinco estados foram medidos nas seis resoluções do projeto, com
30 capturas. A inspeção visual direta foi amostral em 320 × 568,
390 × 844 e 1440 × 900. Os registros estão fora do Git no diretório
`/workspaces/muv-test-tools/screenshots/etapa-19.5-19.6/`.

Build e lint passaram. O bundle permanece sob demanda. Em kB, entrada
470,48, jornada 24,57, consulta 36,52, motorista 2,99, atualização e
consultas compartilhadas 10,76, resumo compartilhado 1,75, repositório
comercial compartilhado 17,50, coleta 2,61 e domínio de Prontidão 0,84.
A redistribuição dos módulos alterou a composição dos chunks compartilhados.
IN-014, início efetivo e validação integrada em 19.7 permanecem pendentes.

## Etapa 19.7 — Validação integrada

As etapas 19.5–19.6 estão sincronizadas em
`92ee922e513d525408fdde4b30ce18d305e55459`. A revisão cruzou a DEC-055
com os contratos de domínio, persistência, serviços, rotas, guardas e
interfaces. As decisões e os registros históricos das etapas anteriores
foram preservados.

| Decisão | Cobertura auditada |
|---|---|
| P19-01 | Designação completa e explícita transita para PRONTO_INICIO. Substituição equivalente mantém o estado. A execução fica para etapas futuras. |
| P19-02 | O motorista autônomo é fixo. A escolha abrange veículo próprio elegível. |
| P19-03 | Empresa e cooperativa exigem motorista vinculado e verificado e veículo do destinatário exato. |
| P19-04 | Avaliação do par concreto com capacidade específica, data civil e regras operacionais, independente de tarifa. |
| P19-05 | Conflito por data e identidade estável do profissional e do veículo, com declaração explícita de disponibilidade e sem exposição de fretes de terceiros. |
| P19-06 | Mudança efetiva, justificativa de até 500 caracteres, nova declaração e revalidação do par completo. |
| P19-07 | Alertas atualizados em leitura. Avisos cadastrais admitem reconfirmação e preservam a designação e os conflitos vigentes. |
| P19-08 | Cliente titular, prestador destinatário e motorista designado consultam projeções distintas. O motorista acessa apenas a designação vigente no vínculo exato, sem valores comerciais. |
| P19-09 | Retratos, histórico linear, declaração e revisão operacional preservam o estado e os termos comerciais. |
| P19-10 | Publicação única em v2, v1 preservada, reautorização sob lock, revisão obsoleta rejeitada e recuperação idempotente. |
| P19-11 | Interfaces integradas, com evidências de responsividade, teclado, foco, status e consultas por participante. |

### Evidências e limites

Foram consultados os logs finais de 19.1–19.4 e 19.5–19.6. A evidência
anterior complementa as novas execuções quanto a substituições conjuntas,
recurso anterior liberado após publicação, designação inapta ainda
conflitante, correção mantendo identidade veicular e disputas pelo mesmo
recurso, com mudanças de contexto e cadastro durante o lock. As ressalvas
históricas de SIGTERM permanecem. Os roteiros usaram contas fictícias,
perfis isolados e alternância explícita de participante. A concorrência
real usou abas cooperantes com a mesma sessão, sem transferência de chaves
entre perfis.

A segurança permanece demonstrativa. As abas compartilham a sessão
e mantêm contexto independente. Web Locks coordena abas cooperantes,
com fallback restrito à aba. LocalStorage carece de transação global.
Abas antigas precisam ser fechadas ou recarregadas. PRONTO_INICIO
indica designação confirmada. A aptidão deve ser revalidada antes
da futura execução. IN-014 permanece pendente, assim como o bloqueio
efetivo de início em RF009.

### Jornadas de 19.7

| Jornada | Nova execução |
|---|---|
| A — Designação | Autônomo e empresa pela interface, cooperativa pelo contrato de serviço. Foram usados fretes de Pessoas e Encomendas, com consulta autorizada, recarga e novo login. |
| B — Aptidão e conflito | Vínculo e veículo estrangeiros, CNH vencida, avaliação inconclusiva, tarifa ilegível, horários distintos na mesma data e aceitação em data distinta. A disputa entre atuar como autônomo e atuar via vínculo foi exercitada em nova execução. A disputa direta empresa–cooperativa foi reaproveitada de 19.1–19.4. |
| C — Substituição | Veículo do autônomo e da organização, motorista da organização, impedimentos por identidade do autônomo, ausência de mudança, justificativas inválidas e declaração ausente. Retrato anterior, revisão comercial e recuperação foram conferidos. A substituição conjunta reaproveitou 19.1–19.4. |
| D — Alertas e impacto | CNH, verificação divergente, capacidade, compatibilidade técnica, autorização, cobertura, inativação, encerramentos, indisponibilidade e regularização. Em abas com a mesma sessão, uma designação foi publicada enquanto a inativação aguardava o Web Lock. O aviso mudou e a inativação exigiu reconfirmação, com escrita apenas no cadastro do veículo. |
| E — Consultas e privacidade | Placa corrigida e fallback histórico rotulado, privacidade e isolamento por vínculo, retorno após login, transferência de designação, encerramento de vínculo e troca de responsabilidade. Foco, visibilidade e virada civil foram exercitados com eventos e relógio controlados. |
| F — Persistência e concorrência | Disputa entre duas substituições, revisão obsoleta, conteúdo divergente, repetição idempotente, falha de escrita e recuperação de resultado indeterminado e comercial. Uma fonte v1 preenchida por fixture foi preservada, inclusive diante de v2 inconsistente, sem fallback. |

A instrumentação contou uma única escrita em `muv.freightRequests.v2`
na designação e na substituição pela interface. Foram comparados
LocalStorage e SessionStorage integrais nos recortes instrumentados.
Seleção, avaliação, consulta e recuperação idempotente preservaram
o armazenamento. Alterações cadastrais preservaram os bytes comerciais,
e a mudança de data civil atualizou o alerta sem alterar PRONTO_INICIO.

Os três executores finais fecharam o Chromium e saíram com código zero.
Dois ensaios preliminares do núcleo saíram com código um. Em um houve
queda do Chromium durante captura em execução concorrente. No outro,
o construtor da massa ignorou a data informada para a cooperativa e
a aplicação rejeitou corretamente o conflito. O roteiro foi corrigido
e executado em série.

Nove situações foram medidas nas seis resoluções solicitadas, com
54 capturas. A inspeção visual direta foi amostral em 320 × 568,
390 × 844 e 1440 × 900. Foram conferidos teclado, primeiro erro,
retorno de foco, regiões de status e largura da página. Capturas e
logs ficam em `/workspaces/muv-test-tools/screenshots/etapa-19.7/`.

Build e lint passaram. Os tamanhos registrados em 19.5–19.6 foram
reproduzidos, com entrada 470,48 kB, jornada 24,57 kB, consulta 36,52 kB,
motorista 2,99 kB e atualização e consultas compartilhadas 10,76 kB.
O carregamento continua sob demanda. A conferência do bundle não
encontrou provisionamento privilegiado.

A Etapa 19 fica encerrada no recorte demonstrativo pré-execução.
As verificações não reproduziram defeito funcional. O diff de
encerramento é exclusivamente documental. A próxima atividade é
o diagnóstico da Etapa 20, sujeito a aprovação do escopo.

## Etapas 20.1–20.4 — Início e encerramento operacional

A Etapa 19 foi encerrada e sincronizada em
`9c0c6a1cf4059f2d1d5b69dc8eb878359cca2003`. A DEC-056 registra P20-01
a P20-14 e distingue a máquina aprovada das transições entregues.
Início, interrupção, conclusão, cancelamento pré-início e encerramento
sem conclusão estão disponíveis nas rotas atuais, conforme a autorização.
Ocorrências, retomada, substituição em interrupção e acompanhamento
ampliado permanecem posteriores.

O início revalida o par concreto no dia contratado e bloqueia ocupação
ativa incompatível. A interrupção mantém os recursos. A publicação de um
terminal libera os recursos por derivação e preserva o histórico.
A conclusão de encomendas separa o horário declarado do instante de
registro e não coleta documento. O gestor pode interromper ou encerrar
mediante contingência declarada e justificativa próprias. O fim do
vínculo retira o acesso do motorista. O resultado terminal da própria
operação é apresentado na página antes de retirar o detalhe autorizado.

Eventos, revisões e retratos mantêm a estrutura anterior por extensão
compatível de v2. O lock existente reautoriza antes de cada mutação.
Resultado indeterminado mantém a operação em memória no aplicativo
aberto, por conta, contexto e frete, até consulta ou recuperação.
A fonte v1, o contrato, o valor e a revisão comercial são preservados.

### Validação direcionada

| Jornada | Evidência executada |
|---|---|
| A — Início | Autônomo e motorista da cooperativa pela interface, motorista da empresa pelo serviço. Data futura, passada e contratada, gestor ou cliente impedido, par inapto ou inconclusivo e tarifa ilegível. |
| B — Conclusão | Pessoas e Encomendas pela interface, entrega anterior ao início ou futura bloqueada, conclusão sem nova prova de aptidão, recuperação, recibo e retirada da consulta do motorista. |
| C — Cancelamento | Cliente pela interface e autônomo e gestor pelo serviço. Pré-designação, após designação, data passada e pós-início bloqueado. Justificativas inválidas e preservação do estado comercial. |
| D — Contingência | Encerramento de vínculo com aviso de ocupação, consulta retirada, interrupção e encerramento por gestor com autoria real e referência à interrupção. Encerramento pelo executor também exercitado. |
| E — Ocupação e concorrência | Datas distintas, mesmo profissional entre organizações, mesmo veículo com motoristas distintos, interrupção mantendo ocupação, liberação terminal e disputas entre ações. Contexto e cadastro foram alterados durante a espera pelo Web Lock. |
| F — Persistência | Fonte v1 preenchida por fixture, v2 inconsistente sem fallback, falha de escrita, resultado indeterminado e recuperação sem escrita e recuperação da designação e da contratação anteriores. |

As jornadas combinaram interface, contratos e fixtures controladas.
Abas cooperantes compartilharam a sessão nas disputas. Participantes
distintos alternaram sessão. A instrumentação contou uma escrita em v2
no início e comparou LocalStorage e SessionStorage íntegros em avaliações,
recusas, falha de escrita e recuperações. O encerramento cadastral foi
comparado com a coleção comercial anterior.

Os três executores finais encerraram o Chromium com código zero.
A tentativa preliminar com código um usava uma fonte profissional
ilegível para exercitar avaliação inconclusiva. A fonte também afetava
a resolução da titularidade. O caso foi repetido com a fonte regional
ilegível, isolando a avaliação do par.

Sete situações foram medidas nas seis resoluções, com 42 capturas.
A inspeção visual amostral abrangeu 320 × 568, 390 × 844 e 1440 × 900.
Foram verificados rótulos, foco inicial, primeiro erro, retorno de foco
por teclado e largura da página. Evidências em
`/workspaces/muv-test-tools/screenshots/etapa-20.1-20.4/`.

Build e lint passaram. Em kB, entrada 470,49, jornada 24,57, consulta 37,78,
motorista 3,33, atualização e consultas compartilhadas 24,69 e repositório
comercial 22,17. As ações e os formulários ampliam o compartilhado
carregado sob demanda. A validação integrada da Etapa 20 permanece aberta.

### Etapas 20.5–20.8 — Continuidade e encerramento demonstrativo

Com 20.1–20.4 sincronizadas em `12b219e683b59fa48002f43fe226756bc28c412b`,
o ciclo da DEC-056 foi completado no protótipo. Ocorrências mantêm o
estado. A retomada explícita revalida o par na data civil atual e encerra
a interrupção aberta, preservando o início original. A substituição em
interrupção transfere ocupação e acesso em uma única publicação em v2.
As consultas exibem a sequência registrada, com a projeção de cada
participante.

Dois executores Chromium encerraram com código zero. A jornada de Pessoas
exercitou ocorrência concorrente em abas com a mesma sessão, bloqueio por
inaptidão, substituição de veículo, retomada após virada civil e conclusão.
A jornada de Encomendas alternou sessões e combinou interface e contratos
para ocorrência do gestor, substituição na cooperativa, transferência de
acesso, retomada e encerramento sem conclusão. Houve comparação de
LocalStorage e SessionStorage, recuperação idempotente e verificação de
preservação comercial e histórica. O executor complementar usou fixture
controlada para o bloqueio de retomada por ocupação e registros válidos
para o bloqueio de substituição e a liberação dos recursos.

Foram medidas três situações nas seis resoluções do projeto, com 18
capturas. O teste conferiu largura, primeiro erro e retorno de foco com
Escape. As evidências de 20.1–20.4 complementam as verificações de início,
saídas terminais e compatibilidade com v1. Build e lint aprovados.

### Etapa 21 — Acordos e pós-serviço

Incremento baseado na Etapa 20 sincronizada em
`be9bbb9a989dafe61308518a890fc7198a48f5e7`. A DEC-057 reúne os quatro
fluxos. O acordo estende v2, conserva os retratos e deriva as condições
vigentes dos aceites. A avaliação e a contestação ficam no frete.
Achados e perdidos têm coleção própria, com foto local sujeita à quota
do navegador. As autorizações e as mutações reutilizam o lock existente.

As quatro jornadas dirigidas e o complemento encerraram o Chromium com
código 0. As jornadas combinaram interface e serviços com sessões
alternadas e relógio controlado. Cobriram conflito na nova data,
condições originais e vigentes após recarga, bloqueios de início e
retomada, encerramento de contestação por cliente e administração,
média na pesquisa, foto inválida, guarda e devolução. O complemento
cobriu cancelamento com proposta pendente e atribuição de achados no
vínculo do motorista de Encomendas. O roteiro mediu largura em 1440 × 900
e 320 × 568 e verificou foco no formulário de acordo e no campo da foto.
Há oito capturas e dois logs externos ao Git. Os ensaios preliminares
ajustaram o seletor do campo de resposta.

Build e lint aprovados. A Etapa 21 está encerrada no escopo
demonstrativo. Evidências em
`/workspaces/muv-test-tools/screenshots/etapa-21/`.

### Etapa 22 — Comunicação, histórico e painéis

Base sincronizada da Etapa 21 em `6794e95228b51449eae838fd083090b1621d4747`.
A DEC-058 consolida notificações internas, histórico de atividades,
indicadores operacionais e navegação. Os registros de origem continuam
nas suas coleções. Somente a leitura das notificações é persistida em
chave nova, por conta e contexto. Publicações atualizam consultas na
mesma aba e os eventos de armazenamento fazem a atualização entre abas.

A área do cliente agora tem visão geral, com atalhos para solicitação,
fretes e histórico. As entradas de prestadores e adesão encaminham às
jornadas existentes. O motorista consulta fretes da designação vigente.

As verificações dirigidas passaram no Chromium com fechamento do
navegador e código 0. Foram exercitados leitura individual e coletiva,
sincronização entre abas, recarga, identidade dos eventos e links
autorizados. O histórico preservou valores e horário do acordo aceito,
com quatro filtros combinados. Os painéis acompanharam contratação,
designação, início, interrupção e encerramento de contestação.
A navegação cobriu troca explícita de contexto, substituição do
motorista, isolamento de registros e retorno após login. O roteiro
conferiu teclado, foco, largura em 1440 × 900 e 320 × 568 e preservação
da coleção de fretes durante a marcação de leitura.

Build e lint aprovados. Entrada de 472,00 kB, notificações de 8,34 kB,
histórico de 3,28 kB e painel de 2,48 kB no build. A Etapa 22 está
encerrada no escopo demonstrativo. Evidências em
`/workspaces/muv-test-tools/screenshots/etapa-22/`.

### Etapa 23 — Encerramento acadêmico

Base local e HEAD remoto conferidos em
`b7640554b4926dbbc45dff4f51e0e00c32782992`. A branch
`work/etapa-23-encerramento-academico` já existia e continha dois arquivos
de cenário sem rastreamento. A DEC-059 consolida o incremento.

Foram consultados os requisitos do PDF e as 75 capturas do ZIP. A abertura
do endereço completo do Figma pelo Chromium mostrou uma versão de
viagens intermunicipais, em azul e com busca de assentos. As capturas
do ZIP mostram a referência de fretes em verde. A implementação segue as
decisões vigentes de identidade, conta e contratação direcionada. A revisão
comparou a composição da página institucional, autenticação, navegação
operacional, formulários, estados, notificações e histórico. O favicon
passou a usar o símbolo MUV. As páginas acadêmicas usam o cabeçalho e
cartões compartilhados. O catálogo visual apresenta navegação, listas
e tabela semântica.

A Central apresenta prévias com armazenamento em memória e links para as
rotas funcionais. A inicialização funcional pode incluir os fretes do
catálogo ou preparar os cadastros para novas jornadas. A confirmação
de inícios continua sujeita à data civil e à aptidão do par. A administração
mantém painel, autorizações e contestações. As quatro rotas retiradas
utilizam a página existente de rota inexistente.

As jornadas integradas em Chromium usaram contas fictícias, relógio
controlado, ações na interface e chamadas aos serviços do aplicativo.
Pessoas percorreu busca, solicitação, contraproposta, confirmação em tela,
designação, início, execução, conclusão e avaliação após recarga.
Encomendas percorreu busca com empresa e cooperativa, contratação,
designação, acordo aceito, início, ocorrência, interrupção, substituição
de veículo, retomada, entrega e contestação. A consulta administrativa
do caso foi aberta e o acesso a partir da empresa ficou bloqueado.
A regressão da Etapa 22 verificou leitura de notificações, sincronização
entre abas, histórico, painéis e alternância de atuação. Os registros
demonstrativos adicionais de decisão comercial e pós-serviço foram
publicados usando os serviços vigentes.

O diagnóstico de acessibilidade amostral e as propostas estão em
[ACESSIBILIDADE.md](ACESSIBILIDADE.md). RF016 e RF017 seguem provisórios.
A revisão formal dos artefatos originais permanece pendente.

A Central foi verificada em 151 entradas. A execução em lote abriu
143 de 144 prévias iniciais. O quadro do perfil profissional foi
recarregado durante a edição e passou no complemento, junto com as sete
entradas acrescentadas. O complemento conferiu os 151 links finais e
aprovou uma autorização em memória sem gravar na coleção funcional. O
ensaio de contratação isolada também preservou o armazenamento. Houve
verificação de idempotência, conflito preexistente, ausência de sessão
implícita na preparação funcional, favicon e rotas removidas.

A inspeção amostral registrou 30 capturas em cinco larguras, sem
overflow horizontal indevido nas seis situações medidas. Menu móvel,
atalho de conteúdo, foco no diálogo, Escape e contraste dos tokens
foram verificados. Evidências em
`/workspaces/muv-test-tools/screenshots/etapa-23/`.

Build, lint, revisão de whitespace e integridade do Git passaram.
A Etapa 23 está concluída para a apresentação acadêmica. O versionamento
final aguarda autorização.

### Etapa 24 — Refinamento visual, UX e acessibilidade digital

A branch de trabalho partiu da árvore limpa em
`1b9933ef5dd48529b0f7291e8d2cc7c7b11413a1`, confirmada no HEAD remoto.
A DEC-060 registra o planejamento atualizado. A avaliação visual partiu
das capturas originais do ZIP e da referência de Figma já capturada.
A redação histórica de P24-01 a P24-08 não está disponível na base.
Seus identificadores foram preservados.

A etapa refinou tokens, hierarquia e superfícies de cards, institucional,
autenticação, menus e painéis. Operações receberam navegação agrupada,
identificação de localização e atalhos inferiores específicos. Os cards
de frete e solicitação priorizam percurso e situação, com identificadores
nos detalhes. As consultas e os estados seguem as decisões vigentes.

A Central mantém as 151 entradas e a separação entre sessão funcional e
prévia. Foram adicionados filtro por módulo, navegação de prévias e tela
cheia com modo expandido de contingência. O catálogo visual reúne 29
componentes e padrões. O painel de preferências permite escala de texto
até 150%, alto contraste e movimento reduzido, com prévia, restauração e
persistência local.

A regressão em Chromium percorreu pesquisa, comparação, envio e
contratação de Pessoas, designação em Encomendas, ocorrência em execução,
consulta de entrega, avaliação, aprovação, leitura de notificações e
preservação da coleção funcional. Login, troca de atuação, bloqueio
administrativo e logout foram exercitados com preferências persistentes.

A verificação visual cobriu cinco amostras nas larguras de 320, 390, 768,
1024 e 1440 px e 14 recortes complementares aos 390 px. O Chromium
também verificou tecla Escape, nomes na árvore AX, persistência entre abas
e reflow com 150% e alto contraste nos seis painéis e no histórico.
O ensaio de 200% usou largura CSS efetiva equivalente, sem automação do
comando de zoom do navegador. O ajuste de reflow corrigiu a quebra
dos cabeçalhos e a largura mínima dos campos em telas estreitas.
A cobertura com leitores de tela externos permanece pendente.

Capturas comparativas e logs em
`/workspaces/muv-test-tools/screenshots/etapa-24/`.
O versionamento aguarda autorização.

### Etapa 24.5 · Consolidação do Design System concluída

O catálogo de `/dev/design-system` reúne 58 exemplos distribuídos em 20
famílias de cards, sete fundamentos, 23 componentes básicos e oito exemplos
de navegação. A página oferece busca por nomes, variantes e tokens, endereços
diretos por seção ou exemplo e prévias em 390 e 1440 px. O [inventário do
Design System](DESIGN_SYSTEM.md#26-etapa-245--catálogo-para-aprovação)
registra o reaproveitamento dos componentes e as propostas demonstrativas.

O incremento mantém os estilos novos no catálogo. As interações usam dados
fictícios e estado local em memória. A paleta, a fonte e o logotipo da DEC-037
foram reaproveitados. A Etapa 24 foi confirmada em `98b4aae` no `main` local e
remoto. A diferença preexistente em `package-lock.json`, relativa a campos
`libc` de dependências opcionais, foi preservada.

Verificações concluídas com `npm run build`, `npm run lint` e
`git diff --check`, além da inspeção de arquivos novos. O Chromium 143
confirmou as cinco larguras, as prévias com dimensões de 390 e 1440 px,
as interações amostrais por teclado, o contraste medido e o acesso ao
catálogo pela Central acadêmica. As capturas desta execução ficam em
`/tmp/muv-etapa-24-5/` no Codespace. A porta privada 5173 disponibiliza
o catálogo para a avaliação do responsável.

A revisão visual complementar abriu e comparou as capturas dos 58 exemplos
em desktop e mobile, com recortes dirigidos dos cards a 320 px com texto
a 150%. As correções no catálogo priorizaram percurso, valor, estado e
ações. As evidências antes e depois e a cobertura automatizada estão
registradas no [relatório de inspeção visual](evidencias/design-system/RELATORIO.md).
A decisão de aprovação está registrada na DEC-060.

## Etapa 24.6 · Refinamento concluído e Design System aprovado

A revisão de 58 exemplos, as decisões de composição e a cobertura de
validação estão no [relatório da Etapa 24.6](evidencias/design-system/etapa-24-6/RELATORIO.md).
O responsável aprovou o catálogo como referência visual na DEC-060.

## Etapa 24.7 · Integração funcional implementada

O responsável aprovou o Design System das Etapas 24.5 e 24.6 como
referência visual. A integração na branch `work/etapa-24-7-design-system`
e a correção de título na Central estão descritas no
[relatório da Etapa 24.7](evidencias/design-system/etapa-24-7/RELATORIO.md),
com cobertura, verificações e pendências.

## Etapa 24.8 · Revisão visual e jornadas principais verificadas

As 151 prévias foram percorridas e inspecionadas em 390 e 1440 px,
incluindo o conteúdo abaixo da primeira dobra. A matriz registra 45
entradas satisfatórias, 18 com melhoria demonstrada no acumulado da
etapa e 88 com pendência de teste. As pendências identificam ações
alternativas e cenários ainda sem evidência, por entrada.

O detalhe e a lista do motorista usam o percurso compartilhado sem
repetição no resumo. A ficha do cliente usa o componente de nota
individual aprovado. O painel de pós-serviço restaura o foco ao cancelar
um formulário acionado, e a comparação inclui a ação visível no nome
acessível do botão de seleção.

As duas jornadas contínuas chegaram à conclusão e à avaliação no mesmo
frete de cada modalidade. A de Encomendas incluiu declaração de entrega
pelo motorista vinculado e consulta pelo cliente. Foram confirmados
separadamente a restrição por ocupação, os cadastros de empresa e
cooperativa e a edição persistida de veículo e tarifa. O
[relatório](evidencias/design-system/etapa-24-8/RELATORIO.md)
e a [matriz](evidencias/design-system/etapa-24-8/MATRIZ.csv) registram
a validação e os limites. A rodada final da Etapa 24.8 partiu do
commit-base `2dee7dd`.

## Etapa 24.9 · Consolidação para publicação

O responsável considerou suficiente a revisão da Etapa 24.8 para o
escopo acadêmico. A consolidação reúne o Design System aprovado na
DEC-060, a integração funcional e as evidências das 151 prévias e
das duas jornadas completas. A revisão do diff e das evidências
consolidadas não revelou defeito crítico ou regressão comprovada
que impedisse a entrega. A matriz preserva os limites de cobertura
por entrada e o relatório da Etapa 24.8 permanece como registro
dos ensaios em Chromium.

Na consolidação, `npm run build`, `npm run lint` e `git diff --check`
passaram na consolidação registrada. `git fsck --full` terminou com
código zero e listou árvores sem referência. O arquivo de evidências passou no teste de
integridade, e sua matriz coincide com a versão do repositório.
O `package-lock.json` local preexistente foi preservado fora do commit.

A publicação da branch é manual. O merge na `main` depende de
autorização específica. A Etapa 25 permanece suspensa.

## Refinamento visual de autenticação, cadastros e perfis

Na branch `work/refinamento-autenticacao`, login, as duas etapas do cadastro,
recuperação e redefinição de senha receberam uma composição responsiva,
campos de senha com controle acessível e indicação das etapas. Os testes
em Chromium verificaram cadastro, recuperação, redefinição e acesso com
a nova senha. As capturas e os logs ficam em
`backups/MUV-Autenticacao-Capturas.zip`.

A revisão de composição também abrange
cadastro, consulta e edição de autônomo, empresa, cooperativa e motorista,
além da Área do prestador, Minha conta, seleção de atuação, convites e
vínculos. As telas usam campos e cards compartilhados, seções identificadas
por ícones e indicadores distintos para cadastro, vigência da CNH,
vínculo e verificação.

As decisões DEC-040 a DEC-042 e DEC-045 a DEC-047 continuam vigentes.
Foram comparadas 22 interfaces e estados em 390 e 1440 px, com verificação
complementar em 320 px e texto a 150%. Os ensaios em Chromium confirmaram
cadastros, edições, troca de atuação, convites, verificação e encerramento
de vínculo com histórico. Build, lint e a verificação do diff passaram.

As 113 capturas completas, os logs e o relatório estão em
`backups/MUV-Refinamento-Cadastros.zip`. O trabalho segue para avaliação
do responsável na branch de refinamento. A retomada no VS Code local
usa as instruções do README e os cenários demonstrativos do navegador local.

## Adequação de escopo e integração dos cadastros (DEC-061)

A branch `work/adequacao-cadastros` parte de
`work/refinamento-autenticacao` em `45bb63a`. O cadastro escolhe um de
quatro perfis públicos, preserva o aceite legal e encaminha o primeiro
login diretamente ao painel ou formulário correspondente. A escolha
não altera o contexto ativo. Minha conta e Área do prestador oferecem
a inclusão posterior de atuações.

A cooperativa saiu do domínio vigente, da navegação e dos catálogos.
Os repositórios mantêm os registros anteriores nas próprias chaves,
inclusive nas coleções comerciais v1/v2. As consultas e mutações
operam sobre os registros vigentes e a cadeia comercial preserva as
referências legadas. As fontes acadêmicas originais continuam como
referências históricas e a revisão formal consta em Pendências.

A Central conta 125 entradas em 13 módulos, com 110 endereços distintos
e 15 variantes de prévia. O Design System tem 58 exemplos em quatro
categorias. O seletor de perfis passou a integrar o RadioGroup existente.

A validação dirigida usou Chrome local com armazenamento descartável.
Cobriu cadastro, autenticação, primeiro e segundo login, seleção por
teclado, inclusão posterior, busca de Pessoas e Encomendas, convites e
vínculos, verificação e isolamento de prévias. As evidências visuais de
390 e 1440 px incluem verificações das telas prioritárias em 320 px e
320 px com texto a 150%. O arquivo
`backups/MUV-Adequacao-Cadastros.zip` fica fora do versionamento.
A cobertura é dirigida às mudanças deste incremento.

## Consolidação da referência visual dos Page Templates

O responsável aprovou as oito composições e as variantes refinadas de
cadastro como referência para as interfaces funcionais, conforme a
DEC-062. A branch `work/refinamento-templates-cadastro` consolida as
prévias de dados pessoais, escolha de perfil, cadastros específicos e
confirmação com orientação para os quatro perfis da DEC-061.

A revisão do cadastro usou Chromium em 1440 px, 390 px e 320 px com
texto a 150%. As 51 capturas e o relatório estão no arquivo local
`backups/MUV-Templates-Cadastro-Final.zip`, fora do versionamento.

O próximo incremento previsto é a aplicação às interfaces funcionais.
A validação deste incremento cobre o catálogo demonstrativo. As
ressalvas sobre os recursos gráficos constam no Design System.

## Consolidação visual dos templates de acesso, cadastro e conta

Em 30/11/2026, o responsável aprovou os 12 grupos e suas variantes
na branch `work/design-templates-acesso-conta`. O [Design System](DESIGN_SYSTEM.md#aprovação-visual-de-acesso-cadastro-e-conta)
lista os modelos aprovados e a terminologia de interface. Minha conta
mostra Adicionar perfil depois de Meus perfis em mobile. A consolidação
abarca o catálogo demonstrativo, conforme a DEC-061 e a DEC-062.
A integração nas páginas funcionais permanece suspensa.
