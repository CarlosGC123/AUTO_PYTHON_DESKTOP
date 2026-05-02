"""
QUESTION: ElementoEsClickable
===============================
Verifica que un elemento de la UI desktop esté habilitado (clickeable).
Reintenta hasta agotar los intentos configurados — mismo patrón que ElementoEsVisible.

Uso:
    clickable = ElementoEsClickable(CalculadoraPage.BOTON_5, reintentos_max=3).Verificar(gestor)
"""
import time
from main.util.Target import Target


class ElementoEsClickable:
    """
    Verifica si un elemento desktop está habilitado para recibir interacciones.

    Args:
        target:           Target que describe el elemento (alias + localizador + ventana).
        reintentos_max:   Número máximo de intentos antes de devolver False.
        tiempo_reintento: Segundos de espera entre cada intento.
    """

    def __init__(self, target: Target, reintentos_max: int = 3, tiempo_reintento: float = 1.0):
        self._target          = target
        self.reintentos_max   = reintentos_max
        self.tiempo_reintento = tiempo_reintento

    def Verificar(self, gestor) -> bool:
        """
        Devuelve True si el elemento está habilitado antes de agotar los reintentos.
        Devuelve False si nunca estuvo habilitado.

        Args:
            gestor: instancia de GestorDriverEscritorio — se inyecta en tiempo de ejecución.
        """
        alias    = self._target.alias
        elemento = self._target.ObtenerElemento(gestor)

        print(f"Verificando si '{alias}' está habilitado...")

        for intento in range(1, self.reintentos_max + 1):
            print(f"Intento {intento}/{self.reintentos_max}...")
            try:
                if elemento.is_enabled():
                    print(f"✓ '{alias}' habilitado en intento {intento}")
                    return True
                else:
                    print(f"✗ '{alias}' deshabilitado aún")
            except Exception as e:
                print(f"✗ Error al verificar '{alias}': {e}")

            if intento < self.reintentos_max:
                print(f"Reintentando en {self.tiempo_reintento}s...")
                time.sleep(self.tiempo_reintento)

        print(f"✗ '{alias}' NO habilitado tras {self.reintentos_max} intentos")
        return False

