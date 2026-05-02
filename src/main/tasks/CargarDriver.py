"""
TAREA: CargarDriver
====================
Tarea general que abre una aplicación desktop según el entorno
definido en la Run Configuration de PyCharm (variable TEST_ENV).

Uso en Run Configuration:
  Environment variables → TEST_ENV=dev   (o qa, prod)

Si TEST_ENV no está definida, se usa la configuración base (settings-dev.yaml).
"""
import os

from main.util.LectorConfiguracion import LectorConfiguracion
from test.resources.driver.GestorDriver import GestorDriverEscritorio

class CargarDriver:
    """
    Tarea: carga el driver de la aplicación desktop.

    1. Lee el entorno desde la variable de entorno TEST_ENV.
    2. Carga el settings-<entorno>.yaml correspondiente.
    3. Lanza la aplicación y retorna el gestor para uso posterior.
    """

    def __init__(self):
        entorno = os.getenv("TEST_ENV")
        if entorno:
            LectorConfiguracion.EstablecerEntorno(entorno)
        self.gestor = GestorDriverEscritorio()

    def Abrir(self, nombre_app: str) -> GestorDriverEscritorio:
        """
        Lanza la aplicación y retorna el gestor.

        Args:
            nombre_app: clave de la app en settings-dev.yaml (ej: "calculator")

        Returns:
            GestorDriverEscritorio con la app ya iniciada.
        """
        self.gestor.IniciarAplicacion(nombre_app)
        return self.gestor

