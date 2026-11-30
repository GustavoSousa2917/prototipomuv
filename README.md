# MUV — Protótipo acadêmico de fretes

O MUV é uma plataforma web para buscar prestadores e solicitar, negociar, contratar e acompanhar fretes de pessoas e encomendas. O protótipo permite demonstrar a jornada comercial, a execução, o pós-serviço e as diferentes atuações de uma mesma conta.

A entrega acadêmica usa React, TypeScript, Vite, Tailwind CSS, React Router, Lucide, Inter e Context API. Os repositórios simulam a persistência no navegador com LocalStorage e SessionStorage.

## Executar

Use Node.js 20.19 ou superior na série 20, ou Node.js 22.12 ou superior, além de npm e um navegador atualizado. O endereço padrão do servidor de desenvolvimento é `http://localhost:5173`. A criptografia do navegador usada pela autenticação simulada exige localhost ou HTTPS.

```sh
npm ci
npm run dev
npm run build
npm run lint
npm run preview
```

O build gera `dist/`. O comando `npm run preview` confere o build localmente. Para apresentar a Central e provisionar contas, use `npm run dev`.

## Continuar localmente no Ubuntu

Abra no VS Code a pasta do repositório com a branch
`work/adequacao-cadastros` disponível. Execute `npm ci` e
`npm run dev` no terminal integrado. Use o `package-lock.json`
versionado para instalar as dependências no Ubuntu.

Os dados demonstrativos e as preferências pertencem ao navegador e à
origem em que foram gravados. Para começar em `localhost`, prepare os
cenários na Central. Os ZIPs de evidências em `backups/` são ignorados
pelo Git e podem ser transferidos separadamente.

## Central de Demonstração

Abra [a Central no servidor local](http://localhost:5173/dev/showcase), também acessível pelo ambiente `/dev/environment`. Pesquise pelo nome da interface, módulo, rota ou referência de inventário.

- **Abrir prévia** usa a interface real dentro de um quadro, com dados temporários e sessão fictícia própria quando necessária. Voltar ao catálogo descarta as mudanças.
- **Interface funcional** abre a rota do aplicativo. Use a conta e a atuação indicadas para rotas protegidas.
- **Rota de origem** indica onde um estado transitório é alcançado na jornada. A prévia abre diretamente esse estado.
- **Componentes visuais** abre `/dev/design-system`, com busca, fundamentos, componentes interativos, 20 famílias de cards e prévias responsivas. O catálogo reúne os padrões aprovados na DEC-060. O [progresso](docs/PROGRESSO.md) registra a integração, a cobertura da revisão e os refinamentos posteriores.

Para usar dados persistentes, escolha **Preparar cenários funcionais** na Central. A preparação cria contas fictícias e coleções demonstrativas em um navegador sem as coleções operacionais em questão. Nas próximas execuções, os registros existentes são preservados. Se houver conflito, explore as prévias ou prepare os cenários em outro perfil do navegador. A preparação preserva a sessão atual. Em um perfil separado, escolha **Preparar cadastros para novas jornadas** para iniciar com veículos, tarifas, vínculos e autorizações, sem fretes que ocupem os recursos. Para iniciar somente as contas, use `/dev/contas`.

## Contas fictícias

A senha inicial é `MuvDemo2026`. Cada identificador abaixo usa o sufixo `@demo.muv.invalid`.

| Contas | Atuação para demonstração |
|---|---|
| `cliente` | Pesquisar, negociar, contratar e avaliar |
| `autonomo` | Prestador autônomo de Pessoas |
| `empresa` | Gestão empresarial de Encomendas |
| `motorista` | Seleção de vínculo e execução de frete designado |
| `admin` | Painel, análise de autorizações e consulta de contestações |
| `multiperfil`, `multiorganizacao` | Contas auxiliares da página de contas |

## Roteiro de apresentação

1. Mostre a página inicial, os termos e a privacidade acadêmicos. Na Central, abra a busca de Pessoas, a comparação, a revisão e a contraproposta.
2. Abra a prévia de contratação. Mostre os sete estados operacionais, o detalhe do motorista e a linha do tempo do cliente.
3. Apresente o acordo, a entrega, a contestação, a avaliação e os achados e perdidos. Alterne para a análise administrativa de autorizações.
4. Para executar as duas jornadas manuais, use o [roteiro em Fluxos](docs/FLUXOS.md#roteiro-de-apresentação-da-etapa-23). Use as contas e os contextos indicados. Para iniciar uma execução, a data civil deve coincidir com a data vigente do frete.
5. Abra Histórico, Notificações e Design System. Demonstre os filtros, a leitura persistente e o foco do diálogo.

## Limites do protótipo

Distâncias, preços, documentos, operações e credenciais são demonstrativos. Use somente dados fictícios. A disponibilidade de recursos segue a simulação e as regras aprovadas. Há limites locais de armazenamento e de coordenação entre abas. A recuperação de senha gera um link demonstrativo. Backend, PostgreSQL, pagamentos, GPS real e infraestrutura de produção estão fora desta entrega. RF016 e RF017 seguem como identificadores provisórios.

Consulte [decisões vigentes](docs/DECISOES.md#dec-059--encerramento-acadêmico), [inventário](docs/INVENTARIO_TELAS.md), [rastreabilidade](docs/RASTREABILIDADE.md) e [diagnóstico de acessibilidade](docs/ACESSIBILIDADE.md).

## Preferências de acessibilidade

O botão **Preferências de acessibilidade** está disponível no início das
telas públicas e autenticadas. Escolha texto em 100%, 125% ou 150%, alto
contraste e movimento reduzido. Confira a prévia e aplique as preferências.
Os ajustes são guardados neste navegador e preservados ao mudar de atuação.
Na Central, use a pesquisa e o filtro de módulo para navegar entre prévias,
ampliar a área de visualização e voltar ao catálogo.


## Consolidação histórica da Etapa 24

A revisão da Etapa 24 cobriu 58 exemplos do Design System aprovado na DEC-060. Seus componentes
estão integrados às interfaces funcionais. A revisão visual percorreu as
151 entradas da Central em 390 e 1440 px. A matriz registra 45 entradas
satisfatórias, 18 melhoradas e 88 com pendência de teste. Em contextos isolados,
as jornadas de Pessoas e Encomendas
passaram da necessidade à conclusão e à avaliação. A cobertura funcional
e de acessibilidade é amostral fora dessas jornadas, com verificações em
320, 390, 768, 1024 e 1440 px em cenários selecionados. A
[matriz de cobertura](docs/evidencias/design-system/etapa-24-8/MATRIZ.csv)
e o [relatório](docs/evidencias/design-system/etapa-24-8/RELATORIO.md)
registram as evidências e as pendências para o protótipo acadêmico.

## Perfis e continuidade do cadastro

A segunda etapa oferece Cliente, Prestador autônomo, Empresa e Motorista
vinculado. Após a primeira autenticação a conta abre o painel do cliente
ou o cadastro específico. A orientação inicial não concede permissões.
Use Minha conta para acrescentar atuações ou selecionar um contexto já
disponível. Administrador é exclusivo e provisionado à parte. A
cooperativa foi retirada do funcionamento vigente. Os dados legados
permanecem preservados no armazenamento local conforme a
[DEC-061](docs/DECISOES.md#dec-061--perfis-públicos-continuidade-do-cadastro-e-retirada-da-cooperativa).

A Central tem 125 interfaces e estados em 13 módulos. O Design System
tem 58 exemplos, incluindo 23 componentes básicos e 20 famílias de
cards.
