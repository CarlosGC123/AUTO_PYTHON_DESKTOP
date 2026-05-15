"""
Fix clase5.tex AUTO JAVA WEB usando reemplazo por rangos de líneas (CRLF-safe).
Rangos (1-indexed, inclusivos):
  Frame 1 (Target Localizador):    líneas 113-151  → quitar shrink, CSS→XPath, dividir en 2
  Frame 2 (Targets Dinámicos):     líneas 155-187  → quitar shrink, nth-child→XPath
  Frame 3 (Questions El Actor):    líneas 195-218  → expandir a 2 columnas reales
  Frame 4 (Questions actor.should): líneas 220-232 → poner 2 columnas
  Frame 5 (Question Personalizada): líneas 236-260 → completar 2ª columna
  Frame 6 (LoginSteps I/II):       líneas 295-315  → poner 2 columnas
  Frame 7 (Lecciones Aprendidas):  líneas 349-371  → quitar shrink, dividir en 2 frames
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'

with open(path, 'r', encoding='utf-8', newline='') as f:
    lines = f.readlines()  # cada línea conserva su \r\n o \n original

def nl(s):
    """Añadir \r\n al final de cada línea del bloque nuevo."""
    result = []
    for line in s.split('\n'):
        if line or result:  # evitar línea vacía al inicio
            result.append(line + '\r\n')
    # quitar el \r\n extra del último elemento si la cadena terminaba con \n
    if result and result[-1] == '\r\n':
        result.pop()
    return result

def replace_range(lines, start, end, new_block_str):
    """Reemplaza líneas [start..end] (1-indexed, inclusivos) por new_block_str."""
    new_lines = nl(new_block_str)
    return lines[:start-1] + new_lines + lines[end:]

# =============================================================================
# FRAME 1: Target Localizador (líneas 113-151) → 2 frames, CSS→XPath, sin shrink
# =============================================================================
FRAME1 = r"""	\begin{frame}{\faCrosshairs\ Target: El Localizador del Patr\'on Screenplay (I/II)}
		\begin{infobox}
			\textbf{\faInfoCircle\ Target:} Encapsulaci\'on de un localizador Selenium (\texttt{By}) con un nombre descriptivo. Permiten que los reportes Serenity muestren nombres legibles en lugar de XPath crudo.
		\end{infobox}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\faCode\ Definici\'on de Targets:}
			\begin{keybox}
				\texttt{// Por cadena XPath}\\
				\texttt{Target CAMPO\_EMAIL = Target.the(}\\
				\texttt{\ "campo email").locatedBy(}\\
				\texttt{\ "//input[@id='email']");}\\[4pt]
				\texttt{// Con By de Selenium}\\
				\texttt{Target BTN\_INGRESAR = Target.the(}\\
				\texttt{\ "bot\'on ingresar").located(}\\
				\texttt{\ By.xpath("//button[contains"}\\
				\texttt{\ (@class,'btn-primary')]"));}\\[4pt]
				\texttt{// XPath directo}\\
				\texttt{Target MENSAJE\_ERROR = Target.the(}\\
				\texttt{\ "mensaje de error").locatedBy(}\\
				\texttt{\ "//div[@class='alert-danger']");}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faGears\ Organizaci\'on en clases de Targets:}
			\begin{keybox}
				\texttt{// Clase LoginPage (Solo Targets)}\\
				\texttt{public class LoginPage \{}\\[4pt]
				\texttt{\ public static Target CAMPO\_EMAIL}\\
				\texttt{\ \ = Target.the("campo email")}\\
				\texttt{\ \ .locatedBy("//input[@id='email']");}\\[4pt]
				\texttt{\ public static Target CAMPO\_CLAVE}\\
				\texttt{\ \ = Target.the("campo clave")}\\
				\texttt{\ \ .locatedBy("//input[@id='password']");}\\[4pt]
				\texttt{\ public static Target BTN\_LOGIN}\\
				\texttt{\ \ = Target.the("bot\'on login")}\\
				\texttt{\ \ .locatedBy("//button[@type='submit']");}\\
				\texttt{\}}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, 113, 151, FRAME1)

# Recalcular: frame1 original tenía 39 líneas (113-151), nuevo tiene... contemos
orig_len_f1 = 151 - 113 + 1
new_len_f1 = len(nl(FRAME1))
delta1 = new_len_f1 - orig_len_f1
print(f"Frame1: orig={orig_len_f1}, new={new_len_f1}, delta={delta1}")

# A partir de aquí ajustar con delta1
F2_START = 155 + delta1
F2_END   = 187 + delta1

# =============================================================================
# FRAME 2: Targets Dinámicos (ajustado) → sin shrink, nth-child→XPath
# =============================================================================
FRAME2 = r"""	\begin{frame}{\faCrosshairs\ Targets Din\'amicos con Par\'ametros}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ Target din\'amico:} Cuando el localizador necesita un valor variable (por ejemplo, localizar una fila de tabla por nombre), se usa un \textbf{Target parametrizado} con \texttt{\{0\}} como placeholder.
			\end{infobox}
			\textbf{\faCode\ Definici\'on de Target din\'amico:}
			\begin{keybox}
				\texttt{Target FILA\_USUARIO = Target.the(}\\
				\texttt{\ "fila del usuario \{0\}").locatedBy(}\\
				\texttt{\ "//tr[td[text()='\{0\}']]");}
			\end{keybox}
			\textbf{\faCode\ Uso del Target din\'amico:}
			\begin{keybox}
				\texttt{actor.attemptsTo(}\\
				\texttt{\ Click.on(TABLA.FILA\_USUARIO}\\
				\texttt{\ \ .of("Carlos Gamarra"))}\\
				\texttt{);}
			\end{keybox}
			\column{0.5\textwidth}
			\begin{advantagebox}
				\textbf{\faCheckCircle\ Ventaja:} El reporte Serenity mostrar\'a ``Click on fila del usuario Carlos Gamarra'' en lugar de un XPath complejo.
			\end{advantagebox}
			\begin{keybox}
				\textbf{\faTable\ Target de n-\'esimo elemento:}\\[4pt]
				\texttt{Target ITEMS\_LISTA = Target.the(}\\
				\texttt{\ "item \{0\} de la lista")}\\
				\texttt{\ .locatedBy(}\\
				\texttt{\ "//ul[@class='items']/li[position()=\{0\}]");}\\[4pt]
				\texttt{// Uso:}\\
				\texttt{Click.on(ITEMS\_LISTA.of("3"))}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, F2_START, F2_END, FRAME2)
orig_len_f2 = 187 - 155 + 1
new_len_f2 = len(nl(FRAME2))
delta2 = new_len_f2 - orig_len_f2
print(f"Frame2: orig={orig_len_f2}, new={new_len_f2}, delta={delta2}")

total_delta = delta1 + delta2

# =============================================================================
# FRAME 3: Questions El Actor Pregunta (195 orig) → 2 columnas completas
# =============================================================================
F3_START = 195 + total_delta
F3_END   = 218 + total_delta

FRAME3 = r"""	\begin{frame}{\faQuestionCircle\ Questions: El Actor Pregunta al Sistema}
		\begin{columns}
			\column{0.5\textwidth}
			\begin{infobox}
				\textbf{\faInfoCircle\ Question\textless T\textgreater:} Interfaz que retorna un valor del sistema para que el Actor lo verifique con \texttt{actor.should()} y Hamcrest Matchers. La respuesta es tipada (String, Boolean, List, etc.)
			\end{infobox}
			\textbf{\faCode\ Questions incorporadas en Serenity:}
			\begin{keybox}
				\texttt{// Texto de un elemento}\\
				\texttt{Text.of(PANEL.TITULO)}\\[4pt]
				\texttt{// Visibilidad}\\
				\texttt{Visibility.of(MENSAJE.EXITO)}\\[4pt]
				\texttt{// T\'itulo de la p\'agina}\\
				\texttt{CurrentPageTitle.displayed()}\\[4pt]
				\texttt{// URL actual}\\
				\texttt{TheCurrentUrl.displayed()}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faCode\ M\'as Questions incorporadas:}
			\begin{keybox}
				\texttt{// Atributo de un elemento}\\
				\texttt{Attribute.of(CAMPO.EMAIL)}\\
				\texttt{\ .named("value")}\\[4pt]
				\texttt{// Lista de textos}\\
				\texttt{Text.ofEach(TABLA.FILAS)}\\[4pt]
				\texttt{// Ejemplo de uso:}\\
				\texttt{actor.should(seeThat(}\\
				\texttt{\ Text.of(PANEL.TITULO),}\\
				\texttt{\ equalTo("Admin")));}
			\end{keybox}
			\begin{infobox}
				\textbf{\faArrowRight\ Todas retornan} un valor tipado que se pasa directamente a un Matcher Hamcrest.
			\end{infobox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, F3_START, F3_END, FRAME3)
orig_len_f3 = 218 - 195 + 1
new_len_f3 = len(nl(FRAME3))
delta3 = new_len_f3 - orig_len_f3
total_delta += delta3
print(f"Frame3: orig={orig_len_f3}, new={new_len_f3}, delta={delta3}")

# =============================================================================
# FRAME 4: Questions actor.should() (220 orig) → 2 columnas
# =============================================================================
F4_START = 220 + total_delta
F4_END   = 232 + total_delta

FRAME4 = r"""	\begin{frame}{\faQuestionCircle\ Questions: Verificaci\'on con \texttt{actor.should()}}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\faCode\ Uso con actor.should():}
			\begin{keybox}
				\texttt{actor.should(seeThat(}\\
				\texttt{\ Text.of(PANEL.TITULO),}\\
				\texttt{\ equalTo("Panel de Admin")));}\\[4pt]
				\texttt{actor.should(seeThat(}\\
				\texttt{\ Visibility.of(MENSAJE.EXITO),}\\
				\texttt{\ is(true)));}\\[4pt]
				\texttt{actor.should(seeThat(}\\
				\texttt{\ CurrentPageTitle.displayed(),}\\
				\texttt{\ containsString("Dashboard")));}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faBullseye\ Matchers Hamcrest comunes:}
			\begin{keybox}
				\texttt{equalTo(v)} --- igual a v\\[3pt]
				\texttt{is(true / false)} --- booleano\\[3pt]
				\texttt{containsString("txt")} --- contiene\\[3pt]
				\texttt{greaterThan(n)} --- mayor que n\\[3pt]
				\texttt{hasSize(n)} --- tama\~no colecci\'on\\[3pt]
				\texttt{not(empty())} --- no vac\'io\\[3pt]
				\texttt{startsWith("txt")} --- empieza con
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, F4_START, F4_END, FRAME4)
orig_len_f4 = 232 - 220 + 1
new_len_f4 = len(nl(FRAME4))
delta4 = new_len_f4 - orig_len_f4
total_delta += delta4
print(f"Frame4: orig={orig_len_f4}, new={new_len_f4}, delta={delta4}")

# =============================================================================
# FRAME 5: Question Personalizada Lógica (236 orig) → completar 2ª columna
# =============================================================================
F5_START = 236 + total_delta
F5_END   = 260 + total_delta

FRAME5 = r"""	\begin{frame}{\faQuestionCircle\ Question Personalizada: L\'ogica de Verificaci\'on}
		\begin{columns}
			\column{0.5\textwidth}
			\textbf{\faCode\ Implementar una Question personalizada:}
			\begin{keybox}
				\texttt{public class ContadorDeItems}\\
				\texttt{\ \ implements Question\textless Integer\textgreater \{}\\[4pt]
				\texttt{\ public static ContadorDeItems}\\
				\texttt{\ \ enLaTabla() \{}\\
				\texttt{\ \ return new ContadorDeItems();}\\
				\texttt{\ \}}\\[4pt]
				\texttt{\ @Override}\\
				\texttt{\ public Integer answeredBy(Actor actor) \{}\\
				\texttt{\ \ return BrowseTheWeb.as(actor)}\\
				\texttt{\ \ \ .findAll(TABLA.FILAS)}\\
				\texttt{\ \ \ .size();}\\
				\texttt{\ \}}\\
				\texttt{\}}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faArrowRight\ Uso en Step Definition:}
			\begin{keybox}
				\texttt{actor.should(seeThat(}\\
				\texttt{\ ContadorDeItems.enLaTabla(),}\\
				\texttt{\ is(greaterThan(0))));}\\[4pt]
				\texttt{// Con valor exacto:}\\
				\texttt{actor.should(seeThat(}\\
				\texttt{\ ContadorDeItems.enLaTabla(),}\\
				\texttt{\ equalTo(5)));}
			\end{keybox}
			\begin{infobox}
				\textbf{\faInfoCircle\ Ventaja:} La Question es reutilizable en cualquier Step Definition, manteniendo la l\'ogica de consulta separada de las aserciones.
			\end{infobox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, F5_START, F5_END, FRAME5)
orig_len_f5 = 260 - 236 + 1
new_len_f5 = len(nl(FRAME5))
delta5 = new_len_f5 - orig_len_f5
total_delta += delta5
print(f"Frame5: orig={orig_len_f5}, new={new_len_f5}, delta={delta5}")

# =============================================================================
# FRAME 6: LoginSteps I/II (295 orig) → 2 columnas
# =============================================================================
F6_START = 295 + total_delta
F6_END   = 315 + total_delta

FRAME6 = r"""	\begin{frame}{\faCode\ Step Definitions: LoginSteps (I/II)}
		\begin{columns}[t]
			\column{0.5\textwidth}
			\textbf{\faCode\ Configuraci\'on del Actor:}
			\begin{keybox}
				\texttt{public class LoginSteps \{}\\[2pt]
				\texttt{\ @Before}\\
				\texttt{\ public void setup() \{}\\
				\texttt{\ \ OnStage.setTheStage(}\\
				\texttt{\ \ \ new OnlineCast());}\\
				\texttt{\ \}}\\[4pt]
				\texttt{\ @Given("el actor navega al login")}\\
				\texttt{\ public void navegaAlLogin() \{}\\
				\texttt{\ \ OnStage.theActorCalled("Usuario")}\\
				\texttt{\ \ .attemptsTo(Open.browserOn(}\\
				\texttt{\ \ \ new LoginPage()));}\\
				\texttt{\ \}}
			\end{keybox}
			\column{0.5\textwidth}
			\textbf{\faCode\ Interacci\'on con la UI:}
			\begin{keybox}
				\texttt{\ @When("ingresa usuario \{string\}}\\
				\texttt{\ \ y clave \{string\}")}\\
				\texttt{\ public void ingresa(}\\
				\texttt{\ \ String u, String p) \{}\\
				\texttt{\ \ OnStage}\\
				\texttt{\ \ .theActorInTheSpotlight()}\\
				\texttt{\ \ .attemptsTo(}\\
				\texttt{\ \ \ IniciarSesion.como(u, p));}\\
				\texttt{\ \}}
			\end{keybox}
		\end{columns}
	\end{frame}"""

lines = replace_range(lines, F6_START, F6_END, FRAME6)
orig_len_f6 = 315 - 295 + 1
new_len_f6 = len(nl(FRAME6))
delta6 = new_len_f6 - orig_len_f6
total_delta += delta6
print(f"Frame6: orig={orig_len_f6}, new={new_len_f6}, delta={delta6}")

# =============================================================================
# FRAME 7: Lecciones Aprendidas (349 orig) → sin shrink, dividir en 2 frames
# =============================================================================
F7_START = 349 + total_delta
F7_END   = 371 + total_delta

FRAME7 = r"""	\begin{frame}{\faCheckCircle\ Lecciones Aprendidas --- Clase 5 (I/II)}
		\begin{infobox}
			\textbf{\faGraduationCap\ En esta clase aprendimos (Targets \& Questions):}
		\end{infobox}
		\begin{columns}[t]
			\column{0.5\textwidth}
			\begin{itemize}[label=\textcolor{primaryorange}{\faCheckCircle}]
				\item \textbf{Target.the().locatedBy():} definici\'on de localizadores Screenplay con XPath y \texttt{By.*}
				\item \textbf{Targets din\'amicos} con placeholder \texttt{\{0\}} para localizadores parametrizados
				\item \textbf{Organizaci\'on} de Targets en clases por p\'agina o componente
				\item \textbf{Solo XPath} como estrategia de localizaci\'on (sin CSS ni ID directos)
			\end{itemize}
			\column{0.5\textwidth}
			\begin{itemize}[label=\textcolor{primaryorange}{\faCheckCircle}]
				\item \textbf{Questions incorporadas:} \texttt{Text.of()}, \texttt{Visibility.of()}, \texttt{CurrentPageTitle}, \texttt{Attribute.of()}
				\item \textbf{Question personalizada:} implementar \texttt{Question\textless T\textgreater} con \texttt{answeredBy(actor)}
				\item \textbf{actor.should() + seeThat():} patr\'on de aserci\'on con Hamcrest Matchers
			\end{itemize}
		\end{columns}
	\end{frame}
	
	\begin{frame}{\faCheckCircle\ Lecciones Aprendidas --- Clase 5 (II/II)}
		\begin{infobox}
			\textbf{\faGraduationCap\ En esta clase aprendimos (Step Definitions):}
		\end{infobox}
		\begin{columns}[t]
			\column{0.5\textwidth}
			\begin{itemize}[label=\textcolor{primaryorange}{\faCheckCircle}]
				\item \textbf{OnStage.setTheStage():} inicializar el escenario de actores con \texttt{OnlineCast}
				\item \textbf{theActorCalled():} crear o recuperar un actor por nombre
				\item \textbf{theActorInTheSpotlight():} obtener el actor activo en el escenario
			\end{itemize}
			\column{0.5\textwidth}
			\begin{itemize}[label=\textcolor{primaryorange}{\faCheckCircle}]
				\item \textbf{OnStage.drawTheCurtain():} liberar recursos tras el escenario (\texttt{@After})
				\item \textbf{Integraci\'on Gherkin:} \texttt{@Given}, \texttt{@When}, \texttt{@Then} con actores Screenplay
			\end{itemize}
		\end{columns}
		\begin{keybox}
			\textbf{\faLightbulbO\ Pr\'oxima Clase:} Analizaremos la \textbf{estructura completa del proyecto}: packages, convenciones, WebDriverManager con YAML, utilidades (logging, configuraci\'on), hooks de Cucumber y \texttt{serenity.conf}.
		\end{keybox}
	\end{frame}"""

lines = replace_range(lines, F7_START, F7_END, FRAME7)
orig_len_f7 = 371 - 349 + 1
new_len_f7 = len(nl(FRAME7))
delta7 = new_len_f7 - orig_len_f7
total_delta += delta7
print(f"Frame7: orig={orig_len_f7}, new={new_len_f7}, delta={delta7}")

# Guardar
with open(path, 'w', encoding='utf-8', newline='') as f:
    f.writelines(lines)

print(f"\nARCHIVO GUARDADO. Total líneas: {len(lines)}")
