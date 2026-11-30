# Fluxos e regras centrais

## Conta e autorização
**Cadastro básico (08.1–08.2).** Informar nome, CPF, telefone,
e-mail, senha e confirmação → validar → selecionar um dos quatro perfis
públicos iniciais → aceitar termos de uso e privacidade → criar a conta →
confirmar cadastro e oferecer acesso à página de login. Os links legais
do formulário abrem em outra aba. CPF é verificado estrutural e
matematicamente. O aceite indica a manifestação no protótipo.

**Login e sessão (08.3).** Informar e-mail e senha → verificar a
credencial → gravar a sessão → encaminhar ao destino definido pela DEC-061. O painel Cliente está em `/cliente`. Recarregar restaura a identidade se o
usuário ainda existir. Sair pelo menu da conta remove a sessão e
retorna a `/login`, com o cadastro preservado. Os ambientes protegidos encaminham visitantes ao login. O retorno
usa apenas um destino interno conhecido e passa novamente pela guarda.

**Contexto de atuação (09.1–09.2).** Contas comuns recebem
automaticamente o contexto cliente, inclusive as cadastradas antes
da Etapa 09. Contas com atribuição administrativa exclusiva iniciam
em `/admin`. A recarga restaura uma seleção válida da mesma conta na
mesma aba e, em caso contrário, utiliza um contexto permitido. Login,
logout e invalidação de sessão são refletidos nas demais abas. A
interface de troca é explícita e local à aba. Quando o destino exige
outro contexto disponível, a guarda oferece seleção. Quando falta
acesso, exibe 403 e preserva a URL. A rota `/prestador` reúne as
atuações profissionais da conta comum, com orientação para cadastro
futuro quando não existem atribuições.

**Minha conta (09.5).** A partir dos cabeçalhos autenticados ou de
`/conta`, a pessoa consulta os próprios dados e contextos. Visitantes
passam pelo login com retorno à página. Em **Editar dados**, nome e
telefone podem ser atualizados. Cancelar descarta o rascunho. Uma
gravação bem-sucedida volta à consulta com confirmação e atualiza o
nome e as iniciais sem novo login. A alternância usa a seleção explícita
já existente. CPF e e-mail são somente leitura.

**Navegação entre site e ambientes (09.6).** O cabeçalho público
apresenta os destinos de conta após resolver a sessão. **Acessar meu
ambiente** leva ao contexto ativo da aba. **Solicitar frete** envia
a conta comum à guarda de `/cliente`. **Oferecer serviços** leva a
`/prestador`, também acessível pelo cabeçalho cliente, onde a conta
escolhe uma atuação disponível ou recebe orientação. Uma conta
administrativa exclusiva vê atalhos para seu ambiente e sua conta.

**Fluxo posterior.** A intenção de oferecer serviços ou atuar como
motorista vinculado abre caminho para processos próprios. Autônomos e
organizações informam regiões e modalidade para análise administrativa.
Pendentes ou rejeitados podem preparar recursos e tarifas, e a oferta
depende de autorização. Rejeição justificada permite nova análise com
histórico preservado.

**Recuperação (08.4).** Em `/recuperar-senha`, informar o e-mail
cadastrado. A mensagem principal é genérica. Quando há conta, a caixa
demonstrativa exibe um link para `/redefinir-senha`, sem envio real.
O link dura 15 minutos e um novo pedido invalida os anteriores daquela
conta. A redefinição valida o link e as duas senhas, consome o token,
encerra a sessão da conta se houver e grava a nova credencial. O
sucesso oferece retorno ao login. Um link inválido ou consumido exige
nova solicitação.

## Recursos
Veículos ativos, capacidades reais, categoria, modalidade e disponibilidade; preservar histórico por inativação. Motorista compartilhado → convite simulado → aceite → vínculo ativo → verificação independente da organização. Designação requer recursos compatíveis e disponíveis, motorista apto e veículo pertencente ao prestador. Verificar conflitos básicos; duração e critério de sobreposição ainda precisam de definição.

## Solicitação direcionada

Dados e modalidade → categoria compatível → pesquisa de prestadores autorizados e compatíveis com a modalidade, a região e as condições → seleção de um único prestador → cálculo do valor base com as tarifas desse prestador → envio direcionado.

O valor base é o maior entre a tarifa mínima e a distância estimada multiplicada pela tarifa por quilômetro. A distância é simulada e a estimativa original é preservada. O prestador escolhido pode concordar com o valor base, apresentar contraproposta justificada ou recusar. Quando houver concordância ou contraproposta, o cliente confirma ou recusa a contratação. O aceite cria exatamente um frete. A contraproposta cabe ao prestador.

A recusa de qualquer parte encerra a solicitação correspondente. O cliente pode reaproveitar os dados para criar outra solicitação, selecionando outro prestador e preservando o histórico original. O cliente também pode encerrar uma solicitação antes da contratação. A DEC-038 veda publicação aberta, negociações simultâneas para a mesma necessidade e encaminhamento automático.

Empresas designam motorista e veículo depois da contratação. Solicitações direcionadas que aguardam resposta continuam disponíveis ao prestador escolhido.

## Frete contratado
| Estado | Ação | Próximo estado |
|---|---|---|
| AGUARDANDO_DESIGNACAO | Prestador designa recursos | PRONTO_INICIO |
| AGUARDANDO_DESIGNACAO / PRONTO_INICIO | Cliente ou prestador cancela com justificativa | CANCELADO |
| PRONTO_INICIO | Motorista inicia após validações | EM_EXECUCAO |
| EM_EXECUCAO | Motorista interrompe com justificativa | INTERROMPIDO |
| INTERROMPIDO | Motorista retoma após revalidação | EM_EXECUCAO |
| INTERROMPIDO | Motorista encerra com justificativa | ENCERRADO_SEM_CONCLUSAO |
| EM_EXECUCAO | Motorista registra conclusão | CONCLUIDO |

Ocorrência em execução/interrompido não muda estado; gestor pode registrar na própria organização. Autônomo é motorista responsável; sem substituição do profissional no MVP. Substituições equivalentes: registrar e notificar. Durante execução, interromper antes de substituições e alterações. Alterações de acordo: uma pendente, justificativa, cliente aceita/recusa; bloquear início/retomada enquanto pendente; preservar condições originais; modalidade e partes não mudam. Revalidar designações quando condições mudarem. Cancelamento apenas pré-início. Liberar recursos nos estados terminais. Encomendas: identificação nominal de quem recebeu e data/hora; documento opcional, sem prova fotográfica ou assinatura obrigatória. Não exigir confirmação da conclusão pelo cliente.

## Pós-serviço
Contestações: uma por frete concluído, cliente abre, prestador responde uma vez, cliente/admin encerra (admin justifica), frete permanece concluído. Sem prazo automático. Avaliação opcional de 1 a 5, uma por frete concluído, comentário opcional, independente da contestação. Achados e perdidos: registro com foto, data e veículo, frete opcional, estados EM_GUARDA e DEVOLVIDO, consulta restrita. Notificações internas por evento e destinatário; links sujeitos a permissões, leitura individual/coletiva. Histórico de atividades separado da linha do tempo operacional, sem edição via interface.

## Rotas propostas (não implementadas)
Público: /, /login, /cadastro, /recuperar-senha, /redefinir-senha. Compartilhadas: /conta, /notificacoes.
Cliente: /cliente/solicitar-frete, /cliente/prestadores/:id (e listagem), /cliente/solicitacoes/:id (e listagem), /cliente/solicitacoes/:id/propostas, /cliente/fretes/:id (e listagem), /cliente/historico.
Prestador: /prestador, /prestador/solicitacoes/:id, /prestador/propostas, /prestador/fretes/:id, /prestador/veiculos/:id, /prestador/motoristas/:id (gestor), /prestador/perfil, /prestador/{autonomo,empresa}/tarifas, /prestador/autorizacoes, /prestador/achados-perdidos, /prestador/contestacoes, /prestador/historico; respectivas listagens.
Motorista: /motorista, /motorista/fretes/:id (e listagem), /motorista/achados-perdidos, /motorista/historico, vínculos em conta.
Admin: /admin, /admin/prestadores, /admin/autorizacoes/:id e /admin/contestacoes/:id, respectivas listagens.

## Cadastro autônomo (10.1–10.2)

A primeira autenticação de quem escolheu Prestador autônomo abre `/prestador/autonomo/cadastro`. Uma conta comum também pode chegar ao formulário pela área do prestador. Os dados pessoais vêm da conta.
Após validação e gravação, o seletor oferece o contexto autônomo,
mantendo o contexto ativo. A conta pode continuar no ambiente atual
ou selecionar explicitamente o ambiente de preparação.

A consulta e edição ficam em `/prestador/autonomo/perfil`, atrás
da guarda de contexto. Contas demonstrativas sem cadastro recebem
estado informativo. A edição preserva ID, titular e data de criação.
O cadastro registra intenção e disponibiliza acesso para preparação,
enquanto autorização, prontidão, elegibilidade e recebimento de
solicitações seguem pendentes.

## Cadastro de empresa

A primeira autenticação de quem escolheu Empresa abre `/prestador/empresa/cadastro`. O formulário também está disponível na área do prestador. A criação grava a organização e
a declaração de responsabilidade juntas. Um CNPJ em uso gera erro
sem expor dados do responsável. A confirmação oferece seleção
explícita do novo contexto ou permanência no contexto atual.

`/prestador/empresa/perfil` usa
a organização ativa e permitem edição cadastral pelo responsável.
A conta seleciona outra organização pelo seletor. Um contexto
demonstrativo sem registro oferece orientação. Dados e nomes
atualizados são revalidados nas outras abas.

## Configurar regiões de atendimento

Selecionar contexto profissional → abrir o perfil operacional →
Gerenciar regiões de atendimento → escolher modalidade → selecionar
UF e município → adicionar. A remoção pede confirmação e pode deixar
a cobertura vazia. A rota usa o sufixo `/perfil/regioes` nos ambientes
de prestador autônomo e empresa.

Ao retirar uma modalidade das intenções do cadastro, a cobertura
daquela modalidade continua disponível para consulta como regiões
preservadas. Restaurar a intenção reabilita inclusão e remoção. Este
fluxo é de preparação e independe da futura solicitação de autorização.

## Solicitar e decidir autorização por modalidade

Prestador com contexto válido → Autorizações → escolher a modalidade
no cartão correspondente → conferir intenção, cobertura e, para
autônomos, CNH vigente → solicitar. Uma modalidade pendente mantém
os dados enviados para consulta no histórico. A intenção da
modalidade pendente permanece exigida ao editar o cadastro.

Administração → Autorizações → filtrar tentativas → abrir detalhe →
comparar os dados submetidos e atuais. A aprovação requer confirmação,
requisitos vigentes e ciência das diferenças observadas, quando
pertinente. Se a projeção atual mudar antes de gravar, revisar a
nova versão. Para rejeitar, informar e confirmar a justificativa.

O prestador acompanha cada decisão e seu histórico no próprio contexto.
Após rejeição, pode atualizar dados e enviar nova tentativa, sujeita
aos mesmos pré-requisitos. Depois de aprovada, a decisão continua
consultável mesmo que a modalidade saia da intenção, a cobertura
fique vazia ou a CNH expire.

## Perfil profissional antes do vínculo

Em Minha conta, uma conta comum abre `/conta/motorista` para
cadastrar, consultar ou atualizar a habilitação. Os dados pessoais
são consultados na conta. Um autônomo existente já encontra sua
habilitação no perfil. Ao iniciar atuação autônoma com perfil
existente, informe as modalidades e atualize a CNH se estiver
vencida. A conclusão disponibiliza o contexto autônomo para
seleção explícita. Criar somente o perfil mantém os contextos
existentes. Se o formulário estiver desatualizado, revise os
dados atuais antes de editar novamente.

## Convites e vínculos

No contexto de empresa, abra Motoristas e informe o e-mail exato da conta convidada. A lista reúne pendentes e históricos. Um pendente pode ser cancelado com confirmação. Após recusa ou cancelamento, outro convite pode ser enviado se o par estiver livre.

Em Minha conta, abra o perfil profissional e selecione Convites recebidos. A recusa admite conta sem perfil. Para aceitar, cadastre primeiro a habilitação, se necessário. Um perfil estruturalmente válido com CNH vencida ainda pode aceitar. O aceite cria vínculo, mantém a seleção corrente e disponibiliza novo contexto em Minha conta. O contexto selecionado identifica a organização em Motorista → Vínculos.

### Verificação e encerramento

A organização abre o vínculo em Motoristas, consulta habilitação e histórico e confirma a aprovação ou registra rejeição fundamentada. Nova análise usa os dados correntes; o vencimento bloqueia nova aprovação. O motorista consulta e pode encerrar pelo contexto vinculado ou pelo histórico em Perfil profissional → Meus vínculos.

O encerramento exige justificativa e retira o contexto vinculado, mantendo a sessão e o histórico de ambas as partes. Na organização, os dados disponíveis passam a ser os registros históricos. Novo convite inicia outro vínculo após aceite, com verificação pendente.

### Gerenciamento de veículos

No contexto do prestador, abra Veículos para listar, filtrar e cadastrar. Informe as modalidades e suas capacidades; passageiros excluem o condutor. A declaração pode divergir da intenção do prestador. Desmarcar modalidade preserva o bloco anterior para eventual restauração. A edição de placa exige confirmação; inativação e reativação preservam placa atual, dados e histórico. A situação ativa é cadastral.

### Gerenciamento de tarifas

No contexto do prestador, abra Tarifas para cadastrar, filtrar,
consultar e editar. Selecione modalidade e categoria uma vez no
cadastro e informe o mínimo e o preço por km. Inativação e reativação
exigem confirmação e preservam a combinação. O detalhe registra
autoria, valores e transições. As indicações de intenção e frota são
complementares. No detalhe de uma tarifa ativa, informe distância
em quilômetros e simule o valor base. O cálculo fica na interface
e independe do fluxo de solicitação direcionada.

### Diagnóstico cadastral de prontidão

Selecione o contexto de titular ou responsável e abra Prontidão.
Consulte autorização e condição cadastral por modalidade. Cada
categoria mostra a correspondência entre veículo e tarifa e o
resultado completo, com motivos conhecidos e informação indisponível.
Os links levam aos módulos de origem. A avaliação é atualizada pelos
eventos pertinentes, pelo horário local e pela ação de atualização.
A preparação cadastral preserva as decisões e os registros de origem.

### Complementação técnica e compatibilidade demonstrativa

Em Veículos, o titular ou responsável pode informar PBT em kg,
lotação incluindo o condutor, destinação e configuração, juntos ou
individualmente. Os dados são declarados e a gravação conserva o
histórico. Em Prontidão, a compatibilidade por categoria é apresentada
junto às condições cadastrais, com motivos e links para os cadastros.
Somente um par suficiente no mesmo grupo de modalidade e categoria
permite a conclusão conjunta, sujeito às condições cadastrais.

### Pesquisa demonstrativa em 16.1–16.3

No contexto Cliente, abra Solicitar frete, informe a modalidade,
escolha UF, município e ponto fictício em cada extremidade e preencha
a necessidade. O percurso fornece a distância simulada. A pesquisa
exibe um resumo de candidatos confirmados por categoria e estimativa.
Percurso ausente, pesquisa incompleta e ausência conclusiva são estados
distintos. Alterar o formulário descarta o resumo. O fluxo atual
termina no resumo da pesquisa.

### Comparação e revisão em 16.4–16.5

Após a pesquisa, escolha uma categoria comparável e depois um único
prestador. A ação Revisar seleção revalida a escolha e exibe o resumo
completo. Pode-se voltar à comparação ou editar a necessidade. Alterar
um campo invalida os resultados anteriores. Alterações de distância ou
preço exigem confirmação com nova revalidação. Perda conclusiva invalida
a seleção e incerteza suspende a conclusão.

### Preparar e enviar

A revisão permite preparar o envio, informar referências e
instruções fictícias e enviar explicitamente. Mudança de preço ou
distância suspende a publicação. O aceite habilita nova ação de
envio. A confirmação apresenta a solicitação persistida ao cliente,
com estado Aguardando resposta do prestador.

### Consultar solicitações enviadas e recebidas

A confirmação oferece Ver solicitação, Minhas solicitações e Iniciar
nova necessidade. O cliente consulta sua lista em `/cliente/solicitacoes`.
Cada contexto de prestador consulta `/prestador/{autonomo,empresa}/solicitacoes`.
Todos os detalhes usam o sufixo `/:solicitacaoId`. Links diretos podem
retornar após login, com troca de contexto sempre sujeita à ação explícita.
O destinatário consulta histórico mesmo após perder elegibilidade operacional,
desde que ainda possa representar o destinatário exato.

### Resposta comercial do destinatário

O detalhe da solicitação pendente oferece Concordar, Apresentar
contraproposta e Recusar. Concordância ou contraproposta válida
leva a Aguardando decisão do cliente. A recusa leva a Recusada
pelo prestador e conserva o histórico. O resultado aparece nas
listas e detalhes autorizados. A decisão do cliente ainda não está
disponível neste incremento.

### Decisão do cliente e frete contratado em 18.4–18.6

O cliente confirma explicitamente o valor da resposta, recusa as
condições ou encerra a solicitação ativa. Só a confirmação revalida
a elegibilidade operacional demonstrativa, sem consultar tarifa vigente.
Uma recusa exige outro prestador na tentativa seguinte. Um
encerramento voluntário permite o mesmo ou outro. A nova tentativa
preserva a necessidade, aceita edição dos dados e passa pela pesquisa
e pelo envio explícito. A confirmação cria o frete na mesma escrita,
em Aguardando designação. Consultas autorizadas vinculam solicitação
e frete nas duas pontas.

### Designação operacional

Em Aguardando designação, o prestador escolhe os recursos, avalia
o par e declara disponibilidade para a data contratada. A confirmação
revalida o par e os conflitos e publica Pronto para iniciar. A
substituição em Pronto para iniciar registra a justificativa e o novo
par com nova declaração, preservando o retrato anterior. O valor,
a resposta e as condições contratadas permanecem intactos.

### Revisão operacional e alterações cadastrais

Mudanças cadastrais atualizam a avaliação atual, preservando a
designação, o conflito, o estado e o histórico. O prestador consulta
as condições e pode regularizar o cadastro ou substituir o par pela
ação existente. Cliente e motorista recebem alertas proporcionais ao
escopo. Na substituição, o acesso do motorista acompanha a designação
vigente. No encerramento, o acesso pelo vínculo cessa.

### Fluxo entregue em 20.1–20.4

O executor inicia após avaliação atual do par e da ocupação. Pode
concluir durante a execução ou registrar interrupção com justificativa.
O encerramento sem conclusão exige uma interrupção aberta. O gestor
registra interrupção ou encerramento em contingência com autoria
própria. Antes de qualquer início, cliente ou prestador pode cancelar.
O resultado operacional não retira o estado comercial Contratada.

## Roteiro de apresentação da Etapa 23

- **Pessoas.** Em Cliente, pesquise Pessoas entre os pontos fictícios de Fortaleza. Use a data civil do ensaio, selecione um autônomo e envie a solicitação. No contexto Autônomo, registre contraproposta. No Cliente, confirme o valor. Volte ao autônomo, designe recursos aptos, inicie e conclua. Em Cliente, avalie a prestação.
- **Encomendas.** Pesquise Encomendas na mesma área e selecione empresa autorizada. Confirme a proposta e designe motorista vinculado e veículo. Proponha alteração de acordo no contexto gestor e aceite como cliente. Na atuação do motorista, inicie, registre ocorrência, interrompa e aguarde a substituição pela gestão. No vínculo vigente retome e conclua informando recebedor, data e hora. Abra contestação como cliente e confira como administrador.
- **Preparação.** Use o catálogo para demonstrar diretamente os estados de frete e pós-serviço. Para executar todos os passos com um novo frete, escolha Preparar cadastros para novas jornadas em um perfil separado. Na jornada de Encomendas, cadastre um segundo veículo apto antes de exercitar a substituição. O acervo persistente inclui fretes em execução e interrompidos que podem ocupar o par. As verificações integradas usaram um contexto limpo e relógio controlado.

## Continuidade do cadastro (DEC-061)

Dados pessoais → perfil inicial e aceite legal → confirmação → login.
Cliente segue para `/cliente`, Prestador autônomo para
`/prestador/autonomo/cadastro`, Empresa para `/prestador/empresa/cadastro`
e Motorista vinculado para `/conta/motorista`. A orientação ocorre no
primeiro login e pode ser retomada por Minha conta ou Área do prestador.
Contas anteriores com a finalidade de oferecer serviços e ainda sem
atuação de prestador podem escolher Prestador autônomo ou Empresa em
`/prestador`. Convites, vínculos, autorizações e troca de atuação seguem
suas próprias validações e confirmações.
