"""
Fix clase5.tex AUTO JAVA WEB:
1. Quitar [shrink] de todos los frames
2. Cambiar todos los localizadores CSS/cssSelector a XPath
3. Ampliar columnas centradas para que usen todo el ancho
4. Dividir frames que desbordan (LoginSteps, Lecciones Aprendidas)
"""

path = r'c:\SCRIPTS REPOSITORY\AUTO_PYTHON_DESKTOP\Materiales_Docs\AUTO JAVA WEB\clase5.tex'

with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

changes = 0

# ==============================================================================
# 1. FRAME: Target: El Localizador del Patrón Screenplay
#    - quitar [shrink=25]
#    - cambiar CSS a XPath en todos los localizadores
#    - dividir en 2 frames: definición + organización en clases
# ==============================================================================
OLD1 = (
    '\t\\begin{frame}[shrink=25]{\\faCrosshairs\\ Target: El Localizador del Patr\\\'on Screenplay}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faInfoCircle\\ Target:} Encapsulaci\\\'on de un localizador Selenium (\\texttt{By}) con un nombre descriptivo. Permiten que los reportes Serenity muestren nombres legibles en lugar de selectores CSS o XPath.\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Definici\\\'on de Targets:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{// Por cadena CSS/XPath}\\\\\r\n'
    '\t\t\t\t\\texttt{Target CAMPO\\_EMAIL = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "campo email").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "\\#email");}\\\\\r\n'
    '\t\t\t\t\\texttt{// Con By de Selenium}\\\\\r\n'
    '\t\t\t\t\\texttt{Target BTN\\_INGRESAR = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "bot\\\'on ingresar").located(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ By.cssSelector(".btn-primary"));}\\\\\r\n'
    '\t\t\t\t\\texttt{// Con XPath}\\\\\r\n'
    '\t\t\t\t\\texttt{Target MENSAJE\\_ERROR = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "mensaje de error").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//div[@class=\'alert-danger\']");}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faGears\\ Organizaci\\\'on en clases de Targets:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{// Clase LoginPage (Solo Targets)}\\\\\r\n'
    '\t\t\t\t\\texttt{public class LoginPage \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ }\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public static Target CAMPO\\_EMAIL}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("campo email")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("\\#email");}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ }\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public static Target CAMPO\\_CLAVE}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("campo clave")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("\\#password");}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ }\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public static Target BTN\\_LOGIN}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("bot\\\'on login")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("button[type=\'submit\']");}\\\\\r\n'
    '\t\t\t\t\\texttt{\\}}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

NEW1 = (
    '\t\\begin{frame}{\\faCrosshairs\\ Target: El Localizador del Patr\\\'on Screenplay}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faInfoCircle\\ Target:} Encapsulaci\\\'on de un localizador Selenium (\\texttt{By}) con un nombre descriptivo. Permiten que los reportes Serenity muestren nombres legibles en lugar de XPath crudos.\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Con XPath directo (\\texttt{locatedBy}):}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{Target CAMPO\\_EMAIL = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "campo email").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//input[@id=\'email\']");}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{Target BTN\\_INGRESAR = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "bot\\\'on ingresar").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//button[contains(@class,\'btn-primary\')]");}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{Target MENSAJE\\_ERROR = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "mensaje de error").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//div[@class=\'alert-danger\']");}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Con \\texttt{By.xpath()} de Selenium:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{Target TITULO\\_PANEL = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "t\\\'itulo del panel").located(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ By.xpath("//h1[@class=\'panel-title\']"));}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{Target LINK\\_LOGOUT = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "enlace cerrar sesi\\\'on").located(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ By.xpath("//a[@href=\'/logout\']"));}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\begin{warningbox}\r\n'
    '\t\t\t\t\\textbf{\\faExclamationTriangle\\ Regla:} Usa siempre \\textbf{XPath} como estrategia de localizaci\\\'on. Evita \\texttt{cssSelector}, \\texttt{id} o \\texttt{name} directos para mantener consistencia en el proyecto.\r\n'
    '\t\t\t\\end{warningbox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}\r\n'
    '\r\n'
    '\t\\begin{frame}{\\faCrosshairs\\ Targets: Organizaci\\\'on en Clases por P\\\'agina}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faGears\\ LoginPage.java --- Solo Targets:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{public class LoginPage \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public static Target CAMPO\\_EMAIL}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("campo email")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("//input[@id=\'email\']");}\\\\\r\n'
    '\t\t\t\t\\texttt{[3pt]}\r\n'
    '\t\t\t\t\\texttt{\\ public static Target CAMPO\\_CLAVE}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("campo clave")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("//input[@id=\'password\']");}\\\\\r\n'
    '\t\t\t\t\\texttt{[3pt]}\r\n'
    '\t\t\t\t\\texttt{\\ public static Target BTN\\_LOGIN}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ = Target.the("bot\\\'on login")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .locatedBy("//button[@type=\'submit\']");}\\\\\r\n'
    '\t\t\t\t\\texttt{\\}}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{advantagebox}\r\n'
    '\t\t\t\t\\textbf{\\faCheckCircle\\ Ventajas de XPath:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{successgreen}{\\faCheck}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item Localizar por texto visible: \\texttt{//button[text()=\'Login\']}\r\n'
    '\t\t\t\t\t\\item Navegar al padre: \\texttt{//input[@id=\'email\']/..}\r\n'
    '\t\t\t\t\t\\item Atributos parciales: \\texttt{contains(@class,\'btn\')}\r\n'
    '\t\t\t\t\t\\item Funciona en cualquier browser sin cambios\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{advantagebox}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ Una clase por p\\\'agina:} \\texttt{LoginPage}, \\texttt{DashboardPage}, \\texttt{ProductosPage}. Cada una solo contiene constantes \\texttt{Target}.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD1 in content:
    content = content.replace(OLD1, NEW1, 1)
    print('  [OK] Target: Localizador — dividido y CSS→XPath')
    changes += 1
else:
    print('  [MISS] Target: Localizador')

# ==============================================================================
# 2. FRAME: Targets Dinámicos con Parámetros
#    - quitar [shrink=22]
#    - cambiar nth-child CSS a XPath con position()
# ==============================================================================
OLD2 = (
    '\t\\begin{frame}[shrink=22]{\\faCrosshairs\\ Targets Din\\\'amicos con Par\\\'ametros}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ Target din\\\'amico:} Cuando el localizador necesita un valor variable (por ejemplo, localizar una fila de tabla por nombre), se usa un \\textbf{Target parametrizado} con \\texttt{\\{0\\}} como placeholder.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Definici\\\'on de Target din\\\'amico:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{Target FILA\\_USUARIO = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "fila del usuario \\{0\\}").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//tr[td[text()=\'\\{0\\}\']]");}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Uso del Target din\\\'amico:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{actor.attemptsTo(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ Click.on(TABLA.FILA\\_USUARIO}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .of("Carlos Gamarra"))}\\\\\r\n'
    '\t\t\t\t\\texttt{);}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{advantagebox}\r\n'
    '\t\t\t\t\\textbf{\\faCheckCircle\\ Ventaja:} El reporte Serenity mostrar\\\'a ``Click on fila del usuario Carlos Gamarra\'\' en lugar de un XPath complejo. Mejora enormemente la legibilidad del reporte.\r\n'
    '\t\t\t\\end{advantagebox}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faTable\\ Target de n-\\\'esimo elemento:}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{Target ITEMS\\_LISTA = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "item \\{0\\} de la lista")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ .locatedBy("ul.items li:nth-child(\\{0\\})");}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Uso:}\\\\\r\n'
    '\t\t\t\t\\texttt{Click.on(ITEMS\\_LISTA.of("3"))}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

NEW2 = (
    '\t\\begin{frame}{\\faCrosshairs\\ Targets Din\\\'amicos con Par\\\'ametros}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ Target din\\\'amico:} Cuando el localizador necesita un valor variable (por ejemplo, localizar una fila de tabla por nombre), se usa un \\textbf{Target parametrizado} con \\texttt{\\{0\\}} como placeholder.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Definici\\\'on de Target din\\\'amico:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{Target FILA\\_USUARIO = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "fila del usuario \\{0\\}").locatedBy(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "//tr[td[text()=\'\\{0\\}\']]");}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Uso del Target din\\\'amico:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{actor.attemptsTo(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ Click.on(TABLA.FILA\\_USUARIO}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .of("Carlos Gamarra"))}\\\\\r\n'
    '\t\t\t\t\\texttt{);}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{advantagebox}\r\n'
    '\t\t\t\t\\textbf{\\faCheckCircle\\ Ventaja:} El reporte Serenity mostrar\\\'a ``Click on fila del usuario Carlos Gamarra\'\' en lugar de un XPath complejo. Mejora enormemente la legibilidad del reporte.\r\n'
    '\t\t\t\\end{advantagebox}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faTable\\ Target de n-\\\'esimo elemento (XPath):}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{Target ITEMS\\_LISTA = Target.the(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ "item \\{0\\} de la lista")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ .locatedBy("//ul[@class=\'items\']/li[position()=\\{0\\}]");}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Uso:}\\\\\r\n'
    '\t\t\t\t\\texttt{Click.on(ITEMS\\_LISTA.of("3"))}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD2 in content:
    content = content.replace(OLD2, NEW2, 1)
    print('  [OK] Targets Dinámicos — shrink quitado + CSS→XPath')
    changes += 1
else:
    print('  [MISS] Targets Dinámicos')

# ==============================================================================
# 3. FRAME: Questions — El Actor Pregunta al Sistema
#    - ampliar: quitar \begin{columns} para que keybox use todo el ancho
# ==============================================================================
OLD3 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Questions: El Actor Pregunta al Sistema}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faInfoCircle\\ Question\\textless T\\textgreater:} Interfaz que retorna un valor del sistema para que el Actor lo verifique con \\texttt{actor.should()} y Hamcrest Matchers. La respuesta es tipada (String, Boolean, List, etc.)\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Questions incorporadas en Serenity:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{// Texto de un elemento}\\\\\r\n'
    '\t\t\t\t\\texttt{Text.of(PANEL.TITULO)}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Visibilidad}\\\\\r\n'
    '\t\t\t\t\\texttt{Visibility.of(MENSAJE.EXITO)}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// T\\\'itulo de la p\\\'agina}\\\\\r\n'
    '\t\t\t\t\\texttt{CurrentPageTitle.displayed()}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// URL actual}\\\\\r\n'
    '\t\t\t\t\\texttt{TheCurrentUrl.displayed()}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Atributo de un elemento}\\\\\r\n'
    '\t\t\t\t\\texttt{Attribute.of(CAMPO.EMAIL)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ .named("value")}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Lista de textos}\\\\\r\n'
    '\t\t\t\t\\texttt{Text.ofEach(TABLA.FILAS)}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

NEW3 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Questions: El Actor Pregunta al Sistema}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faInfoCircle\\ Question\\textless T\\textgreater:} Interfaz que retorna un valor del sistema para que el Actor lo verifique con \\texttt{actor.should()} y Hamcrest Matchers. La respuesta es tipada (String, Boolean, List, etc.)\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Questions de texto y visibilidad:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{// Texto de un elemento}\\\\\r\n'
    '\t\t\t\t\\texttt{Text.of(PANEL.TITULO)}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Visibilidad del elemento}\\\\\r\n'
    '\t\t\t\t\\texttt{Visibility.of(MENSAJE.EXITO)}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Lista de textos de varios elementos}\\\\\r\n'
    '\t\t\t\t\\texttt{Text.ofEach(TABLA.FILAS)}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Atributo de un elemento}\\\\\r\n'
    '\t\t\t\t\\texttt{Attribute.of(CAMPO.EMAIL)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ .named("value")}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Questions de navegaci\\\'on:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{// T\\\'itulo de la p\\\'agina actual}\\\\\r\n'
    '\t\t\t\t\\texttt{CurrentPageTitle.displayed()}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// URL de la p\\\'agina actual}\\\\\r\n'
    '\t\t\t\t\\texttt{TheCurrentUrl.displayed()}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Cantidad de elementos}\\\\\r\n'
    '\t\t\t\t\\texttt{CountOf.elementsMatching(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ TABLA.FILAS)}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ Tip:} Las Questions son la \\textbf{capa de observaci\\\'on}. Nunca ejecutan acciones, solo leen el estado actual del SUT.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD3 in content:
    content = content.replace(OLD3, NEW3, 1)
    print('  [OK] Questions: El Actor Pregunta — expandido a 2 columnas completas')
    changes += 1
else:
    print('  [MISS] Questions: El Actor Pregunta')

# ==============================================================================
# 4. FRAME: Questions — Verificación con actor.should()
#    - ampliar: usar 2 columnas para aprovechar todo el ancho
# ==============================================================================
OLD4 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Questions: Verificaci\\\'on con \\texttt{actor.should()}}\r\n'
    '\t\t\\textbf{\\faCode\\ Uso con actor.should():}\r\n'
    '\t\t\\begin{keybox}\r\n'
    '\t\t\t\\small\r\n'
    '\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\\texttt{\\ Text.of(PANEL.TITULO), equalTo("Panel de Admin"))); }\\\\[3pt]\r\n'
    '\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\\texttt{\\ Visibility.of(MENSAJE.EXITO), is(true))); }\\\\[3pt]\r\n'
    '\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\\texttt{\\ CurrentPageTitle.displayed(),}\\\\\r\n'
    '\t\t\t\\texttt{\\ containsString("Dashboard"))); }\r\n'
    '\t\t\\end{keybox}\r\n'
    '\t\\end{frame}'
)

NEW4 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Questions: Verificaci\\\'on con \\texttt{actor.should()}}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.55\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Uso con actor.should():}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ Text.of(PANEL.TITULO),}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ equalTo("Panel de Admin")));}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ Visibility.of(MENSAJE.EXITO),}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ is(true)));}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ CurrentPageTitle.displayed(),}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ containsString("Dashboard")));}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.43\\textwidth}\r\n'
    '\t\t\t\\begin{advantagebox}\r\n'
    '\t\t\t\t\\textbf{\\faCheckCircle\\ Matchers Hamcrest \\\'utiles:}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{equalTo(v)} --- igual a v\\\\\r\n'
    '\t\t\t\t\\texttt{is(true/false)} --- booleano\\\\\r\n'
    '\t\t\t\t\\texttt{containsString("txt")} --- contiene\\\\\r\n'
    '\t\t\t\t\\texttt{greaterThan(n)} --- mayor que n\\\\\r\n'
    '\t\t\t\t\\texttt{hasSize(n)} --- tama\\~no lista\\\\\r\n'
    '\t\t\t\t\\texttt{not(empty())} --- no vac\\\'io\r\n'
    '\t\t\t\\end{advantagebox}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ seeThat():} Importar de \\texttt{net.serenitybdd.screenplay.\\-GivenWhenThen} para la sintaxis fluida.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD4 in content:
    content = content.replace(OLD4, NEW4, 1)
    print('  [OK] Questions: actor.should() — expandido a 2 columnas')
    changes += 1
else:
    print('  [MISS] Questions: actor.should()')

# ==============================================================================
# 5. FRAME: Question Personalizada: Lógica de Verificación
#    - ampliar: usar 2 columnas en lugar de solo 1
# ==============================================================================
OLD5 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Question Personalizada: L\\\'ogica de Verificaci\\\'on}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Implementar una Question personalizada:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{public class ContadorDeItems}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ implements Question\\textless Integer\\textgreater \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{\\ public static ContadorDeItems}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ enLaTabla() \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ return new ContadorDeItems();}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{\\ @Override}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public Integer answeredBy(Actor actor) \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ return BrowseTheWeb.as(actor)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ .findAll(TABLA.FILAS)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ .size();}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\\\\\r\n'
    '\t\t\t\t\\texttt{\\}}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{// Uso:}\\\\\r\n'
    '\t\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ ContadorDeItems.enLaTabla(),}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ is(greaterThan(0))));}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

NEW5 = (
    '\t\\begin{frame}{\\faQuestionCircle\\ Question Personalizada: L\\\'ogica de Verificaci\\\'on}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.55\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ Implementar una Question personalizada:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{public class ContadorDeItems}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ implements Question\\textless Integer\\textgreater \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{\\ public static ContadorDeItems}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ enLaTabla() \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ return new ContadorDeItems();}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\\\\\r\n'
    '\t\t\t\t\\texttt{[4pt]}\r\n'
    '\t\t\t\t\\texttt{\\ @Override}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public Integer answeredBy(Actor actor) \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ return BrowseTheWeb.as(actor)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ .findAll(TABLA.FILAS)}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ .size();}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\\\\\r\n'
    '\t\t\t\t\\texttt{\\}}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.43\\textwidth}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ Patr\\\'on:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryorange}{\\faArrowRight}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item F\\\'abrica est\\\'atica: \\texttt{enLaTabla()}\r\n'
    '\t\t\t\t\t\\item \\texttt{answeredBy(actor)} realiza la lectura\r\n'
    '\t\t\t\t\t\\item \\texttt{BrowseTheWeb.as(actor)} accede al driver\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faCode\\ Uso:}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{actor.should(seeThat(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ ContadorDeItems.enLaTabla(),}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ is(greaterThan(0))));}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\begin{warningbox}\r\n'
    '\t\t\t\t\\textbf{\\faExclamationTriangle\\ Evitar:} No realices acciones (click, tipo) dentro de \\texttt{answeredBy}. Solo lectura de estado.\r\n'
    '\t\t\t\\end{warningbox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD5 in content:
    content = content.replace(OLD5, NEW5, 1)
    print('  [OK] Question Personalizada: Lógica — expandido a 2 columnas')
    changes += 1
else:
    print('  [MISS] Question Personalizada: Lógica')

# ==============================================================================
# 6. FRAME: Question Personalizada: Uso en Step Definitions
#    - ampliar: ya tiene 2 columnas, mover Matchers a este frame 
#      (ya los pusimos en actor.should() frame, así que este frame queda OK)
# ==============================================================================

# ==============================================================================
# 7. FRAME: LoginSteps (I/II) — dividir en 2 frames más cómodos
# ==============================================================================
OLD6 = (
    '\t\\begin{frame}{\\faCode\\ Step Definitions: LoginSteps (I/II)}\r\n'
    '\t\t\\textbf{\\faCode\\ LoginSteps.java --- configuraci\\\'on e interacci\\\'on:}\r\n'
    '\t\t\\begin{keybox}\r\n'
    '\t\t\t\\small\r\n'
    '\t\t\t\\texttt{public class LoginSteps \\{}\\\\\r\n'
    '\t\t\t\\texttt{\\ @Before}\\\\\r\n'
    '\t\t\t\\texttt{\\ public void setup() \\{}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\ OnStage.setTheStage(new OnlineCast());}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\}}\\\\[2pt]\r\n'
    '\t\t\t\\texttt{\\ @Given("el actor navega al login")}\\\\\r\n'
    '\t\t\t\\texttt{\\ public void navegaAlLogin() \\{}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\ OnStage.theActorCalled("Usuario")}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\ .attemptsTo(Open.browserOn(new LoginPage()));}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\}}\\\\[2pt]\r\n'
    '\t\t\t\\texttt{\\ @When("ingresa usuario \\{string\\} y clave \\{string\\}")}\\\\\r\n'
    '\t\t\t\\texttt{\\ public void ingresa(String u, String p) \\{}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\ OnStage.theActorInTheSpotlight()}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\ .attemptsTo(IniciarSesion.como(u, p));}\\\\\r\n'
    '\t\t\t\\texttt{\\ \\}}\r\n'
    '\t\t\\end{keybox}\r\n'
    '\t\\end{frame}'
)

NEW6 = (
    '\t\\begin{frame}{\\faCode\\ Step Definitions: LoginSteps --- Setup y Given}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.55\\textwidth}\r\n'
    '\t\t\t\\textbf{\\faCode\\ LoginSteps.java:}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\texttt{public class LoginSteps \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ @Before}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public void setup() \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ OnStage.setTheStage(new OnlineCast());}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{\\ @Given("el actor navega al login")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public void navegaAlLogin() \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ OnStage.theActorCalled("Usuario")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .attemptsTo(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ Open.browserOn(new LoginPage()));}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\t\\column{0.43\\textwidth}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faInfoCircle\\ OnStage:} Gestor global de actores de Serenity Screenplay.\\\\\r\n'
    '\t\t\t\t\\texttt{setTheStage(new OnlineCast())} inicializa el elenco con browser real.\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faCode\\ Cuando --- step @When:}\\\\[4pt]\r\n'
    '\t\t\t\t\\texttt{\\ @When("ingresa usuario \\{string\\}}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ y clave \\{string\\}")}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ public void ingresa(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ String u, String p) \\{}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ OnStage.theActorInTheSpotlight()}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ .attemptsTo(}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\ \\ IniciarSesion.como(u, p));}\\\\\r\n'
    '\t\t\t\t\\texttt{\\ \\}}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD6 in content:
    content = content.replace(OLD6, NEW6, 1)
    print('  [OK] LoginSteps (I/II) — expandido a 2 columnas')
    changes += 1
else:
    print('  [MISS] LoginSteps (I/II)')

# ==============================================================================
# 8. FRAME: Lecciones Aprendidas — quitar [shrink=20], dividir en 2 frames
# ==============================================================================
OLD7 = (
    '\t\\begin{frame}[shrink=20]{\\faCheckCircle\\ Lecciones Aprendidas --- Clase 5}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faGraduationCap\\ En esta clase aprendimos:}\r\n'
    '\t\t\t\\begin{columns}\r\n'
    '\t\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryorange}{\\faCheckCircle}]\r\n'
    '\t\t\t\t\t\\item \\textbf{Target.the().locatedBy():} definici\\\'on de localizadores Screenplay con CSS, XPath y \\texttt{By.*}\r\n'
    '\t\t\t\t\t\\item \\textbf{Targets din\\\'amicos} con placeholder \\texttt{\\{0\\}} para localizadores parametrizados\r\n'
    '\t\t\t\t\t\\item \\textbf{Organizaci\\\'on} de Targets en clases por p\\\'agina/componente\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryorange}{\\faCheckCircle}]\r\n'
    '\t\t\t\t\t\\item \\textbf{Questions incorporadas:} \\texttt{Text.of()}, \\texttt{Visibility.of()}, \\texttt{CurrentPageTitle}, \\texttt{Attribute.of()}\r\n'
    '\t\t\t\t\t\\item \\textbf{Question personalizada:} implementar \\texttt{Question\\textless T\\textgreater} con \\texttt{answeredBy(actor)}\r\n'
    '\t\t\t\t\t\\item \\textbf{actor.should() + seeThat():} patr\\\'on de aserci\\\'on con Hamcrest Matchers\r\n'
    '\t\t\t\t\t\\item \\textbf{OnStage:} gesti\\\'on de actores en Step Definitions\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{columns}\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{keybox}\r\n'
    '\t\t\t\\textbf{\\faLightbulbO\\ Pr\\\'oxima Clase:} Analizaremos la \\textbf{estructura completa del proyecto}: packages, convenciones, WebDriverManager con YAML, utilidades (logging, configuraci\\\'on), hooks de Cucumber y \\texttt{serenity.conf}.\r\n'
    '\t\t\\end{keybox}\r\n'
    '\t\\end{frame}'
)

NEW7 = (
    '\t\\begin{frame}{\\faCheckCircle\\ Lecciones Aprendidas --- Clase 5 (I/II)}\r\n'
    '\t\t\\begin{infobox}\r\n'
    '\t\t\t\\textbf{\\faGraduationCap\\ En esta clase aprendimos:}\r\n'
    '\t\t\\end{infobox}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{advantagebox}\r\n'
    '\t\t\t\t\\textbf{\\faCrosshairs\\ Targets:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{successgreen}{\\faCheckCircle}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item \\textbf{Target.the().locatedBy():} localizadores con XPath en Screenplay\r\n'
    '\t\t\t\t\t\\item \\textbf{Target.the().located(By.xpath()):} variante con \\texttt{By} de Selenium\r\n'
    '\t\t\t\t\t\\item \\textbf{Targets din\\\'amicos} con placeholder \\texttt{\\{0\\}} para localizadores parametrizados\r\n'
    '\t\t\t\t\t\\item \\textbf{Una clase por p\\\'agina:} \\texttt{LoginPage}, \\texttt{DashboardPage}...\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{advantagebox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faQuestionCircle\\ Questions:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryorange}{\\faArrowRight}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item \\textbf{Questions incorporadas:} \\texttt{Text.of()}, \\texttt{Visibility.of()}, \\texttt{CurrentPageTitle}, \\texttt{Attribute.of()}\r\n'
    '\t\t\t\t\t\\item \\textbf{Question personalizada:} implementar \\texttt{Question\\textless T\\textgreater} con \\texttt{answeredBy(actor)}\r\n'
    '\t\t\t\t\t\\item \\textbf{actor.should() + seeThat():} patr\\\'on de aserci\\\'on con Hamcrest\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}\r\n'
    '\r\n'
    '\t\\begin{frame}{\\faCheckCircle\\ Lecciones Aprendidas --- Clase 5 (II/II)}\r\n'
    '\t\t\\begin{columns}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{infobox}\r\n'
    '\t\t\t\t\\textbf{\\faCode\\ Step Definitions con Screenplay:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{primaryorange}{\\faArrowRight}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item \\textbf{OnStage:} gesti\\\'on de actores en Step Definitions\r\n'
    '\t\t\t\t\t\\item \\textbf{theActorCalled():} crea o recupera un actor por nombre\r\n'
    '\t\t\t\t\t\\item \\textbf{theActorInTheSpotlight():} actor activo en el escenario\r\n'
    '\t\t\t\t\t\\item \\textbf{@Before / @After:} configuraci\\\'on del escenario\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{infobox}\r\n'
    '\t\t\t\\column{0.5\\textwidth}\r\n'
    '\t\t\t\\begin{warningbox}\r\n'
    '\t\t\t\t\\textbf{\\faExclamationTriangle\\ Reglas clave de esta clase:}\r\n'
    '\t\t\t\t\\begin{itemize}[label=\\textcolor{warningorange}{\\faBullseye}, leftmargin=*]\r\n'
    '\t\t\t\t\t\\item Siempre XPath como estrategia de localizaci\\\'on\r\n'
    '\t\t\t\t\t\\item Questions solo leen --- nunca ejecutan acciones\r\n'
    '\t\t\t\t\t\\item Steps delegan a Tasks; Tasks usan Interactions\r\n'
    '\t\t\t\t\\end{itemize}\r\n'
    '\t\t\t\\end{warningbox}\r\n'
    '\t\t\t\\begin{keybox}\r\n'
    '\t\t\t\t\\textbf{\\faLightbulbO\\ Pr\\\'oxima Clase:} Estructura completa del proyecto, packages, WebDriverManager con YAML, hooks de Cucumber y \\texttt{serenity.conf}.\r\n'
    '\t\t\t\\end{keybox}\r\n'
    '\t\t\\end{columns}\r\n'
    '\t\\end{frame}'
)

if OLD7 in content:
    content = content.replace(OLD7, NEW7, 1)
    print('  [OK] Lecciones Aprendidas — shrink quitado + dividido en 2 frames')
    changes += 1
else:
    print('  [MISS] Lecciones Aprendidas')

# ==============================================================================
# Save
# ==============================================================================
if changes > 0:
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f'\nGuardado: {changes} cambios aplicados.')
else:
    print('\nNADA guardado.')
