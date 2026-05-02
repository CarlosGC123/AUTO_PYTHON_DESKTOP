
# CAPA DE SCRIPTS DE PRUEBA — Archivo de Característica: Calculadora
# ISTQB TAE: Capa 3 — único nivel escrito en lenguaje natural.
#
# Reglas Gherkin aplicadas:
#   - Estilo declarativo: describe QUÉ, no CÓMO.
#   - Background: precondición compartida por todos los escenarios.
#   - Esquema de Escenario + Ejemplos: pruebas orientadas a datos.
#   - Etiquetas: @humo (rápidos), @regresion (suite completa).
# ==============================================================


Feature: Calculadora — Carga inicial

  @calculadora
  Scenario: Abrir la calculadora y validar carga correcta
    Given usuario abre una calculadora
    Then valida la carga correcta de la calculadora

  @presionar_5
  Scenario: Presionar el número 5 en la calculadora
    Given usuario abre una calculadora
    Then valida la carga correcta de la calculadora
    When usuario presiona el número "5"

