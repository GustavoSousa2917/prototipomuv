# Pendências

## Revisões documentais
- IN-001/002: ajustar conta e campos do cadastro; formalizar CPF e campos profissionais/comerciais necessários.
- IN-003: RF dedicado à criação/encerramento da solicitação (RF016 provisório); revisar lacuna RU007.
- IN-004/005/006: refletir tarifas, pesquisa de prestadores compatíveis e fluxo exclusivamente direcionado da DEC-038 no PDF original e nas referências mapeadas em RASTREABILIDADE.md. Manter o RF de tarifas sem ID definitivo.
- IN-007/008/009: nomenclatura Cliente/Passageiro, organização/gestor/cooperativa, restringir AMBOS a veículos.
- IN-010/011: separar ocorrência/interrupção, acordos e substituições; revisão da exceção do autônomo (fora do MVP).
- IN-012: RF de contestação (RF017 provisório), RU012, entidade e atividades.
- IN-013: formalizar avaliações; IN-014: notificações de autorizações e vínculos; IN-015: padronizar menus; IN-016: convites e credenciais; IN-017: unidade territorial definida pela DEC-043. Compatibilidade por origem, destino e trajetos permanece pendente.
- Atualizar modelo de classes e diagramas de atividades para refletir as decisões vigentes; manter IDs novos provisórios até revisão formal.

## Detalhamento necessário por módulo (não bloqueia a configuração)
- Campos obrigatórios adicionais de CNH, endereço comercial, termos de uso; detalhes de edição de conta.
- Catálogo final de categorias, critérios de compatibilidade de carga/volume, regiões e origem/destino, tarifas ausentes, estimativa de distância e precisão monetária.
- Definir critérios técnicos para identificar solicitações da mesma necessidade de frete, inclusive quando os dados forem reaproveitados ou alterados, e para impedir negociações simultâneas. A DEC-038 estabelece a regra de negócio.
- Janela temporal de disponibilidade: duração estimada, conflitos entre organizações e recursos, alteração aceita que invalida designações. Resolver sem adicionar estado de frete sem aprovação.
- Retirada de alteração de acordo pendente, permissões em vínculos encerrados, acesso do motorista substituído ao histórico, possibilidade de revogação de autorização.
- Política de devolução por motorista, critérios de visibilidade de ocorrências, comentários públicos e moderação de avaliações.
- Validar navegação exata, tokens de cor, tipografia, logotipo e componentes a partir das capturas; não assumir que estilos aproximados são oficiais.
- Verificar requisitos não funcionais: responsividade, acessibilidade, desempenho e limites do LocalStorage. Dados fictícios apenas; sem garantias reais de segurança.

## Pendências técnicas da Etapa 06.5

- Favicon resolvido na Etapa 23 com o símbolo do MUV referenciado no HTML.

## Pendências técnicas da Etapa 06.6

- O tratamento visual de acesso negado (403) do item A24 foi entregue
  em 09.4. A futura API continua responsável pelo controle real.

## Pendências da Etapa 07

- A T01 usa painéis gráficos com tokens e ícones porque os recursos
  locais não incluem fotografias adequadas. A inclusão de fotografias
  depende de recursos com origem e uso autorizados.

## Pendências após a Etapa 09

- Cadastros profissionais e organizacionais,
  autorizações, prontidão e proteção efetiva dos registros ficam nos
  módulos próprios e na futura API.
- As páginas de termos e privacidade continuam provisórias. O registro
  de aceite é demonstrativo e não comprova conformidade com a LGPD.
- A sessão usa eventos nativos entre abas. O contexto ativo é local à
  aba. A chave de sessão por ID distingue contas, mas não identifica
  logins sucessivos da mesma conta.
- LocalStorage não oferece atomicidade entre chaves. Sem Web Locks,
  a serialização das mutações de autenticação é restrita à aba.
- A caixa demonstrativa permite distinguir contas existentes. Um
  canal de recuperação real e segurança de produção ficam para a
  futura integração com backend.
- A conta canônica permite editar nome e telefone. CPF, e-mail,
  alteração autenticada de senha e exclusão de conta exigem definição
  posterior. A recuperação de senha continua disponível.
- Edições simultâneas dos mesmos campos seguem a última gravação.
  Sem Web Locks, a fila protege apenas operações da mesma aba.
  Sessões sucessivas de uma mesma conta continuam indistinguíveis.
## Pendências após 10.1–10.2

- A checagem de CNH é estrutural e EAR é autodeclarada. Verificação e
  upload de documentos, exclusão, inativação e efeitos de edição sobre
  autorização ficam para módulos futuros.
- Sem Web Locks, a serialização é local à aba. Registros inconsistentes
  precisam de correção explícita antes de novas gravações. A validação
  do cadastro profissional não substitui segurança de backend.
## Pendências após 10.3–10.4

- A declaração de responsabilidade é simulada. Convites, transferência,
  múltiplos responsáveis, inativação e exclusão ficam para análise futura.
- CNPJ e tipo organizacional permanecem imutáveis. Verificação externa,
  regiões, autorização e prontidão ficam fora deste incremento.
- A gravação conjunta vale para a chave organizacional. Sem Web Locks,
  a serialização é local à aba. Sessões sucessivas da mesma conta
  permanecem indistinguíveis e RNF003 continua pendente.
## Pendências após 10.5

- Persistência, controle de acesso e responsabilidade continuam
  demonstrativos. A gravação conjunta se restringe à chave
  organizacional. Permanecem as limitações de concorrência e
  identificação de sessões descritas acima.

## Futuro
Ver exclusões em ESCOPO.md. Não implementar sem aprovação de escopo.

## Pendências após 11.2

- Uma futura edição do catálogo precisa tratar códigos descontinuados antes da adoção para preservar a leitura da cobertura existente.

## Pendências da Etapa 11

- RF002 tem fluxo demonstrativo de cadastro, regiões e autorizações. A cobertura original permanece parcial, inclusive quanto às notificações.
- RF005 permanece pendente. IN-017 define o município como unidade territorial e mantém em aberto a compatibilidade por origem, destino e trajetos.
- RNF003 depende de autenticação, autorização e garantias de integridade no backend.
- IN-014 mantém pendentes as notificações internas de autorizações e vínculos. A DEC-044 recomenda uma notificação por decisão.
- Retirada, revogação, suspensão e recurso administrativo permanecem adiados.
- Os efeitos operacionais da expiração da CNH, a prontidão e a elegibilidade permanecem pendentes.
- LocalStorage não oferece transações entre chaves. O fallback sem Web Locks serializa apenas na própria aba. A sessão simulada é identificada apenas pelo `userId`.

## Pendências após 12.2

- RF003 tem perfil e identidade profissional. IN-016 permanece
  pendente quanto aos convites e vínculos. P12-06 a P12-17 seguem em
  discussão, incluindo verificações e encerramento.
- RF002 permanece parcial. RNF003, IN-014 e os critérios de
  compatibilidade territorial de IN-017 permanecem pendentes.
- O aplicativo novo detecta alterações no legado em telas
  profissionais por assinatura diagnóstica. Escritas de abas
  antigas não podem ser impedidas pelo aplicativo novo.

### Após 12.4

IN-016 passou a ter convite interno por e-mail exato para conta comum existente, sem expiração automática. Convites sem conta e códigos permanecem adiados. Senhas e credenciais continuam sob responsabilidade do titular. IN-014 permanece pendente para notificações gerais. P12-12, P12-13, P12-14 e P12-16 seguem sem aprovação. RF003 e RF002 continuam parciais; RNF003 e a compatibilidade territorial de IN-017 permanecem pendentes.

### Após 12.6

P12-12, P12-13, P12-14 e P12-16 foram aprovadas na DEC-047. IN-016 inclui convites internos e encerramento; convites sem conta e códigos permanecem adiados. IN-014 permanece pendente quanto a notificações gerais e IN-017 quanto à compatibilidade territorial. RF002 e RF003 permanecem parciais; RF005 e RNF003 seguem pendentes.

Ainda precisam ser definidos os efeitos de verificação e vigência na aptidão, prontidão e designação. Antes de integrar a operação de fretes, definir as condições para encerramento com motorista designado ou em execução, substituição e acesso ao histórico operacional.

### Pendências preservadas na validação integrada de 12.7

- IN-014 mantém notificações gerais pendentes. IN-016 registra convites internos para contas existentes; convites sem conta e códigos continuam adiados. A lista de convites permite inferir a existência de conta elegível.
- RNF003 depende de segurança e privacidade no backend. O protótipo persiste em LocalStorage, sem transações entre chaves. Sem Web Locks, a fila é restrita à aba. A sessão simulada usa `userId`. Versões antigas podem não entender a fonte ativa de habilitação ou a coleção com vínculos encerrados.
- IN-017 mantém a compatibilidade territorial de origem, destino e trajetos pendente.
- RN012, RF009 e US-011 dependem de critérios futuros de aptidão, disponibilidade e prontidão, da compatibilidade entre motorista, veículo e modalidade e das regras de designação e substituição.
- Antes da execução de fretes, definir regras de encerramento de vínculos com motorista designado ou em execução e o acesso posterior ao histórico operacional. RF002 e RF003 permanecem parciais.

### Pendências preservadas na Etapa 13.5

- Ampliar o catálogo veicular e definir fotos, documentos veiculares,
  verificação documental real, compartilhamento e transferência de veículos.
- Definir disponibilidade temporal, compatibilidade dimensional e
  compatibilidade entre motorista, veículo e modalidade. Combinação de
  capacidades e transporte simultâneo de passageiros e carga seguem pendentes.
- Definir prontidão operacional, designação e substituição de recursos,
  inativação de veículos durante fretes designados ou em execução e
  retratos dos recursos efetivamente utilizados.
- IN-005 mantém pendente a busca de prestadores compatíveis. IN-017 mantém
  pendente a compatibilidade territorial por origem, destino e trajetos.
  IN-009 mantém a revisão documental de AMBOS, com duas modalidades
  individuais no cadastro veicular. IN-014 mantém notificações gerais
  pendentes. IN-016 conserva as pendências de convites.
- RF004 cobre o gerenciamento cadastral demonstrativo. RF002 e RF003
  permanecem parciais. RF005 e RNF003 continuam pendentes.
- A frota usa LocalStorage. O protótipo tem segurança demonstrativa no
  frontend, sessão simulada por `userId` e compatibilidade limitada entre
  versões. A fila sem Web Locks se limita à aba atual. A gravação da
  frota reúne veículo e eventos na mesma chave. Transações entre chaves e
  garantias de segurança e integridade de produção dependem do backend.

### Após 14.1–14.4

- IN-004 permanece aberto para formalização documental de tarifas.
  Hora, diária, franquia, pedágios e demais componentes precisam de
  definição e aprovação.
- Definir quando o cliente escolhe a categoria, como apresentar
  múltiplas categorias, como selecionar a tarifa comercial e quando
  vence uma estimativa. Definir revalidação antes do envio, fixação do
  valor base e retratos comerciais.
- Preservar IN-005 e IN-017 para busca e compatibilidade territorial.
  Prontidão, disponibilidade, compatibilidade operacional, designação
  de tipo distinto, alteração de acordo, solicitações direcionadas,
  negociação, contratação, pagamentos e notificações seguem fora da
  entrega.
- Segurança definitiva, transações entre chaves e concorrência entre
  versões dependem da evolução para o backend. A validação integrada
  e o encerramento da Etapa 14 ficam para 14.5.

### Pendências preservadas na Etapa 14.5

- IN-004 segue aberto. Hora, diária, franquia de quilômetros e pedágios
  ilustrados no Figma, outros componentes e ampliação ou diferenciação
  do catálogo tarifário dependem de definição e aprovação.
- Preservar a escolha comercial de categoria pelo cliente conforme
  DEC-003.14. Definir o momento dessa escolha, a apresentação de múltiplas
  categorias compatíveis, a seleção da tarifa, a validade da estimativa,
  a reserva de preço, a revalidação antes do envio e os retratos comerciais.
- Prontidão, disponibilidade e compatibilidade de recursos, busca e
  compatibilidade territorial (IN-005 e IN-017) continuam pendentes.
  Solicitações direcionadas, negociação, contratação, designação,
  alterações de acordo, pagamentos e notificações também seguem pendentes.
- O protótipo usa LocalStorage sem transações entre chaves. O fallback
  sem Web Locks é restrito à aba, a sessão simulada usa `userId` e a
  compatibilidade entre versões é limitada. A segurança do frontend é
  demonstrativa. As garantias de produção dependem do backend.

### Após 15.1–15.4

Antes da busca, decidir o nível de compatibilidade motorista–veículo
exigido no protótipo. Avaliar eventual regra demonstrativa delimitada,
dados documentais adicionais e critérios legais oficiais. A decisão
deve tratar categoria da CNH, EAR, PBT, lotação documental, limitações
do catálogo, requisitos do serviço e avaliação de pares. Carga útil
e capacidade declarada têm finalidades próprias. A exigência para
elegibilidade comercial depende dessa decisão e das condições da
necessidade. Condições cadastrais atendidas não autorizam publicação
na busca.

Permanecem pendentes disponibilidade, compatibilidade territorial,
seleção comercial, designação e os fluxos de frete. A integração
entre múltiplas chaves segue sem transação global. O diagnóstico
demonstrativo depende da integridade das fontes locais. Segurança
e consistência de produção dependem do backend. O encerramento
cadastral demonstrativo na 15.5 preserva essas pendências.

Os módulos de origem continuam sujeitos a fallback restrito à aba sem
Web Locks, sessão simulada por `userId` e compatibilidade limitada entre
versões. O diagnóstico permanece derivado das fontes atuais e sem
persistência. A condição cadastral positiva não oferece comprovação
documental nem verificação legal de motorista e veículo. A próxima
atividade será o diagnóstico direcionado da compatibilidade, incluindo
classificação e composição documental, PBT, lotação, categoria da CNH,
EAR, requisitos do serviço, avaliação conjunta e relação com
elegibilidade comercial.

### Após 16.0.1–16.0.4

A política geral de pares está delimitada pela DEC-051. Permanecem
fora da cobertura comprovação documental, propulsão da faixa
excepcional B/AB, composições e serviços especiais. A busca deverá
considerar necessidade, modalidade, categoria escolhida, capacidades,
território, tarifa, disponibilidade e revalidação. Preservar a escolha
do cliente da DEC-003.14 e a comparação antes do envio e solicitação
direcionada da DEC-038. Designação deverá reavaliar o par selecionado
e as condições do frete contratado, conflitos, substituição e acordos.

### Após a validação 16.0.5

A política `MUV-DEC-051-v1` usa atributos declarados e não comprova
documentos, regularidade oficial da habilitação ou aptidão legal.
Categorias E e AE, composições e configurações especiais permanecem
fora da cobertura inicial. A exceção potencial de propulsão de B/AB
fica não avaliável na faixa prevista pela DEC-051. Elegibilidade
específica, disponibilidade e designação continuam pendentes.

LocalStorage continua sem transação global entre coleções. Preservam-se
o fallback por aba sem Web Locks, a sessão simulada por `userId` e a
segurança demonstrativa. Versões anteriores rejeitam a estrutura
veicular estendida. Encerre ou recarregue abas antigas antes de editar.

O diagnóstico da busca e seleção deve preparar a futura DEC-052.
Permanecem em aberto dados da necessidade, origem e destino,
compatibilidade territorial, distância, capacidade específica,
categorias sugeridas, disponibilidade, estimativas, comparação,
revalidação e projeção comercial com privacidade.

### Após 16.1–16.3

RF005 e IN-005 seguem parciais até a comparação, escolha e revisão de
16.4–16.5. IN-017 tem cobertura demonstrativa das extremidades,
sem municípios intermediários. `/cliente/prestadores` segue com
finalidade futura. Os percursos abrangem apenas pontos fictícios no
catálogo local. Endereços de coleta e entrega, eventual
autocontratação, revalidação para envio e envio pertencem à Etapa 17.
Disponibilidade, agenda, acomodação física e designação seguem
pendentes. IN-004 e IN-009 conservam sua cobertura vigente.

### Após 16.4–16.5

A busca, comparação, seleção e revisão demonstrativas estão disponíveis.
RF005 e IN-005 aguardam encerramento da validação integrada em 16.6.
As guardas de motorista vinculado e contexto demonstrativo e a inspeção
visual representativa já tiveram cobertura atual em 16.4–16.5.
IN-017 segue parcial, IN-004 segue aberto e IN-009 mantém sua cobertura.
Disponibilidade, acomodação, designação e segurança de produção seguem
fora do recorte. A decisão sobre autocontratação e os endereços
operacionais permanecem pendentes antes do envio na Etapa 17.


### Após o encerramento da Etapa 16

RF005 e IN-005 têm cobertura da busca demonstrativa conforme a DEC-052.
IN-017 permanece parcial. IN-004 segue aberto e IN-009 preserva suas
decisões vigentes. Disponibilidade, aceitação pelo prestador, reserva,
designação, envio e segurança de produção seguem fora da cobertura.

Próxima atividade prevista: diagnóstico da Etapa 17, Solicitações
direcionadas. Antes da implementação, decidir regra de autocontratação,
identificação da necessidade para evitar negociações concorrentes,
complementação dos pontos operacionais e contrato de envio. Avaliar
revalidação final, referência histórica da necessidade e estimativa,
persistência da solicitação, estados iniciais e transições autorizadas.
Definir consulta pelo cliente, recebimento exclusivo pelo destinatário,
privacidade operacional, concorrência e falhas de gravação.

### Após 17.1–17.3

P17-10 tem recuperação mínima pelo cliente. Listas, detalhes,
consulta do destinatário e sincronização das consultas ficam em
17.4–17.5, com validação integrada em 17.6. Resposta, encerramento
voluntário, recusa, tentativa posterior e contratação ficam
para a Etapa 18. IN-003 e RF016 provisório seguem em aberto.
IN-004 aberto, IN-014 pendente e IN-017 parcial.

### Após 17.4–17.5

P17-10 e P17-11 têm cobertura de consulta e histórico em ambas as
pontas no recorte demonstrativo. A validação integrada permanece em
17.6. A alteração tarifária integral pela interface do prestador,
seguida por envio em outra aba, permanece prevista para 17.6.
RF016 segue provisório em IN-003. IN-004 permanece aberto, IN-014
pendente e IN-017 parcial. A resposta comercial fica para a Etapa 18.

### Após a validação integrada 17.6

A próxima atividade é **Diagnóstico da Etapa 18 — Negociação e contratação**.
O diagnóstico deverá tratar da concordância, contraproposta justificada
e recusa do prestador, da confirmação ou recusa do cliente, do encerramento
voluntário e da liberação para nova tentativa. Deve examinar estados e
transições, alterações posteriores ao envio, revalidação e autorização
das ações, privacidade, retratos históricos da resposta, valor contratado
e criação única do frete na confirmação, com idempotência e concorrência.
Esses pontos permanecem em aberto para o diagnóstico.

### Após 18.1–18.3

Implementar as ações do cliente, a nova tentativa explícita encadeada,
a criação e consulta básicas do frete e a validação integrada nos
incrementos posteriores da Etapa 18. Abas com código legado devem
ser fechadas ou recarregadas antes da publicação de v2. IN-014
permanece pendente e IN-017 parcial.

### Após 18.4–18.6

Reservar 18.7 para validação integrada. A gestão operacional do
frete, a designação e a execução continuam posteriores. Compatibilidade
de abas antigas requer recarga antes de operar com os novos estados.

### Após a validação integrada 18.7

A próxima atividade é **Diagnóstico da Etapa 19 — Gestão operacional dos fretes**.
Avaliar designação de motorista e veículo, particularidades do
autônomo, escolha de recursos por empresa e cooperativa, revalidação
de capacidade e compatibilidade, disponibilidade, conflitos de agenda,
substituição, estados operacionais, autorizações do motorista vinculado,
histórico de designações e divisão futura de cancelamento e execução.
O diagnóstico deverá considerar DEC-022, DEC-025, DEC-050, DEC-051,
RN012, RU011, RF009 e US-011. Essas definições permanecem em aberto.

### Após 19.1–19.4

Alertas completos, avisos de impacto cadastral e projeções específicas
para o cliente e o motorista vinculado continuam em 19.5–19.6.
O fechamento integrado será em 19.7. Início, execução, cancelamento,
agenda real e pagamento permanecem posteriores.

### Após 19.5–19.6

Alerta derivado e visualização de substituições estão disponíveis.
IN-014 continua pendente para comunicação proativa. Bloqueio efetivo
de início depende da futura ação de iniciar. O encerramento integrado
da Etapa 19 permanece para 19.7.

### Após a validação de 19.7

RF009 continua parcial quanto ao bloqueio efetivo do início.
IN-014 segue pendente para comunicação proativa de substituições.
A próxima atividade é o diagnóstico da Etapa 20, voltado à execução
e ao ciclo operacional posterior dos fretes. O diagnóstico deverá
considerar início autorizado, revalidação do par vigente, participantes
autorizados, registro de início efetivo, acompanhamento, interrupção,
retomada, conclusão, cancelamento, encerramento sem conclusão,
substituição durante a execução, liberação dos recursos, histórico
operacional e mudanças cadastrais durante a execução. A divisão exata
do escopo depende do diagnóstico e de aprovação.

### Após 20.1–20.4

Retomada, ocorrências, substituição em interrupção e acompanhamento
ampliado permanecem para 20.5–20.7. A validação integrada da Etapa 20
segue posterior. IN-014 permanece pendente para comunicação proativa.
Casos sem titular ou responsável autenticável aguardam governança.

### Após 20.5–20.8

A Etapa 20 está encerrada no escopo demonstrativo da DEC-056. Permanecem
pendentes alteração de acordo, contestação, pagamentos, rastreamento
real, comunicação proativa (IN-014) e governança quando inexiste titular
ou responsável autenticável. Compatibilidade e disponibilidade são
demonstrativas. O controle por data e ocupação ativa não constitui
agenda ou reserva. Web Locks coordenam abas cooperantes, com fallback
restrito à aba e sem transação global. Abas antigas devem ser recarregadas.

### Após a Etapa 21

Alteração de acordo, contestação, avaliação e achados e perdidos têm
cobertura demonstrativa conforme DEC-057. IN-012 e IN-013 conservam
a atualização das referências originais. RF017 permanece provisório.
IN-014, notificações, histórico consolidado e integração de painéis
seguem para a Etapa 22. Fotos locais estão sujeitas à quota do
navegador. Web Locks coordenam abas cooperantes, com fallback por aba.
Permanecem as pendências de segurança e infraestrutura de produção.

### Após a Etapa 22

IN-014 tem cobertura demonstrativa para notificações de autorizações e
vínculos. Entrega externa e segurança de produção permanecem fora do
escopo. Abas cooperantes usam Web Locks. Sem esse recurso, cada aba
serializa suas próprias leituras gravadas.

Rotas provisórias para decisão no encerramento: `/termos-de-uso`,
`/privacidade`, `/admin/usuarios`, `/admin/prestadores`, `/admin/motoristas`
e `/admin/fretes`. As consultas administrativas adicionais exigem
escopo de acesso aprovado. O histórico independente de fretes do
motorista anteriormente designado continua sem autorização. RF016 e
RF017 permanecem provisórios. A revisão visual geral, os dados
demonstrativos e a validação final ficam para a Etapa 23.

### Após a implementação da DEC-059

Termos, privacidade, favicon, remoção das rotas provisórias e catálogo foram tratados na Etapa 23. IN-014 possui cobertura demonstrativa para leitura e encaminhamento interno. A atualização dos artefatos originais e a formalização de RF016 e RF017 permanecem pendentes. O diagnóstico transversal está em [ACESSIBILIDADE.md](ACESSIBILIDADE.md). A apresentação de informações de acessibilidade dos veículos e as novas preferências dependem de decisão específica.

### Etapa 24

As preferências de texto, contraste e movimento têm persistência por
navegador. Permanecem pendentes a auditoria com leitores de tela externos,
a validação integral de contraste e semântica, os avisos sonoros e as
informações de acessibilidade dos veículos. O diagnóstico registra o
alcance das verificações disponíveis.

### Após a integração do Design System

A Etapa 24.8 verificou a composição das 151 prévias, as duas jornadas
contínuas de frete, os cadastros de empresa e cooperativa e a edição
de veículo e tarifa. A [matriz da auditoria](evidencias/design-system/etapa-24-8/MATRIZ.csv)
identifica 88 entradas com teste pendente, incluindo ações alternativas.
Também estão pendentes medições de contraste por variante e ensaios em
dispositivos físicos, outros navegadores e leitores de tela externos.
Esses itens são lacunas de verificação aceitas para a entrega acadêmica.
A revisão da consolidação não identificou defeito crítico comprovado no
diff inspecionado. Backend, GPS e pagamentos seguem fora deste incremento.
A publicação da branch é manual e o merge na `main` depende de autorização
específica. A Etapa 25 está suspensa.

## Revisão formal após DEC-061

Revisar com o responsável as menções a cooperativa, o conjunto de perfis
e o fluxo do cadastro no PDF, nos requisitos, nas histórias de usuário,
nos diagramas e no Figma. As referências originais continuam preservadas.
Definir separadamente qualquer destinação definitiva, consulta histórica
ou migração dos registros retirados. A adequação atual mantém os dados
locais na origem e os exclui das operações vigentes.

## Aplicação dos templates aprovados de acesso, cadastro e conta

A aprovação visual dos 12 grupos do catálogo e do termo Perfil na
interface está registrada na DEC-062 e no Design System. A aplicação
da referência consolidada às páginas funcionais permanece suspensa.
Retomar somente mediante autorização, preservando a DEC-061 e o
conceito técnico de contexto de atuação.
