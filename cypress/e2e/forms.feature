Feature: Formulário de registro de estudante

  Scenario: Submetendo um formulário de registro de estudante com sucesso
    Given que eu estou na página de formulário de registro de estudante
    When eu preencho o formulário de estudante com dados válidos
    And eu envio o formulário de registro de estudante
    Then eu devo ver a confirmação de registro

  @negative
  Scenario: Tentando criar um registro com um celular inválido
    Given que eu estou na página de formulário de registro de estudante
    When eu preencho o formulário de estudante com dados válidos
    And eu altero o número de celular para "123456789"
    And eu envio o formulário de registro de estudante
    Then o formulário de registro não pode ser enviado
    And o campo celular deve estar inválido

  @negative
  Scenario: Tentando criar um registro com o formulário vazio
    Given que eu estou na página de formulário de registro de estudante
    When eu envio o formulário de registro de estudante
    Then o formulário de registro não pode ser enviado
    And os campos obrigatórios devem estar inválidos