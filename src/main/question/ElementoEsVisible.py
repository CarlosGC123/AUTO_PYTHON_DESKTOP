"""
INTERACCIÓN: ElementoEsVisible
================================
Verifica la existencia y visibilidad de un elemento de la UI desktop.

Recibe un Target (descriptor puro) y un gestor, y resuelve el elemento
en tiempo de ejecución — igual que las Interactions de Serenity Screenplay.

Uso:
    visible = ElementoEsVisible(PaginaCalculadora.BOTON_IGUAL, gestor, reintentos_max=3).Verificar()
    assert visible, "El elemento no está visible"
"""
import time
from util.Target import Target


class ElementoEsVisible:
    """
    Verifica si un elemento desktop existe y es visible.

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
        Devuelve True si el elemento existe antes de agotar los reintentos.
        Devuelve False si nunca fue encontrado.

        Args:
            gestor: instancia de GestorDriverEscritorio — se inyecta en tiempo de ejecución.
        """
        alias    = self._target.alias
        elemento = self._target.ObtenerElemento(gestor)

        print(f"Intentando encontrar el elemento : '{alias}'")

        for intento in range(1, self.reintentos_max + 1):
            print(f"Intento {intento}/{self.reintentos_max}...")
            try:
                if elemento.exists():
                    print(f"✓ '{alias}' visible en intento {intento}")
                    return True
                else:
                    print(f"✗ '{alias}' no encontrado aún")
            except Exception as e:
                print(f"✗ Error al buscar '{alias}': {e}")

            if intento < self.reintentos_max:
                print(f"Reintentando en {self.tiempo_reintento}s...")
                time.sleep(self.tiempo_reintento)

        print(f"✗ '{alias}' NO visible tras {self.reintentos_max} intentos")
        return False

