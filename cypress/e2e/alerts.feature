Feature: Browser Windows

  Scenario: Abrindo uma nova janela
    Given que eu estou na página chamada Browser Windows
    When eu clico no botão para abrir uma nova janela
    Then uma nova janela deve ser aberta
    And a página de destino deve mostrar a mensagem correta