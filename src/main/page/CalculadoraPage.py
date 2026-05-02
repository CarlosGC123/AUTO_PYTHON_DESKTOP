"""
PAGE: CalculadoraPage
======================
Catálogo de Targets (elementos de la UI) de la Calculadora de Windows.
Equivalente exacto a la clase de Targets en Serenity Screenplay Java.

Reglas:
  - Solo instancias de Target: alias legible + localizador + nombre de ventana.
  - Sin __init__, sin gestor, sin @property, sin lógica.
  - Las Tasks e Interactions reciben estos Targets y los resuelven con el gestor.
"""
from typing import Final
from util.Target import Target

class CalculadoraPage:
    """Catálogo de Targets de la Calculadora — datos puros, sin driver."""

    BOTON_IGUAL: Final = Target.ConNombre("Botón Igual (=)").EnVentana("calculator").ConLocalizador(auto_id="equalButton", control_type="Button")
    BOTON_5: Final = Target.ConNombre("Botón 5").EnVentana("calculator").ConLocalizador(auto_id="num5Button", control_type="Button")

