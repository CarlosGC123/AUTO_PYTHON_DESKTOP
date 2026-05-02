"""
GESTOR DE DRIVER DE ESCRITORIO
================================
Responsabilidad única: ciclo de vida de aplicaciones desktop.

NOTA TÉCNICA — apps UWP (Calculator, Notepad Win11):
  Al ejecutar calc.exe, Windows lanza el proceso lanzador pero la ventana real
  aparece dentro de 'ApplicationFrameHost.exe' (proceso diferente).
  Por eso se usa Desktop(backend) en lugar de app.window() — Desktop busca
  en TODOS los procesos del escritorio, no solo en el que se inició.
"""
import time
from typing import Any, Dict

from pywinauto import Application, Desktop

from main.util.LectorConfiguracion import configuracion


class GestorDriverEscritorio:
    """Gestiona el ciclo de vida de las aplicaciones desktop durante las pruebas."""

    def __init__(self) -> None:
        self._aplicaciones: Dict[str, Application] = {}  # nombre_app → instancia Application
        self._ventanas     = {}   # nombre_app → ventana principal (cacheada)

    def IniciarAplicacion(self, nombre_app: str) -> None:
        """Lanza la aplicación y localiza su ventana principal."""
        config     = self.RequerirConfiguracion(nombre_app)
        ejecutable = config["executable"]
        backend    = config.get("backend", "uia")
        timeout    = config.get("window_timeout", 15)
        title_regex = config.get("title_regex", ejecutable)

        print(f"\n[Driver] ── Iniciando: {nombre_app} ──────────────────────")
        print(f"[Driver] Ejecutable  : {ejecutable}")
        print(f"[Driver] Título regex: {title_regex}")
        print(f"[Driver] Backend     : {backend}")

        print(f"[Driver] Cerrando ventanas previas de '{nombre_app}'...")
        self.CerrarProcesosExistentes(title_regex, backend)
        time.sleep(1.5)

        print(f"[Driver] Lanzando {ejecutable}...")
        app = Application(backend=backend).start(ejecutable)
        self._aplicaciones[nombre_app] = app

        # Las apps UWP necesitan más tiempo para mostrar su ventana
        print(f"[Driver] Esperando que aparezca la ventana...")
        time.sleep(4)

        escritorio = Desktop(backend=backend)
        if "title_regex" in config:
            ventana = escritorio.window(title_re=config["title_regex"])
        elif "title" in config:
            ventana = escritorio.window(title=config["title"])
        else:
            ventana = app.top_window()

        print(f"[Driver] Esperando visibilidad (timeout={timeout}s)...")
        ventana.wait("visible", timeout=timeout)
        self._ventanas[nombre_app] = ventana
        print(f"[Driver] ✓ '{nombre_app}' lista y visible\n")

    @staticmethod
    def CerrarProcesosExistentes(title_regex: str, backend: str) -> None:
        """Cierra todas las ventanas abiertas que coincidan con el título."""
        try:
            escritorio = Desktop(backend=backend)
            ventanas   = escritorio.windows(title_re=title_regex)
            if ventanas:
                print(f"[Driver] Cerrando {len(ventanas)} ventana(s) existente(s)...")
            for ventana in ventanas:
                try:
                    ventana.close()
                except Exception:
                    pass
            if ventanas:
                time.sleep(1)
        except Exception:
            pass

    def ObtenerVentana(self, nombre_app: str) -> Any:
        """Retorna la ventana principal ya cacheada."""
        if nombre_app not in self._ventanas:
            raise RuntimeError(
                f"La ventana de '{nombre_app}' no está disponible. "
                f"¿Llamaste a IniciarAplicacion('{nombre_app}') primero?"
            )
        return self._ventanas[nombre_app]

    def CerrarAplicacion(self, nombre_app: str) -> None:
        """
        Cierra una aplicación específica.

        Para apps UWP (Calculator, Notepad Win11), la ventana real vive en
        ApplicationFrameHost.exe — no se cierra matando el proceso lanzador.
        Por eso se cierra la VENTANA primero y luego se mata el proceso como respaldo.
        """
        print(f"[Driver] Cerrando '{nombre_app}'...")

        # 1. Cerrar la ventana directamente (único método que funciona en apps UWP)
        if nombre_app in self._ventanas:
            try:
                self._ventanas[nombre_app].close()
            except Exception:
                pass
            self._ventanas.pop(nombre_app, None)

        # 2. Matar el proceso lanzador como respaldo
        if nombre_app in self._aplicaciones:
            try:
                self._aplicaciones[nombre_app].kill()
            except Exception:
                pass
            del self._aplicaciones[nombre_app]

        print(f"[Driver] ✓ '{nombre_app}' cerrada")

    def CerrarTodo(self) -> None:
        """Cierra todas las aplicaciones abiertas."""
        if not self._aplicaciones:
            return
        print(f"\n[Driver] Cerrando todas las aplicaciones...")
        for nombre in list(self._aplicaciones.keys()):
            self.CerrarAplicacion(nombre)

    def RequerirConfiguracion(self, nombre_app: str) -> Dict[str, Any]:
        """Obtiene la configuración de una app o lanza ValueError si no existe."""
        if nombre_app not in configuracion.Aplicaciones:
            raise ValueError(
                f"'{nombre_app}' no encontrada en config/settings.yaml. "
                f"Disponibles: {list(configuracion.Aplicaciones.keys())}"
            )
        return configuracion.Aplicaciones[nombre_app]
