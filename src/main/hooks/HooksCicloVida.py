"""
HOOKS: HooksCicloVida
======================
Lógica reutilizable del ciclo de vida de la suite de pruebas.
Invocada desde environment.py, que es el punto de entrada obligatorio de Behave.

Separar la lógica aquí permite:
  - Reutilizarla en otros proyectos copiando solo esta clase.
  - Testear los hooks de forma independiente.
  - Mantener environment.py como un orquestador delgado.
"""


class HooksCicloVida:
    """Implementación de los hooks del ciclo de vida de Behave."""

    @staticmethod
    def despues_de_escenario(context, scenario) -> None:
        """
        Cierra la aplicación al terminar cada escenario (pase o fallo).
        Garantiza que ningún proceso quede abierto entre escenarios.
        """
        if hasattr(context, "gestor"):
            context.gestor.CerrarTodo()

    @staticmethod
    def despues_de_todo(context) -> None:
        """
        Cierre de seguridad al terminar toda la suite.
        Se ejecuta aunque after_scenario haya fallado.
        """
        if hasattr(context, "gestor"):
            try:
                context.gestor.CerrarTodo()
            except Exception:
                pass

