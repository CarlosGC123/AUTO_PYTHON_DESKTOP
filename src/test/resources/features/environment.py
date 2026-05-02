"""
environment.py — Punto de entrada de hooks de Behave
======================================================
Behave exige que este archivo se llame exactamente 'environment.py'
y esté en el mismo directorio que las features. No puede moverse.

Responsabilidad única: delegar cada hook a HooksCicloVida.
La lógica real vive en src/main/hooks/HooksCicloVida.py.
"""
import os
import sys

# Raíz del proyecto (4 niveles arriba de este archivo)
_aqui = os.path.dirname(os.path.abspath(__file__))
_raiz = os.path.normpath(os.path.join(_aqui, "..", "..", "..", ".."))
_src  = os.path.join(_raiz, "src")
for ruta in (_raiz, _src):
    if ruta not in sys.path:
        sys.path.insert(0, ruta)

from main.hooks.HooksCicloVida import HooksCicloVida

def after_scenario(context, scenario):
    HooksCicloVida.despues_de_escenario(context, scenario)

def after_all(context):
    HooksCicloVida.despues_de_todo(context)
