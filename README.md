# 🖥️ AUTO-PYTHON-DESKTOP — Framework BDD de Automatización de Escritorio

> Framework de automatización de escritorio en Python para quienes vienen del mundo web
> o de Java y quieren aprender a automatizar aplicaciones Windows desde cero.

---

## 🤔 ¿Qué hace este proyecto?

Automatiza aplicaciones de escritorio de Windows de la misma forma en que Selenium automatiza
navegadores web. En vez de hacer clic y escribir manualmente en la app, el framework lo hace
por ti — y además **verifica que la aplicación funcione correctamente**.

### Ejemplo real de lo que hace este proyecto

```gherkin
Scenario: Abrir la calculadora y validar carga correcta
  Given usuario abre una calculadora        ← abre calc.exe automáticamente
  Then valida la carga correcta de la calculadora  ← verifica que el botón "=" existe y es visible
```

---

## 🆚 Si vienes de automatización web con Selenium...

| Concepto web (Selenium)        | Equivalente desktop (este framework)         |
|--------------------------------|----------------------------------------------|
| Abrir un navegador             | Abrir una app de Windows (`calc.exe`)        |
| `driver.findElement(By.id...)` | `ventana.child_window(auto_id="equalButton")`|
| DOM del navegador              | Árbol de accesibilidad de Windows (UIA)      |
| ChromeDriver / GeckoDriver     | `pywinauto` + `Desktop(backend="uia")`       |
| URL de la página               | Título de la ventana (`"Calculadora"`)       |
| Inspect del navegador (F12)    | **Accessibility Insights for Windows**       |

---

## 🆚 Si vienes de Java con Serenity/Cucumber...

| Java (Serenity + Cucumber)              | Python (este framework)                          |
|-----------------------------------------|--------------------------------------------------|
| `CucumberTestSuite.java` (runner)       | `src/test/runner/__main__.py`                    |
| `@CucumberOptions(tags = "@smoke")`     | `TAGS = "@calculadora"` en el runner             |
| `-Denvironment=dev` en VM Options       | `--entorno dev` en Parameters del Run Config     |
| `serenity.conf`                         | `config/settings.yaml` + `settings-dev.yaml`     |
| `src/main/java/.../tasks/`              | `src/main/tasks/`                                |
| `src/main/java/.../interactions/`       | `src/main/interaction/`                          |
| `src/main/java/.../pages/`              | `src/main/page/`                                 |
| `WebDriver` setup                       | `src/test/resources/driver/gestor_driver.py`     |

---

## 📐 Estructura del Proyecto

```
AUTO-PYTHON-DESKTOP/
│
├── src/
│   ├── main/                   ← Lógica reutilizable del framework (equivalente a src/main/java)
│   │   ├── tasks/
│   │   │   └── cargar_driver.py          ← "Abrir la app" — lee el entorno y lanza la aplicación
│   │   ├── interaction/
│   │   │   └── elemento_es_visible.py    ← "¿Existe este elemento?" — valida con reintentos
│   │   ├── page/
│   │   │   └── pagina_calculadora.py     ← Localizadores de la UI (equivalente al Page Object)
│   │   ├── question/                     ← (reservado para consultas de estado futuras)
│   │   ├── hooks/                        ← (reservado para hooks reutilizables)
│   │   └── util/
│   │       ├── lector_configuracion.py   ← Lee y fusiona los archivos YAML de configuración
│   │       └── registrador.py            ← Logger con colores para la consola
│   │
│   └── test/                   ← Infraestructura y recursos de prueba (equivalente a src/test/java)
│       ├── resources/
│       │   ├── driver/
│       │   │   └── gestor_driver.py      ← Abre, localiza y cierra la ventana de la app
│       │   └── features/
│       │       ├── calculadora.feature   ← Escenarios escritos en Gherkin (lenguaje natural)
│       │       ├── environment.py        ← Hooks de Behave: setup y teardown automático
│       │       └── steps/
│       │           └── CalculadoraSteps.py ← Conecta cada línea Gherkin con el código Python
│       └── runner/
│           └── __main__.py               ← Punto de entrada — equivalente a CucumberTestSuite.java
│
├── config/
│   ├── settings.yaml           ← Configuración base (apps, timeouts, rutas de reportes)
│   ├── settings-dev.yaml       ← Valores específicos del entorno DEV
│   └── settings-qa.yaml        ← Valores específicos del entorno QA
│
├── reports/
│   ├── allure-results/         ← Resultados JSON generados automáticamente (no subir a Git)
│   └── screenshots/fallos/     ← Capturas automáticas cuando falla un test (no subir a Git)
│
├── behave.ini                  ← Configuración de Behave (rutas, formato, opciones)
├── pytest.ini                  ← Configuración de pytest (alternativa a behave)
└── requirements.txt            ← Lista de dependencias Python del proyecto
```

---

## 🏛️ Cómo fluye una prueba — Patrón Screenplay

El **Patrón Screenplay** organiza el código en capas para que cada clase tenga una sola
responsabilidad. Es el mismo patrón que usa Serenity en Java.

```
┌─────────────────────────────────────────────────────────────────┐
│  1. GHERKIN (.feature)                                          │
│     El tester escribe el escenario en lenguaje natural.         │
│     "Given usuario abre una calculadora"                        │
└───────────────────────┬─────────────────────────────────────────┘
                        │ Behave lo conecta con...
┌───────────────────────▼─────────────────────────────────────────┐
│  2. STEP DEFINITIONS (steps/CalculadoraSteps.py)                │
│     Traduce cada línea Gherkin a una llamada Python.            │
│     Sin lógica de UI — solo orquesta las clases del framework.  │
└──────────┬──────────────────────────────────┬───────────────────┘
           │                                  │
┌──────────▼──────────┐            ┌──────────▼──────────────────┐
│  3. TASKS           │            │  3. INTERACTIONS             │
│  (main/tasks/)      │            │  (main/interaction/)         │
│  "Qué hace el actor"│            │  "Cómo verificamos estado"   │
│  CargarDriver:      │            │  ElementoEsVisible:          │
│  abre la aplicación │            │  ¿el elemento existe?        │
└──────────┬──────────┘            └──────────┬───────────────────┘
           │                                  │
┌──────────▼──────────────────────────────────▼───────────────────┐
│  4. PAGE OBJECTS (main/page/)                                   │
│     Define DÓNDE están los elementos en la UI.                  │
│     PaginaCalculadora → boton_igual (auto_id="equalButton")     │
└──────────────────────────┬──────────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────────┐
│  5. DRIVER (test/resources/driver/gestor_driver.py)             │
│     Gestiona el ciclo de vida de la app (abrir/cerrar).         │
│     Usa pywinauto para encontrar la ventana en Windows.         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔧 Herramientas que usa este proyecto

### pywinauto — el "Selenium" del escritorio
Librería Python que controla aplicaciones Windows mediante el árbol de accesibilidad (UIA).
Encuentra elementos por `auto_id`, `title`, `control_type`, etc.

```python
# Selenium (web):
driver.find_element(By.ID, "equalButton")

# pywinauto (desktop):
ventana.child_window(auto_id="equalButton", control_type="Button")
```

### Behave — el "Cucumber" de Python
Framework BDD que ejecuta archivos `.feature` escritos en Gherkin y los conecta con
funciones Python mediante decoradores `@given`, `@when`, `@then`.

### Accessibility Insights for Windows — el "Inspector de elementos" del escritorio
Herramienta gratuita de Microsoft que muestra el árbol de accesibilidad de cualquier app,
igual que el panel F12 del navegador muestra el DOM.
> 📥 Descarga: https://accessibilityinsights.io/downloads/

---

## ⚠️ Nota técnica importante — Apps UWP (Calculadora, Notepad en Win 11...)

Las apps modernas de Windows (tipo UWP) **no funcionan** con el método tradicional de buscar
por proceso. Cuando ejecutas `calc.exe`, la ventana real aparece bajo un proceso diferente
llamado `ApplicationFrameHost.exe`.

```python
# ❌ No funciona para UWP — solo busca en el proceso lanzado
app = Application().start("calc.exe")
ventana = app.window(title_re="Calculadora")

# ✅ Correcto — busca en TODOS los procesos del escritorio
from pywinauto import Desktop
ventana = Desktop(backend="uia").window(title_re="Calculadora|Calculator")
```

Este framework ya maneja esto automáticamente en `GestorDriverEscritorio`.

---

## 🚀 Instalación paso a paso

### Requisitos previos
- Python 3.10 o superior → https://www.python.org/downloads/
- PyCharm Community o Professional → https://www.jetbrains.com/pycharm/
- Git (opcional) → https://git-scm.com/

### 1. Crear y activar el entorno virtual

```powershell
cd "C:\SCRIPTS REPOSITORY\AUTO-PYTHON-DESKTOP"
python -m venv .venv
.venv\Scripts\activate
```

### 2. Instalar dependencias

```powershell
pip install -r requirements.txt
```

### 3. Instalar Allure CLI (para ver reportes HTML)

```powershell
# Con Scoop (recomendado)
scoop install allure

# Con Chocolatey
choco install allure
```

---

## ▶️ Ejecutar las pruebas

### Forma principal — Run Configuration en PyCharm

El runner equivale al `CucumberTestSuite.java` de Java.
El **tag** se elige dentro del archivo runner. El Run Configuration solo controla el entorno.

**Configuración del Run Configuration:**

| Campo           | Valor                                                         |
|-----------------|---------------------------------------------------------------|
| **Script path** | `src/test/runner/__main__.py`                                 |
| **Parameters**  | `--entorno dev`                                               |
| **Working dir** | `$PROJECT_DIR$`                                               |

**Para cambiar qué suite ejecutar**, edita la constante `TAGS` en el runner:

```python
# src/test/runner/__main__.py

TAGS = "@calculadora"   # ← solo escenarios de la Calculadora
TAGS = "@humo"          # ← solo smoke tests
TAGS = "@TEST_1"        # ← solo el escenario TEST_1
TAGS = None             # ← ejecuta TODOS los escenarios
```

> El runner usa `ParseArgs()` y `Main()` internamente — no necesitas modificarlos.

### Forma alternativa — Línea de comandos

```powershell
# Activar el entorno virtual primero
.venv\Scripts\activate

# Ejecutar todos los escenarios
behave src/test/resources/features

# Ejecutar solo un tag
behave src/test/resources/features --tags @calculadora

# Con entorno específico
$env:TEST_ENV="dev"; behave src/test/resources/features --tags @calculadora
```

---

## 🌍 Entornos (dev / qa / prod)

El entorno se pasa desde el Run Configuration con `--entorno dev`.
Esto carga automáticamente el archivo de configuración correspondiente:

| Parámetro        | Archivo cargado                                          |
|------------------|----------------------------------------------------------|
| `--entorno dev`  | `config/settings.yaml` + `config/settings-dev.yaml`     |
| `--entorno qa`   | `config/settings.yaml` + `config/settings-qa.yaml`      |
| *(sin entorno)*  | Solo `config/settings.yaml`                             |

Los valores del archivo de entorno **sobreescriben** los de la configuración base.

---

## 🏷️ Etiquetas (Tags)

Las etiquetas permiten ejecutar solo un subconjunto de pruebas.
Se definen en el archivo `.feature` y se filtran en el runner.

```gherkin
@calculadora                        ← tag a nivel de Feature (aplica a todos los escenarios)
Feature: Calculadora — Carga inicial

  @humo                             ← tag a nivel de Scenario (solo ese escenario)
  Scenario: Abrir la calculadora y validar carga correcta
    Given usuario abre una calculadora
    Then valida la carga correcta de la calculadora
```

| Etiqueta       | Descripción                                        |
|----------------|----------------------------------------------------|
| `@calculadora` | Todos los escenarios de la Calculadora             |
| `@humo`        | Pruebas rápidas de verificación inicial (smoke)    |
| `@regresion`   | Suite completa de regresión                        |
| `@wip`         | En desarrollo — excluir de la ejecución en CI/CD   |

---

## 📄 Ejemplo completo — Flujo de un escenario

### 1. El escenario en Gherkin (`calculadora.feature`)

```gherkin
@calculadora
Feature: Calculadora — Carga inicial

  Scenario: Abrir la calculadora y validar carga correcta
    Given usuario abre una calculadora
    Then valida la carga correcta de la calculadora
```

### 2. Los steps conectan Gherkin con Python (`CalculadoraSteps.py`)

```python
@given("usuario abre una calculadora")
def PasoAbrirCalculadora(context):
    tarea = CargarDriver()
    context.gestor = tarea.Abrir("calculator")

@then("valida la carga correcta de la calculadora")
def PasoValidarCarga(context):
    pagina   = PaginaCalculadora(context.gestor)
    elemento = pagina.BotonIgual
    visible  = ElementoEsVisible(elemento, reintentos_max=3).Verificar()
    assert visible, "La Calculadora no cargó — el botón '=' no es visible"
```

### 3. El Page Object define los localizadores (`PaginaCalculadora.py`)

```python
class PaginaCalculadora:
    BOTON_IGUAL = {"auto_id": "equalButton", "control_type": "Button"}

    @property
    def BotonIgual(self):
        return self._gestor.ObtenerVentana("calculator").child_window(**self.BOTON_IGUAL)
```

### 4. El resultado en consola

```
[Runner] Entorno   : DEV
[Runner] Tags      : @calculadora
[Runner] Ejecutando: behave --color --no-capture --tags @calculadora

@calculadora
Feature: Calculadora — Carga inicial

  Scenario: Abrir la calculadora y validar carga correcta
    Given usuario abre una calculadora        ✓
    Then valida la carga correcta de la calculadora  ✓

1 feature passed, 0 failed, 0 skipped
1 scenario passed, 0 failed, 0 skipped
2 steps passed, 0 failed, 0 skipped
```

---

## 📊 Reportes

### Allure (reporte HTML interactivo)

```powershell
# Ver el reporte en el navegador
allure serve reports/allure-results
```

### Screenshots automáticos en fallos

Cuando un escenario falla, se guarda una captura en:
```
reports/screenshots/fallos/FALLO_<nombre_escenario>_<timestamp>.png
```

---

## 🗂️ Referencia rápida de archivos

| Archivo | ¿Para qué sirve? |
|---|---|
| `src/test/runner/__main__.py` | Punto de entrada — elige el tag y lanza Behave |
| `src/test/resources/features/calculadora.feature` | Escenarios en Gherkin (lenguaje natural) |
| `src/test/resources/features/steps/CalculadoraSteps.py` | Conecta Gherkin con el código Python |
| `src/test/resources/features/environment.py` | Cierra la app automáticamente al finalizar cada test |
| `src/test/resources/driver/gestor_driver.py` | Abre, localiza y cierra la ventana de la app |
| `src/main/tasks/cargar_driver.py` | Tarea: lanza la aplicación según el entorno |
| `src/main/interaction/elemento_es_visible.py` | Interacción: verifica si un elemento existe con reintentos |
| `src/main/page/pagina_calculadora.py` | Localizadores de la UI de la Calculadora |
| `src/main/util/lector_configuracion.py` | Lee y combina los archivos YAML de configuración |
| `config/settings.yaml` | Configuración central: apps, timeouts, reportes |
| `behave.ini` | Opciones de Behave: rutas, colores, captura de logs |
| `requirements.txt` | Dependencias del proyecto (`pip install -r requirements.txt`) |
