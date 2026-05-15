"""
Fix script for the 4 remaining [shrink] frames that failed in the first run.
Uses exact content from the file.
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO PYTHON DESKTOP\clase4.tex'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

splits = []

# ─────────────────────────────────────────────────────────────────────────────
# util/ --- Helpers del Framework
# ─────────────────────────────────────────────────────────────────────────────
OLD_UTIL = (
	"\t\\begin{frame}[shrink=20]{\\faWrench\\ Librer\\'ias Base: \\texttt{util/} --- Helpers del Framework}\n"
	"\t\t\\vspace{-0.8em}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ util/:} Utilidades transversales que \\textbf{no conocen al SUT}. Son reutilizables en cualquier proyecto. Ninguna otra capa debe duplicar su l\\'ogica.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{columns}\n"
	"\t\t\t\\column{0.5\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\textbf{\\faMap\\ util/Target.py}\\\\[2pt]\n"
	"\t\t\t\tDescriptor inmutable de un elemento UI:\n"
	"\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryblue}{\\faArrowRight}, leftmargin=*]\n"
	"\t\t\t\t\t\\item \\texttt{.alias} --- nombre legible\n"
	"\t\t\t\t\t\\item \\texttt{.auto\\_id} --- localizador UIA\n"
	"\t\t\t\t\t\\item \\texttt{.ventana} --- nombre de ventana\n"
	"\t\t\t\t\t\\item \\texttt{.ObtenerElemento(gestor)} --- resuelve en runtime\n"
	"\t\t\t\t\\end{itemize}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\begin{advantagebox}\n"
	"\t\t\t\t\\textbf{\\faCog\\ util/GestionEntorno.py}\\\\[2pt]\n"
	"\t\t\t\tLee la variable de entorno \\texttt{TEST\\_ENV} (\\texttt{dev} / \\texttt{qa}) y selecciona el archivo de configuraci\\'on correspondiente.\n"
	"\t\t\t\\end{advantagebox}\n"
	"\t\t\t\\column{0.5\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\textbf{\\faCog\\ util/LectorConfiguracion.py}\\\\[2pt]\n"
	"\t\t\t\tLee \\texttt{settings-\\{entorno\\}.yaml}:\\\\[2pt]\n"
	"\t\t\t\t\\texttt{LectorConfiguracion}\\\\\n"
	"\t\t\t\t\\texttt{\\ .EstablecerEntorno(\"dev\")}\\\\\n"
	"\t\t\t\t\\texttt{LectorConfiguracion}\\\\\n"
	"\t\t\t\t\\texttt{\\ .ObtenerApp(\"calculator\")}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\begin{infobox}\n"
	"\t\t\t\t\\textbf{\\faLightbulbO\\ Regla de Dise\\~no:}\\\\\n"
	"\t\t\t\tNing\\'un archivo fuera de \\texttt{util/} debe leer YAML directamente ni acceder a \\texttt{os.environ}. Todo pasa por los helpers de \\texttt{util/}.\n"
	"\t\t\t\\end{infobox}\n"
	"\t\t\\end{columns}\n"
	"\t\\end{frame}"
)

NEW_UTIL = (
	"\t\\begin{frame}{\\faWrench\\ Librer\\'ias Base: \\texttt{util/} --- Target y Gesti\\'on de Entorno}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ util/:} Utilidades transversales que \\textbf{no conocen al SUT}. Son reutilizables en cualquier proyecto. Ninguna otra capa debe duplicar su l\\'ogica.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\textbf{\\faMap\\ util/Target.py} --- Descriptor inmutable de un elemento UI:\\\\[4pt]\n"
	"\t\t\t\\begin{columns}\n"
	"\t\t\t\t\\column{0.5\\textwidth}\n"
	"\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryblue}{\\faArrowRight}, leftmargin=*]\n"
	"\t\t\t\t\t\\item \\texttt{.alias} --- nombre legible del elemento\n"
	"\t\t\t\t\t\\item \\texttt{.auto\\_id} --- localizador UIA (Automation ID)\n"
	"\t\t\t\t\\end{itemize}\n"
	"\t\t\t\t\\column{0.5\\textwidth}\n"
	"\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryblue}{\\faArrowRight}, leftmargin=*]\n"
	"\t\t\t\t\t\\item \\texttt{.ventana} --- nombre de la ventana destino\n"
	"\t\t\t\t\t\\item \\texttt{.ObtenerElemento(gestor)} --- resuelve en runtime\n"
	"\t\t\t\t\\end{itemize}\n"
	"\t\t\t\\end{columns}\n"
	"\t\t\\end{keybox}\n"
	"\t\t\\begin{advantagebox}\n"
	"\t\t\t\\textbf{\\faCog\\ util/GestionEntorno.py}\\\\[4pt]\n"
	"\t\t\tLee la variable de entorno \\texttt{TEST\\_ENV} (\\texttt{dev} / \\texttt{qa}) y selecciona el archivo de configuraci\\'on correspondiente. Centraliza la l\\'ogica de entorno en un \\textbf{\\'unico punto}.\n"
	"\t\t\\end{advantagebox}\n"
	"\t\\end{frame}\n"
	"\n"
	"\t\\begin{frame}{\\faWrench\\ Librer\\'ias Base: \\texttt{util/} --- LectorConfiguraci\\'on y Reglas}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\textbf{\\faCog\\ util/LectorConfiguracion.py} --- Lee \\texttt{settings-\\{entorno\\}.yaml}:\\\\[6pt]\n"
	"\t\t\t\\texttt{LectorConfiguracion.EstablecerEntorno(\"dev\")}\\\\[4pt]\n"
	"\t\t\t\\texttt{nombre\\_exe = LectorConfiguracion.ObtenerApp(\"calculator\")}\\\\[4pt]\n"
	"\t\t\t\\texttt{\\# Retorna: \"calc.exe\"  (le\\'ido desde settings-dev.yaml)}\n"
	"\t\t\\end{keybox}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faLightbulbO\\ Regla de Dise\\~no de \\texttt{util/}:}\n"
	"\t\t\t\\begin{itemize}[label=\\textcolor{primaryblue}{\\faArrowRight}, leftmargin=*]\n"
	"\t\t\t\t\\item Ning\\'un archivo \\textbf{fuera de \\texttt{util/}} debe leer YAML directamente\n"
	"\t\t\t\t\\item Ning\\'un archivo fuera de \\texttt{util/} debe acceder a \\texttt{os.environ}\n"
	"\t\t\t\t\\item \\textbf{Todo} acceso a configuraci\\'on y entorno pasa por los helpers de \\texttt{util/}\n"
	"\t\t\t\t\\item Esto garantiza que cambiar de fuente de config (YAML $\\rightarrow$ DB) solo afecta \\texttt{util/}\n"
	"\t\t\t\\end{itemize}\n"
	"\t\t\\end{infobox}\n"
	"\t\\end{frame}"
)

# ─────────────────────────────────────────────────────────────────────────────
# tasks/CargarDriver.py
# ─────────────────────────────────────────────────────────────────────────────
OLD_TASKS = (
	"\t\\begin{frame}[shrink=20]{\\faBuilding\\ L\\'ogica de Negocio: \\texttt{tasks/CargarDriver.py}}\n"
	"\t\t\\vspace{-0.5em}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Task} representa \\textbf{qu\\'e hace el usuario a nivel funcional}. \\texttt{CargarDriver} abre la aplicaci\\'on y retorna el gestor (driver de pywinauto).\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{columns}\n"
	"\t\t\t\\column{0.6\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\small\n"
	"\t\t\t\t\\texttt{class CargarDriver:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ def \\_\\_init\\_\\_(self):}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ entorno = os.getenv(\"TEST\\_ENV\")}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ if entorno:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ LectorConfiguracion}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ \\ .EstablecerEntorno(entorno)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ self.gestor = GestorDriverEscritorio()}\\\\[3pt]\n"
	"\t\t\t\t\\texttt{\\ \\ def Abrir(self, nombre\\_app: str)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ -> GestorDriverEscritorio:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ self.gestor.IniciarAplicacion(}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ nombre\\_app)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ return self.gestor}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\column{0.38\\textwidth}\n"
	"\t\t\t\\begin{advantagebox}\n"
	"\t\t\t\t\\textbf{\\faCheckCircle\\ Uso en el step \\texttt{Dado que:}}\\\\[4pt]\n"
	"\t\t\t\t\\texttt{context.gestor =}\\\\\n"
	"\t\t\t\t\\texttt{\\ CargarDriver().Abrir(}\\\\\n"
	"\t\t\t\t\\texttt{\\ \\ 'calculator')}\\\\[4pt]\n"
	"\t\t\t\tEl \\texttt{context.gestor} se pasa a todas las Interactions y Questions del escenario.\n"
	"\t\t\t\\end{advantagebox}\n"
	"\t\t\t\\begin{infobox}\n"
	"\t\t\t\t\\textbf{\\faKey\\ Nombre de la app} (\\texttt{'calculator'}) es la clave en \\texttt{settings-dev.yaml} --- no una ruta al .exe.\n"
	"\t\t\t\\end{infobox}\n"
	"\t\t\\end{columns}\n"
	"\t\\end{frame}"
)

NEW_TASKS = (
	"\t\\begin{frame}{\\faBuilding\\ L\\'ogica de Negocio: \\texttt{tasks/CargarDriver.py} --- C\\'odigo}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Task} representa \\textbf{qu\\'e hace el usuario a nivel funcional}. \\texttt{CargarDriver} abre la aplicaci\\'on y retorna el gestor (driver de pywinauto).\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\texttt{class CargarDriver:}\\\\[4pt]\n"
	"\t\t\t\\texttt{\\ \\ def \\_\\_init\\_\\_(self):}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ entorno = os.getenv(\"TEST\\_ENV\")}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ if entorno:}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ LectorConfiguracion.EstablecerEntorno(entorno)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ self.gestor = GestorDriverEscritorio()}\\\\[6pt]\n"
	"\t\t\t\\texttt{\\ \\ def Abrir(self, nombre\\_app: str) -> GestorDriverEscritorio:}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ self.gestor.IniciarAplicacion(nombre\\_app)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ return self.gestor}\n"
	"\t\t\\end{keybox}\n"
	"\t\\end{frame}\n"
	"\n"
	"\t\\begin{frame}{\\faBuilding\\ L\\'ogica de Negocio: \\texttt{tasks/CargarDriver.py} --- Uso y Concepto}\n"
	"\t\t\\begin{advantagebox}\n"
	"\t\t\t\\textbf{\\faCheckCircle\\ Uso en el step \\texttt{Dado que la calculadora est\\'a abierta}:}\\\\[6pt]\n"
	"\t\t\t\\texttt{context.gestor = CargarDriver().Abrir('calculator')}\\\\[4pt]\n"
	"\t\t\tEl \\texttt{context.gestor} resultante se pasa a todas las \\textbf{Interactions} y \\textbf{Questions} del mismo escenario.\n"
	"\t\t\\end{advantagebox}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faKey\\ \\textquestiondown Qu\\'e es \\texttt{'calculator'}?}\\\\[4pt]\n"
	"\t\t\tEs la \\textbf{clave} en \\texttt{settings-dev.yaml}, no una ruta al .exe. La Task no sabe d\\'onde vive el ejecutable --- eso lo sabe el YAML. As\\'i se cambia el entorno sin tocar el c\\'odigo.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{warningbox}\n"
	"\t\t\t\\textbf{\\faArrowRight\\ Principio:} Las Tasks representan \\textbf{qu\\'e hace el usuario}, no c\\'omo se hace t\\'ecnicamente. El c\\'omo lo implementan las Interactions.\n"
	"\t\t\\end{warningbox}\n"
	"\t\\end{frame}"
)

# ─────────────────────────────────────────────────────────────────────────────
# interaction/HacerClick.py
# ─────────────────────────────────────────────────────────────────────────────
OLD_CLICK = (
	"\t\\begin{frame}[shrink=20]{\\faMousePointer\\ L\\'ogica de Negocio: \\texttt{interaction/HacerClick.py}}\n"
	"\t\t\\vspace{-0.5em}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Interaction} es una acci\\'on at\\'omica reutilizable. \\texttt{HacerClick} verifica visibilidad y estado habilitado \\textbf{antes} de hacer clic --- siempre.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{columns}\n"
	"\t\t\t\\column{0.6\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\small\n"
	"\t\t\t\t\\texttt{class HacerClick:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ def \\_\\_init\\_\\_(self, target: Target):}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ self.\\_target = target}\\\\[3pt]\n"
	"\t\t\t\t\\texttt{\\ \\ def Ejecutar(self, gestor) -> None:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ alias = self.\\_target.alias}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ assert ElementoEsVisible(}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ self.\\_target, 6, 3.0)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ .Verificar(gestor), f\"...\"}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ assert ElementoEsClickable(}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ self.\\_target, 4, 3.0)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ .Verificar(gestor), f\"...\"}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ self.\\_target.ObtenerElemento(}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ \\ gestor).click\\_input()}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\column{0.38\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\textbf{\\faGears\\ Uso en un step:}\\\\[2pt]\n"
	"\t\t\t\t\\texttt{HacerClick(}\\\\\n"
	"\t\t\t\t\\texttt{\\ CalculadoraPage}\\\\\n"
	"\t\t\t\t\\texttt{\\ \\ .BOTON\\_5}\\\\\n"
	"\t\t\t\t\\texttt{).Ejecutar(}\\\\\n"
	"\t\t\t\t\\texttt{\\ context.gestor}\\\\\n"
	"\t\t\t\t\\texttt{)}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\begin{advantagebox}\n"
	"\t\t\t\t\\textbf{\\faArrowRight\\ Task vs Interaction:}\\\\\n"
	"\t\t\t\t\\textbf{Task} = qu\\'e hace el usuario\\\\\n"
	"\t\t\t\t\\textbf{Interaction} = c\\'omo lo ejecuta\\\\\n"
	"\t\t\t\tLos steps llaman Tasks.\\\\\n"
	"\t\t\t\tLas Tasks llaman Interactions.\n"
	"\t\t\t\\end{advantagebox}\n"
	"\t\t\\end{columns}\n"
	"\t\\end{frame}"
)

NEW_CLICK = (
	"\t\\begin{frame}{\\faMousePointer\\ L\\'ogica de Negocio: \\texttt{interaction/HacerClick.py} --- C\\'odigo}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Interaction} es una acci\\'on at\\'omica reutilizable. \\texttt{HacerClick} verifica visibilidad y estado habilitado \\textbf{antes} de hacer clic.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\texttt{class HacerClick:}\\\\[4pt]\n"
	"\t\t\t\\texttt{\\ \\ def \\_\\_init\\_\\_(self, target: Target):}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ self.\\_target = target}\\\\[6pt]\n"
	"\t\t\t\\texttt{\\ \\ def Ejecutar(self, gestor) -> None:}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ assert ElementoEsVisible(self.\\_target, 6, 3.0).Verificar(gestor)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ assert ElementoEsClickable(self.\\_target, 4, 3.0).Verificar(gestor)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ self.\\_target.ObtenerElemento(gestor).click\\_input()}\n"
	"\t\t\\end{keybox}\n"
	"\t\\end{frame}\n"
	"\n"
	"\t\\begin{frame}{\\faMousePointer\\ L\\'ogica de Negocio: \\texttt{interaction/HacerClick.py} --- Uso}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\textbf{\\faGears\\ Uso en un step @when:}\\\\[6pt]\n"
	"\t\t\t\\texttt{HacerClick(CalculadoraPage.BOTON\\_5).Ejecutar(context.gestor)}\n"
	"\t\t\\end{keybox}\n"
	"\t\t\\begin{advantagebox}\n"
	"\t\t\t\\textbf{\\faArrowRight\\ Task vs Interaction --- la distinci\\'on clave:}\\\\[4pt]\n"
	"\t\t\t\\textbf{Task} = qu\\'e hace el usuario a nivel funcional (ej: \\texttt{CargarDriver.Abrir()})\\\\[2pt]\n"
	"\t\t\t\\textbf{Interaction} = c\\'omo se ejecuta t\\'ecnicamente (ej: \\texttt{HacerClick.Ejecutar()})\\\\[4pt]\n"
	"\t\t\tLos \\textbf{steps} llaman Tasks. Las \\textbf{Tasks} llaman Interactions. Las \\textbf{Interactions} usan Questions para precondiciones.\n"
	"\t\t\\end{advantagebox}\n"
	"\t\t\\begin{warningbox}\n"
	"\t\t\t\\textbf{\\faExclamationTriangle\\ Importante:} \\texttt{HacerClick} \\textbf{nunca} hace clic sin verificar primero visibilidad y estado habilitado. Esto evita falsos positivos por elementos no listos.\n"
	"\t\t\\end{warningbox}\n"
	"\t\\end{frame}"
)

# ─────────────────────────────────────────────────────────────────────────────
# question/ElementoEsVisible.py
# ─────────────────────────────────────────────────────────────────────────────
OLD_QUESTION = (
	"\t\\begin{frame}[shrink=20]{\\faSearch\\ L\\'ogica de Negocio: \\texttt{question/ElementoEsVisible.py}}\n"
	"\t\t\\vspace{-0.5em}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Question} verifica el estado del SUT. Retorna \\texttt{bool} sin hacer acciones --- solo observa. Se usa en \\texttt{assert} para confirmar resultados esperados.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{columns}\n"
	"\t\t\t\\column{0.6\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\small\n"
	"\t\t\t\t\\texttt{class ElementoEsVisible:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ def \\_\\_init\\_\\_(self, target: Target,}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ reintentos\\_max: int = 3,}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ tiempo\\_reintento: float = 1.0):}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ self.\\_target = target}\\\\[3pt]\n"
	"\t\t\t\t\\texttt{\\ def Verificar(self, gestor) -> bool:}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ elemento = self.\\_target}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ .ObtenerElemento(gestor)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ for intento in range(}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ 1, self.reintentos\\_max + 1):}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ if elemento.exists():}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ \\ return True}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ \\ time.sleep(self.tiempo\\_reintento)}\\\\[-1pt]\n"
	"\t\t\t\t\\texttt{\\ \\ return False}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\column{0.38\\textwidth}\n"
	"\t\t\t\\begin{keybox}\n"
	"\t\t\t\t\\textbf{\\faSearch\\ Uso en un step:}\\\\[2pt]\n"
	"\t\t\t\t\\texttt{assert ElementoEsVisible(}\\\\\n"
	"\t\t\t\t\\texttt{\\ CalculadoraPage}\\\\\n"
	"\t\t\t\t\\texttt{\\ \\ .BOTON\\_IGUAL}\\\\\n"
	"\t\t\t\t\\texttt{).Verificar(}\\\\\n"
	"\t\t\t\t\\texttt{\\ context.gestor}\\\\\n"
	"\t\t\t\t\\texttt{)}\n"
	"\t\t\t\\end{keybox}\n"
	"\t\t\t\\begin{infobox}\n"
	"\t\t\t\t\\textbf{\\faListUl\\ Tambi\\'en en question/:}\\\\\n"
	"\t\t\t\t\\texttt{ElementoEsClickable.py}\\\\[2pt]\n"
	"\t\t\t\tVerifica que el elemento est\\'a habilitado para interacci\\'on.\n"
	"\t\t\t\\end{infobox}\n"
	"\t\t\\end{columns}\n"
	"\t\\end{frame}"
)

NEW_QUESTION = (
	"\t\\begin{frame}{\\faSearch\\ L\\'ogica de Negocio: \\texttt{question/ElementoEsVisible.py} --- C\\'odigo}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faInfoCircle\\ Responsabilidad:} Una \\textbf{Question} verifica el estado del SUT. Retorna \\texttt{bool} sin hacer acciones --- solo observa.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\texttt{class ElementoEsVisible:}\\\\[4pt]\n"
	"\t\t\t\\texttt{\\ \\ def \\_\\_init\\_\\_(self, target: Target,}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ reintentos\\_max: int = 3,}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ tiempo\\_reintento: float = 1.0):}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ self.\\_target = target}\\\\[6pt]\n"
	"\t\t\t\\texttt{\\ \\ def Verificar(self, gestor) -> bool:}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ elemento = self.\\_target.ObtenerElemento(gestor)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ for intento in range(1, self.reintentos\\_max + 1):}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ if elemento.exists(): return True}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ \\ \\ time.sleep(self.tiempo\\_reintento)}\\\\[-1pt]\n"
	"\t\t\t\\texttt{\\ \\ \\ \\ return False}\n"
	"\t\t\\end{keybox}\n"
	"\t\\end{frame}\n"
	"\n"
	"\t\\begin{frame}{\\faSearch\\ L\\'ogica de Negocio: \\texttt{question/ElementoEsVisible.py} --- Uso}\n"
	"\t\t\\begin{keybox}\n"
	"\t\t\t\\textbf{\\faSearch\\ Uso en un step @then:}\\\\[6pt]\n"
	"\t\t\t\\texttt{assert ElementoEsVisible(CalculadoraPage.BOTON\\_IGUAL).Verificar(context.gestor)}\n"
	"\t\t\\end{keybox}\n"
	"\t\t\\begin{infobox}\n"
	"\t\t\t\\textbf{\\faListUl\\ Tambi\\'en en \\texttt{question/}:}\\\\[4pt]\n"
	"\t\t\t\\textbf{\\texttt{ElementoEsClickable.py}} --- Verifica que el elemento est\\'a habilitado para interacci\\'on (\\texttt{is\\_enabled()}).\\\\[4pt]\n"
	"\t\t\tAmbas Questions son usadas por \\texttt{HacerClick} como precondiciones antes de ejecutar el clic.\n"
	"\t\t\\end{infobox}\n"
	"\t\t\\begin{warningbox}\n"
	"\t\t\t\\textbf{\\faExclamationTriangle\\ Regla:} Una Question \\textbf{solo observa}. Nunca hace clic, nunca escribe texto, nunca modifica el estado de la app. Si necesita hacer algo, es una Interaction.\n"
	"\t\t\\end{warningbox}\n"
	"\t\\end{frame}"
)

# ─────────────────────────────────────────────────────────────────────────────
# Debug: check which OLD strings are found
# ─────────────────────────────────────────────────────────────────────────────
pairs = [
    ('util/', OLD_UTIL, NEW_UTIL),
    ('tasks/CargarDriver.py', OLD_TASKS, NEW_TASKS),
    ('interaction/HacerClick.py', OLD_CLICK, NEW_CLICK),
    ('question/ElementoEsVisible.py', OLD_QUESTION, NEW_QUESTION),
]

changes = 0
for label, old, new in pairs:
    if old in content:
        content = content.replace(old, new, 1)
        print(f'  [OK] Split: {label}')
        changes += 1
    else:
        # Debug: show the first mismatch
        lines_old = old.split('\n')
        lines_file_block = []
        marker = lines_old[0]
        idx = content.find(marker)
        if idx == -1:
            print(f'  [MISS] Primer línea NO encontrada: {label}')
            print(f'         Buscando: {repr(marker[:80])}')
        else:
            # Find approximate block in file
            block = content[idx:idx+len(old)+200]
            lines_block = block.split('\n')
            print(f'  [MISS] Primer línea OK pero contenido diferente: {label}')
            for i, (lo, lb) in enumerate(zip(lines_old, lines_block)):
                if lo != lb:
                    print(f'    Line {i+1} expected: {repr(lo[:80])}')
                    print(f'    Line {i+1} in file:  {repr(lb[:80])}')
                    break

if changes > 0:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'\nGuardado: {changes} splits aplicados.')
else:
    print('\nNADA guardado.')

shrinks = [l.strip() for l in content.split('\n')
           if '[shrink=' in l and 'Capas del' not in l and 'separar en' not in l
           and 'features/' not in l and 'behave.ini' not in l
           and 'Flujo Completo' not in l and 'S\'intesis' not in l
           and 'Lecciones' not in l]
if shrinks:
    print(f'\nATENCION: Aún quedan frames con [shrink] en capas de código:')
    for s in shrinks:
        print(f'  {s[:90]}')
else:
    print('\nOK: Todos los frames de código han sido divididos correctamente.')
