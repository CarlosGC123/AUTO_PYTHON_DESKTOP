@echo off
:: ============================================================
:: limpiar_cache.bat
:: Elimina todos los directorios __pycache__ y archivos .pyc
:: del proyecto para forzar recompilación limpia.
::
:: Uso: doble clic o ejecutar desde cualquier terminal.
:: ============================================================

SET RAIZ=%~dp0..

echo.
echo  Limpiando cache de Python...
echo  Ruta raiz: %RAIZ%
echo.

:: Eliminar carpetas __pycache__
FOR /D /R "%RAIZ%" %%D IN (__pycache__) DO (
    IF EXIST "%%D" (
        ECHO  Eliminando: %%D
        RD /S /Q "%%D"
    )
)

:: Eliminar archivos .pyc sueltos
FOR /R "%RAIZ%" %%F IN (*.pyc) DO (
    ECHO  Eliminando: %%F
    DEL /Q "%%F"
)

echo.
echo  Cache eliminado correctamente.
echo.
pause

