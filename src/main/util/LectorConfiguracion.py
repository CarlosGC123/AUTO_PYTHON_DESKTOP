"""
CAPA DE UTILIDADES — Lector de Configuración
==============================================
ISTQB TAE: Responsabilidad de la Capa de Biblioteca Base.

Singleton que carga la configuración YAML UNA SOLA VEZ y la expone al framework.

Estrategia de carga (igual que -Denvironment=dev en Maven/Java):
  1. Carga siempre el archivo base:     config/settings-dev.yaml
  2. Si se indicó un entorno:           config/settings-<entorno>.yaml
  3. Los valores del entorno SOBREESCRIBEN los de la base (deep merge).
  4. Los valores NO definidos en el entorno se heredan de la base.

Ejemplo:
  settings-dev.yaml          → timeouts.element_wait = 5,  logging.level = INFO
  settings-dev.yaml      → timeouts.element_wait = 8,  logging.level = DEBUG
  Resultado con dev      → timeouts.element_wait = 8,  logging.level = DEBUG

Uso:
  # Sin entorno (usa settings-dev.yaml base)
  from src.main.util.LectorConfiguracion import configuracion

  # Con entorno (llamar ANTES de cualquier import que use 'configuracion')
  from src.main.util.LectorConfiguracion import LectorConfiguracion
  LectorConfiguracion.EstablecerEntorno("dev")
  from src.main.util.LectorConfiguracion import configuracion
"""
import os
from typing import Any, Dict, Optional

import yaml


class LectorConfiguracion:
    """
    Singleton de configuración YAML con soporte de entornos.

    Uso típico en el runner antes de lanzar la suite:
        LectorConfiguracion.EstablecerEntorno("dev")

    Uso en cualquier módulo del framework:
        from src.main.util.LectorConfiguracion import configuracion
        timeout = configuracion.Obtener("timeouts", "element_wait")
    """

    _instancia: Optional["LectorConfiguracion"] = None
    _configuracion: Dict[str, Any]              = {}
    _entorno_activo: Optional[str]              = None

    _DIR_CONFIG: str = os.path.normpath(
        os.path.join(os.path.dirname(__file__), "..", "..", "..", "config")
    )

    # ── Configuración del entorno (llamar ANTES de usar la instancia) ─

    @classmethod
    def EstablecerEntorno(cls, entorno: Optional[str]) -> None:
        """
        Establece el entorno de ejecución y reinicia el singleton.
        Equivalente a -Denvironment=dev en Maven/Java.

        Args:
            entorno: "dev" | "qa" | "prod" | None (usa solo el base)
        """
        cls._entorno_activo = entorno.strip().lower() if entorno else None
        cls._instancia      = None

    # ── Singleton ─────────────────────────────────────────────────

    def __new__(cls) -> "LectorConfiguracion":
        if cls._instancia is None:
            instancia = super().__new__(cls)
            instancia._CargarConfiguracion()
            cls._instancia = instancia
        return cls._instancia

    def _CargarConfiguracion(self) -> None:
        """Carga el YAML base y, si hay entorno activo, fusiona el YAML de entorno encima."""
        ruta_base = os.path.join(self._DIR_CONFIG, "settings-dev.yaml")
        with open(ruta_base, "r", encoding="utf-8") as f:
            self._configuracion = yaml.safe_load(f) or {}

        entorno = self.__class__._entorno_activo
        if entorno:
            ruta_entorno = os.path.join(self._DIR_CONFIG, f"settings-{entorno}.yaml")
            if os.path.exists(ruta_entorno):
                with open(ruta_entorno, "r", encoding="utf-8") as f:
                    config_entorno = yaml.safe_load(f) or {}
                self._configuracion = self._Fusionar(self._configuracion, config_entorno)
            else:
                print(
                    f"[ADVERTENCIA] No se encontró config/settings-{entorno}.yaml. "
                    f"Se usará solo la configuración base."
                )

    # ── API pública ───────────────────────────────────────────────

    def Obtener(self, *claves: str, defecto: Any = None) -> Any:
        """
        Navega las claves anidadas del YAML y retorna el valor.

        Ejemplo:
            configuracion.Obtener("timeouts", "element_wait")  → 5
            configuracion.Obtener("applications", "calculator", "backend")  → "uia"
        """
        resultado = self._configuracion
        for clave in claves:
            if isinstance(resultado, dict):
                resultado = resultado.get(clave, defecto)
            else:
                return defecto
        return resultado

    @property
    def Entorno(self) -> str:
        """Nombre del entorno activo, o 'base' si no se configuró ninguno."""
        return self.__class__._entorno_activo or "base"

    # ── Atajos tipados ────────────────────────────────────────────

    @property
    def Aplicaciones(self) -> Dict[str, Any]:
        """Sección 'applications' del YAML — definiciones de apps de escritorio."""
        return self._configuracion.get("applications", {})

    @property
    def TiemposEspera(self) -> Dict[str, Any]:
        """Sección 'timeouts' del YAML — tiempos de espera en segundos."""
        return self._configuracion.get("timeouts", {})

    @property
    def Reportes(self) -> Dict[str, Any]:
        """Sección 'reports' del YAML — rutas de salida de reportes."""
        return self._configuracion.get("reports", {})

    # ── Utilidades internas ───────────────────────────────────────

    @staticmethod
    def _Fusionar(base: Dict, override: Dict) -> Dict:
        """
        Fusión profunda (deep merge): los valores de 'override' sobreescriben
        los de 'base' clave a clave. Los dict anidados se fusionan recursivamente.
        """
        resultado = base.copy()
        for clave, valor in override.items():
            if (
                clave in resultado
                and isinstance(resultado[clave], dict)
                and isinstance(valor, dict)
            ):
                resultado[clave] = LectorConfiguracion._Fusionar(resultado[clave], valor)
            else:
                resultado[clave] = valor
        return resultado


# ── Singleton a nivel de módulo ───────────────────────────────────
# Para cambiar de entorno ANTES de usar esto, llama:
#   LectorConfiguracion.EstablecerEntorno("dev")
configuracion = LectorConfiguracion()

