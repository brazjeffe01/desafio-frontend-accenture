# Desafio Técnico Accenture — QA Automation (Frontend)

![Cypress](https://img.shields.io/badge/Cypress-16.5.0-17202C?logo=cypress)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Cucumber](https://img.shields.io/badge/Cucumber-BDD-23D96C?logo=cucumber&logoColor=white)
![Tests](https://img.shields.io/badge/Testes-11%2F11_aprovados-success)

## 1. Sobre o projeto

Este projeto foi desenvolvido como parte do desafio técnico de QA Automation da Accenture, como parte do processo seletivo para a oportunidade de Analista de Automação de Testes | QA, e com o objetivo de demonstrar conhecimentos em automação de testes funcionais End-to-End (E2E), utilizando a aplicação [DemoQA](https://demoqa.com/) como objeto de teste.

Além dos cenários solicitados no desafio, foram implementados cenários negativos e o cenário bônus de criação e exclusão dinâmica de registros, buscando ampliar a cobertura de testes e demonstrar a aplicação de boas práticas de qualidade de software.

A estrutura do projeto foi desenvolvida utilizando BDD (Behavior Driven Development), com cenários escritos em Gherkin, separação dos dados de teste, reutilização de comandos e geração automatizada de relatórios HTML.

## 2. Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| JavaScript | Linguagem de programação |
| Cypress | Framework de automação de testes E2E |
| Cucumber | Integração e execução dos cenários BDD |
| Gherkin | Escrita dos cenários de teste |
| Esbuild | Processamento dos arquivos de automação |
| Cypress Real DnD | Interações de Drag and Drop através do CDP |
| Cypress Real Events | Simulação de eventos nativos do navegador |
| Node.js | Ambiente de execução |
| npm | Gerenciamento de dependências |
| Git e GitHub | Controle de versão |

## 3. Cobertura de testes

### Cenários obrigatórios

| Funcionalidade | Validações realizadas |
|---|---|
| Forms | Preenchimento e submissão do formulário de cadastro de estudante |
| Alerts, Frame & Windows | Solicitação de abertura de uma nova janela e validação do conteúdo da página de destino |
| Elements | Criação, edição e exclusão de um registro na tabela |
| Widgets | Inicialização, interrupção em 25%, conclusão em 100% e reset da barra de progresso |
| Interactions | Movimentação dos elementos de uma lista e restauração da ordenação original |

### Cenário bônus

- Criação dinâmica de 12 registros através de um cenário parametrizado no Cucumber.
- Geração de dados e e-mails distintos para cada registro.
- Validação dos dados cadastrados.
- Exclusão dos registros criados.
- Validação da ausência dos novos registros e preservação dos registros originais.

### Cenários negativos adicionais

| Funcionalidade | Condição inválida | Resultado esperado |
|---|---|---|
| Elements | Nome obrigatório vazio | Cadastro rejeitado |
| Elements | E-mail com formato inválido | Cadastro rejeitado |
| Elements | Idade obrigatória vazia | Cadastro rejeitado |
| Forms | Telefone com menos de 10 dígitos | Submissão rejeitada |
| Forms | Formulário vazio | Submissão rejeitada |

Os cenários negativos foram desenvolvidos considerando técnicas de teste como particionamento de equivalência, análise de valor limite e validação de campos obrigatórios.

## 4. Estrutura do projeto

```text
desafio-frontend-accenture/
├── cypress/
│   ├── e2e/
│   │   ├── alerts.feature
│   │   ├── elements.feature
│   │   ├── forms.feature
│   │   ├── interactions.feature
│   │   └── widgets.feature
│   ├── fixtures/
│   │   ├── elements.json
│   │   ├── forms.json
│   │   └── test.txt
│   ├── reports/
│   │   └── cucumber-report.html
│   └── support/
│       ├── step_definitions/
│       │   ├── alerts.js
│       │   ├── elements.js
│       │   ├── forms.js
│       │   ├── interactions.js
│       │   └── widgets.js
│       ├── commands.js
│       └── e2e.js
├── .cypress-cucumber-preprocessorrc.json
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

### Responsabilidades

- **Features:** descrição dos comportamentos esperados utilizando Gherkin.
- **Step Definitions:** implementação das ações e validações dos cenários.
- **Fixtures:** armazenamento das massas de dados utilizadas nos testes.
- **Custom Commands:** centralização de comportamentos reutilizáveis, evitando duplicação de código.
- **Reports:** armazenamento do relatório HTML gerado após a execução dos testes.
- **Configurações:** centralização das configurações globais do Cypress e integração dos plugins.

## 5. Pré-requisitos

Antes de executar o projeto, certifique-se de possuir as seguintes ferramentas instaladas:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/) — versão 22 ou 24 LTS
- npm — versão 10.1 ou superior
- [Google Chrome](https://www.google.com/chrome/)

Para verificar as versões instaladas:

```bash
git --version
node --version
npm --version
```

Não é necessário instalar o Cypress ou os demais plugins globalmente, pois todas as dependências estão declaradas no arquivo `package.json`.

## 6. Instalação do projeto

### 6.1. Clonar o repositório

```bash
git clone https://github.com/brazjeffe01/desafio-frontend-accenture.git
```

### 6.2. Acessar o diretório do projeto

```bash
cd desafio-frontend-accenture
```

### 6.3. Instalar as dependências

```bash
npm ci
```
O comando utiliza o arquivo package-lock.json para instalar as versões de dependências registradas no projeto, proporcionando maior previsibilidade na configuração do ambiente.

## 7. Execução dos testes

### Executar a suíte completa

```bash
npm test
```

Ou:

```bash
npm run test:e2e
```

### Executar somente os cenários negativos

```bash
npm run test:e2e:negative
```

### Executar somente o cenário bônus

```bash
npm run test:e2e:bonus
```

### Executar em modo interativo

```bash
npm run test:e2e:open
```

**Importante:** recomenda-se a execução em modo headless utilizando o Google Chrome, especialmente para o cenário de Drag and Drop, devido a uma limitação identificada durante as execuções em modo interativo.

### Execução no Windows

Durante a validação do projeto em diferentes sistemas operacionais, foi identificada uma limitação na execução do cenário de Drag and Drop no Windows.

Para executar a suíte sem esse cenário, utilize:

```bash
npm run test:e2e:windows
```

A execução completa dos 11 cenários foi validada em ambiente Linux (Bazzite), utilizando o Google Chrome em modo headless.

Para mais detalhes sobre essa limitação, consulte a documentação de [Comportamentos e informações adicionais](./docs/comportamentos-adicionais.md).

### Executar utilizando um caminho específico do navegador

Caso o Google Chrome não seja identificado automaticamente pelo Cypress, é possível informar diretamente o caminho do executável:

```bash
npx cypress run --browser "CAMINHO_DO_EXECUTAVEL"
```

Por exemplo, em ambientes Linux nos quais o Google Chrome foi instalado através do Flatpak:

```bash
npx cypress run --browser /var/lib/flatpak/exports/bin/com.google.Chrome
```

Essa configuração é necessária apenas quando o navegador não é localizado automaticamente.

## 8. Relatório de execução

O projeto está configurado para gerar automaticamente um relatório HTML através da integração entre Cypress e Cucumber.

Após a execução em modo headless, o relatório estará disponível no seguinte caminho:

```text
cypress/reports/cucumber-report.html
```

O arquivo pode ser aberto diretamente em um navegador.

No Windows, utilizando o PowerShell:

```powershell
Invoke-Item .\cypress\reports\cucumber-report.html
```

No Linux:

```bash
xdg-open cypress/reports/cucumber-report.html
```

O relatório apresenta as funcionalidades, cenários, etapas de execução e seus respectivos resultados.

**Observação:** as execuções utilizam o mesmo caminho de saída do relatório. Portanto, recomenda-se executar a suíte completa por último para gerar um relatório contendo todos os cenários.

## 9. Resultados dos testes

Resultado de uma execução completa realizada durante o desenvolvimento, utilizando Google Chrome em modo headless:

| Feature | Testes | Aprovados | Falhas | Duração |
|---|---:|---:|---:|---:|
| Alerts | 1 | 1 | 0 | 3s |
| Elements | 5 | 5 | 0 | 24s |
| Forms | 3 | 3 | 0 | 8s |
| Interactions | 1 | 1 | 0 | 6s |
| Widgets | 1 | 1 | 0 | 12s |
| **Total** | **11** | **11** | **0** | **55s** |

- Taxa de aprovação: 100%.
- Cenários obrigatórios: 5.
- Cenário bônus: 1.
- Cenários negativos adicionais: 5.
- Testes ignorados: 0.

O tempo de execução pode variar de acordo com o ambiente, desempenho da máquina, conexão com a internet e disponibilidade da aplicação.

## 10. Boas práticas aplicadas

Durante o desenvolvimento do projeto, foram consideradas as seguintes práticas:

- Utilização de BDD para descrever os comportamentos esperados da aplicação.
- Separação entre cenários de teste e suas implementações técnicas.
- Utilização de Fixtures para gerenciamento de massas de dados.
- Reutilização de comportamentos através de Custom Commands.
- Utilização de Steps parametrizados.
- Utilização de Scenario Outline e Examples para execução de diferentes condições de teste.
- Utilização de Aliases para compartilhamento de informações entre Steps do mesmo cenário.
- Independência entre os cenários de teste.
- Utilização de seletores baseados em identificadores sempre que possível.
- Priorização dos mecanismos de retry e sincronização nativos do Cypress.
- Validação dos resultados das operações, além da simples execução das ações.
- Geração dinâmica de dados de teste.
- Utilização de tags para execução seletiva de cenários.
- Centralização das configurações de execução.
- Geração automatizada de relatórios HTML.
- Investigação e documentação de comportamentos adversos identificados durante os testes.

## 11. Comportamentos e informações adicionais

Durante o desenvolvimento do projeto, foram identificados comportamentos inesperados na aplicação DemoQA, além de algumas limitações das ferramentas utilizadas na automação.

Essas situações foram investigadas e documentadas, incluindo as evidências encontradas, as soluções adotadas e suas respectivas limitações.

Destacam-se:

- Exclusão indevida de múltiplos registros no Web Tables.

- Limitações na automação de Drag and Drop em modo interativo.

- Divergências entre a validação manual e automatizada de campos HTML.

- Estratégias para contornar interferências de anúncios e inconsistências de comportamento da aplicação.

- Para mais detalhes, consulte a documentação de [Comportamentos e informações adicionais](./docs/comportamentos-adicionais.md).

## 12. Considerações finais

O projeto foi desenvolvido buscando conciliar os requisitos do desafio técnico com boas práticas de automação e qualidade de software.

Além da implementação dos cenários obrigatórios, foram exploradas condições negativas, geração dinâmica de dados, estratégias de reutilização de código e investigação de comportamentos inesperados.

As limitações identificadas durante o desenvolvimento foram documentadas com o objetivo de proporcionar transparência sobre as decisões técnicas adotadas e facilitar futuras manutenções.

## 13. Autor

**Jefferson Braz**

Analista de Testes / QA

- [GitHub](https://github.com/brazjeffe01)
- [LinkedIn](https://www.linkedin.com/in/brazjeffe01/)