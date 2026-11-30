# Escopo do protótipo MUV

## Objetivo
Protótipo web responsivo, navegável e funcional para demonstração e validação de intermediação de fretes de pessoas e encomendas. Dados exclusivamente fictícios e interações integradas entre contas.

## Atores
- Cliente: solicitações, propostas, confirmação, acompanhamento, cancelamento anterior ao início, contestação e avaliação.
- Prestador autônomo: perfil de prestador, autorizações, tarifas, veículos, propostas, designação do próprio veículo e execução.
- Empresa: gestão da organização, vínculos/verificações, frota, propostas, designação, ocorrências e acompanhamento.
- Motorista vinculado: convites, fretes designados e operações de execução autorizadas.
- Administrador: autorização separada por modalidade e acompanhamento de contestações; sem cadastro público.

## Incluído
Página institucional; cadastro, login e recuperação simulados; conta única e contextos de atuação; regiões; autorização independente por modalidade; veículos e motoristas; convites, vínculos e verificações; tarifas por categoria e modalidade; pesquisa de prestadores compatíveis; solicitações exclusivamente direcionadas a um prestador escolhido; valor base pelas tarifas desse prestador, concordância, contraproposta ou recusa do prestador e confirmação ou recusa pelo cliente; reaproveitamento dos dados após recusa com preservação do histórico; designação e substituição equivalente; alterações de acordo; sete estados do frete; execução, ocorrências, interrupção, retomada, cancelamento e conclusão por modalidade; notificações internas; histórico; contestações; achados e perdidos; avaliações e painéis operacionais.

A DEC-038 veda solicitações abertas, negociações simultâneas para a mesma necessidade de frete e encaminhamento automático a outros prestadores. Empresas mantêm a responsabilidade pela designação posterior de motorista e veículo.

## Perfis e cadastro vigentes (DEC-061)

Os quatro perfis públicos são oferecidos após o preenchimento dos dados pessoais. Após a autenticação inicial, Cliente abre o painel e os perfis profissionais abrem o cadastro correspondente. A escolha é uma orientação inicial. Administrador tem acesso exclusivo. Cooperativa está fora do escopo vigente.

## Recorte histórico da Etapa 10

DEC-041 define a Etapa 10 como cadastros de prestadores. 10.1 e 10.2
entregam fundação e cadastro autônomo. 10.3 e 10.4 entregam empresas,
cooperativas e contextos organizacionais conforme DEC-042. A etapa
10.5 encerra a validação integrada desses cadastros no protótipo.
Autorização administrativa, documentos, regiões, veículos, tarifas e
prontidão seguem em módulos próprios.

## Fora do MVP
Pagamentos, carteira, comissões, multas/reembolsos automáticos, GPS em tempo real, chat, WhatsApp, notificações externas, pacotes turísticos, roteiros prontos, agenda completa, tarifação dinâmica, indicadores financeiros avançados, favoritos, cupons, substituição do autônomo, sucessivas contrapropostas, múltiplas paradas e ida/volta.

## Arquitetura
React, TypeScript, Vite, Tailwind CSS, React Router, Lucide React; Context API, serviços e repositórios simulados, LocalStorage. Regras de domínio centralizadas (State, Strategy e Observer simplificados); futura integração Java/Spring Boot/PostgreSQL. Não implementar backend real nesta fase. Controle de acesso e histórico no frontend são simulações, não garantias de segurança ou imutabilidade de produção.

## Referências e precedência
Decisões aprovadas > requisitos e regras > histórias > diagramas de atividades > classes > capturas > boas práticas. PDF de 38 páginas, versão 1.0, e prototipo.zip. Divergências devem ser registradas, nunca corrigidas silenciosamente.

## Etapas 11.1 e 11.2

Preparação territorial por modalidade para prestadores autônomos e empresas com cadastro e contexto válidos. Inclui catálogo nacional
local, consulta, inclusão e remoção de municípios e preservação da
cobertura fora da intenção vigente. A pesquisa de prestadores (RF005),
a compatibilidade territorial e a prontidão seguem em seus respectivos
incrementos.

## Etapas 11.3 a 11.5

Autorização administrativa independente por modalidade e prestador.
Inclui envio, análise, confirmação da aprovação, rejeição fundamentada,
reenvio e histórico demonstrativos. Permanecem pendentes notificações,
retirada, revogação, suspensão, recurso e efeitos operacionais.
A validação integrada de 11.6 confirmou o fluxo demonstrativo de
cadastros, regiões e autorizações. RF002 permanece parcial, inclusive
quanto às notificações. O próximo módulo planejado é motoristas e
vínculos organizacionais.

## Etapas 12.1 e 12.2

Identidade profissional própria da conta comum, cadastro e edição da
habilitação, projeção compartilhada no cadastro autônomo e transição
do legado com preservação das referências existentes. RF003 está
parcialmente implementado. Convites, vínculos, verificações e
notificações permanecem fora desta entrega.

## Etapas 12.3 e 12.4

Convites simulados para contas comuns existentes, caixa pessoal, recusa, cancelamento, aceite com criação de vínculo e seleção explícita do contexto correspondente. Empresas podem preparar equipes sem autorização administrativa aprovada. Verificação, encerramento e prontidão permanecem pendentes.

## Etapas 12.5 e 12.6

Verificação por vínculo ativo, nova análise, histórico imutável, comparação de habilitação e encerramento unilateral com histórico restrito. A verificação organizacional e a autorização administrativa são registros independentes. Aptidão, prontidão, designação e execução seguem pendentes.

## Etapa 12.7 — Encerramento funcional

A validação integrada encerra a Etapa 12 no escopo demonstrativo definido pelas DEC-045, DEC-046 e DEC-047. O módulo cobre identidade profissional compartilhada, convites, vínculos, verificações independentes e encerramento com histórico restrito. RF002 e RF003 mantêm cobertura parcial. Aptidão, disponibilidade, prontidão e operação de fretes permanecem pendentes. O próximo módulo planejado é veículos e capacidades.

## Etapas 13.1–13.4

Cadastro, consulta, edição, histórico mínimo e situação cadastral de veículos para prestadores autônomos e empresas. A frota registra capacidades declaradas por modalidade e pode ser preparada antes de solicitar a autorização. O incremento adia fotos, documentos, transferência, disponibilidade, tarifas, prontidão, pesquisa e designação.

## Etapa 13.5 — Validação integrada

RF004 tem cobertura demonstrativa de cadastro, consulta, edição, correção
auditável de placa, inativação e reativação no contexto do prestador
responsável. A placa atual é única em toda a coleção, inclusive em
inativos. As capacidades declaradas são independentes da intenção e da
autorização administrativa. Cada modalidade tem seus próprios campos.

A situação do veículo é cadastral. Disponibilidade, compatibilidade,
transporte simultâneo e designação permanecem em aberto. RF002 e RF003
continuam parciais. RF005 e RNF003 permanecem pendentes. O próximo
módulo planejado é tarifas.

## Etapas 14.1–14.4 — Tarifas

A DEC-049 entrega gestão cadastral de tarifas próprias por modalidade
e categoria nos três ambientes de prestador. Inclui consulta, edição,
inativação, reativação, histórico e simulação manual de tarifa ativa.
Preparação independe de intenção, frota e autorização administrativa.
A validação integrada da Etapa 14 fica para 14.5. Busca, prontidão e
fluxos comerciais continuam em seus módulos.

## Etapa 14.5 — Validação integrada de Tarifas

A cobertura demonstrativa da DEC-049 abrange gestão de tarifas próprias
por prestador, modalidade e categoria, histórico monetário, transições
cadastrais e cálculo base em simulação manual. A preparação tarifária
continua independente de frota, intenção e autorização. RF002 e RF003
permanecem parciais. RF004 tem cobertura cadastral demonstrativa.
RF005–RF009 e RNF003 permanecem pendentes. O próximo módulo planejado
é prontidão operacional.

## Etapas 15.1–15.4 — Diagnóstico de prontidão

A DEC-050 entrega consulta privada de condições cadastrais para
prestadores autônomos e empresas, por modalidade e categoria.
O diagnóstico cruza identidade, intenção, autorização, regiões,
dados profissionais, frota e tarifas. O estado cadastral é derivado
e a compatibilidade motorista–veículo permanece não verificada.
Disponibilidade, elegibilidade comercial, busca e designação
seguem pendentes. A validação 15.5 encerra a Etapa 15 no escopo
cadastral demonstrativo. A próxima atividade é o diagnóstico
direcionado da compatibilidade motorista–veículo antes da busca comercial.

## Etapa 16.0 — Compatibilidade motorista–veículo

16.0.1–16.0.4 entregam complemento técnico opcional e consulta
privada de pares em recorte demonstrativo. A DEC-050 preserva sua
avaliação cadastral e a DEC-051 acrescenta dimensão independente.
Busca, elegibilidade específica, disponibilidade e designação
continuam pendentes. A 16.0.5 valida e encerra o recorte demonstrativo
da Etapa 16.0. A próxima atividade é o diagnóstico da busca e seleção
de prestadores, com preparação da futura DEC-052.

## Etapas 16.1–16.3 — Necessidade e pesquisa demonstrativa

Formulário de Pessoas e Encomendas, distância simulada automática
por pontos fictícios, critérios territoriais, temporais e de
capacidade e resumo real da pesquisa por categoria. A disponibilidade
não é verificada. A comparação completa, a seleção e a revisão ficam
em 16.4–16.5. O envio permanece reservado à Etapa 17.

## Etapas 16.4–16.5 — Comparação e revisão transitória

As quatro categorias são exibidas, e categoria e prestador são
escolhidos explicitamente. A jornada termina na revisão revalidada,
com disponibilidade não verificada e distâncias simuladas. O envio
e os endereços operacionais detalhados permanecem na Etapa 17.


## Etapa 16.6 — Encerramento demonstrativo da busca comercial

A Etapa 16 abrange a caracterização da necessidade, a pesquisa,
comparação, seleção explícita e revisão revalidada. O estado comercial
é transitório. As distâncias são fictícias e limitadas ao catálogo
local de percursos. A avaliação territorial cobre as duas extremidades
municipais sem avaliar os municípios intermediários. A disponibilidade
e a acomodação física permanecem sem verificação.

## Etapas 17.1–17.3 — Envio direcionado

Complementação opcional dos pontos fictícios e envio explícito a
um destinatário, com confirmação e recuperação mínima. Listas,
detalhes e recebimento funcional ficam em 17.4–17.5. Resposta
comercial e contratação pertencem à Etapa 18.

## Etapas 17.4–17.5 — Consulta e recebimento

Listas e detalhes para o cliente e o prestador destinatário exato,
incluindo estimativa e dados históricos. O recebimento é a presença do
registro na área autorizada. Nenhuma consulta altera estado, evento ou
retrato. A resposta comercial permanece na Etapa 18.

### Encerramento demonstrativo da Etapa 17

O cliente complementa pontos fictícios, aceita novos termos quando
necessário, envia explicitamente a um destinatário e consulta o registro.
O prestador destinatário consulta o mesmo retrato histórico em seu
contexto autorizado. Solicitações ficam em Aguardando resposta do
prestador. Cancelamento, expiração, reenvio e transições comerciais
permanecem fora deste escopo.

Distâncias são fictícias, disponibilidade segue não verificada e
acomodação física depende de confirmação. A sessão é compartilhada entre
abas do mesmo armazenamento e os contextos são independentes por aba.
Web Locks coordena abas cooperantes, com fallback por aba e sem transação
global. Autorização e privacidade são demonstrativas. Identidades
distintas podem representar necessidades semelhantes.

### Etapas 18.1–18.3

O prestador destinatário pode concordar com a estimativa histórica,
contrapropor valor total com justificativa ou recusar. O cliente e o
destinatário consultam a resposta imutável. Confirmação, encerramento
voluntário, nova tentativa e criação de frete aguardam os próximos
incrementos da Etapa 18.

### Etapas 18.4–18.6

O cliente pode confirmar ou recusar condições e encerrar uma
solicitação ativa. Uma tentativa elegível pode ser reutilizada com
nova pesquisa, referenciando a última tentativa da mesma necessidade.
A confirmação cria um frete demonstrativo em Aguardando designação,
consultável pelo cliente e pelo destinatário. Gestão de recursos,
execução, cancelamento de frete e pagamento permanecem fora deste bloco.

### Encerramento demonstrativo da Etapa 18

O ciclo comercial da DEC-038 e da DEC-054 vai do envio direcionado
à resposta, decisão e consulta autorizada. A contratação publica
um frete em Aguardando designação e conserva o retrato histórico.

Distâncias são simuladas, disponibilidade não é verificada e
acomodação física depende de confirmação. A segurança é demonstrativa.
As abas do mesmo armazenamento compartilham sessão e mantêm contexto
independente. Web Locks coordena abas cooperantes, com fallback local
à aba. LocalStorage não oferece transação global. Feche ou recarregue
abas antigas antes de operar com os novos estados. Identidades
independentes podem representar necessidades semelhantes.
Reserva, designação, execução, cancelamento e pagamento ficam fora.

### Etapas 19.1–19.4

Designação e substituição equivalente pré-execução por autônomo,
empresa. A designação confirmada move o frete para
Pronto para iniciar, com declaração de disponibilidade e controle
conservador por data civil. O controle pode bloquear viagens
sequenciais no mesmo dia e deixar escapar trajetos entre datas.
Agenda e disponibilidade real ficam fora do escopo, assim como
execução, cancelamento e pagamento.

### Etapas 19.5–19.6

Consulta operacional do cliente e do motorista designado no vínculo
ativo, avaliação atual no prestador e avisos antes de encerramento de
vínculo e inativação de veículo. A disponibilidade permanece declarada.
Execução, cancelamento, comunicação proativa, agenda real e pagamento
continuam fora deste incremento.

### Etapa 19.7 — Ciclo demonstrativo pré-execução

A DEC-055 abrange a confirmação e substituição equivalente do par,
o controle conservador por data civil, os alertas derivados, os avisos
cadastrais e as consultas autorizadas. PRONTO_INICIO registra a
designação confirmada. A aptidão deverá ser revalidada antes da
futura execução. Compatibilidade é demonstrativa, sem certificação
legal. A disponibilidade é declarada, as distâncias são simuladas
e a acomodação física depende de confirmação. O controle pode bloquear
viagens sequenciais na mesma data e deixar passar sobreposições entre
datas. Ações de execução, agenda, reserva, cancelamento e pagamento
continuam fora das entregas da Etapa 19.

### Etapas 20.1–20.4

Início explícito na data civil contratada, conclusão declarada por
modalidade, cancelamento unilateral pré-início, interrupção e
encerramento sem conclusão. O gestor tem saída limitada de contingência.
O controle combina data contratada mais ocupação ativa e libera recursos
nos terminais. Distâncias, compatibilidade, disponibilidade e segurança
permanecem demonstrativas.

## Etapa 23 — Escopo acadêmico da DEC-059

Inclui revisão de identidade, termos e privacidade demonstrativos, retirada de quatro rotas provisórias, cenários fictícios, Central e documentação. O exercício funcional abrange Pessoas com autônomo e Encomendas com organização. A Central demonstra interfaces transitórias e persistidas com componentes compartilhados. As análises administrativas continuam restritas a autorizações e casos de contestação. A formalização de RF016 e RF017, backend, pagamentos, GPS real e garantias de produção permanecem fora do incremento.
