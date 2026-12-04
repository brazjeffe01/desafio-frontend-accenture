Feature: Progress Bar

  Scenario: Iniciando, parando, completando e resetando a barra de progresso
    Given que eu estou na página chamada Progress Bar
    When eu inicio a barra de progresso e paro em 25 por cento
    Then o progresso da barra deve permanecer em 25 por cento
    When eu retomo a barra de progresso
    Then o progresso da barra deve atingir 100 por cento
    When eu reseto a barra de progresso
    Then o progresso da barra deve retornar para 0 por cento
    And o botão de iniciar progresso deve estar disponível