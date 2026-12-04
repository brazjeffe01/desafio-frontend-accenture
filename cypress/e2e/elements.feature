Feature: Web Tables

  Scenario: Criando, atualizando e excluindo um registro com sucesso
    Given que estou na página chamada Web Tables
    When eu crio um novo registro com dados válidos
    Then o novo registro deve ser exibido na tabela
    When eu atualizo o registro criado
    Then a informação atualizada deve ser exibida na tabela
    When eu excluo o registro criado
    Then o registro excluído não deve ser mais exibido na tabela

  @bonus
  Scenario: Criando e excluindo registros dinamicamente
    Given que estou na página chamada Web Tables
    When eu crio 12 novos registros dinamicamente
    Then todos os registros criados devem ser exibidos na tabela
    When eu excluo todos os registros criados dinamicamente
    Then nenhum dos registros criados dinamicamente devem permanecer na tabela

  @negative
  Scenario Outline: Tentando criar um registro com dados inválidos
    Given que estou na página chamada Web Tables
    When eu preencho o formulário com dados válidos
    And eu altero o campo "<campo>" para "<valor>"
    And eu envio o formulário de registro
    Then o registro não deve ser criado
    And o campo "<campo>" deve ser inválido

    Examples:
      | campo     | valor         |
      | firstName |               |
      | userEmail | invalid-email |
      | age       |               |