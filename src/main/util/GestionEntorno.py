"""
UTILIDAD: GestionEntorno
=========================
Responsable de todo lo relacionado con el entorno de ejecución.
Reutilizable desde el Runner y desde cualquier módulo del framework.

Responsabilidades:
  - Validar que el entorno solicitado tenga su archivo de configuración.
  - Activar el entorno (variable de entorno del SO + LectorConfiguracion).
  - Exponer la ruta raíz del proyecto al resto del framework.
"""
import os
import sys

# Raíz del proyecto — calculada desde la ubicación de este archivo:
# src/main/util/GestionEntorno.py  →  ../../..  →  raíz
_RAIZ       = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", ".."))
_DIR_CONFIG = os.path.join(_RAIZ, "config")


class GestionEntorno:
    """Utilidades de ciclo de vida del entorno de ejecución."""

    @staticmethod
    def Validar(entorno: str) -> None:
        """
        Verifica que exista config/settings-<entorno>.yaml antes de ejecutar.
        Aborta con SystemExit y mensaje claro si el entorno no está definido.

        Args:
            entorno: nombre del entorno (ej: "dev", "qa", "prod")
        """
        ruta = os.path.join(_DIR_CONFIG, f"settings-{entorno}.yaml")
        if not os.path.isfile(ruta):
            disponibles = sorted([
                f.replace("settings-", "").replace(".yaml", "")
                for f in os.listdir(_DIR_CONFIG)
                if f.startswith("settings-") and f.endswith(".yaml")
            ])
            print(f"\n[Entorno] ✗ ERROR — El entorno '{entorno}' no está definido.")
            print(f"[Entorno]   Archivo esperado : config/settings-{entorno}.yaml  ← no existe")
            print(f"[Entorno]   Entornos válidos : {disponibles}")
            print(f"[Entorno]   Corrección       : --entorno {disponibles[0] if disponibles else '<entorno>'}\n")
            sys.exit(1)

    @staticmethod
    def Activar(entorno: str) -> None:
        """
        Registra el entorno en la variable de entorno del SO
        e inicializa el LectorConfiguracion con el YAML correspondiente.

        Args:
            entorno: nombre del entorno ya validado (ej: "dev")
        """
        os.environ["TEST_ENV"] = entorno
        from main.util.LectorConfiguracion import LectorConfiguracion
        LectorConfiguracion.EstablecerEntorno(entorno)

    @staticmethod
    def RaizProyecto() -> str:
        """Retorna la ruta absoluta a la raíz del proyecto."""
        return _RAIZ

