"""
Runner principal del proyecto AUTO-PYTHON-DESKTOP.
Equivalente al CucumberTestSuite de Java — vive en src/test/runner/.

Responsabilidad única: orquestar la ejecución de la suite.
  - El QA solo modifica TAGS para elegir qué escenarios ejecutar.
  - La validación y activación del entorno las delega a GestionEntorno.
  - Los argumentos de behave los construye a partir de los parámetros recibidos.
"""

import os
import sys
import argparse
from behave.__main__ import main as behave_main
from main.util.GestionEntorno import GestionEntorno

# ── Configurar sys.path ANTES de cualquier import del proyecto ────────────────
# Necesario para que Python encuentre los módulos de src/main y src/test
_runner_dir = os.path.dirname(os.path.abspath(__file__))
_src        = os.path.normpath(os.path.join(_runner_dir, "..", ".."))
_raiz       = os.path.normpath(os.path.join(_runner_dir, "..", "..", ".."))

for _p in (_raiz, _src):
    if _p not in sys.path:
        sys.path.insert(0, _p)


# Habilitar colores ANSI en Windows (PyCharm, PowerShell, CMD)
try:
    import colorama
    colorama.init(autoreset=True)
except ImportError:
    pass


def ParseArgs():
    parser = argparse.ArgumentParser(description="Runner de pruebas de escritorio")
    parser.add_argument("--entorno", "-e", default="dev",
                        help="Entorno de ejecución: dev | qa | prod (default: dev)")
    parser.add_argument("--stop", "-s", action="store_true", default=False,
                        help="Detener al primer fallo")
    return parser.parse_args()
# ─────────────────────────────────────────────────────────────────────────────

TAGS = "@presionar_5"

def Main():
    args = ParseArgs()

    GestionEntorno.Validar(args.entorno)   # ← aborta aquí si el entorno no existe
    GestionEntorno.Activar(args.entorno)   # ← activa TEST_ENV + LectorConfiguracion

    os.environ["PYTHONIOENCODING"] = "utf-8"

    print(f"[Runner] Entorno   : {args.entorno.upper()}")
    print(f"[Runner] Tags      : {TAGS if TAGS else 'TODOS'}")

    behave_args = ["--color", "--no-capture"]
    if TAGS:
        behave_args += ["--tags", TAGS]
    if args.stop:
        behave_args += ["--stop"]

    print(f"[Runner] Ejecutando: behave {' '.join(behave_args)}\n")

    os.chdir(GestionEntorno.RaizProyecto())
    sys.argv = ["behave"] + behave_args
    behave_main()


if __name__ == "__main__":
    Main()
