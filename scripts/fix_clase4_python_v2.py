"""
Fix clase4.tex AUTO PYTHON DESKTOP — correcciones estructurales:
1. Dividir frame util/ en 2 frames (no entra todo)
2. Mover CargarDriver a Capa Librerías Base (no es lógica de negocio)
3. Reclasificar HacerClick como tasks/ (es un Task general, no Interaction)
4. Agrandar fuentes en el frame Flujo Completo (tikzpicture)

Estrategia: reemplazos por rangos de línea, bottom-to-top para no afectar índices.
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO PYTHON DESKTOP\clase4.tex'

with open(path, 'r', encoding='utf-8', newline='') as f:
    lines = f.readlines()

TOTAL = len(lines)
print(f"Líneas originales: {TOTAL}")

def make_lines(block_str):
    """Convierte un string multilínea en lista de líneas con \r\n."""
    result = []
    raw = block_str.split('\n')
    for part in raw:
        result.append(part + '\r\n')
    # quitar la última línea vacía generada por el \n final del string
    if result and result[-1] == '\r\n':
        result.pop()
    return result

def splice(lines, start1, end1, new_content_str):
    """Reemplaza líneas [start1..end1] (1-indexed, inclusivos) por new_content_str."""
    new = make_lines(new_content_str)
    return lines[:start1-1] + new + lines[end1:]

# ==============================================================================
# OPERACIÓN 1 (bottom): Flujo Completo — agrandar fuentes (L643-683)
# \tiny → \scriptsize   |   \scriptsize\bfseries → \small\bfseries
# ==============================================================================

FLUJO = r"""	\begin{frame}{\faExchange\ Flujo Completo con las tres capas}
		\vspace{-0.5em}
		\begin{center}
			\begin{tikzpicture}[scale=1.1]
				\draw[fill=primaryblue!15, rounded corners=4pt] (0,4.2) rectangle (14,5.2);
				\node[font=\small\bfseries, text=primaryblue] at (1.8,4.9) {\faFileText\ Guiones};
				\node[font=\scriptsize] at (4.0,4.9) {\texttt{.feature}};
				\draw[->, thick, primaryblue] (5.0,4.7) -- (6.2,4.7);
				\node[font=\scriptsize, align=center] at (8.0,4.9) {\texttt{steps/given, when, then}};
				\draw[->, thick, primaryblue] (10.0,4.7) -- (11.0,4.7);
				\node[font=\scriptsize] at (12.5,4.9) {\texttt{context.gestor}};
				\node[font=\scriptsize, text=deepgray] at (7.0,4.45) {Orquesta sin l\'ogica t\'ecnica};
				
				\draw[->, very thick, deepgray] (7.0,4.2) -- (7.0,3.8);
				
				\draw[fill=premiumgold!20, rounded corners=4pt] (0,2.8) rectangle (14,3.8);
				\node[font=\small\bfseries, text=premiumgold!80!black] at (2.0,3.5) {\faWrench\ Librer\'ias};
				\node[font=\scriptsize] at (5.0,3.5) {\texttt{behave.ini}};
				\node[font=\scriptsize] at (8.0,3.5) {\texttt{HooksCicloVida.py}};
				\node[font=\scriptsize] at (11.5,3.5) {\texttt{LectorConfiguracion $\rightarrow$ settings.yaml}};
				\node[font=\scriptsize, text=deepgray] at (7.0,3.1) {Soporte transversal --- sin conocer al SUT};
				
				\draw[->, very thick, deepgray] (7.0,2.8) -- (7.0,2.4);
				
				\draw[fill=successgreen!15, rounded corners=4pt] (0,1.4) rectangle (14,2.4);
				\node[font=\small\bfseries, text=successgreen!80!black] at (2.0,2.1) {\faBuilding\ Negocio};
				\node[font=\scriptsize] at (4.5,2.1) {\texttt{HacerClick.Ejecutar()}};
				\draw[->, thick, successgreen!70!black] (6.5,1.9) -- (7.5,1.9);
				\node[font=\scriptsize] at (9.2,2.1) {\texttt{CalculadoraPage (Targets)}};
				\draw[->, thick, successgreen!70!black] (11.0,1.9) -- (12.0,1.9);
				\node[font=\scriptsize] at (13.0,2.1) {\texttt{ElementoEsVisible}};
				
				\draw[->, very thick, deepgray] (7.0,1.4) -- (7.0,1.0);
				
				\draw[fill=deepgray!15, rounded corners=4pt] (0,0.0) rectangle (14,1.0);
				\node[font=\small\bfseries] at (2.5,0.5) {\faDesktop\ SUT};
				\node[font=\scriptsize, align=center] at (9.0,0.5)
				{pywinauto \texttt{click\_input()} / \texttt{exists()} $\rightarrow$ App Windows};
			\end{tikzpicture}
		\end{center}
	\end{frame}"""

lines = splice(lines, 643, 683, FLUJO)
orig_f = 683 - 643 + 1
new_f = len(make_lines(FLUJO))
delta_flujo = new_f - orig_f
print(f"Flujo Completo: orig={orig_f}, new={new_f}, delta={delta_flujo}")

# Acumular delta para ajustar índices de operaciones anteriores (arriba)
D = delta_flujo

# ==============================================================================
# OPERACIÓN 2: HacerClick → tasks/ (subsection en L565, frame en L567-602)
# Sin delta acumulado todavía (operación está ENCIMA de Flujo Completo)
# ==============================================================================
# Los índices de esta operación NO cambian por la operación anterior (están arriba)
# Los ajustamos de todas formas por si la lógica cambia
SUB_HACK_START = 565
SUB_HACK_END   = 566   # subsección (2 líneas)
FRAME_HACK_START = 567
FRAME_HACK_END   = 602

# Reemplazar subsección + frame juntos (L565-602)
HACER_BLOCK = r"""	\subsection{\texorpdfstring{\faCog}{} 4.4.2 tasks/ y question/ --- Acciones y Verificaciones}
	
	\begin{frame}{\faCog\ L\'ogica de Negocio: \texttt{tasks/HacerClick.py}}
		\vspace{-0.9em}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Un \textbf{Task} es una acci\'on general reutilizable del negocio. \texttt{HacerClick} verifica visibilidad y estado habilitado \textbf{antes} de hacer clic --- garantizando robustez.
		\end{infobox}
		\vspace{-1.2em}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class HacerClick:}\\[-1pt]
				\texttt{\ \ def \_\_init\_\_(self, target: Target):}\\[-1pt]
				\texttt{\ \ \ \ self.\_target = target}\\[3pt]
				\texttt{\ \ def Ejecutar(self, gestor) -> None:}\\[-1pt]
				\texttt{\ \ \ \ alias = self.\_target.alias}\\[-1pt]
				\texttt{\ \ \ \ assert ElementoEsVisible(}\\[-1pt]
				\texttt{\ \ \ \ \ self.\_target, 6, 3.0)}\\[-1pt]
				\texttt{\ \ \ \ \ \ .Verificar(gestor), f"..."}\\[-1pt]
				\texttt{\ \ \ \ assert ElementoEsClickable(}\\[-1pt]
				\texttt{\ \ \ \ \ self.\_target, 4, 3.0)}\\[-1pt]
				\texttt{\ \ \ \ \ \ .Verificar(gestor), f"..."}\\[-1pt]
				\texttt{\ \ \ \ self.\_target.ObtenerElemento(}\\[-1pt]
				\texttt{\ \ \ \ \ gestor).click\_input()}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{keybox}
				\textbf{\faGears\ Uso en un step:}\\[2pt]
				\texttt{HacerClick(}\\
				\texttt{\ CalculadoraPage}\\
				\texttt{\ \ .BOTON\_5}\\
				\texttt{).Ejecutar(}\\
				\texttt{\ context.gestor}\\
				\texttt{)}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 565, 602, HACER_BLOCK)
orig_h = 602 - 565 + 1
new_h = len(make_lines(HACER_BLOCK))
delta_hack = new_h - orig_h
print(f"HacerClick: orig={orig_h}, new={new_h}, delta={delta_hack}")

# ==============================================================================
# OPERACIÓN 3: Mover CargarDriver de Sección 4.4 a Sección 4.3
#
# Plan: reemplazar el bloque L486-563 (línea vacía tras requirements.txt hasta
# fin del frame CargarDriver) con:
#   a) subsección nueva en 4.3 + frame CargarDriver (en Librerías Base)
#   b) línea vacía
#   c) contenido original de L488-527 (sección 4.4 + subsección 4.4.1 + 2 frames page/)
#
# L486: blank line after requirements frame
# L487: blank
# L488: %% SECCIÓN 4.4 comment
# ...
# L527: \end{frame} of page/ reglas
# L528: blank
# L529: \begin{frame}{CargarDriver}
# ...
# L563: \end{frame}
#
# We'll replace L486..L563 with:
#   [new CargarDriver in 4.3] + [original L488..L527 = section 4.4..page/ frames]
# ==============================================================================

# Leer el contenido original de L488-527 (sección 4.4 hasta fin de page/)
orig_sec44 = ''.join(lines[488-1:527])   # 0-indexed: 487..526

CARGADRIVER_EN_43 = r"""
	\subsection{\texorpdfstring{\faWrench}{} 4.3.3 tasks/CargarDriver.py --- Driver de la App}
	
	\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{tasks/CargarDriver.py}}
		\vspace{-0.9em}
		\begin{infobox}
			\textbf{\faInfoCircle\ Responsabilidad:} Infraestructura que inicializa el driver de pywinauto. Lee la configuraci\'on del entorno, lanza la aplicaci\'on y retorna el \texttt{gestor} al contexto de Behave.
		\end{infobox}
		\vspace{-1.2em}
		\begin{columns}
			\column{0.6\textwidth}
			\begin{keybox}
				\small
				\texttt{class CargarDriver:}\\[-1pt]
				\texttt{\ \ def \_\_init\_\_(self):}\\[-1pt]
				\texttt{\ \ \ \ entorno = os.getenv("TEST\_ENV")}\\[-1pt]
				\texttt{\ \ \ \ if entorno:}\\[-1pt]
				\texttt{\ \ \ \ \ \ LectorConfiguracion.EstablecerEntorno(entorno)}\\[-1pt]
				\texttt{\ \ \ \ self.gestor = GestorDriverEscritorio()}\\[3pt]
				\texttt{\ \ def Abrir(self, nombre\_app: str)}\\[-1pt]
				\texttt{\ \ \ \ \ \ -> GestorDriverEscritorio:}\\[-1pt]
				\texttt{\ \ \ \ self.gestor.IniciarAplicacion(}\\[-1pt]
				\texttt{\ \ \ \ \ nombre\_app)}\\[-1pt]
				\texttt{\ \ \ \ return self.gestor}
			\end{keybox}
			\column{0.38\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Uso en el step:}\\[1pt]
				\texttt{context.gestor =}\\
				\texttt{\ CargarDriver().Abrir(}\\
				\texttt{\ \ 'calculator')}\\[1pt]
				El gestor se pasa a todos los tasks y questions del escenario.
			\end{advantagebox}
			\begin{infobox}
				\textbf{\faKey\ Nombre de la app} (\texttt{'calculator'}) es la clave en \texttt{settings-dev.yaml}
			\end{infobox}
		\end{columns}
	\end{frame}
"""

# L486-563 → CargarDriver en 4.3 + contenido original 4.4 header + page/ frames
BLOQUE_REEMPLAZO_43_44 = CARGADRIVER_EN_43 + orig_sec44

lines = splice(lines, 486, 563, BLOQUE_REEMPLAZO_43_44)
orig_b = 563 - 486 + 1
new_b = len(make_lines(BLOQUE_REEMPLAZO_43_44))
delta_move = new_b - orig_b
print(f"Mover CargarDriver: orig={orig_b}, new={new_b}, delta={delta_move}")

# ==============================================================================
# OPERACIÓN 4: Dividir frame util/ (L404-440) en 2 frames
# ==============================================================================

UTIL_FRAMES = r"""	\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{util/} --- Helpers (I/II)}
		\begin{infobox}
			\textbf{\faInfoCircle\ util/:} Utilidades transversales que \textbf{no conocen al SUT}. Son reutilizables en cualquier proyecto. Ninguna otra capa debe duplicar su l\'ogica.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faMap\ util/Target.py}\\[2pt]
				Descriptor inmutable de un elemento UI:
				\begin{itemize}[label=\textcolor{primaryblue}{\faArrowRight}, leftmargin=*]
					\item \texttt{.alias} --- nombre legible
					\item \texttt{.auto\_id} --- localizador UIA
					\item \texttt{.ventana} --- nombre de ventana
					\item \texttt{.ObtenerElemento(gestor)} --- resuelve en runtime
				\end{itemize}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faCog\ util/GestionEntorno.py}\\[2pt]
				Lee la variable de entorno \texttt{TEST\_ENV} (\texttt{dev} / \texttt{qa}) y selecciona el archivo de configuraci\'on correspondiente.
			\end{advantagebox}
			\begin{infobox}
				\textbf{\faArrowRight\ Relaci\'on:} \texttt{GestionEntorno} alimenta a \texttt{LectorConfiguracion} con la clave del entorno activo antes de leer el YAML.
			\end{infobox}
		\end{columns}
	\end{frame}
	
	\begin{frame}{\faWrench\ Librer\'ias Base: \texttt{util/} --- Helpers (II/II)}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faCog\ util/LectorConfiguracion.py}\\[2pt]
				Lee \texttt{settings-\{entorno\}.yaml}:\\[2pt]
				\texttt{LectorConfiguracion}\\
				\texttt{\ .EstablecerEntorno("dev")}\\[2pt]
				\texttt{LectorConfiguracion}\\
				\texttt{\ .ObtenerApp("calculator")}
			\end{keybox}
			\begin{infobox}
				\textbf{\faLightbulbO\ Regla de Dise\~no:}\\
				Ning\'un archivo fuera de \texttt{util/} debe leer YAML directamente ni acceder a \texttt{os.environ}. Todo pasa por los helpers de \texttt{util/}.
			\end{infobox}
			\column{0.5\textwidth}
			\begin{warningbox}
				\textbf{\faExclamationTriangle\ Frontera estricta:}
				\begin{itemize}[label=\textcolor{warningorange}{\faBullseye}, leftmargin=*]
					\item Solo \texttt{util/} accede a \texttt{os.environ}
					\item Solo \texttt{util/} lee archivos YAML
					\item Las otras capas llaman a \texttt{util/} --- nunca al sistema directamente
				\end{itemize}
			\end{warningbox}
			\begin{keybox}
				\textbf{\faDatabase\ Flujo de configuraci\'on:}\\[2pt]
				\texttt{TEST\_ENV} $\rightarrow$ \texttt{GestionEntorno}\\
				$\rightarrow$ \texttt{LectorConfiguracion}\\
				$\rightarrow$ \texttt{settings-\{env\}.yaml}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 404, 440, UTIL_FRAMES)
orig_u = 440 - 404 + 1
new_u = len(make_lines(UTIL_FRAMES))
delta_util = new_u - orig_u
print(f"util/ split: orig={orig_u}, new={new_u}, delta={delta_util}")

# Guardar
with open(path, 'w', encoding='utf-8', newline='') as f:
    f.writelines(lines)

print(f"\nARCHIVO GUARDADO. Total líneas: {len(lines)}")
print("\nVerificación de frames:")
for i, l in enumerate(lines, 1):
    stripped = l.strip()
    if 'begin{frame}' in stripped and 'plain' not in stripped and 'Contenido' not in stripped:
        print(f"  L{i}: {stripped[:80]}")
