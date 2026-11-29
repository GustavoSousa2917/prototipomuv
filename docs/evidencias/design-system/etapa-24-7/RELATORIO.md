# MUV · Etapa 24.7 · Integração do Design System

**29 de novembro de 2026 · Branch `work/etapa-24-7-design-system` · Base `98b4aae`**

A DEC-060 registra a aprovação do Design System das Etapas 24.5 e 24.6 pelo responsável. A integração usa os tokens, a fonte Inter e o verde primário #1D695B existentes. O código novo de apresentação foi separado das amostras e usa os dados fornecidos pelas interfaces reais. Serviços, repositórios, rotas e contratos de armazenamento desta etapa foram preservados.

## Implementação

| Grupo | Entrega |
| --- | --- |
| A · Componentes | `CardHeading` com ícone ou identidade, metadado e selo textual. `CardContent` compartilha ficha, percurso, valor, indicador e avaliação entre amostras e módulos. Os selos comerciais e operacionais usam os rótulos vigentes e cores semânticas. `VehicleCategoryIllustration`, `TextLink`, `Tabs` e `PreviousNext` têm implementação reutilizável. Botões, campos, controles, alertas, modais, confirmações, etapas, tabela, timeline, estado vazio, carregamento, cabeçalho e avatar reaproveitam as implementações existentes onde aplicáveis. |
| B · Cards | Resumo, prestador, categoria, solicitação e frete receberam a nova apresentação na jornada. Indicadores, conta, tarifas, veículos, autorização, motorista, notificações, avaliações e objetos encontrados usam componentes compartilhados. Convites, vínculos, contestações administrativas e histórico já usavam o cabeçalho compartilhado e herdam a atualização. |
| C · Páginas | A autenticação reaproveita o cabeçalho no login e na recuperação. TextLink atende às políticas e notificações. A conta e a troca de atuação usam cabeçalhos e seleção em cards. Os painéis de cliente, prestadores, motorista e administração usam indicadores baseados nos registros dos respectivos contextos. O motorista recebe o percurso na lista designada sem valor comercial adicional. |
| D · Central | O quadro informa à Central a rota atual, com validação da origem, janela e entrada. A Central atualiza o título visível e o nome acessível do quadro e conserva a indicação de origem da prévia. O modo mobile limita a largura a 390 px, ajustando-se à janela. As 151 entradas e os endereços da Central, das contas e do catálogo permanecem disponíveis. |

## Decisões ao aplicar os padrões

- As quatro categorias funcionais foram preservadas. Van e Caminhão usam as ilustrações locais com legenda. Automóvel e Furgão usam descrição e ícone. A comparação continua mostrando disponibilidade não verificada e os candidatos continuam sem designação prévia.
- A tarifa apresenta valor por quilômetro e valor mínimo do frete com rótulos distintos. A comparação usa o valor base estimado fornecido pela busca. A ficha contratada rotula como vigente o campo derivado dos acordos. O valor original contratado segue na entrada de contratação do histórico. O cálculo da DEC-049, as projeções de valores e o acesso por atuação permanecem nos serviços existentes.
- O card demonstrativo de objeto recebeu o estado “Em guarda” conforme o fluxo funcional. A ficha real mantém “Em guarda” ou “Devolvido” a partir do registro existente, bem como a foto cadastral onde disponível.
- As abas permanecem no catálogo enquanto não há fluxo funcional com esse controle. As aplicações de paginação reutilizam o controle anterior/próximo quando a interface já possui navegação sequencial. A integração preserva os filtros pertinentes, sem trocar os critérios de consulta.
- Uma rota interna sem entrada equivalente recebe “Página aberta na prévia”. Mudanças de etapa na mesma rota preservam o título da entrada original. O quadro ainda tem rolagem própria quando seu conteúdo ultrapassa a janela.

## Inspeção visual

A base funcional foi capturada a partir do Git em diretório temporário e a versão integrada foi capturada do Codespace. Nos dois casos, a interface foi renderizada pelo aplicativo dentro do quadro isolado, com os cenários existentes. A primeira tentativa de abrir o endereço do quadro como página principal produziu 404, pois o bootstrap exige um iframe. As imagens desse ensaio foram excluídas do pacote.

Compare no ZIP `antes/1440-comparacao.png` com `depois/1440-comparacao.png`, e `antes/390-fretes.png` com `depois/390-fretes.png`. Há recortes para autenticação, conta, painéis, veículos, tarifas, histórico, notificações e casos dirigidos de pós-serviço. Foram abertas capturas da interface real em desktop e mobile. A revisão identificou espaços reservados para ilustrações inexistentes, percurso repetido e ações de notificação encostadas. A versão recapturada compactou a grade de dados, eliminou a repetição e deu espaçamento e hierarquia às duas ações.

## Verificações funcionais, técnicas e limites

Playwright com Chromium usou contextos temporários. Os ensaios de interação confirmaram login fictício, alternância de atuação, guarda administrativa, validação de cadastro vazio e persistência da escala após recarga. Também foram exercitados solicitação de recuperação, seleção em comparação, marcação de todas as notificações como lidas, contratação de contraproposta, registro de ocorrência, conclusão de Pessoas, avaliação, contestação, aprovação administrativa por modalidade e devolução de objeto. O caso de objeto devolvido da empresa também foi conferido em consulta. Na Central, foram verificados títulos após navegação do login à recuperação, modo mobile, tela cheia, retorno e isolamento do armazenamento. O lote abriu as 151 entradas com verificação de erro conhecido. O histórico foi filtrado até o estado vazio. No catálogo, a seta moveu a seleção da aba, com foco visível e alvo de pelo menos 44 px. Isso não percorre as ações internas de cada cenário.

O roteiro mediu o painel, comparação e lista de fretes em 320, 390, 768, 1024 e 1440 px com texto padrão, 125% e 150%. O ensaio de 150% usou alto contraste, e a emulação de movimento reduzido ficou ativa nas capturas. Não foi detectado overflow horizontal da página nos cenários amostrados. Aparelhos físicos, tecnologias assistivas externas e conformidade integral WCAG permanecem pendentes.

Os cenários visualizados de gestão, designação, acordos e conclusão demonstram estados existentes. Ficam pendentes os percursos completos de criação e gestão de prestadores e vínculos, submissão e rejeição de autorizações, edição de frota e tarifas, designação e substituição, início, entrega de Encomendas, alteração acordada e cadastro de objeto encontrado. O cadastro completo e a redefinição de senha também ficam fora das interações confirmadas. A integração visual tem escopo realizado por amostragem, com componentes e layouts já compartilhados nas demais páginas. A incorporação individual de cada variante aprovada e a inspeção visual de todas as telas permanecem pendentes.

## Validação técnica e Git

`npm run build`, `npm run lint` e `git diff --check` passaram na versão final. Foram conferidos `git status --short --branch`, `git diff --stat` e a formatação dos arquivos novos. `git fsck --full` encerrou com código zero e registrou três árvores sem referência. O SHA-256 de `package-lock.json` coincide com o registrado antes da integração. A árvore de trabalho manteve as alterações anteriores. O índice do Git está vazio.

## Arquivos e parecer

A lista exata do Git e os registros de execução acompanham o ZIP. Os principais arquivos novos estão em `src/components/common` e `src/components/ui`. Os consumidores ficam em `src/pages/{auth,client,dev,operational,public}` e em `src/components/navigation/NotificationCenter.tsx`. A sincronização da Central está em `src/dev/PreviewLocation.tsx`, `src/dev/showcasePreview.tsx` e `src/pages/dev/ShowcasePage.tsx`. A documentação relevante está em `docs`.

A jornada de frete ganhou separação clara entre percurso, estado, valores e ações. Indicadores mais compactos e fichas com a mesma hierarquia facilitam alternar entre atuações. Algumas páginas operacionais ainda dependem de listas extensas e a cobertura de regressão é parcial. A entrega está disponível para avaliação na porta privada 5173 e aguarda aprovação antes do versionamento.
