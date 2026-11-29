# Diagnóstico de acessibilidade do MUV

A avaliação usa os critérios de nível AA da WCAG 2.2 como referência. A inspeção combina leitura de componentes compartilhados, contraste calculado para tokens e verificações amostrais em Chromium. A cobertura integral exige avaliação de todas as páginas e processos com tecnologias assistivas. [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/)

## Recursos observados

- **Deficiência visual.** A aplicação declara `lang="pt-BR"`, usa títulos e regiões semânticas nas interfaces principais, rótulos associados aos campos e nomes acessíveis em controles de ícone, como os menus e a Central. O Design System de formulários associa erros e instruções por `aria-describedby` e sinaliza campos inválidos com `aria-invalid`.
- **Deficiência auditiva.** Alertas, erros, estados e notificações principais usam texto. Fluxos do protótipo utilizam avisos visuais e textuais. Se a apresentação incluir vídeo, prever legenda e transcrição.
- **Deficiência motora.** Botões, links e campos nativos permitem navegação por teclado. O CSS geral define foco visível. O modal compartilhado usa diálogo e retorno de foco. As confirmações operacionais têm controles explícitos.
- **Deficiência cognitiva.** Cadastro em etapas, mensagens de validação ao lado do campo e estados de frete por extenso ajudam a orientar o próximo passo. Textos operacionais longos e vocabulário de cadastro ainda requerem revisão com usuários.
- **Movimento.** O CSS respeita `prefers-reduced-motion` para animações, transições e rolagem. O carregamento mantém rótulos textuais.

### Contraste amostral

Foram calculadas razões sRGB para pares de tokens em texto comum. O verde primário sobre branco atingiu 6,51:1 e o cinza secundário sobre o fundo geral atingiu 4,59:1. Os pares de texto e fundo de aviso, erro, informação e neutro atingiram 4,86:1, 4,88:1, 5,77:1 e 4,66:1, respectivamente. Resta verificar controles, bordas, foco, estados ativos e cores específicas em todas as telas.

## Correções e verificações básicas

| Sugestão | Impacto | Esforço | Prioridade | Referência ou limite |
|---|---|---|---|---|
| Verificar zoom a 200%, espaçamento de texto e reflow a 320 px, corrigindo truncamentos encontrados | Alto | Médio | Alta | 1.4.4, 1.4.10 e 1.4.12 |
| Revisar contraste de textos, componentes e indicadores de foco em todos os estados | Alto | Médio | Alta | 1.4.3, 1.4.11 e 2.4.7 |
| Testar as jornadas com NVDA/Firefox e VoiceOver/Safari, corrigir nomes, ordem e anúncios de mudança | Alto | Alto | Alta | 1.3.1, 4.1.2 e 4.1.3 |
| Percorrer por teclado formulários, menus, tabelas, filtros, diálogos e prévias | Alto | Médio | Alta | 2.1.1, 2.1.2 e 2.4.3 |
| Verificar foco visível e desobstruído por cabeçalhos ou elementos fixos e retorno após fechar caixas | Alto | Médio | Alta | 2.4.7 e 2.4.11 |
| Manter respeito à preferência de movimento reduzido e verificar indicadores animados | Médio | Baixo | Média | Preferência do sistema e limites de animação |
| Simplificar instruções e manter erros com próxima ação, especialmente em autorizações e operação | Alto | Médio | Alta | 3.3.2 e 3.3.3 |
| Auditar equivalentes textuais de ícones, fotos de objetos e imagens informativas | Alto | Médio | Alta | 1.1.1 |
| Nomear estados em texto e verificar distinção dos estados selecionado, desabilitado, lido e pendente | Alto | Baixo | Alta | 1.4.1 |
| Medir alvos pequenos e espaçamento entre ações concorrentes nas listas e menus | Alto | Médio | Alta | 2.5.8 |

## Propostas avaliadas antes da Etapa 24

| Proposta | Impacto | Esforço | Prioridade | Observação |
|---|---|---|---|---|
| Controle interno de tamanho do texto | Médio | Médio | Média | Complementa zoom e tamanho de fonte do navegador. |
| Tema de alto contraste | Alto | Alto | Média | Requer paleta e validação em todos os estados. |
| Feedback sonoro opcional, com equivalente visual e controle de volume | Médio | Médio | Baixa | Manter texto e estado perceptíveis a pessoas surdas ou com baixa audição. |
| Preferências persistentes de contraste, fonte, movimento e avisos | Médio | Médio | Média | Definir alcance por dispositivo ou conta antes da implantação. |
| Informações verificáveis de acessibilidade do veículo para pessoas com mobilidade reduzida | Alto | Alto | Alta | Aprovar dados, declaração, validação e apresentação antes de alterar cadastro ou busca. |

O suporte a teclado, leitores de tela, contraste, reflow e mensagens faz parte da qualidade básica da interface. A situação atual das propostas está registrada na seção da Etapa 24.

### Evidências de teclado e responsividade

O Chromium verificou abertura do menu público por teclado, indicação de expansão, atalho para o conteúdo, foco visível, entrada no diálogo pelo teclado e retorno após Escape. A tabela do catálogo expôs dois cabeçalhos de coluna. A preferência de movimento reduzido foi acionada no navegador. Foram medidas seis amostras a 320, 390, 768, 1024 e 1440 px. A inspeção amostral abrangeu a página institucional, login, termos, Central, Design System e detalhe de frete na prévia.

## Etapa 24 — Preferências e validação

O painel de preferências está disponível nas áreas públicas e autenticadas.
Oferece texto em 100%, 125% e 150%, alto contraste, redução adicional de
movimentos, prévia e restauração. A aplicação respeita o zoom nativo e
`prefers-reduced-motion`. A chave `muv.accessibility.v1` é do navegador,
independe da sessão e sincroniza abas via evento de armazenamento. Alterações
feitas dentro da prévia isolada ficam na memória do quadro.

A avaliação usa WCAG 2.2 AA como referência. O Chromium forneceu a árvore
AX via DevTools e os ensaios por teclado. O teste de ampliação usou tanto
a opção de texto a 150% quanto reflow equivalente a 200% com emulação de
métricas de tela. Leitores de tela externos e outras tecnologias assistivas
seguem pendentes, assim como a cobertura integral em todos os navegadores.

Feedback sonoro, preferências vinculadas a conta e acessibilidade dos
veículos permanecem fora deste incremento.

## Etapa 24.5 · Catálogo do Design System

No Chromium 143, os 58 exemplos foram medidos a 320, 390, 768, 1024 e
1440 px. A medição não encontrou overflow horizontal da página ou dos
componentes inspecionados em escala padrão e com texto a 150%, alto
contraste e redução de movimento. A revisão das capturas abrangeu
proporções, densidade, legibilidade e hierarquia dos cards.

A inspeção por teclado verificou o atalho para o catálogo, o foco visível,
a navegação de abas com setas, Home e End, a seleção de categoria de
veículo e o fechamento com Escape e retorno de foco no diálogo. A árvore
de acessibilidade apresentou o nome do botão de ícone, o rótulo de campo e
o cabeçalho da tabela. A verificação do painel em modo de amostra conferiu
que as preferências persistidas permaneceram iguais.

Em 11 pares amostrais, o contraste calculado variou de 4,66:1 a 8,13:1.
O verde primário sobre branco obteve 6,51:1. Leitores de tela externos,
outros navegadores e a avaliação visual pelo responsável estão pendentes.

## Etapa 24.6 · Refinamento visual do catálogo

A revisão de 58 exemplos, as decisões de composição e a cobertura de
validação estão no [relatório da Etapa 24.6](evidencias/design-system/etapa-24-6/RELATORIO.md).
O catálogo foi aprovado pelo responsável como referência visual na DEC-060.

## Etapa 24.7 · Integração funcional

O roteiro Chromium avaliou cinco larguras, escalas de texto, contraste e
movimento reduzido em amostras funcionais. O teste de recarga confirmou
a persistência de escala. A cobertura e as limitações estão no
[relatório da Etapa 24.7](evidencias/design-system/etapa-24-7/RELATORIO.md).

## Etapas 24.8 e 24.9 · Evidências e limites

A revisão final em Chromium inspecionou as 151 prévias em 390 e 1440 px.
A amostra de acessibilidade usou 320, 390, 768, 1024 e 1440 px, com texto a
125% e 150%, alto contraste, movimento reduzido, teclado, foco e nomes
acessíveis. Houve confirmação de persistência das preferências após
recarga e de retorno de foco ao acionador nas interações testadas.

A verificação é amostral frente à referência WCAG 2.2 AA. Permanecem
pendentes as ações alternativas indicadas na matriz, o contraste por
variante e os testes em dispositivos físicos, outros navegadores e
leitores de tela externos. Consulte a
[matriz da Etapa 24.8](evidencias/design-system/etapa-24-8/MATRIZ.csv).
