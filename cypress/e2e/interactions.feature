Feature: Sortable

  @dragAndDrop
  Scenario: Reordenando itens e retornando lista para ordem original
    Given que eu estou na página Sortable
    When eu movo o primeiro item para a última posição
    Then o primeiro item deve ser movido para o final da lista
    When eu movo o último item para a primeira posição
    Then a ordem original da lista deve ser restaurada