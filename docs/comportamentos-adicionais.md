# Comportamentos e informações adicionais

Durante o desenvolvimento da automação, foram identificados alguns comportamentos adversos relacionados à aplicação DemoQA e às ferramentas utilizadas.

As abordagens descritas abaixo foram adotadas após investigação, buscando preservar a confiabilidade dos testes e evitar alterações desnecessárias no comportamento da aplicação.

## 1. Interferência de anúncios publicitários

Durante a execução dos testes, anúncios de terceiros sobrepunham elementos da aplicação, impedindo determinadas interações através do Cypress.

Para reduzir essa interferência, foi utilizada a propriedade `blockHosts` no arquivo `cypress.config.js`, bloqueando requisições destinadas a determinados domínios de publicidade.

Essa abordagem foi adotada por se tratar de serviços externos que não fazem parte do escopo funcional do desafio.

## 2. Sobreposição de elementos no Web Tables

Mesmo após o bloqueio das requisições de publicidade, foram identificados elementos do layout que continuavam sobrepondo os botões de exclusão dos registros da tabela.

Após a investigação, foi identificado que a utilização de um viewport maior eliminava a sobreposição observada.

Dessa forma, foi adotada a resolução de 1920 × 1080 especificamente para os testes de Elements, mantendo a resolução padrão de 1280 × 720 para os demais cenários.

Essa decisão permitiu preservar as verificações de interatividade do Cypress, sem recorrer ao clique forçado nos botões de exclusão.

## 3. Comportamento inconsistente no reset da Progress Bar

Durante os testes da barra de progresso, foi identificado um comportamento inconsistente ao solicitar seu reset após atingir 100%.

Em determinadas execuções, a barra não retornava corretamente a 0% ou voltava a progredir automaticamente.

Após tentativas de sincronização utilizando os estados e atributos dos elementos, foi adotada uma espera pontual de 70 milissegundos antes da ação de reset:

```javascript
cy.wait(70)
```

Embora esperas fixas não sejam recomendadas como estratégia padrão de sincronização, essa abordagem foi utilizada especificamente para contornar a inconsistência observada.

A causa interna do comportamento não foi confirmada, e a solução pode estar sujeita a variações de desempenho do ambiente.

As validações de reset para 0% e disponibilidade do botão Start foram preservadas.


## 4. Abertura de múltiplas janelas

O cenário de Browser Windows envolve a abertura de uma nova janela através do método `window.open()`.

Devido às limitações do Cypress relacionadas à interação com múltiplas janelas, foi utilizada uma abordagem baseada em Stub.

A automação realiza as seguintes validações:

- Interceptação da chamada de `window.open()`.
- Validação da URL e do parâmetro de abertura da janela.
- Navegação para a página de destino.
- Validação do conteúdo apresentado.
- Retorno à página original.

Essa abordagem permite validar a solicitação de abertura e o conteúdo da página de destino, sem depender da interação direta com uma segunda janela real.

## 5. Automação de Drag and Drop

Durante a implementação do cenário de ordenação da lista, foram realizadas tentativas utilizando diferentes abordagens de simulação de eventos de mouse.

Entretanto, essas abordagens não reproduziram de forma confiável o comportamento necessário para movimentar os elementos.

Como solução, foi utilizado o plugin `cypress-real-dnd`, que realiza interações através do Chrome DevTools Protocol (CDP).

Além da movimentação dos elementos, são realizadas validações intermediárias e finais da ordenação, garantindo que a lista seja efetivamente alterada e posteriormente restaurada à sua condição original.

## 6. Interferência do Cypress Launchpad no Drag and Drop

Durante a execução em modo interativo, foi identificado um comportamento no qual o Cypress Launchpad era apresentado durante as operações de Drag and Drop.

Essa interferência ocasionava falhas na movimentação e, consequentemente, nas validações de ordenação.

O comportamento não foi observado nas execuções realizadas em modo headless, nas quais o cenário apresentou resultados satisfatórios.

Por esse motivo, foi adotado o modo headless com Google Chrome como estratégia principal de execução da suíte.

A causa técnica exata da interferência não foi confirmada.

## 7. Exclusão indevida de múltiplos registros no Web Tables

Durante a implementação do cenário bônus, foi identificado um comportamento incorreto na funcionalidade de exclusão de registros da DemoQA.

Ao solicitar a exclusão de apenas um registro criado durante o teste, todos os registros recém-criados desapareciam da tabela, enquanto os registros originais permaneciam disponíveis.

Inicialmente, foram investigadas possíveis inconsistências relacionadas à filtragem, paginação, sincronização e identificação dos elementos.

Após a análise dos registros presentes no DOM antes e depois da exclusão, foram obtidos os seguintes resultados:

| Condição | Quantidade de registros |
|---|---:|
| Antes da exclusão | 15 |
| Esperado após uma exclusão individual | 14 |
| Obtido após uma exclusão individual | 3 |

O comportamento também foi reproduzido manualmente, independentemente da automação, confirmando que não se tratava exclusivamente de uma falha nos scripts de teste.

Para atender ao objetivo do cenário bônus, foi implementada uma estratégia de exclusão condicional, na qual a automação verifica se cada registro ainda está presente antes de solicitar sua exclusão.

Essa abordagem permite que o cenário continue funcionando tanto com o comportamento atual da aplicação quanto em uma eventual correção do defeito.

Ao final, é validado que todos os registros criados estão ausentes da tabela e que os registros originais permanecem disponíveis.

É importante destacar que essa solução atende ao objetivo de remover os registros criados, mas não comprova o funcionamento correto da exclusão individual de múltiplos registros.

## 8. Validação de comprimento mínimo do campo Mobile

Durante a implementação do cenário negativo de telefone inválido, foi identificada uma divergência entre o comportamento manual e o automatizado.

Manualmente, o formulário rejeitava telefones com menos de 10 dígitos. Entretanto, durante o preenchimento através do comando `cy.type()`, o navegador considerava válido um telefone contendo apenas nove dígitos.

A investigação das propriedades nativas do elemento HTML apresentou os seguintes resultados:

| Propriedade | Valor observado |
|---|---|
| Comprimento do valor | 9 |
| `minLength` | 10 |
| `validity.valid` | true |
| `validity.tooShort` | false |

Foi identificado um comportamento semelhante documentado na [issue #6678 do Cypress](https://github.com/cypress-io/cypress/issues/6678), relacionado à validação de comprimento mínimo durante a digitação simulada.

Como solução, foi utilizado o plugin `cypress-real-events`, permitindo a execução de eventos nativos de digitação através do Chrome DevTools Protocol.

Após a implementação, o cenário passou a reproduzir corretamente a rejeição do formulário com telefone inválido.

## 9. Limitação de portabilidade do cenário Drag and Drop

Durante a validação do projeto em uma máquina Windows, foi identificado que o cenário de ordenação da lista não apresentava o mesmo comportamento observado no ambiente Linux.

Embora os comandos de movimentação fossem executados sem erros, os elementos permaneciam em suas posições originais, ocasionando falha nas validações de ordenação.

Durante a investigação, foram realizadas as seguintes tentativas:

- Atualização da versão do Node.js.
- Comparação das versões das dependências entre os ambientes.
- Versionamento do `package-lock.json`.
- Reinstalação das dependências utilizando `npm ci`.
- Verificação da instalação do Cypress.
- Inicialização antecipada da conexão CDP.
- Utilização de eventos nativos de mouse através do `cypress-real-events`.
- Execução nos modos headed e headless.

Apesar dessas tentativas, não foi possível solucionar o comportamento no Windows.

Dessa forma, optou-se por preservar a implementação validada no Linux e disponibilizar um comando alternativo para execução dos demais cenários no Windows.

A causa técnica exata não foi confirmada. Essa limitação não representa uma incompatibilidade comprovada do plugin com todos os ambientes Windows, mas um comportamento observado no ambiente utilizado para validação do projeto.

[Voltar ao README principal](../README.md)