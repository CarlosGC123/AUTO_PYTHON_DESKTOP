"""
INTERACCIÓN: HacerClick
========================
Hace clic sobre cualquier elemento de la UI desktop descrito por un Target.
Equivalente a la Interaction Click.on(TARGET) de Serenity Screenplay.

Precondiciones verificadas antes del clic (con reintentos):
  1. El elemento es visible    → delegado a ElementoEsVisible
  2. El elemento está habilitado → delegado a ElementoEsClickable

Uso:
    HacerClick(CalculadoraPage.BOTON_5).Ejecutar(context.gestor)
"""
from main.util.Target import Target
from main.question.ElementoEsVisible import ElementoEsVisible
from main.question.ElementoEsClickable import ElementoEsClickable


class HacerClick:
    """
    Hace clic sobre el elemento identificado por el Target recibido.

    Args:
        target:           Target que describe el elemento (alias + localizador + ventana).
        reintentos_max:   Intentos para verificar visibilidad y estado habilitado.
        tiempo_reintento: Segundos de espera entre cada intento.
    """

    # ── Distribución del tiempo límite total ──────────────────────────────
    # Total: 10 reintentos × 3 s = 30 s máximo de espera por clic.
    # Visibilidad recibe más intentos porque el elemento puede tardar en aparecer.
    # Clickabilidad recibe menos porque, una vez visible, suele habilitarse rápido.
    _REINTENTOS_VISIBLE    = 6   # 6 × 3 s = 18 s máximo esperando visibilidad
    _REINTENTOS_CLICKABLE  = 4   # 4 × 3 s = 12 s máximo esperando habilitación
    _TIEMPO_REINTENTO      = 3.0 # segundos entre cada intento

    def __init__(self, target: Target):
        self._target = target

    def Ejecutar(self, gestor) -> None:
        """
        Verifica visibilidad y estado habilitado antes de hacer clic.
        Lanza AssertionError con mensaje claro si alguna condición no se cumple.

        Args:
            gestor: instancia de GestorDriverEscritorio — se inyecta en tiempo de ejecución.
        """
        alias = self._target.alias

        assert ElementoEsVisible(self._target,self._REINTENTOS_VISIBLE,self._TIEMPO_REINTENTO).Verificar(gestor), \
            f"[Click] ✗ '{alias}' no es visible tras {self._REINTENTOS_VISIBLE * self._TIEMPO_REINTENTO:.0f}s — no se puede hacer clic"

        assert ElementoEsClickable(self._target,self._REINTENTOS_CLICKABLE,self._TIEMPO_REINTENTO).Verificar(gestor), \
            f"[Click] ✗ '{alias}' está deshabilitado tras {self._REINTENTOS_CLICKABLE * self._TIEMPO_REINTENTO:.0f}s — no se puede hacer clic"

        print(f"[Click] Haciendo clic en '{alias}'...")
        self._target.ObtenerElemento(gestor).click_input()
        print(f"[Click] ✓ Clic ejecutado en '{alias}'")
