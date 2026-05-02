"""
TARGET
=======
Contenedor inmutable que describe UN elemento de la UI desktop.
Equivalente directo a  Target.the("alias").located(locator)  de Serenity Screenplay.

Reglas:
  - Solo datos: alias legible + localizador pywinauto + nombre de ventana.
  - Sin driver, sin gestor, sin lógica de interacción.
  - Las Tasks e Interactions reciben un Target y ObtenerElemento lo resuelve en runtime.

Ejemplo:
    BOTON_IGUAL = (
        Target.ConNombre("Botón Igual (=)")
              .EnVentana("calculator")
              .ConLocalizador(auto_id="equalButton", control_type="Button")
    )
    # → en la Interaction:
    control = BOTON_IGUAL.ObtenerElemento(gestor)
"""


class Target:
    """Descriptor puro de un elemento de la UI desktop."""

    def __init__(self, alias: str):
        self._frozen = None
        self._alias    = alias
        self._ventana  = None
        self._locator  = {}

    # ------------------------------------------------------------------ fluent API
    @classmethod
    def ConNombre(cls, alias: str) -> "Target":
        """Crea un Target con su nombre legible. Punto de entrada del fluent builder."""
        return cls(alias)

    def EnVentana(self, nombre_ventana: str) -> "Target":
        """Indica en qué ventana del escritorio vive el elemento (clave del GestorDriver)."""
        self._ventana = nombre_ventana
        return self

    def ConLocalizador(self, **locator_kwargs) -> "Target":
        """Define el localizador pywinauto (auto_id, control_type, title, etc.)."""
        self._locator = locator_kwargs
        self._frozen  = True   # a partir de aquí el objeto es inmutable
        return self

    # ------------------------------------------------------------------ inmutabilidad
    def __setattr__(self, name, value):
        if getattr(self, "_frozen", False):
            raise AttributeError(f"Target '{self._alias}' es inmutable — no se puede modificar '{name}'")
        super().__setattr__(name, value)

    def __delattr__(self, name):
        raise AttributeError(f"Target '{self._alias}' es inmutable — no se puede eliminar '{name}'")

    # ------------------------------------------------------------------ resolución
    def ObtenerElemento(self, gestor):
        """
        Resuelve el Target contra el driver y devuelve el control de la UI.

        Args:
            gestor: instancia de GestorDriverEscritorio.

        Returns:
            WindowSpecification de pywinauto lista para interactuar.
        """
        if not self._ventana:
            raise ValueError(f"Target '{self._alias}': falta llamar a .EnVentana('nombre_ventana')")
        if not self._locator:
            raise ValueError(f"Target '{self._alias}': falta llamar a .ConLocalizador(**locator)")
        return gestor.ObtenerVentana(self._ventana).child_window(**self._locator)

    # ------------------------------------------------------------------ utilidad
    @property
    def alias(self) -> str:
        """Nombre legible del elemento (para logs y mensajes de error)."""
        return self._alias

    def __repr__(self) -> str:
        return f"Target(alias='{self._alias}', ventana='{self._ventana}', locator={self._locator})"

