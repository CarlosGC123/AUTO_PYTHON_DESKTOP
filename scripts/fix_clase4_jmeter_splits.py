"""
Split 3 overflowing frames in AUTO API JMETER/clase4.tex
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO API JMETER\clase4.tex'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

# ── SPLIT 1: Funciones Integradas de JMeter --- Datos Dinámicos ──────────────
OLD1 = r"""	\begin{frame}{\faCode\ Funciones Integradas de JMeter --- Datos Din\'amicos}
		\begin{infobox}
			\textbf{\faInfoCircle\ Funciones JMeter:} Son expresiones especiales en la sintaxis \texttt{\$\{\_\_nombreFuncion(arg1,arg2,...)\}} que generan valores din\'amicos en tiempo de ejecuci\'on. Se pueden usar en cualquier campo de JMeter.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faBolt\ Generaci\'on de datos:}\\[4pt]
				\texttt{\$\{\_\_Random(1,100,myVar)\}}\\
				Genera entero aleatorio entre 1 y 100\\[4pt]
				\texttt{\$\{\_\_RandomString(8,abcABC123)\}}\\
				Cadena aleatoria de 8 caracteres\\[4pt]
				\texttt{\$\{\_\_UUID()\}}\\
				UUID v4 \'unico (Ej: a1b2-c3d4...)\\[4pt]
				\texttt{\$\{\_\_RandomDate(,,,)\}}\\
				Fecha aleatoria en rango definido
			\end{keybox}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faClockO\ Tiempo y fecha:}\\[4pt]
				\texttt{\$\{\_\_time(yyyy-MM-dd,)\}}\\
				Fecha actual formateada\\[4pt]
				\texttt{\$\{\_\_time(HH:mm:ss,)\}}\\
				Hora actual\\[4pt]
				\texttt{\$\{\_\_time(,)\}}\\
				Timestamp epoch en milisegundos\\[4pt]
				\textbf{\faKey\ Criptograf\'ia:}\\[4pt]
				\texttt{\$\{\_\_digest(MD5,texto,,)\}}\\
				Hash MD5 del texto especificado
			\end{keybox}
		\end{columns}
	\end{frame}"""

NEW1 = r"""	\begin{frame}{\faCode\ Funciones Integradas de JMeter --- Datos Din\'amicos}
		\begin{infobox}
			\textbf{\faInfoCircle\ Funciones JMeter:} Son expresiones especiales en la sintaxis \texttt{\$\{\_\_nombreFuncion(arg1,arg2,...)\}} que generan valores din\'amicos en tiempo de ejecuci\'on. Se pueden usar en cualquier campo de JMeter.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faBolt\ Generaci\'on de datos:}\\[4pt]
				\texttt{\$\{\_\_Random(1,100,myVar)\}}\\
				Genera entero aleatorio entre 1 y 100\\[4pt]
				\texttt{\$\{\_\_RandomString(8,abcABC123)\}}\\
				Cadena aleatoria de 8 caracteres\\[4pt]
				\texttt{\$\{\_\_UUID()\}}\\
				UUID v4 \'unico (Ej: a1b2-c3d4...)\\[4pt]
				\texttt{\$\{\_\_RandomDate(,,,)\}}\\
				Fecha aleatoria en rango definido
			\end{keybox}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faClockO\ Tiempo y fecha:}\\[4pt]
				\texttt{\$\{\_\_time(yyyy-MM-dd,)\}}\\
				Fecha actual formateada\\[4pt]
				\texttt{\$\{\_\_time(HH:mm:ss,)\}}\\
				Hora actual\\[4pt]
				\texttt{\$\{\_\_time(,)\}}\\
				Timestamp epoch en milisegundos
			\end{keybox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faCode\ Funciones JMeter: Criptograf\'ia, Contador y Evaluaci\'on}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\textbf{\faKey\ Criptograf\'ia y hash:}\\[4pt]
				\texttt{\$\{\_\_digest(MD5,texto,,)\}}\\
				Hash MD5 del texto especificado\\[4pt]
				\texttt{\$\{\_\_digest(SHA-256,texto,,)\}}\\
				Hash SHA-256 (m\'as seguro)\\[4pt]
				\textbf{\faRepeat\ Contador y evaluaci\'on:}\\[4pt]
				\texttt{\$\{\_\_counter(TRUE,)\}}\\
				Contador por hilo (reinicia por iter.)\\[4pt]
				\texttt{\$\{\_\_eval(\$\{miVar\}\_sufijo)\}}\\
				Evaluar expresiones anidadas
			\end{keybox}
			\column{0.5\textwidth}
			\begin{warningbox}
				\textbf{\faWrench\ Function Helper Dialog:}\\[4pt]
				Men\'u \textbf{Tools} $\rightarrow$ \textbf{Function Helper Dialog}\\[4pt]
				Permite construir y probar funciones con ayuda visual antes de usarlas en el plan de pruebas.
			\end{warningbox}
			\begin{infobox}
				\textbf{\faInfoCircle\ Tip:} Combina \texttt{\_\_UUID()} con \texttt{\_\_digest(MD5,...)} para generar identificadores \'unicos en cada ejecuci\'on sin colisiones entre hilos.
			\end{infobox}
		\end{columns}
	\end{frame}"""

# ── SPLIT 2: JSON Extractor: Correlación con JSONPath ────────────────────────
OLD2 = r"""	\begin{frame}{\faLink\ JSON Extractor: Correlaci\'on con JSONPath}
		\vspace{-0.5em}
		\begin{infobox}
			\small\textbf{\faInfoCircle\ JSONPath:} Lenguaje de consulta para JSON (similar a XPath para XML). El \textbf{JSON Extractor} lo usa para extraer valores de la respuesta.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\small\faCode\ Sintaxis JSONPath:}
			\begin{keybox}
				\small
				\texttt{\$} --- Ra\'iz del documento\\
				\texttt{\$.campo} --- Campo directo\\
				\texttt{\$.objeto.campo} --- Anidado\\
				\texttt{\$.array[0]} --- Primer elemento\\
				\texttt{\$.array[*].id} --- Todos los IDs\\
				\texttt{\$.array[?(@.activo==true)]} --- Filtro\\
				\texttt{\$..campo} --- B\'usqueda recursiva
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\small\faSearch\ Ejemplos pr\'acticos:}
			\begin{keybox}
				\small\textbf{Respuesta:}\\
				\texttt{\{"data":\{"token":"abc","id":5\}\}}\\[2pt]
				\textbf{Extraer token:}\\
				JSONPath: \texttt{\$.data.token}\\
				Variable: \texttt{jwtToken}\\[2pt]
				\textbf{Extraer ID:}\\
				JSONPath: \texttt{\$.data.id}\\
				Variable: \texttt{userId}\\[2pt]
				\textbf{Primer elemento de array:}\\
				JSONPath: \texttt{\$.results[0].name}\\
				Variable: \texttt{firstName}
			\end{keybox}
		\end{columns}
	\end{frame}"""

NEW2 = r"""	\begin{frame}{\faLink\ JSON Extractor: Correlaci\'on con JSONPath}
		\begin{infobox}
			\small\textbf{\faInfoCircle\ JSONPath:} Lenguaje de consulta para JSON (similar a XPath para XML). El \textbf{JSON Extractor} lo usa para extraer valores de la respuesta y almacenarlos en variables de hilo.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\small\faCode\ Sintaxis JSONPath:}
			\begin{keybox}
				\small
				\texttt{\$} --- Ra\'iz del documento\\
				\texttt{\$.campo} --- Campo directo\\
				\texttt{\$.objeto.campo} --- Anidado\\
				\texttt{\$.array[0]} --- Primer elemento\\
				\texttt{\$.array[*].id} --- Todos los IDs\\
				\texttt{\$.array[?(@.activo==true)]} --- Filtro\\
				\texttt{\$..campo} --- B\'usqueda recursiva
			\end{keybox}
			\column{0.5\textwidth}
			\begin{warningbox}
				\textbf{\faWrench\ C\'omo agregar JSON Extractor:}\\[4pt]
				Click derecho en la petici\'on HTTP\\
				$\rightarrow$ \textbf{Add} $\rightarrow$ \textbf{Post Processors}\\
				$\rightarrow$ \textbf{JSON Extractor}\\[4pt]
				Campos clave:\\
				\textbf{Variable name:} \texttt{jwtToken}\\
				\textbf{JSON Path:} \texttt{\$.data.token}\\
				\textbf{Match No.:} \texttt{0}=rand, \texttt{-1}=todos
			\end{warningbox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faLink\ JSON Extractor: Ejemplos Pr\'acticos de Extracci\'on}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\small\faSearch\ Ejemplos de extracci\'on:}
			\begin{keybox}
				\small\textbf{Respuesta:}\\
				\texttt{\{"data":\{"token":"abc","id":5\}\}}\\[2pt]
				\textbf{Extraer token:}\\
				JSONPath: \texttt{\$.data.token} $\rightarrow$ \texttt{jwtToken}\\[2pt]
				\textbf{Extraer ID:}\\
				JSONPath: \texttt{\$.data.id} $\rightarrow$ \texttt{userId}\\[2pt]
				\textbf{Primer elemento de array:}\\
				JSONPath: \texttt{\$.results[0].name} $\rightarrow$ \texttt{firstName}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faLightbulbO\ Uso de la variable extra\'ida:}\\[4pt]
				Header: \texttt{Authorization: Bearer \$\{jwtToken\}}\\[4pt]
				URL din\'amica: \texttt{/api/users/\$\{userId\}/orders}\\[4pt]
				Body: \texttt{\{"name":"\$\{firstName\}"\}}
			\end{infobox}
			\vspace{0.3em}
			\begin{warningbox}
				\small\textbf{\faExclamationTriangle\ Depurar:} Usa \textbf{View Results Tree} con vista \textbf{JSON Path Tester} para validar expresiones JSONPath antes de la carga.
			\end{warningbox}
		\end{columns}
	\end{frame}"""

# ── SPLIT 3: Scope de Variables: Thread vs. Global vs. Properties ─────────────
OLD3 = r"""	\begin{frame}{\faDatabase\ Scope de Variables: Thread vs. Global vs. Properties}
		\vspace{-0.4em}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\small\textbf{\faUser\ Variables de Hilo (Thread-scope):}
				\begin{itemize}[itemsep=1pt]
					\item Creadas con \texttt{vars.put()} o Extractores
					\item Visibles \textbf{solo dentro del mismo hilo}
					\item Cada usuario tiene su propia copia
					\item Uso: tokens de sesi\'on, IDs \'unicos por usuario
				\end{itemize}
			\end{keybox}
			\vspace{0.3em}
			\begin{advantagebox}
				\small\textbf{\faUsers\ Propiedades (Global):}
				\begin{itemize}[itemsep=1pt]
					\item Creadas con \texttt{props.put()} o \texttt{\_\_setProperty}
					\item Visibles para \textbf{todos los hilos} del Test Plan
					\item Uso: token global, datos de setup compartidos
				\end{itemize}
			\end{advantagebox}
			\column{0.5\textwidth}
			\begin{center}
				\begin{tikzpicture}[scale=0.72]
					\draw[fill=primaryred!10, rounded corners=5pt] (0,5.5) rectangle (5,7.5);
					\node[font=\footnotesize\bfseries] at (2.5,7.1) {setUp Thread Group};
					\node[font=\tiny] at (2.5,6.7) {props.put("globalToken", token)};
					\node[font=\tiny] at (2.5,6.4) {Accesible por TODOS los hilos};
					\draw[fill=accentgold!15, rounded corners=5pt] (0,2.5) rectangle (2.3,5.2);
					\node[font=\tiny\bfseries] at (1.15,5.0) {Hilo 1};
					\node[font=\tiny] at (1.15,4.6) {vars: user=A};
					\node[font=\tiny] at (1.15,4.3) {vars: token=xyz};
					\draw[fill=accentgold!15, rounded corners=5pt] (2.7,2.5) rectangle (5,5.2);
					\node[font=\tiny\bfseries] at (3.85,5.0) {Hilo 2};
					\node[font=\tiny] at (3.85,4.6) {vars: user=B};
					\node[font=\tiny] at (3.85,4.3) {vars: token=abc};
					\node[font=\tiny, text=deepgray] at (2.5,2.2) {Variables por hilo son INDEPENDIENTES};
				\end{tikzpicture}
			\end{center}
		\end{columns}
	\end{frame}"""

NEW3 = r"""	\begin{frame}{\faDatabase\ Scope de Variables: Thread vs. Global vs. Properties}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{keybox}
				\small\textbf{\faUser\ Variables de Hilo (Thread-scope):}
				\begin{itemize}[itemsep=1pt]
					\item Creadas con \texttt{vars.put()} o Extractores
					\item Visibles \textbf{solo dentro del mismo hilo}
					\item Cada usuario tiene su propia copia
					\item Uso: tokens de sesi\'on, IDs \'unicos por usuario
				\end{itemize}
			\end{keybox}
			\vspace{0.3em}
			\begin{advantagebox}
				\small\textbf{\faUsers\ Propiedades (Global):}
				\begin{itemize}[itemsep=1pt]
					\item Creadas con \texttt{props.put()} o \texttt{\_\_setProperty}
					\item Visibles para \textbf{todos los hilos} del Test Plan
					\item Uso: token global, datos de setup compartidos
				\end{itemize}
			\end{advantagebox}
			\column{0.5\textwidth}
			\begin{disadvantagebox}
				\small\textbf{\faExclamationTriangle\ Variables locales vs.\ globales:}
				\begin{itemize}[itemsep=1pt]
					\item \texttt{vars} = aislamiento por hilo --- sin race conditions
					\item \texttt{props} = compartidas --- cuidado con concurrencia
					\item Un hilo NO puede leer \texttt{vars} de otro hilo
					\item Para compartir entre hilos $\rightarrow$ usar \texttt{props}
				\end{itemize}
			\end{disadvantagebox}
			\vspace{0.3em}
			\begin{infobox}
				\small\textbf{\faCog\ setUp Thread Group:} Patr\'on recomendado para inicializar propiedades globales (ej.\ login) antes de que arranquen los hilos de carga.
			\end{infobox}
		\end{columns}
	\end{frame}

	\begin{frame}{\faDatabase\ Scope de Variables: Diagrama de Alcance}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{center}
				\begin{tikzpicture}[scale=0.72]
					\draw[fill=primaryred!10, rounded corners=5pt] (0,5.5) rectangle (5,7.5);
					\node[font=\footnotesize\bfseries] at (2.5,7.1) {setUp Thread Group};
					\node[font=\tiny] at (2.5,6.7) {props.put("globalToken", token)};
					\node[font=\tiny] at (2.5,6.4) {Accesible por TODOS los hilos};
					\draw[fill=accentgold!15, rounded corners=5pt] (0,2.5) rectangle (2.3,5.2);
					\node[font=\tiny\bfseries] at (1.15,5.0) {Hilo 1};
					\node[font=\tiny] at (1.15,4.6) {vars: user=A};
					\node[font=\tiny] at (1.15,4.3) {vars: token=xyz};
					\draw[fill=accentgold!15, rounded corners=5pt] (2.7,2.5) rectangle (5,5.2);
					\node[font=\tiny\bfseries] at (3.85,5.0) {Hilo 2};
					\node[font=\tiny] at (3.85,4.6) {vars: user=B};
					\node[font=\tiny] at (3.85,4.3) {vars: token=abc};
					\node[font=\tiny, text=deepgray] at (2.5,2.2) {Variables por hilo son INDEPENDIENTES};
				\end{tikzpicture}
			\end{center}
			\column{0.5\textwidth}
			\begin{keybox}
				\small\textbf{\faTable\ Comparativa r\'apida:}\\[4pt]
				\begin{tabular}{@{}p{1.6cm}p{1.6cm}p{1.4cm}@{}}
					\textbf{Tipo} & \textbf{API} & \textbf{Alcance}\\
					\hline
					Thread var & \texttt{vars.put()} & Solo hilo\\
					Propiedad & \texttt{props.put()} & Todos\\
					CSV row & DataSet & Por hilo\\
				\end{tabular}
			\end{keybox}
			\vspace{0.3em}
			\begin{warningbox}
				\small\textbf{\faExclamationTriangle\ Race condition:} Si dos hilos escriben la misma propiedad con \texttt{props.put()}, el resultado es no determinista. Usa \texttt{vars} para datos espec\'ificos por usuario.
			\end{warningbox}
		\end{columns}
	\end{frame}"""

# ── Apply all 3 replacements ─────────────────────────────────────────────────
changes = 0
for label, old, new in [
    ('Funciones Integradas', OLD1, NEW1),
    ('JSON Extractor', OLD2, NEW2),
    ('Scope de Variables', OLD3, NEW3),
]:
    if old in content:
        content = content.replace(old, new, 1)
        print(f'  [OK] Split aplicado: {label}')
        changes += 1
    else:
        print(f'  [MISS] NO encontrado: {label}')

if changes > 0:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'\nGuardado: {changes} splits aplicados.')
else:
    print('NADA guardado.')
