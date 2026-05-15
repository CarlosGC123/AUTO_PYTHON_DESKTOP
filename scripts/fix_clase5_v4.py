"""
Fix clase5.tex AUTO JAVA WEB — corrección de espaciado y portada final.

Frames a corregir (por rangos, bottom-to-top):
  L442-467: Portada final — centrar contenido, icono más grande
  L367-392: LoginSteps II/II — quitar \\[4pt] del keybox
  L264-298: Question Personalizada Lógica — quitar \\[4pt]
  L197-231: Questions El Actor Pregunta — quitar \\[4pt] en keyboxes
  L156-189: Targets Dinámicos — quitar \\[4pt] en keybox derecho
  L113-152: Target Localizador I/II — quitar \\[4pt], añadir infobox más compacto
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'

with open(path, 'r', encoding='utf-8', newline='') as f:
    lines = f.readlines()

print(f"Líneas originales: {len(lines)}")

def make_lines(block_str):
    result = []
    for part in block_str.split('\n'):
        result.append(part + '\r\n')
    if result and result[-1] == '\r\n':
        result.pop()
    return result

def splice(lines, start1, end1, new_str):
    return lines[:start1-1] + make_lines(new_str) + lines[end1:]

# ==============================================================================
# 1 (bottom-first): Portada final L442-467
#    Problema: contenido visual en la mitad inferior
#    Fix: icono más grande (38pt), contenido centrado (bajar todo ~0.5cm)
# ==============================================================================
PORTADA = r"""	\begin{frame}[plain]
		\begin{tikzpicture}[remember picture,overlay]
			\fill[deepgray!95!black] (current page.south west) rectangle (current page.north east);
			\fill[premiumgold] (current page.north west) rectangle ([yshift=-0.45cm]current page.north east);
			\fill[primaryorange!80] (current page.south west) rectangle ([yshift=0.45cm]current page.south east);
			\draw[white!25, line width=1pt, rounded corners=8pt]
			([xshift=1.5cm, yshift=1.2cm]current page.south west)
			rectangle ([xshift=-1.5cm, yshift=-1.2cm]current page.north east);
			\node[text=premiumgold, font=\fontsize{40}{40}\selectfont]
			at ([yshift=1.5cm]current page.center) {\faGlobe};
			\draw[premiumgold, line width=1.5pt]
			([xshift=-3.5cm, yshift=0.55cm]current page.center) -- ([xshift=3.5cm, yshift=0.55cm]current page.center);
			\node[text=white, font=\Large\bfseries, anchor=center]
			at ([yshift=0.0cm]current page.center) {!`Hasta la Pr\'oxima Clase!};
			\node[text=white, font=\normalsize\bfseries, anchor=center]
			at ([yshift=-0.65cm]current page.center) {Clase 5 --- Targets, Questions y Steps Avanzados};
			\node[text=white!60, font=\small, anchor=center]
			at ([yshift=-1.3cm]current page.center) {Automatizaci\'on Web con Java y Patr\'on Screenplay};
			\node[text=premiumgold!80, font=\footnotesize, anchor=center]
			at ([yshift=-1.9cm]current page.center) {Ingeniero de Automatizaci\'on --- Carlos Gamarra};
			\draw[premiumgold, line width=1.5pt]
			([xshift=-3.5cm, yshift=-2.35cm]current page.center) -- ([xshift=3.5cm, yshift=-2.35cm]current page.center);
			\node[text=primaryorange!60, font=\scriptsize, anchor=center]
			at ([yshift=-2.75cm]current page.center) {\faStar\ !`Nos vemos en la Clase 6! \faStar};
		\end{tikzpicture}
	\end{frame}"""

lines = splice(lines, 442, 467, PORTADA)
delta = len(make_lines(PORTADA)) - (467-442+1)
print(f"Portada: delta={delta}")

# ==============================================================================
# 2: LoginSteps II/II L367-392 — compactar keybox (quitar \\[4pt])
# ==============================================================================
LOGINSTEPS2 = r"""	\begin{frame}{\faCode\ Step Definitions: LoginSteps (II/II)}
		\begin{columns}[t]
			\column{0.55\textwidth}
			\begin{keybox}
				\textbf{\faCode\ Verificaci\'on y limpieza:}\\[2pt]
				\texttt{\ @Then("ve el panel de admin")}\\[-1pt]
				\texttt{\ public void vePanelAdmin() \{}\\[-1pt]
				\texttt{\ \ OnStage.theActorInTheSpotlight()}\\[-1pt]
				\texttt{\ \ .should(seeThat(}\\[-1pt]
				\texttt{\ \ \ CurrentPageTitle.displayed(),}\\[-1pt]
				\texttt{\ \ \ containsString("Admin")));}\\[-1pt]
				\texttt{\ \}}\\[2pt]
				\texttt{\ @After}\\[-1pt]
				\texttt{\ public void tearDown() \{}\\[-1pt]
				\texttt{\ \ OnStage.drawTheCurtain();}\\[-1pt]
				\texttt{\ \}}\\[-1pt]
				\texttt{\}}
			\end{keybox}
			\column{0.42\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ OnStage:} Gestor global de actores en Serenity.\\[2pt]
				\texttt{theActorCalled()} --- crea o recupera un actor por nombre.\\[2pt]
				\texttt{theActorInTheSpotlight()} --- obtiene el actor activo.
			\end{infobox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 367, 392, LOGINSTEPS2)
delta = len(make_lines(LOGINSTEPS2)) - (392-367+1)
print(f"LoginSteps II/II: delta={delta}")

# ==============================================================================
# 3: Question Personalizada Lógica L264-298 — compactar keybox izquierdo
# ==============================================================================
QPERSONALIZADA = r"""	\begin{frame}{\faQuestionCircle\ Question Personalizada: L\'ogica de Verificaci\'on}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\faCode\ Implementar una Question personalizada:}
			\begin{keybox}
				\small
				\texttt{public class ContadorDeItems}\\[-1pt]
				\texttt{\ \ implements Question\textless Integer\textgreater \{}\\[2pt]
				\texttt{\ public static ContadorDeItems}\\[-1pt]
				\texttt{\ \ enLaTabla() \{}\\[-1pt]
				\texttt{\ \ return new ContadorDeItems();}\\[-1pt]
				\texttt{\ \}}\\[2pt]
				\texttt{\ @Override}\\[-1pt]
				\texttt{\ public Integer answeredBy(Actor actor) \{}\\[-1pt]
				\texttt{\ \ return BrowseTheWeb.as(actor)}\\[-1pt]
				\texttt{\ \ \ .findAll(TABLA.FILAS)}\\[-1pt]
				\texttt{\ \ \ .size();}\\[-1pt]
				\texttt{\ \}}\\[-1pt]
				\texttt{\}}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faArrowRight\ Uso en Step Definition:}
			\begin{keybox}
				\texttt{actor.should(seeThat(}\\[-1pt]
				\texttt{\ ContadorDeItems.enLaTabla(),}\\[-1pt]
				\texttt{\ is(greaterThan(0))));}\\[3pt]
				\texttt{// Con valor exacto:}\\[-1pt]
				\texttt{actor.should(seeThat(}\\[-1pt]
				\texttt{\ ContadorDeItems.enLaTabla(),}\\[-1pt]
				\texttt{\ equalTo(5)));}
			\end{keybox}
			\begin{infobox}
				\textbf{\faInfoCircle\ Ventaja:} La Question es reutilizable en cualquier Step Definition, separando la l\'ogica de consulta de las aserciones.
			\end{infobox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 264, 298, QPERSONALIZADA)
delta = len(make_lines(QPERSONALIZADA)) - (298-264+1)
print(f"Question Personalizada Lógica: delta={delta}")

# ==============================================================================
# 4: Questions El Actor Pregunta L197-231 — compactar keyboxes
# ==============================================================================
QUESTIONS_ACTOR = r"""	\begin{frame}{\faQuestionCircle\ Questions: El Actor Pregunta al Sistema}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ Question\textless T\textgreater:} Interfaz que retorna un valor del sistema para que el Actor lo verifique con \texttt{actor.should()} y Hamcrest Matchers. La respuesta es tipada (String, Boolean, List, etc.)
			\end{infobox}
			\textbf{\faCode\ Questions incorporadas en Serenity:}
			\begin{keybox}
				\small
				\texttt{// Texto de un elemento}\\[-1pt]
				\texttt{Text.of(PANEL.TITULO)}\\[2pt]
				\texttt{// Visibilidad}\\[-1pt]
				\texttt{Visibility.of(MENSAJE.EXITO)}\\[2pt]
				\texttt{// T\'itulo de la p\'agina}\\[-1pt]
				\texttt{CurrentPageTitle.displayed()}\\[2pt]
				\texttt{// URL actual}\\[-1pt]
				\texttt{TheCurrentUrl.displayed()}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faCode\ M\'as Questions incorporadas:}
			\begin{keybox}
				\small
				\texttt{// Atributo de un elemento}\\[-1pt]
				\texttt{Attribute.of(CAMPO.EMAIL)}\\[-1pt]
				\texttt{\ .named("value")}\\[2pt]
				\texttt{// Lista de textos}\\[-1pt]
				\texttt{Text.ofEach(TABLA.FILAS)}\\[2pt]
				\texttt{// Ejemplo de uso:}\\[-1pt]
				\texttt{actor.should(seeThat(}\\[-1pt]
				\texttt{\ Text.of(PANEL.TITULO),}\\[-1pt]
				\texttt{\ equalTo("Admin")));}
			\end{keybox}
			\begin{infobox}
				\textbf{\faArrowRight\ Todas retornan} un valor tipado que se pasa directamente a un Matcher Hamcrest.
			\end{infobox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 197, 231, QUESTIONS_ACTOR)
delta = len(make_lines(QUESTIONS_ACTOR)) - (231-197+1)
print(f"Questions El Actor: delta={delta}")

# ==============================================================================
# 5: Targets Dinámicos L156-189 — compactar keybox derecho (quitar \\[4pt])
# ==============================================================================
TARGETS_DIN = r"""	\begin{frame}{\faCrosshairs\ Targets Din\'amicos con Par\'ametros}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ Target din\'amico:} Cuando el localizador necesita un valor variable (por ejemplo, localizar una fila de tabla por nombre), se usa un \textbf{Target parametrizado} con \texttt{\{0\}} como placeholder.
			\end{infobox}
			\textbf{\faCode\ Definici\'on de Target din\'amico:}
			\begin{keybox}
				\small
				\texttt{Target FILA\_USUARIO = Target.the(}\\[-1pt]
				\texttt{\ "fila del usuario \{0\}").locatedBy(}\\[-1pt]
				\texttt{\ "//tr[td[text()='\{0\}']]");}
			\end{keybox}
			\textbf{\faCode\ Uso del Target din\'amico:}
			\begin{keybox}
				\small
				\texttt{actor.attemptsTo(}\\[-1pt]
				\texttt{\ Click.on(TABLA.FILA\_USUARIO}\\[-1pt]
				\texttt{\ \ .of("Carlos Gamarra"))}\\[-1pt]
				\texttt{);}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Ventaja:} El reporte Serenity mostrar\'a ``Click on fila del usuario Carlos Gamarra'' en lugar de un XPath complejo.
			\end{advantagebox}
			\begin{keybox}
				\small
				\textbf{\faTable\ Target de n-\'esimo elemento:}\\[2pt]
				\texttt{Target ITEMS\_LISTA = Target.the(}\\[-1pt]
				\texttt{\ "item \{0\} de la lista")}\\[-1pt]
				\texttt{\ .locatedBy(}\\[-1pt]
				\texttt{\ "//ul[@class='items']/li[position()=\{0\}]");}\\[2pt]
				\texttt{// Uso:}\\[-1pt]
				\texttt{Click.on(ITEMS\_LISTA.of("3"))}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 156, 189, TARGETS_DIN)
delta = len(make_lines(TARGETS_DIN)) - (189-156+1)
print(f"Targets Dinámicos: delta={delta}")

# ==============================================================================
# 6: Target Localizador I/II L113-152 — quitar infobox (ya está en el título),
#    compactar keyboxes quitando \\[4pt]
# ==============================================================================
TARGET_LOC = r"""	\begin{frame}{\faCrosshairs\ Target: El Localizador del Patr\'on Screenplay (I/II)}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ Target:} Encapsulaci\'on de un localizador Selenium (\texttt{By}) con nombre descriptivo. Permiten que los reportes Serenity muestren nombres legibles en lugar de XPath crudo.
			\end{infobox}
			\textbf{\faCode\ Definici\'on de Targets:}
			\begin{keybox}
				\small
				\texttt{// Por cadena XPath}\\[-1pt]
				\texttt{Target CAMPO\_EMAIL = Target.the(}\\[-1pt]
				\texttt{\ "campo email").locatedBy(}\\[-1pt]
				\texttt{\ "//input[@id='email']");}\\[2pt]
				\texttt{// Con By de Selenium}\\[-1pt]
				\texttt{Target BTN\_INGRESAR = Target.the(}\\[-1pt]
				\texttt{\ "bot\'on ingresar").located(}\\[-1pt]
				\texttt{\ By.xpath("//button[contains"}\\[-1pt]
				\texttt{\ (@class,'btn-primary')]"));}\\[2pt]
				\texttt{Target MENSAJE\_ERROR = Target.the(}\\[-1pt]
				\texttt{\ "mensaje de error").locatedBy(}\\[-1pt]
				\texttt{\ "//div[@class='alert-danger']");}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faGears\ Organizaci\'on en clases de Targets:}
			\begin{keybox}
				\small
				\texttt{public class LoginPage \{}\\[2pt]
				\texttt{\ public static Target CAMPO\_EMAIL}\\[-1pt]
				\texttt{\ \ = Target.the("campo email")}\\[-1pt]
				\texttt{\ \ .locatedBy("//input[@id='email']");}\\[2pt]
				\texttt{\ public static Target CAMPO\_CLAVE}\\[-1pt]
				\texttt{\ \ = Target.the("campo clave")}\\[-1pt]
				\texttt{\ \ .locatedBy("//input[@id='password']");}\\[2pt]
				\texttt{\ public static Target BTN\_LOGIN}\\[-1pt]
				\texttt{\ \ = Target.the("bot\'on login")}\\[-1pt]
				\texttt{\ \ .locatedBy("//button[@type='submit']");}\\[-1pt]
				\texttt{\}}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = splice(lines, 113, 152, TARGET_LOC)
delta = len(make_lines(TARGET_LOC)) - (152-113+1)
print(f"Target Localizador I/II: delta={delta}")

# Guardar
with open(path, 'w', encoding='utf-8', newline='') as f:
    f.writelines(lines)

print(f"\nARCHIVO GUARDADO. Total líneas: {len(lines)}")
