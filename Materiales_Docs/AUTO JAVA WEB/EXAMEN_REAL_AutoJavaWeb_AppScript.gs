// =============================================================
// EXAMEN REAL — Automatización Web con Java y Patrón Screenplay
// Estilo ISTQB CTAL-TAE v2.0 | 50 preguntas | 86 pts máximo
// K2 = 1 pt | K3 = 2 pts | K4 = 3 pts
// VERSIÓN REAL — NO compartir con alumnos antes del examen
// Preguntas nuevas, sin repetir el simulador previo
// Respuestas correctas distribuidas aleatoriamente (A/B/C/D)
// =============================================================

function crearExamenRealAutoJavaWeb() {
  var form = FormApp.create("Examen REAL Automatizacion Web con Java y Patron Screenplay");
  form.setDescription(
    "Examen REAL estilo ISTQB CTAL-TAE v2.0 | 50 preguntas | Puntaje maximo: 86 pts\n" +
    "K2 = 1 pt - K3 = 2 pts - K4 = 3 pts\n" +
    "Curso: Automatizacion Web con Java - Clases 1 a 4 | Carlos Gamarra"
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);

  // ============================================================
  // CLASE 1 — Java base, entorno, criterios de automatizacion
  // Q1-Q13
  // ============================================================

  // Q1 — K2 (1 pt) | correcta: opcion B
  var q1 = form.addMultipleChoiceItem();
  q1.setTitle("PREGUNTA 1 [K2 - 1 pt]\n\nUn equipo configura el archivo pom.xml de un proyecto Serenity BDD y omite la declaracion del plugin maven-surefire-plugin. Los tests de Cucumber se ejecutan con mvn verify pero los resultados no aparecen en el reporte HTML de Serenity. Cual es la causa?\n\nSeleccionar UNA opcion.");
  q1.setChoices([
    q1.createChoice("Sin el Surefire plugin, Maven no descarga las dependencias de serenity-core al repositorio local, por lo que el reporte HTML carece de estilos CSS.", false),
    q1.createChoice("El Surefire plugin activa la fase de ejecucion de tests integrada con serenity-maven-plugin; sin el, los resultados de Cucumber no se procesan y el reporte queda vacio aunque los tests hayan ejecutado.", true),
    q1.createChoice("La ausencia del Surefire plugin provoca que Maven ejecute los tests dos veces (fase test y verify), lo que corrompe los archivos JSON de Serenity en target/.", false),
    q1.createChoice("El Surefire plugin es necesario unicamente para proyectos JUnit 4; los proyectos con Cucumber 7 y Serenity no requieren dicho plugin para generar el reporte HTML.", false)
  ]);
  q1.setPoints(1);

  // Q2 — K2 (1 pt) | correcta: opcion C  [CAMBIADA: sin polimorfismo avanzado]
  var q2 = form.addMultipleChoiceItem();
  q2.setTitle("PREGUNTA 2 [K2 - 1 pt]\n\nEn Java, cual es la diferencia entre declarar una variable como int y como Integer dentro de un metodo de automatizacion?\n\nSeleccionar UNA opcion.");
  q2.setChoices([
    q2.createChoice("int e Integer son completamente intercambiables en Java; el compilador los convierte automaticamente sin ninguna diferencia de comportamiento.", false),
    q2.createChoice("Integer es mas rapido que int porque la JVM optimiza los objetos de tipo wrapper para operaciones aritmeticas frecuentes.", false),
    q2.createChoice("int es un tipo primitivo que nunca puede ser null; Integer es un objeto que si puede ser null. Si una variable Integer no se inicializa y se usa en una suma, lanza NullPointerException en tiempo de ejecucion.", true),
    q2.createChoice("Integer solo puede usarse dentro de metodos estaticos; int puede usarse tanto en metodos estaticos como en metodos de instancia de cualquier clase Java.", false)
  ]);
  q2.setPoints(1);

  // Q3 — K2 (1 pt) | correcta: opcion C  [CAMBIADA: consecuencia de capturar IOException sin relanzar]
  var q3 = form.addMultipleChoiceItem();
  q3.setTitle("PREGUNTA 3 [K2 - 1 pt]\n\nUn automatizador escribe el siguiente metodo helper:\n\n  public String leerDato(String ruta) {\n    try {\n      return Files.readString(Path.of(ruta));\n    } catch (IOException e) {\n      System.out.println(\"Error: \" + e.getMessage());\n      return \"\";\n    }\n  }\n\nQue consecuencia tiene capturar la excepcion dentro del metodo y retornar cadena vacia?\n\nSeleccionar UNA opcion.");
  q3.setChoices([
    q3.createChoice("Ninguna consecuencia negativa; capturar la excepcion dentro del metodo es la practica recomendada para que el test no se detenga abruptamente.", false),
    q3.createChoice("El metodo retornara null en lugar de cadena vacia porque IOException hereda de RuntimeException y no puede capturarse con try-catch ordinario.", false),
    q3.createChoice("Si el archivo no existe, el metodo retorna cadena vacia sin lanzar error; el test continua ejecutandose con un dato incorrecto y puede pasar por razones equivocadas, ocultando el problema real de configuracion.", true),
    q3.createChoice("System.out.println registra el error en el reporte de Serenity automaticamente, por lo que el equipo siempre sabra que el archivo no fue encontrado.", false)
  ]);
  q3.setPoints(1);

  // Q4 — K2 (1 pt) | correcta: opcion A
  var q4 = form.addMultipleChoiceItem();
  q4.setTitle("PREGUNTA 4 [K2 - 1 pt]\n\nEn el contexto del curso, cual es el proposito tecnico del archivo serenity.conf en la raiz del proyecto?\n\nSeleccionar UNA opcion.");
  q4.setChoices([
    q4.createChoice("Centraliza la configuracion de Serenity BDD: URL base, navegador por defecto, estrategia de screenshots, timeouts y parametros de reportes, sin necesidad de modificar el codigo Java del framework.", true),
    q4.createChoice("Es el archivo de entrada que Cucumber usa para encontrar los archivos .feature; sin el, Cucumber no puede resolver las rutas relativas en el parametro features del runner.", false),
    q4.createChoice("Contiene las credenciales de acceso al SUT (usuario y contrasena) que son leidas por los Hooks antes de cada Scenario mediante la anotacion @ConfigurationProperty.", false),
    q4.createChoice("Define las dependencias transitivas de Serenity que no estan declaradas en pom.xml; Maven lo lee durante la fase dependency:resolve para completar el classpath del proyecto.", false)
  ]);
  q4.setPoints(1);

  // Q5 — K2 (1 pt) | correcta: opcion B  [CAMBIADA: String == vs equals, mas directa]
  var q5 = form.addMultipleChoiceItem();
  q5.setTitle("PREGUNTA 5 [K2 - 1 pt]\n\nUn automatizador escribe el siguiente codigo en un step definition:\n\n  String resultado = obtenerTexto();\n  if (resultado == \"Aprobado\") {\n    // verificar...\n  }\n\nEl metodo obtenerTexto() retorna la cadena Aprobado pero el bloque if nunca se ejecuta. Por que?\n\nSeleccionar UNA opcion.");
  q5.setChoices([
    q5.createChoice("Porque el metodo obtenerTexto() retorna null y null == \"Aprobado\" siempre es false en Java.", false),
    q5.createChoice("Porque == compara referencias de objeto en Java, no el contenido del texto. Dos objetos String con el mismo texto pueden estar en distintas posiciones de memoria, haciendo que == retorne false aunque el contenido sea identico. Se debe usar resultado.equals(\"Aprobado\").", true),
    q5.createChoice("Porque en Java los bloques if requieren que la condicion sea de tipo boolean primitivo; comparar Strings con == retorna un tipo Boolean objeto que el compilador rechaza.", false),
    q5.createChoice("Porque Serenity intercepta los operadores de comparacion en step definitions y los convierte a llamadas internas; para comparar Strings en steps se debe usar Matchers de Hamcrest.", false)
  ]);
  q5.setPoints(1);

  // Q6 — K3 (2 pts) | correcta: opcion D
  var q6 = form.addMultipleChoiceItem();
  q6.setTitle("PREGUNTA 6 [K3 - 2 pts]\n\n--- Contexto ---\nDos proyectos usan la misma version de Serenity BDD:\nProyecto Alpha: mvn verify tarda 4 min y genera reporte OK.\nProyecto Beta: mvn verify tarda 4 min pero el reporte muestra 0 tests executed.\n\nLa unica diferencia: en Beta el runner usa @RunWith(CucumberWithSerenity.class) pero el parametro glue apunta a package stepdefinition mientras que los steps reales estan en otro package.\n--- Fin Contexto ---\n\nCual es la causa del reporte vacio en Beta?\n\nSeleccionar UNA opcion.");
  q6.setChoices([
    q6.createChoice("El runner de Beta tiene CucumberWithSerenity.class en el package incorrecto; Serenity solo procesa runners ubicados en el mismo package que los step definitions.", false),
    q6.createChoice("En Beta, los archivos .feature no tienen el tag requerido para que Serenity los registre; cuando ningun Scenario coincide con el filtro de tags, el reporte reporta 0 tests.", false),
    q6.createChoice("El reporte vacio indica que mvn verify ejecuto la fase test dos veces por conflicto entre CucumberWithSerenity y el Surefire plugin; Serenity descarta resultados duplicados y muestra 0.", false),
    q6.createChoice("Si glue no coincide con el package real de los steps, Cucumber no puede vincular pasos con codigo; los Scenarios se reportan como Undefined/Pending y Serenity los registra como 0 tests ejecutados en el reporte.", true)
  ]);
  q6.setPoints(2);

  // Q7 — K2 (1 pt) | correcta: opcion C  [CAPA: Task atomica generica → Librerias Base]
  var q7 = form.addMultipleChoiceItem();
  q7.setTitle("PREGUNTA 7 [K2 - 1 pt]\n\nA que capa deberia pertenecer la siguiente clase?\n\npublic class EscribirTexto implements Task {\n  private final Target campo;\n  private final String texto;\n\n  public static EscribirTexto en(Target campo, String texto) {\n    return new EscribirTexto(campo, texto);\n  }\n\n  @Override\n  public <T extends Actor> void performAs(T actor) {\n    actor.attemptsTo(\n      Clear.field(campo),\n      Enter.theValue(texto).into(campo));\n  }\n}\n\nSeleccionar UNA opcion.");
  q7.setChoices([
    q7.createChoice("src/test/java/stepdefinition/ — es una clase que define acciones ejecutadas por el Actor en los steps de Cucumber.", false),
    q7.createChoice("src/main/java/interactions/ — es una Interaction porque orquesta dos Tasks (Clear y Enter) dentro de su performAs().", false),
    q7.createChoice("src/main/java/tasks/ — es una Task atomica generica: no conoce el SUT, recibe Target como parametro externo y es reutilizable en cualquier proyecto sin modificacion.", true),
    q7.createChoice("src/main/java/userinterface/ — trabaja con objetos Target del DOM; debe ubicarse junto a los PageObjects que declaran los Targets.", false)
  ]);
  q7.setPoints(1);

  // Q8 — K2 (1 pt) | correcta: opcion A  [CAMBIADA: clase vs interfaz en el contexto del framework]
  var q8 = form.addMultipleChoiceItem();
  q8.setTitle("PREGUNTA 8 [K2 - 1 pt]\n\nEn Java, cual es la diferencia entre una clase y una interfaz en el contexto del framework de automatizacion del curso?\n\nSeleccionar UNA opcion.");
  q8.setChoices([
    q8.createChoice("Una clase puede tener atributos y metodos con implementacion completa; una interfaz declara metodos sin implementacion que la clase que la implementa esta obligada a definir. En el curso, Task e Interaction son interfaces que el automatizador implementa para definir el comportamiento concreto.", true),
    q8.createChoice("Una interfaz es igual a una clase abstracta; ambas sirven para lo mismo y la eleccion entre una u otra es solo una preferencia de estilo del programador.", false),
    q8.createChoice("En Java, una interfaz solo puede tener metodos estaticos; los metodos de instancia como performAs() deben definirse en clases abstractas, no en interfaces.", false),
    q8.createChoice("Las interfaces en Java solo pueden ser usadas por Serenity BDD; para proyectos sin Serenity se deben usar clases abstractas en su lugar.", false)
  ]);
  q8.setPoints(1);

  // Q9 — K4 (3 pts) | correcta: opcion C
  var q9 = form.addMultipleChoiceItem();
  q9.setTitle("PREGUNTA 9 [K4 - 3 pts]\n\n--- Contexto ---\nUn equipo evalua que pruebas automatizar en el proximo sprint:\nA) Regresion del modulo de login con 20 combinaciones (ejecutado en cada deploy).\nB) Verificacion de que una tabla ordena correctamente sus columnas (6 combinaciones estables).\nC) Prueba de rendimiento: tiempo de respuesta del login menor a 2 segundos bajo 100 usuarios simultaneos.\nD) Exploracion de un nuevo modulo de carga de archivos cuyo flujo cambia semanalmente.\n--- Fin Contexto ---\n\nSegun el criterio ISTQB CTAL-TAE v2.0 (repetibilidad, estabilidad, ROI), que combinacion es correcta?\n\nSeleccionar UNA opcion.");
  q9.setChoices([
    q9.createChoice("A, B y C son candidatos: A y B son estables y repetibles; C puede automatizarse con JMeter desde el framework Maven.", false),
    q9.createChoice("Solo A justifica automatizacion: B tiene riesgo de localizadores fragiles en tablas dinamicas; C y D quedan fuera por razones tecnicas.", false),
    q9.createChoice("A y B justifican automatizacion con Selenium/Serenity (estables, repetibles, alto ROI). C requiere una herramienta de carga (JMeter, Gatling), no Selenium WebDriver; D cambia semanalmente haciendo el costo de mantenimiento mayor que el beneficio.", true),
    q9.createChoice("A, B y D: D debe automatizarse como prueba exploratoria asistida; el framework puede adaptarse a cambios frecuentes usando Target.locatedBy() dinamico.", false)
  ]);
  q9.setPoints(3);

  // Q10 — K2 (1 pt) | correcta: opcion D
  var q10 = form.addMultipleChoiceItem();
  q10.setTitle("PREGUNTA 10 [K2 - 1 pt]\n\nQue representa el parametro webdriver.driver = chrome en serenity.conf y que ocurre si se omite?\n\nSeleccionar UNA opcion.");
  q10.setChoices([
    q10.createChoice("Indica a Maven que dependencia de ChromeDriver descargar durante mvn dependency:resolve; si se omite, Maven usa Firefox como alternativa por defecto.", false),
    q10.createChoice("Configura el modo headless del navegador; si se omite, Chrome siempre se abre en modo visual aunque el test se ejecute en CI sin pantalla.", false),
    q10.createChoice("Define la version de ChromeDriver compatible con el navegador instalado; si se omite, Serenity usa la version mas antigua disponible en el classpath.", false),
    q10.createChoice("Indica a Serenity que navegador instanciar para el WebDriver; si se omite, Serenity busca el valor en variables de entorno o usa un valor predeterminado. Sin un valor explicito, el comportamiento puede variar entre entornos y causar fallos inesperados en CI.", true)
  ]);
  q10.setPoints(1);

  // Q11 — K3 (2 pts) | correcta: opcion B
  var q11 = form.addMultipleChoiceItem();
  q11.setTitle("PREGUNTA 11 [K3 - 2 pts]\n\n--- Contexto ---\nUn automatizador define:\n  public class Constantes {\n    public static final int TIMEOUT_CORTO = 3;\n    public static final int TIMEOUT_LARGO = 15;\n  }\nUn colega propone mover estos valores directamente a serenity.conf.\n--- Fin Contexto ---\n\nCuando es tecnicamente mejor mantener las constantes en Java y cuando moverlas a serenity.conf?\n\nSeleccionar UNA opcion.");
  q11.setChoices([
    q11.createChoice("Siempre es mejor en serenity.conf porque permite cambiar valores sin recompilar; las constantes Java solo son utiles si se trata de valores que nunca cambiaran en ningun entorno.", false),
    q11.createChoice("Las constantes Java son preferibles para valores especificos del SUT que requieren verificacion de tipo en compilacion; serenity.conf es mejor para valores que deben variar por entorno (dev, qa, prod) sin recompilar el codigo.", true),
    q11.createChoice("serenity.conf no puede almacenar valores de tipo int; solo soporta String. Por eso los timeouts numericos siempre deben declararse como constantes Java.", false),
    q11.createChoice("Ambas opciones son equivalentes; la diferencia es estetica. ISTQB CTAL-TAE no prescribe donde deben declararse las constantes de configuracion.", false)
  ]);
  q11.setPoints(2);

  // Q12 — K2 (1 pt) | correcta: opcion A  [CAPA: PageObject con Targets → Logica de Negocio / userinterface/]
  var q12 = form.addMultipleChoiceItem();
  q12.setTitle("PREGUNTA 12 [K2 - 1 pt]\n\nA que capa deberia pertenecer la siguiente clase?\n\npublic class FormularioLoginPage extends PageObject {\n  public static final Target CAMPO_USUARIO =\n    Target.the(\"campo usuario\").located(By.id(\"username\"));\n  public static final Target CAMPO_CONTRASENA =\n    Target.the(\"campo contrasena\").located(By.id(\"password\"));\n  public static final Target BOTON_INGRESAR =\n    Target.the(\"boton ingresar\").located(By.id(\"btn-login\"));\n}\n\nSeleccionar UNA opcion.");
  q12.setChoices([
    q12.createChoice("src/main/java/userinterface/ — es un PageObject de Serenity que agrupa los Targets del SUT. Debe estar en src/main para que las Interactions y Questions de src/main puedan importarla sin errores de compilacion.", true),
    q12.createChoice("src/test/java/stepdefinition/ — los localizadores deben estar junto a los steps que los usan para facilitar el mantenimiento del test.", false),
    q12.createChoice("src/main/java/hooks/ — los Targets deben registrarse en HooksConfiguration antes de que el Actor pueda interactuar con ellos durante el Scenario.", false),
    q12.createChoice("src/main/java/tasks/ — las Tasks son las que usan los Targets; FormularioLoginPage debe estar en la misma carpeta que las clases que la consumen.", false)
  ]);
  q12.setPoints(1);

  // Q13 — K3 (2 pts) | correcta: opcion D  [CAMBIADA: scope de variable local vs campo de instancia]
  var q13 = form.addMultipleChoiceItem();
  q13.setTitle("PREGUNTA 13 [K3 - 2 pts]\n\n--- Contexto ---\nUn automatizador tiene el siguiente codigo en un step definition:\n\n  @Given(\"Carlos ha abierto el navegador\")\n  public void abrirNavegador() {\n    WebDriver driver = new ChromeDriver();\n    carlos = Actor.named(\"Carlos\")\n      .whoCan(BrowseTheWeb.with(driver));\n  }\n\n  @When(\"Carlos inicia sesion\")\n  public void iniciarSesion() {\n    carlos.attemptsTo(IniciarSesion.comoAdministrador());\n  }\n\nAl ejecutar el Scenario, el @When falla con NullPointerException en carlos.attemptsTo(...).\n--- Fin Contexto ---\n\nCual es la causa del error?\n\nSeleccionar UNA opcion.");
  q13.setChoices([
    q13.createChoice("IniciarSesion.comoAdministrador() retorna null porque el metodo factory no fue implementado; attemptsTo(null) lanza NullPointerException.", false),
    q13.createChoice("BrowseTheWeb.with(driver) requiere que el driver este iniciado con una URL base antes de asignarse al Actor; como no se navego a ninguna URL en el @Given, el Actor queda en estado invalido.", false),
    q13.createChoice("new ChromeDriver() abre el navegador pero no lo asigna al Actor global; la variable driver declarada dentro del @Given es una variable local que no persiste al siguiente step.", false),
    q13.createChoice("La variable carlos debe ser un campo de instancia de la clase step definition para persistir entre steps. Si esta declarada como variable local del metodo @Given, se destruye al finalizar ese metodo y carlos vale null cuando el @When intenta usarla.", true)
  ]);
  q13.setPoints(2);

  // ============================================================
  // CLASE 2 — BDD, Gherkin avanzado, Screenplay profundo
  // Q14-Q26
  // ============================================================

  // Q14 — K2 (1 pt) | correcta: opcion C
  var q14 = form.addMultipleChoiceItem();
  q14.setTitle("PREGUNTA 14 [K2 - 1 pt]\n\nEn Gherkin, cual es la diferencia semantica entre los keywords And y But dentro de un Scenario?\n\nSeleccionar UNA opcion.");
  q14.setChoices([
    q14.createChoice("And conecta pasos del mismo tipo (Given-And-Given); But conecta pasos de tipo diferente (When-But-Given). Ambos generan anotaciones distintas en los step definitions Java.", false),
    q14.createChoice("But solo puede usarse despues de un Then; And puede usarse despues de cualquier keyword. Si But aparece despues de When, Cucumber lanza ParseException.", false),
    q14.createChoice("Semanticamente ambos continuan el ultimo keyword principal (Given, When, Then). But se usa por convencion para expresar una condicion negativa o de excepcion. Los step definitions en Java usan @And o @But indistintamente.", true),
    q14.createChoice("But genera un Scenario marcado como @wip en Serenity cuando falla; And genera un fallo estandar. Esta diferencia permite filtrar escenarios en negativo en el runner.", false)
  ]);
  q14.setPoints(1);

  // Q15 — K4 (3 pts) | correcta: opcion A
  var q15 = form.addMultipleChoiceItem();
  q15.setTitle("PREGUNTA 15 [K4 - 3 pts]\n\n--- Contexto ---\nFeature: Gestion de Transacciones\n\nBackground:\n  Given Carlos ha iniciado sesion como administrador\n\n@smoke\nScenario Outline: Buscar por estado\n  When Carlos filtra por estado \"<estado>\"\n  Then Carlos ve \"<cantidad>\" resultados\n  Examples:\n    | estado    | cantidad |\n    | Aprobada  | 5        |\n    | Pendiente | 3        |\n\nScenario: Cerrar sesion\n  When Carlos hace clic en cerrar sesion\n  Then Carlos ve la pantalla de login\n\nEl runner tiene tags = \"@smoke\". Se ejecuta mvn verify.\n--- Fin Contexto ---\n\nQue Scenarios se ejecutan, cuantos tests genera el runner y cuantas veces ejecuta el Background?\n\nSeleccionar UNA opcion.");
  q15.setChoices([
    q15.createChoice("Solo los 2 Scenarios del Outline (Aprobada y Pendiente) se ejecutan porque tienen @smoke. El Background se ejecuta antes de CADA fila del Outline (2 veces total). Cerrar sesion no tiene @smoke y se omite. Total: 2 tests.", true),
    q15.createChoice("Los 3 Scenarios se ejecutan: los 2 del Outline y Cerrar sesion. El tag @smoke en el Outline no afecta la ejecucion de los demas escenarios del mismo Feature. Background ejecuta 3 veces.", false),
    q15.createChoice("Solo el primer Scenario del Outline (Aprobada) se ejecuta porque el tag @smoke marca solo la primera fila de Examples. Background ejecuta 1 vez.", false),
    q15.createChoice("Los 2 Scenarios del Outline se ejecutan pero el Background no aplica dentro de un Scenario Outline; Background solo aplica a Scenarios simples.", false)
  ]);
  q15.setPoints(3);

  // Q16 — K2 (1 pt) | correcta: opcion D  [CAMBIADA: solo attemptsTo y should, sin wasAbleTo]
  var q16 = form.addMultipleChoiceItem();
  q16.setTitle("PREGUNTA 16 [K2 - 1 pt]\n\nEn el Patron Screenplay, el Actor usa los metodos attemptsTo() y should() para interactuar con el sistema. Cual es la diferencia entre ambos?\n\nSeleccionar UNA opcion.");
  q16.setChoices([
    q16.createChoice("attemptsTo() y should() son equivalentes; ambos ejecutan Tasks. La eleccion entre uno u otro es solo de legibilidad semantica en el step definition.", false),
    q16.createChoice("attemptsTo() ejecuta Tasks y Questions mezcladas; should() solo ejecuta Questions de tipo booleano.", false),
    q16.createChoice("should() solo puede recibir Tasks declaradas con @Assertion; attemptsTo() recibe cualquier Task sin restriccion de anotacion.", false),
    q16.createChoice("attemptsTo() ejecuta acciones sobre el sistema (Tasks e Interactions) y lanza AssertionError si alguna falla; should() evalua Questions con Matchers de Hamcrest para verificar el estado del sistema y lanza AssertionError si la condicion no se cumple.", true)
  ]);
  q16.setPoints(1);

  // Q17 — K3 (2 pts) | correcta: opcion B
  var q17 = form.addMultipleChoiceItem();
  q17.setTitle("PREGUNTA 17 [K3 - 2 pts]\n\n--- Contexto ---\nScenario: Crear transaccion duplicada\n  Given Carlos ha iniciado sesion\n  When Carlos crea la transaccion \"TRX-001\"\n  And Carlos intenta crear la transaccion \"TRX-001\" nuevamente\n  Then Carlos ve el mensaje de error \"Transaccion duplicada\"\n  But Carlos NO ve la transaccion duplicada en la lista\n\nEl step \"And Carlos intenta crear la transaccion {string} nuevamente\" usa la misma expresion regular que el step @When Carlos crea la transaccion {string}.\n--- Fin Contexto ---\n\nQue ocurrira al ejecutar este Scenario?\n\nSeleccionar UNA opcion.");
  q17.setChoices([
    q17.createChoice("Cucumber lanzara AmbiguousStepDefinitionException porque dos step definitions coinciden con el mismo patron de texto; cada expresion regular debe ser unica por cada step definition.", false),
    q17.createChoice("Cucumber ejecutara exitosamente el step And usando el mismo metodo Java anotado con @When que coincide con el patron. En Cucumber, @And, @When y @Given son intercambiables; el keyword del .feature no restringe que anotacion Java puede resolver el step.", true),
    q17.createChoice("El step And generara un Undefined step porque Cucumber requiere que el step definition este anotado especificamente con @And para poder resolver pasos que usan el keyword And.", false),
    q17.createChoice("El step se ejecutara dos veces (una vez para @When y otra para @And) porque Cucumber registra cada keyword como un step independiente en el arbol de ejecucion.", false)
  ]);
  q17.setPoints(2);

  // Q18 — K4 (3 pts) | correcta: opcion C  [CAPA + VIOLACION: step usa driver directo en @When]
  var q18 = form.addMultipleChoiceItem();
  q18.setTitle("PREGUNTA 18 [K4 - 3 pts]\n\nA que capa pertenece la siguiente clase y que violacion arquitectonica contiene?\n\n// Archivo: src/test/java/stepdefinition/LoginSteps.java\npublic class LoginSteps {\n\n  @Given(\"Carlos ha abierto la pagina de login\")\n  public void abrirLogin() {\n    theActorInTheSpotLight.attemptsTo(\n      Navigate.to(\"https://app.empresa.com/login\"));\n  }\n\n  @When(\"Carlos ingresa sus credenciales\")\n  public void ingresarCredenciales() {\n    WebDriver driver = theActorInTheSpotLight\n      .abilityTo(BrowseTheWeb.class).getDriver();\n    driver.findElement(By.id(\"username\")).sendKeys(\"admin\");\n    driver.findElement(By.id(\"password\")).sendKeys(\"Admin123\");\n    driver.findElement(By.id(\"btn-login\")).click();\n  }\n\n  @Then(\"Carlos ve el dashboard\")\n  public void verDashboard() {\n    theActorInTheSpotLight.should(\n      seeThat(Text.of(DashboardPage.TITULO), equalTo(\"Bienvenido\")));\n  }\n}\n\nSeleccionar UNA opcion.");
  q18.setChoices([
    q18.createChoice("LoginSteps pertenece correctamente a src/test/java/stepdefinition/ y no tiene violaciones. Es valido usar driver.findElement() en un step @When cuando la Interaction aun no ha sido creada.", false),
    q18.createChoice("LoginSteps debe moverse a src/main/java/interactions/ porque el @When contiene logica de negocio (ingresar credenciales) que es responsabilidad de la capa de Logica de Negocio.", false),
    q18.createChoice("LoginSteps pertenece correctamente a src/test/java/stepdefinition/. Sin embargo, el @When viola la arquitectura: usa driver.findElement() directamente con By.id() en lugar de delegar a una Interaction (IniciarSesion). Los localizadores quedan atrapados en la capa de Guiones, son ireutilizables y fragiles ante cambios del SUT.", true),
    q18.createChoice("LoginSteps debe moverse a src/main/java/hooks/ porque contiene inicializacion de navegacion (@Given Navigate.to) que es responsabilidad del ciclo de vida del framework.", false)
  ]);
  q18.setPoints(3);

  // Q19 — K2 (1 pt) | correcta: opcion A  [CAMBIADA: ubicacion de HooksConfiguration]
  var q19 = form.addMultipleChoiceItem();
  q19.setTitle("PREGUNTA 19 [K2 - 1 pt]\n\nEn la arquitectura del curso, en que carpeta y package debe ubicarse el archivo HooksConfiguration.java?\n\nSeleccionar UNA opcion.");
  q19.setChoices([
    q19.createChoice("En src/main/java/hooks/, porque los Hooks gestionan la infraestructura del framework (iniciar Actor, abrir navegador, cerrar navegador) y pertenecen a la capa de Librerias Base, accesible desde todo el proyecto.", true),
    q19.createChoice("En src/test/java/stepdefinition/, porque los Hooks son anotaciones de Cucumber (@Before, @After) y Cucumber solo los detecta si estan en el mismo package que los step definitions.", false),
    q19.createChoice("En src/test/java/runner/, porque los Hooks controlan el ciclo de vida de la ejecucion y deben estar junto al archivo CucumberTestSuite.java.", false),
    q19.createChoice("En src/main/java/tasks/, porque @Before inicializa el Actor que ejecuta Tasks y @After cierra el navegador que las Tasks usaron durante el test.", false)
  ]);
  q19.setPoints(1);

  // Q20 — K2 (1 pt) | correcta: opcion D  [CAMBIADA: contrato de Question<T>]
  var q20 = form.addMultipleChoiceItem();
  q20.setTitle("PREGUNTA 20 [K2 - 1 pt]\n\nEn el Patron Screenplay del curso, cual es el contrato que debe implementar una clase Question?\n\nSeleccionar UNA opcion.");
  q20.setChoices([
    q20.createChoice("Debe extender la clase abstracta AbstractQuestion de Serenity e implementar el metodo String getValue(WebDriver driver).", false),
    q20.createChoice("Debe implementar la interfaz Task de Serenity, porque una Question tambien es una accion que el Actor ejecuta sobre el sistema.", false),
    q20.createChoice("Debe tener un constructor publico con un parametro de tipo Target para recibir el elemento del DOM sobre el que se consulta.", false),
    q20.createChoice("Debe implementar la interfaz Question<T> de Serenity y definir el metodo T answeredBy(Actor actor), donde T es el tipo de dato que retorna la pregunta (Boolean, String, List<String>, etc.).", true)
  ]);
  q20.setPoints(1);

  // Q21 — K2 (1 pt) | correcta: opcion B
  var q21 = form.addMultipleChoiceItem();
  q21.setTitle("PREGUNTA 21 [K2 - 1 pt]\n\nEn el contexto del Patron Screenplay, que representa la Ability de un Actor y cual es el ejemplo concreto usado en el curso?\n\nSeleccionar UNA opcion.");
  q21.setChoices([
    q21.createChoice("La Ability es la coleccion de Targets que el Actor puede interactuar; en el curso se usa WebElements.of(driver) para darle acceso a los elementos del DOM.", false),
    q21.createChoice("La Ability es la capacidad que habilita al Actor para interactuar con un sistema externo; en el curso se usa BrowseTheWeb.with(driver) para otorgarle la capacidad de controlar un navegador web mediante Selenium WebDriver.", true),
    q21.createChoice("La Ability es el conjunto de Tasks que el Actor puede ejecutar; se declara como una lista en Actor.named(\"Carlos\").canPerform(List.of(IniciarSesion.class, BuscarTransaccion.class)).", false),
    q21.createChoice("La Ability es el nivel de autorizacion del Actor en el SUT; en el curso se usa Role.of(\"administrador\") para que Serenity configure el Actor con las credenciales del rol correspondiente.", false)
  ]);
  q21.setPoints(1);

  // Q22 — K3 (2 pts) | correcta: opcion C
  var q22 = form.addMultipleChoiceItem();
  q22.setTitle("PREGUNTA 22 [K3 - 2 pts]\n\n--- Contexto ---\nUn proyecto tiene dos features:\nfeature/login/Login.feature — con Scenario Iniciar sesion exitosa\nfeature/busqueda/Busqueda.feature — con Scenario Buscar transaccion\n\nAl ejecutar mvn verify con tags = \"@smoke\", el reporte muestra solo el Scenario de Busqueda.feature aunque Login.feature tambien tiene @smoke en su Scenario.\n--- Fin Contexto ---\n\nCual es la causa mas probable?\n\nSeleccionar UNA opcion.");
  q22.setChoices([
    q22.createChoice("El runner tiene features = src/test/resources/feature/busqueda en lugar de src/test/resources/feature; al apuntar solo a la carpeta de busqueda, el runner nunca descubre Login.feature aunque tenga @smoke.", false),
    q22.createChoice("El tag @smoke en Login.feature tiene mayusculas inconsistentes (ej: @Smoke); Cucumber es case-sensitive para los tags y no lo hace coincidir con el filtro @smoke del runner.", false),
    q22.createChoice("El runner apunta solo a la carpeta feature/busqueda en el parametro features, O el tag en Login.feature no es exactamente @smoke (puede tener mayuscula, espacio u otro caracter). Cucumber es case-sensitive y whitespace-sensitive en los tags.", true),
    q22.createChoice("El orden de los features en el classpath hace que Serenity solo procese el primero que encuentra; es un bug conocido en Serenity 3.x que se resuelve configurando serenity.test.root en serenity.conf.", false)
  ]);
  q22.setPoints(2);

  // Q23 — K3 (2 pts) | correcta: opcion A  [CAMBIADA: problema de scope en HooksConfiguration]
  var q23 = form.addMultipleChoiceItem();
  q23.setTitle("PREGUNTA 23 [K3 - 2 pts]\n\n--- Contexto ---\nUn automatizador escribe el siguiente HooksConfiguration:\n\n  @Before\n  public void setUp() {\n    WebDriver driver = new ChromeDriver();\n    Actor carlos = Actor.named(\"Carlos\")\n      .whoCan(BrowseTheWeb.with(driver));\n    OnStage.setTheStage(Cast.ofStandardActors());\n  }\n\n  @After\n  public void tearDown() {\n    driver.quit();\n  }\n--- Fin Contexto ---\n\nIdentifique los dos problemas principales de esta implementacion.\n\nSeleccionar UNA opcion.");
  q23.setChoices([
    q23.createChoice("(1) La variable driver se declara dentro del @Before como variable local; el @After no puede acceder a ella (NullPointerException en driver.quit()). Debe declararse como campo de la clase. (2) La variable carlos tampoco es accesible desde los step definitions; debe ser un campo de la clase o gestionarse mediante OnStage para que los steps puedan referenciarlo.", true),
    q23.createChoice("El problema es que Cast.ofStandardActors() no es compatible con actores que tienen BrowseTheWeb asignado; se debe usar Cast.whereEveryoneCan(BrowseTheWeb.with(driver)) en su lugar.", false),
    q23.createChoice("new ChromeDriver() no puede instanciarse en un @Before de Cucumber; solo puede instanciarse dentro de un metodo @Given del step definition para que Cucumber controle el ciclo de vida del driver.", false),
    q23.createChoice("OnStage.setTheStage() debe llamarse una sola vez por suite de tests, no por cada Scenario; llamarlo en @Before provoca que el escenario anterior pierda su Actor y falle con IllegalStateException.", false)
  ]);
  q23.setPoints(2);

  // Q24 — K2 (1 pt) | correcta: opcion D  [CAMBIADA: diferencia tasks/ vs interactions/]
  var q24 = form.addMultipleChoiceItem();
  q24.setTitle("PREGUNTA 24 [K2 - 1 pt]\n\nEn el curso, que diferencia existe entre la carpeta tasks/ y la carpeta interactions/ dentro de src/main/java/?\n\nSeleccionar UNA opcion.");
  q24.setChoices([
    q24.createChoice("tasks/ contiene las clases que extienden PageObject de Serenity; interactions/ contiene las clases que implementan la interfaz Task. Son nombres alternativos para el mismo tipo de artefacto.", false),
    q24.createChoice("tasks/ almacena los step definitions del proyecto; interactions/ almacena las Interactions de Serenity que conectan los steps con el WebDriver.", false),
    q24.createChoice("tasks/ e interactions/ son equivalentes; la nomenclatura varia segun el equipo. ISTQB CTAL-TAE no distingue entre Tasks e Interactions como artefactos separados.", false),
    q24.createChoice("tasks/ contiene Tasks atomicas reutilizables independientes del SUT (DarClick, EscribirTexto, SeleccionarOpcion); interactions/ contiene Interactions que orquestan multiples Tasks con Targets especificos del SUT para representar un flujo de negocio completo (IniciarSesion, BuscarTransaccion).", true)
  ]);
  q24.setPoints(1);

  // Q25 — K3 (2 pts) | correcta: opcion B
  var q25 = form.addMultipleChoiceItem();
  q25.setTitle("PREGUNTA 25 [K3 - 2 pts]\n\n--- Contexto ---\nStep definition existente:\n  @When(\"el usuario {string} inicia sesion con contrasena {string}\")\n  public void iniciarSesion(String usuario, String password) { ... }\n\nSe agrega el siguiente Scenario Outline:\n  Scenario Outline: Login con multiples usuarios\n    When el usuario \"<email>\" inicia sesion con contrasena \"<pass>\"\n    Examples:\n      | email         | pass    |\n      | user@test.com | Test456 |\n--- Fin Contexto ---\n\nCuantos step definitions necesita este Scenario Outline y por que?\n\nSeleccionar UNA opcion.");
  q25.setChoices([
    q25.createChoice("Necesita un step definition nuevo especifico para el Outline; los step definitions de Scenario simple y Scenario Outline no son compatibles porque Cucumber maneja los parametros de diferente forma.", false),
    q25.createChoice("El mismo step definition existente ({string} y {string}) resuelve el Outline; los placeholders <email> y <pass> de Examples se sustituyen por los valores de la tabla antes de que Cucumber busque el step. El patron {string} coincide con user@test.com y Test456.", true),
    q25.createChoice("Se necesita un step definition con parametros {word} en lugar de {string} para Scenario Outlines; {string} solo captura texto entre comillas dobles en Scenarios simples.", false),
    q25.createChoice("El Outline necesita que el step definition use expresiones regulares en lugar de Cucumber Expressions ({string}) para capturar correctamente los valores interpolados de la tabla Examples.", false)
  ]);
  q25.setPoints(2);

  // Q26 — K4 (3 pts) | correcta: opcion D  [CAPA + VIOLACION: actor.should dentro de performAs]
  var q26 = form.addMultipleChoiceItem();
  q26.setTitle("PREGUNTA 26 [K4 - 3 pts]\n\nA que capa pertenece la siguiente clase y que violacion arquitectonica contiene?\n\npublic class RegistrarCliente implements Task {\n  private final String nombre;\n  private final String email;\n\n  public static RegistrarCliente con(String nombre, String email) {\n    return new RegistrarCliente(nombre, email);\n  }\n\n  @Override\n  public <T extends Actor> void performAs(T actor) {\n    actor.attemptsTo(\n      DarClick.enElElemento(ClientesPage.BTN_NUEVO),\n      Enter.theValue(nombre).into(ClientesPage.CAMPO_NOMBRE),\n      Enter.theValue(email).into(ClientesPage.CAMPO_EMAIL),\n      DarClick.enElElemento(ClientesPage.BTN_GUARDAR));\n    actor.should(\n      seeThat(Text.of(ClientesPage.MENSAJE_EXITO),\n        equalTo(\"Cliente registrado\")));\n  }\n}\n\nSeleccionar UNA opcion.");
  q26.setChoices([
    q26.createChoice("Pertenece a src/main/java/interactions/ y no tiene violaciones. La verificacion en performAs() es correcta porque garantiza que la accion se completo; ISTQB recomienda Tasks auto-verificables.", false),
    q26.createChoice("Pertenece a src/main/java/tasks/ porque RegistrarCliente es una Task atomica que agrupa acciones basicas de alta cohesion sobre el formulario de clientes.", false),
    q26.createChoice("Pertenece a src/test/java/stepdefinition/ porque contiene logica de verificacion (actor.should) que es responsabilidad exclusiva de los steps @Then.", false),
    q26.createChoice("Pertenece a src/main/java/interactions/ (correcto). Sin embargo, tiene una violacion arquitectonica: actor.should(seeThat(...)) dentro de performAs() mezcla la responsabilidad de accion con la verificacion. La verificacion del mensaje debe moverse al step @Then; performAs() solo debe ejecutar las acciones del flujo de negocio.", true)
  ]);
  q26.setPoints(3);

  // ============================================================
  // CLASE 3 — DOM, XPath avanzado, Localizadores, Waits
  // Q27-Q38  (enfasis en identificacion y escritura de XPath)
  // ============================================================

  // Q27 — K3 (2 pts) | correcta: opcion D
  var q27 = form.addMultipleChoiceItem();
  q27.setTitle("PREGUNTA 27 [K3 - 2 pts]\n\n--- Contexto ---\nHTML del formulario de busqueda:\n<form id=\"busqueda-form\">\n  <fieldset>\n    <input type=\"text\" placeholder=\"Codigo\" id=\"cod\" />\n    <input type=\"text\" placeholder=\"Descripcion\" name=\"desc\" />\n    <select id=\"estado-select\">\n      <option value=\"APR\">Aprobada</option>\n    </select>\n    <button type=\"submit\" class=\"btn btn-primary\">Buscar</button>\n  </fieldset>\n</form>\n--- Fin Contexto ---\n\nCual de los siguientes XPath identifica unicamente el campo Descripcion de forma robusta?\n\nSeleccionar UNA opcion.");
  q27.setChoices([
    q27.createChoice("//form//input[2]", false),
    q27.createChoice("//fieldset//input[@type='text'][2]", false),
    q27.createChoice("//input[contains(@placeholder,'escripci')]", false),
    q27.createChoice("//input[@name='desc']", true)
  ]);
  q27.setPoints(2);

  // Q28 — K3 (2 pts) | correcta: opcion B
  var q28 = form.addMultipleChoiceItem();
  q28.setTitle("PREGUNTA 28 [K3 - 2 pts]\n\n--- Contexto ---\nHTML de tabla con filas expandibles:\n<table id=\"lista-pedidos\">\n  <tbody>\n    <tr data-pedido=\"P001\" class=\"fila-resumen\">\n      <td>P001</td><td>Activo</td>\n      <td><button class=\"btn-detalle\">Ver detalle</button></td>\n    </tr>\n    <tr data-pedido=\"P001\" class=\"fila-detalle hidden\"><td colspan=\"3\">...</td></tr>\n    <tr data-pedido=\"P002\" class=\"fila-resumen\">\n      <td>P002</td><td>Cerrado</td>\n      <td><button class=\"btn-detalle\">Ver detalle</button></td>\n    </tr>\n  </tbody>\n</table>\n\nSe necesita hacer clic en el boton Ver detalle del pedido P002.\n--- Fin Contexto ---\n\nCual XPath es el mas robusto y preciso?\n\nSeleccionar UNA opcion.");
  q28.setChoices([
    q28.createChoice("//table[@id='lista-pedidos']//button[@class='btn-detalle'][2]", false),
    q28.createChoice("//tr[@data-pedido='P002' and @class='fila-resumen']//button[@class='btn-detalle']", true),
    q28.createChoice("//td[text()='P002']/following-sibling::td//button", false),
    q28.createChoice("//button[preceding-sibling::td[text()='Cerrado']]", false)
  ]);
  q28.setPoints(2);

  // Q29 — K2 (1 pt) | correcta: opcion C  [CAMBIADA: pregunta directa sobre last()]
  var q29 = form.addMultipleChoiceItem();
  q29.setTitle("PREGUNTA 29 [K2 - 1 pt]\n\nDado el siguiente HTML:\n<ul id=\"menu\">\n  <li>Inicio</li>\n  <li>Clientes</li>\n  <li>Reportes</li>\n</ul>\n\nQue retorna el XPath: //ul[@id='menu']/li[last()]\n\nSeleccionar UNA opcion.");
  q29.setChoices([
    q29.createChoice("Retorna el elemento <ul> completo con todos sus hijos.", false),
    q29.createChoice("Retorna el primer <li> de la lista (Inicio) porque last() en XPath cuenta desde el inicio del documento.", false),
    q29.createChoice("Retorna el ultimo <li> de la lista (Reportes), porque last() selecciona el nodo en la ultima posicion del conjunto de nodos resultante.", true),
    q29.createChoice("Genera un error de sintaxis porque last() no puede usarse como predicado dentro de corchetes en XPath 1.0.", false)
  ]);
  q29.setPoints(1);

  // Q30 — K4 (3 pts) | correcta: opcion A
  var q30 = form.addMultipleChoiceItem();
  q30.setTitle("PREGUNTA 30 [K4 - 3 pts]\n\n--- Contexto ---\nHTML menu de navegacion:\n<nav role=\"navigation\">\n  <ul class=\"nav-list\">\n    <li class=\"nav-item active\">\n      <a href=\"/inicio\" data-section=\"inicio\"><span>Inicio</span></a>\n    </li>\n    <li class=\"nav-item\">\n      <a href=\"/clientes\" data-section=\"clientes\"><span>Clientes</span></a>\n    </li>\n    <li class=\"nav-item\">\n      <a href=\"/reportes\" data-section=\"reportes\"><span>Reportes</span></a>\n    </li>\n  </ul>\n</nav>\n--- Fin Contexto ---\n\nEvalue las opciones y seleccione la que mejor balancea robustez ante cambios de texto (i18n), de estructura HTML y de CSS.\n\nSeleccionar UNA opcion.");
  q30.setChoices([
    q30.createChoice("//a[@data-section='clientes'] — usa el atributo data-section que es un contrato semantico del componente. Es independiente del texto visible, de las clases CSS y de la posicion ordinal.", true),
    q30.createChoice("//span[@class='nav-text' and text()='Clientes'] — el texto Clientes es el identificador de negocio mas claro y sirve como documentacion viva del test.", false),
    q30.createChoice("//nav[@role='navigation']//li[2]/a — ancla en el role ARIA del nav y usa posicion ordinal; el role es estable pero la posicion [2] es fragil si se reordena el menu.", false),
    q30.createChoice("//a[contains(@href,'clientes')] — usa la URL parcial que es parte del contrato de navegacion; contains() lo hace tolerante a parametros de query string adicionales.", false)
  ]);
  q30.setPoints(3);

  // Q31 — K3 (2 pts) | correcta: opcion D
  var q31 = form.addMultipleChoiceItem();
  q31.setTitle("PREGUNTA 31 [K3 - 2 pts]\n\n--- Contexto ---\nHTML formulario con validaciones dinamicas:\n<div class=\"form-field\" id=\"campo-email\">\n  <label>Email corporativo</label>\n  <input type=\"email\" id=\"email-input\" aria-describedby=\"email-error\" />\n  <span id=\"email-error\" class=\"error-msg\" aria-live=\"polite\"\n        style=\"display:none\">Formato de email invalido</span>\n</div>\n\nEl span de error solo es visible cuando el usuario ingresa un email invalido.\n--- Fin Contexto ---\n\nCual XPath identifica el span de error de forma mas robusta y semanticamente correcta?\n\nSeleccionar UNA opcion.");
  q31.setChoices([
    q31.createChoice("//span[@class='error-msg']", false),
    q31.createChoice("//div[@id='campo-email']//span", false),
    q31.createChoice("//input[@id='email-input']/following-sibling::span", false),
    q31.createChoice("//span[@id='email-error']", true)
  ]);
  q31.setPoints(2);

  // Q32 — K3 (2 pts) | correcta: opcion B  [CAMBIADA: Target parametrizable con ejemplo concreto sin confusión de {0}]
  var q32 = form.addMultipleChoiceItem();
  q32.setTitle("PREGUNTA 32 [K3 - 2 pts]\n\n--- Contexto ---\nHTML tabla de transacciones:\n<table id=\"tabla-transacciones\">\n  <tbody>\n    <tr data-id=\"TRX-001\">\n      <td>TRX-001</td><td>Aprobada</td>\n      <td><button class=\"btn-editar\">Editar</button></td>\n    </tr>\n    <tr data-id=\"TRX-002\">\n      <td>TRX-002</td><td>Pendiente</td>\n      <td><button class=\"btn-editar\">Editar</button></td>\n    </tr>\n  </tbody>\n</table>\n\nSe necesita un Target para el boton Editar de cualquier transaccion dado su codigo.\n--- Fin Contexto ---\n\nCual declaracion de Target en Serenity BDD es la correcta para este caso?\n\nSeleccionar UNA opcion.");
  q32.setChoices([
    q32.createChoice("Target.the(\"boton editar\").located(By.xpath(\"//button[@class='btn-editar']\")) — selecciona TODOS los botones editar de la tabla; no permite especificar cual fila.", false),
    q32.createChoice("Target.the(\"boton editar de {0}\").locatedBy(\"//tr[@data-id='{0}']//button[@class='btn-editar']\") — el metodo locatedBy() acepta un XPath con {0} como marcador de posicion; al llamar .of(\"TRX-002\") Serenity reemplaza {0} por el codigo real, seleccionando el boton de esa fila especifica.", true),
    q32.createChoice("Target.the(\"boton editar de \" + codigo).located(By.xpath(\"//tr[@data-id='\" + codigo + \"']//button\")) — concatena el codigo directamente en el XPath en tiempo de declaracion del Target.", false),
    q32.createChoice("Target.the(\"boton editar\").locatedBy(\"//td[text()='TRX']//button[@class='btn-editar']\") — usa text() para buscar la celda con el codigo; es robusto ante cambios de estructura de la tabla.", false)
  ]);
  q32.setPoints(2);

  // Q33 — K2 (1 pt) | correcta: opcion A
  var q33 = form.addMultipleChoiceItem();
  q33.setTitle("PREGUNTA 33 [K2 - 1 pt]\n\nDado el siguiente HTML:\n<div id=\"panel\">\n  <p class=\"titulo\">  Reporte de Ventas  </p>\n</div>\n\nQue retorna el XPath: normalize-space(//p[@class='titulo']/text())\n\nSeleccionar UNA opcion.");
  q33.setChoices([
    q33.createChoice("\"Reporte de Ventas\" — normalize-space() elimina los espacios iniciales y finales del texto y colapsa los espacios internos multiples a uno solo.", true),
    q33.createChoice("\"reporte de ventas\" — normalize-space() convierte el texto a minusculas ademas de eliminar espacios.", false),
    q33.createChoice("Retorna el nodo <p> completo con sus atributos; normalize-space() no puede aplicarse directamente a text() en XPath 1.0.", false),
    q33.createChoice("Retorna cadena vacia porque normalize-space() elimina todos los caracteres de espacio incluyendo los caracteres entre palabras.", false)
  ]);
  q33.setPoints(1);

  // Q34 — K4 (3 pts) | correcta: opcion C  [CAMBIADA: preguntar por XPath correcto en formulario con dos secciones]
  var q34 = form.addMultipleChoiceItem();
  q34.setTitle("PREGUNTA 34 [K4 - 3 pts]\n\n--- Contexto ---\nHTML formulario de registro con dos secciones:\n<form id=\"registro-form\">\n  <section class=\"datos-personales\">\n    <input type=\"text\" id=\"nombre\" placeholder=\"Nombre\" />\n    <input type=\"text\" id=\"apellido\" placeholder=\"Apellido\" />\n    <input type=\"email\" id=\"email-personal\" placeholder=\"Email personal\" />\n  </section>\n  <section class=\"datos-empresa\">\n    <input type=\"text\" id=\"empresa\" placeholder=\"Empresa\" />\n    <input type=\"email\" id=\"email-empresa\" placeholder=\"Email corporativo\" />\n    <input type=\"text\" id=\"cargo\" placeholder=\"Cargo\" />\n  </section>\n  <button type=\"submit\" id=\"btn-registrar\">Registrar</button>\n</form>\n\nSe necesitan Targets para: (A) campo Email personal, (B) campo Email corporativo, (C) boton Registrar.\n--- Fin Contexto ---\n\nCual conjunto de XPath es el mas correcto y robusto para los tres Targets?\n\nSeleccionar UNA opcion.");
  q34.setChoices([
    q34.createChoice("A: //section[@class='datos-personales']//input[3]   B: //section[@class='datos-empresa']//input[2]   C: //button[@type='submit']\nUsa posicion ordinal [3] y [2]; fragil si se agrega o reordena algun campo.", false),
    q34.createChoice("A: //input[@placeholder='Email personal']   B: //input[@placeholder='Email corporativo']   C: //button[text()='Registrar']\nUsa placeholder y texto; fragil si cambian los textos por internacionalizacion.", false),
    q34.createChoice("A: //input[@id='email-personal']   B: //input[@id='email-empresa']   C: //button[@id='btn-registrar']\nUsa id unico para cada elemento; es el localizador mas estable, directo y semanticamente claro.", true),
    q34.createChoice("A: //section[1]//input[@type='email']   B: //section[2]//input[@type='email']   C: //form[@id='registro-form']/button\nUsa posicion de seccion [1] y [2]; fragil si se reordena el formulario o se agrega una seccion.", false)
  ]);
  q34.setPoints(3);

  // Q35 — K4 (3 pts) | correcta: opcion D
  var q35 = form.addMultipleChoiceItem();
  q35.setTitle("PREGUNTA 35 [K4 - 3 pts]\n\n--- Contexto ---\nHTML modal de confirmacion:\n<div id=\"modal-overlay\" class=\"overlay active\">\n  <div class=\"modal\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"modal-title\">\n    <h2 id=\"modal-title\">Confirmar eliminacion</h2>\n    <p class=\"modal-body\">Seguro de eliminar el registro <strong id=\"registro-id\">REG-042</strong>?</p>\n    <div class=\"modal-footer\">\n      <button id=\"btn-confirmar\" class=\"btn btn-danger\" data-action=\"confirm\">Confirmar</button>\n      <button id=\"btn-cancelar\" class=\"btn btn-secondary\" data-action=\"cancel\">Cancelar</button>\n    </div>\n  </div>\n</div>\n\nSe necesitan Targets para: (A) boton Confirmar, (B) ID del registro mostrado, (C) titulo del modal.\n--- Fin Contexto ---\n\nEvalue las declaraciones y seleccione el conjunto correcto.\n\nSeleccionar UNA opcion.");
  q35.setChoices([
    q35.createChoice("A: //button[@class='btn btn-danger']   B: //strong[contains(text(),'REG')]   C: //h2[@id='modal-title']", false),
    q35.createChoice("A: //div[@class='modal-footer']//button[1]   B: //p[@class='modal-body']//strong   C: //div[@class='modal']//h2", false),
    q35.createChoice("A: //button[@data-action='confirm']   B: //strong[@id='registro-id']   C: //*[@aria-labelledby='modal-title'] — retorna el div.modal, no el titulo h2.", false),
    q35.createChoice("A: //button[@id='btn-confirmar'] o //button[@data-action='confirm']   B: //strong[@id='registro-id']   C: //h2[@id='modal-title'] — id unico y referenciado por aria-labelledby, confirmando su rol semantico.", true)
  ]);
  q35.setPoints(3);

  // Q36 — K2 (1 pt) | correcta: opcion B  [CAMBIADA: pregunta directa con HTML de ejemplo para eje following-sibling]
  var q36 = form.addMultipleChoiceItem();
  q36.setTitle("PREGUNTA 36 [K2 - 1 pt]\n\nDado el siguiente HTML:\n<tr>\n  <td>TRX-005</td>\n  <td>Aprobada</td>\n  <td><button class=\"btn-ver\">Ver</button></td>\n</tr>\n\nEsta parado en el nodo <td> que contiene el texto TRX-005. Que XPath permite llegar al boton Ver de la misma fila?\n\nSeleccionar UNA opcion.");
  q36.setChoices([
    q36.createChoice("./parent::tr/td[1]/button", false),
    q36.createChoice("./following-sibling::td//button[@class='btn-ver'] — navega a los hermanos <td> que siguen al td actual dentro del mismo <tr> y luego baja al button.", true),
    q36.createChoice("./ancestor::table//button[@class='btn-ver'] — sube hasta el <table> y luego busca cualquier boton btn-ver; seleccionaria botones de otras filas tambien.", false),
    q36.createChoice("./following::button[@class='btn-ver'] — selecciona el boton de esta fila pero tambien seleccionaria botones de filas posteriores en la tabla.", false)
  ]);
  q36.setPoints(1);

  // Q37 — K3 (2 pts) | correcta: opcion A  [CAMBIADA: explica .of() sin confusion, panel de checkboxes]
  var q37 = form.addMultipleChoiceItem();
  q37.setTitle("PREGUNTA 37 [K3 - 2 pts]\n\n--- Contexto ---\nHTML panel de filtros con checkboxes:\n<div id=\"panel-filtros\">\n  <label>\n    <input type=\"checkbox\" name=\"filtro\" value=\"activo\" checked /><span>Activo</span>\n  </label>\n  <label>\n    <input type=\"checkbox\" name=\"filtro\" value=\"inactivo\" /><span>Inactivo</span>\n  </label>\n  <label>\n    <input type=\"checkbox\" name=\"filtro\" value=\"pendiente\" /><span>Pendiente</span>\n  </label>\n</div>\n\nEn la clase PageObject se declara:\n  public static final Target CHECKBOX_ESTADO =\n    Target.the(\"checkbox estado\").locatedBy(\"//input[@name='filtro' and @value='{0}']\");\n\nY en la Interaction se usa:\n  actor.attemptsTo(DarClick.enElElemento(FiltroPage.CHECKBOX_ESTADO.of(\"inactivo\")));\n--- Fin Contexto ---\n\nQue hace exactamente el metodo .of(\"inactivo\") en este contexto?\n\nSeleccionar UNA opcion.");
  q37.setChoices([
    q37.createChoice(".of(\"inactivo\") reemplaza el marcador {0} del XPath por el valor \"inactivo\", generando el XPath final: //input[@name='filtro' and @value='inactivo']. Esto permite reutilizar un mismo Target para seleccionar cualquier checkbox cambiando solo el parametro.", true),
    q37.createChoice(".of(\"inactivo\") filtra los resultados del Target para quedarse solo con el checkbox que tiene el texto visible \"inactivo\" en su label asociado.", false),
    q37.createChoice(".of(\"inactivo\") crea una copia del Target con un nuevo nombre descriptivo \"checkbox estado inactivo\" solo para mejorar la legibilidad del reporte de Serenity.", false),
    q37.createChoice(".of(\"inactivo\") no puede usarse con locatedBy(); solo funciona con Targets declarados con located(By.id()), lo que generaria InvalidSelectorException en runtime.", false)
  ]);
  q37.setPoints(2);

  // Q38 — K4 (3 pts) | correcta: opcion D  [VIOLACION: Targets declarados en stepdefinition/]
  var q38 = form.addMultipleChoiceItem();
  q38.setTitle("PREGUNTA 38 [K4 - 3 pts]\n\nCual es la violacion arquitectonica en la siguiente estructura?\n\n// Archivo: src/test/java/stepdefinition/AccordionSteps.java\npublic class AccordionSteps {\n\n  public static final Target TOGGLE_VENTAS =\n    Target.the(\"toggle ventas\")\n      .located(By.cssSelector(\"[data-category='ventas'] .acc-toggle\"));\n\n  public static final Target PANEL_VENTAS =\n    Target.the(\"panel ventas\").located(By.id(\"panel-ventas\"));\n\n  @When(\"Carlos expande el panel de Ventas\")\n  public void expandirVentas() {\n    theActorInTheSpotLight.attemptsTo(\n      DarClick.enElElemento(TOGGLE_VENTAS));\n  }\n\n  @Then(\"Carlos ve el panel expandido\")\n  public void verificarPanel() {\n    theActorInTheSpotLight.should(\n      seeThat(ElementoEsVisible.en(PANEL_VENTAS), is(true)));\n  }\n}\n\nSeleccionar UNA opcion.");
  q38.setChoices([
    q38.createChoice("No hay violacion; los Targets pueden declararse en el mismo archivo que los steps que los usan. Esto mejora la cohesion y simplifica el mantenimiento.", false),
    q38.createChoice("La violacion es que AccordionSteps esta en src/test/java/ pero deberia estar en src/main/java/interactions/ porque contiene logica de acciones (DarClick) sobre el SUT.", false),
    q38.createChoice("La violacion es que ElementoEsVisible.en() se llama directamente en el @Then sin una Question intermedia propia; Serenity requiere clases Question dedicadas por cada verificacion.", false),
    q38.createChoice("Violacion arquitectonica: TOGGLE_VENTAS y PANEL_VENTAS estan declarados dentro de la capa de Guiones de Prueba (stepdefinition/). Los Targets deben vivir en src/main/java/userinterface/ (PageObject). Al estar en src/test/, son inaccesibles desde las Interactions y Questions de src/main/, lo que rompe la reutilizacion y la separacion de capas.", true)
  ]);
  q38.setPoints(3);

  // ============================================================
  // CLASE 4 — Capas ISTQB, Tasks avanzadas, refactoring
  // Q39-Q50  (mayor cantidad de preguntas objetivas tipo Q45)
  // ============================================================

  // Q39 — K2 (1 pt) | correcta: opcion D
  var q39 = form.addMultipleChoiceItem();
  q39.setTitle("PREGUNTA 39 [K2 - 1 pt]\n\nSegun la terminologia del curso, cual es la diferencia entre una Task atomica en la capa tasks/ y una Task de negocio en la capa interactions/?\n\nSeleccionar UNA opcion.");
  q39.setChoices([
    q39.createChoice("Una Task atomica extiende la clase AbstractTask de Serenity; una Task de negocio implementa directamente la interfaz Task. La diferencia es tecnica, no conceptual.", false),
    q39.createChoice("Una Task atomica se anota con @Step; una Task de negocio no lleva anotaciones y se invoca directamente desde el PageObject.", false),
    q39.createChoice("Una Task atomica genera un paso en el reporte Serenity; una Task de negocio agrupa varios pasos en una seccion colapsable del reporte.", false),
    q39.createChoice("Una Task atomica realiza una unica accion general sobre cualquier Target (hacer clic, escribir texto); una Task de negocio (Interaction) orquesta multiples Tasks con Targets especificos del SUT para ejecutar un flujo de negocio completo (iniciar sesion, buscar transaccion).", true)
  ]);
  q39.setPoints(1);

  // Q40 — K2 (1 pt) | correcta: opcion B  [NUEVA - tipo Q45: directa]
  var q40 = form.addMultipleChoiceItem();
  q40.setTitle("PREGUNTA 40 [K2 - 1 pt]\n\nEn que carpeta y package se ubica la clase CucumberTestSuite.java (el runner) en la estructura del proyecto del curso?\n\nSeleccionar UNA opcion.");
  q40.setChoices([
    q40.createChoice("src/main/java/runner/", false),
    q40.createChoice("src/test/java/runner/", true),
    q40.createChoice("src/test/java/stepdefinition/", false),
    q40.createChoice("src/main/java/hooks/", false)
  ]);
  q40.setPoints(1);

  // Q41 — K2 (1 pt) | correcta: opcion A  [NUEVA - tipo Q45: directa]
  var q41 = form.addMultipleChoiceItem();
  q41.setTitle("PREGUNTA 41 [K2 - 1 pt]\n\nEn la arquitectura del curso, que anotacion de Cucumber se usa en el runner CucumberTestSuite.java para indicar que Serenity debe procesar los resultados?\n\nSeleccionar UNA opcion.");
  q41.setChoices([
    q41.createChoice("@RunWith(CucumberWithSerenity.class)", true),
    q41.createChoice("@RunWith(SerenityRunner.class)", false),
    q41.createChoice("@RunWith(JUnitPlatform.class)", false),
    q41.createChoice("@RunWith(Cucumber.class)", false)
  ]);
  q41.setPoints(1);

  // Q42 — K2 (1 pt) | correcta: opcion C  [NUEVA - tipo Q45: directa sobre performAs]
  var q42 = form.addMultipleChoiceItem();
  q42.setTitle("PREGUNTA 42 [K2 - 1 pt]\n\nQue hace el metodo performAs(T actor) en una clase que implementa la interfaz Task de Serenity?\n\nSeleccionar UNA opcion.");
  q42.setChoices([
    q42.createChoice("Es el metodo de fabrica estatico que crea una nueva instancia de la Task con sus parametros iniciales.", false),
    q42.createChoice("Es el metodo que registra la Task en el reporte de Serenity con el nombre y los parametros capturados.", false),
    q42.createChoice("Es el metodo que contiene la logica de la accion que el Actor debe ejecutar; se invoca automaticamente cuando el Actor llama a attemptsTo() con esa Task.", true),
    q42.createChoice("Es el metodo que verifica el resultado de la Task comparando el estado actual del SUT con el estado esperado.", false)
  ]);
  q42.setPoints(1);

  // Q43 — K3 (2 pts) | correcta: opcion C  [CAPA: Interaction → src/main/java/interactions/]
  var q43 = form.addMultipleChoiceItem();
  q43.setTitle("PREGUNTA 43 [K3 - 2 pts]\n\nA que capa deberia pertenecer la siguiente clase?\n\npublic class IniciarSesion implements Task {\n  private final String usuario;\n  private final String contrasena;\n\n  public static IniciarSesion comoAdministrador() {\n    return new IniciarSesion(\"admin@empresa.com\", \"Admin123\");\n  }\n\n  public static IniciarSesion con(String usuario, String contrasena) {\n    return new IniciarSesion(usuario, contrasena);\n  }\n\n  @Override\n  public <T extends Actor> void performAs(T actor) {\n    actor.attemptsTo(\n      Enter.theValue(usuario).into(LoginPage.CAMPO_USUARIO),\n      Enter.theValue(contrasena).into(LoginPage.CAMPO_CONTRASENA),\n      DarClick.enElElemento(LoginPage.BOTON_INGRESAR));\n  }\n}\n\nSeleccionar UNA opcion.");
  q43.setChoices([
    q43.createChoice("src/main/java/tasks/ — IniciarSesion es una Task atomica porque realiza una sola accion de negocio: autenticar al usuario con sus credenciales.", false),
    q43.createChoice("src/test/java/stepdefinition/ — contiene las credenciales hardcodeadas (admin@empresa.com), que son datos de prueba propios de los Guiones de Prueba.", false),
    q43.createChoice("src/main/java/interactions/ — es una Interaction (Task de negocio): orquesta multiples Tasks atomicas (Enter x2, DarClick) con Targets especificos del SUT (LoginPage), representando el flujo completo de inicio de sesion.", true),
    q43.createChoice("src/main/java/userinterface/ — trabaja con Targets de LoginPage y debe estar en la misma carpeta que el PageObject para evitar dependencias circulares entre paquetes.", false)
  ]);
  q43.setPoints(2);

  // Q44 — K2 (1 pt) | correcta: opcion B  [NUEVA - tipo Q45: directa sobre userinterface/]
  var q44 = form.addMultipleChoiceItem();
  q44.setTitle("PREGUNTA 44 [K2 - 1 pt]\n\nEn la arquitectura del curso, que clase del proyecto es responsable de declarar los Targets (localizadores) de los elementos del SUT?\n\nSeleccionar UNA opcion.");
  q44.setChoices([
    q44.createChoice("La clase de la capa stepdefinition/ que recibe los parametros del Scenario Outline.", false),
    q44.createChoice("La clase de la capa userinterface/ que extiende PageObject de Serenity; ahi se declaran todos los Target del formulario o pantalla correspondiente.", true),
    q44.createChoice("La clase de la capa interactions/ porque las Interactions son las unicas que interactuan con los elementos del DOM y por tanto deben conocer los localizadores.", false),
    q44.createChoice("La clase de la capa hooks/ porque HooksConfiguration inicializa el WebDriver y es el punto donde Serenity registra los localizadores antes de cada Scenario.", false)
  ]);
  q44.setPoints(1);

  // Q45 — K2 (1 pt) | correcta: opcion C  [REFERENCIA: pregunta mas objetiva del examen]
  var q45 = form.addMultipleChoiceItem();
  q45.setTitle("PREGUNTA 45 [K2 - 1 pt]\n\nEn el modelo ISTQB CTAL-TAE v2.0, que capa es responsable de definir los datos de prueba (valores especificos como admin@test.com, contrasenas, codigos de transaccion) y por que?\n\nSeleccionar UNA opcion.");
  q45.setChoices([
    q45.createChoice("La capa de Librerias Base, porque los datos de prueba son infraestructura reutilizable independiente del SUT y deben centralizarse en clases utilitarias accesibles desde cualquier capa.", false),
    q45.createChoice("La capa de Logica de Negocio (interactions/), porque los datos estan asociados a flujos de negocio especificos del SUT. Las credenciales de admin son un concepto del negocio, no de la infraestructura.", false),
    q45.createChoice("Los datos de prueba especificos pertenecen a la capa de Guiones de Prueba (features + step definitions) porque son los valores concretos que definen el comportamiento esperado de un Scenario particular. Los valores genericos y configurables pertenecen a archivos de configuracion (serenity.conf, YAML).", true),
    q45.createChoice("Los datos de prueba no pertenecen a ninguna capa del modelo ISTQB; son artefactos transversales que se acceden mediante la tabla Examples de Cucumber.", false)
  ]);
  q45.setPoints(1);

  // Q46 — K2 (1 pt) | correcta: opcion D  [NUEVA - tipo Q45: clasificacion directa de capa]
  var q46 = form.addMultipleChoiceItem();
  q46.setTitle("PREGUNTA 46 [K2 - 1 pt]\n\nEn la arquitectura del curso, cual de las siguientes clases pertenece a la capa Librerias Base (src/main/java)?\n\nSeleccionar UNA opcion.");
  q46.setChoices([
    q46.createChoice("LoginPage.java — extiende PageObject y declara los Targets del formulario de login del SUT.", false),
    q46.createChoice("IniciarSesion.java — Interaction que orquesta Tasks con Targets del formulario de login.", false),
    q46.createChoice("LoginSteps.java — step definitions con @Given, @When, @Then que mapean el Gherkin al codigo.", false),
    q46.createChoice("DarClick.java — Task atomica que ejecuta un clic sobre cualquier Target; es independiente del SUT y reutilizable en cualquier proyecto.", true)
  ]);
  q46.setPoints(1);

  // Q47 — K4 (3 pts) | correcta: opcion D  [VIOLACION: @When con logica directa en lugar de Interaction]
  var q47 = form.addMultipleChoiceItem();
  q47.setTitle("PREGUNTA 47 [K4 - 3 pts]\n\nCual es la violacion arquitectonica en la siguiente estructura?\n\n// Archivo: src/test/java/stepdefinition/BusquedaSteps.java\npublic class BusquedaSteps {\n\n  @When(\"Carlos busca la transaccion {string}\")\n  public void buscarTransaccion(String codigo) {\n    theActorInTheSpotLight.attemptsTo(\n      Enter.theValue(codigo).into(BuscadorPage.CAMPO_BUSQUEDA),\n      DarClick.enElElemento(BuscadorPage.BTN_BUSCAR));\n  }\n\n  @Then(\"Carlos ve la transaccion {string} en resultados\")\n  public void verificarResultado(String codigo) {\n    theActorInTheSpotLight.should(\n      seeThat(\n        Text.of(BuscadorPage.RESULTADO_CODIGO.of(codigo)),\n        equalTo(codigo)));\n  }\n}\n\nSeleccionar UNA opcion.");
  q47.setChoices([
    q47.createChoice("No hay violacion. BusquedaSteps esta correctamente en src/test/java/stepdefinition/ y es valido que el @When use directamente Tasks atomicas con Targets del PageObject.", false),
    q47.createChoice("La violacion esta en el @Then: Text.of() no puede usarse directamente en un step; debe encapsularse en una Question dedicada como ObtenerCodigoTransaccion en src/main/java/question/.", false),
    q47.createChoice("BusquedaSteps debe moverse a src/main/java/interactions/ porque el @When contiene la logica de busqueda que es un flujo de negocio del SUT.", false),
    q47.createChoice("Violacion arquitectonica en el @When: las acciones Enter y DarClick con Targets del BuscadorPage deben encapsularse en una Interaction (BuscarTransaccion.conCodigo(codigo) en src/main/java/interactions/). El step debe delegar a la Interaction en lugar de contener logica de interaccion con el SUT directamente.", true)
  ]);
  q47.setPoints(3);

  // Q48 — K2 (1 pt) | correcta: opcion B
  var q48 = form.addMultipleChoiceItem();
  q48.setTitle("PREGUNTA 48 [K2 - 1 pt]\n\nQue subcapa de la arquitectura ISTQB CTAL-TAE es responsable de la clase HooksConfiguration con @Before y @After, y cual es su proposito tecnico especifico?\n\nSeleccionar UNA opcion.");
  q48.setChoices([
    q48.createChoice("Pertenece a la capa de Guiones de Prueba; su proposito es definir el orden de ejecucion de los Scenarios mediante las anotaciones de ciclo de vida de Cucumber.", false),
    q48.createChoice("Pertenece a la capa de Librerias Base; su proposito es gestionar la infraestructura del framework (crear Actor, inicializar WebDriver, cerrar navegador) antes y despues de cada Scenario, independientemente del SUT que se este probando.", true),
    q48.createChoice("Pertenece a la capa de Logica de Negocio porque @Before inicializa las credenciales del Actor que son datos del SUT; los datos de login hacen que HooksConfiguration sea especifico del sistema bajo prueba.", false),
    q48.createChoice("HooksConfiguration no pertenece a ninguna capa del modelo ISTQB; es un artefacto transversal de Cucumber que el modelo no contempla por ser un detalle de implementacion del framework.", false)
  ]);
  q48.setPoints(1);

  // Q49 — K3 (2 pts) | correcta: opcion C
  var q49 = form.addMultipleChoiceItem();
  q49.setTitle("PREGUNTA 49 [K3 - 2 pts]\n\n--- Contexto ---\nSe evaluan cinco artefactos:\n1) serenity.conf — configura URL base, navegador, screenshots.\n2) DarClick.java — Task generica: actor.attemptsTo(Click.on(target)).\n3) LoginPage.java — extiende PageObject, declara CAMPO_USUARIO, CAMPO_PASS, BOTON_LOGIN.\n4) IniciarSesion.java — Interaction: orquesta DarClick y Enter sobre Targets de LoginPage.\n5) LoginSteps.java — step definitions @Given, @When, @Then que llaman IniciarSesion.\n--- Fin Contexto ---\n\nCual clasificacion de capas ISTQB CTAL-TAE v2.0 es completamente correcta?\n\nSeleccionar UNA opcion.");
  q49.setChoices([
    q49.createChoice("1-Librerias Base | 2-Librerias Base | 3-Guiones de Prueba | 4-Logica de Negocio | 5-Guiones de Prueba", false),
    q49.createChoice("1-Guiones de Prueba | 2-Logica de Negocio | 3-Logica de Negocio | 4-Logica de Negocio | 5-Guiones de Prueba", false),
    q49.createChoice("1-Librerias Base | 2-Librerias Base | 3-Logica de Negocio | 4-Logica de Negocio | 5-Guiones de Prueba", true),
    q49.createChoice("1-Librerias Base | 2-Logica de Negocio | 3-Logica de Negocio | 4-Logica de Negocio | 5-Guiones de Prueba", false)
  ]);
  q49.setPoints(2);

  // Q50 — K4 (3 pts) | correcta: opcion A
  var q50 = form.addMultipleChoiceItem();
  q50.setTitle("PREGUNTA 50 [K4 - 3 pts]\n\n--- Contexto ---\nRevision de arquitectura. Se encuentran los siguientes hallazgos:\n(H1) BuscarTransaccion.java (interactions/) importa BuscadorPage.java (userinterface/)\n(H2) LoginSteps.java (stepdefinition/) importa LoginPage.java (userinterface/)\n(H3) ElementoEsVisible.java (question/) importa BuscadorPage.java (userinterface/)\n(H4) HooksConfiguration.java (hooks/) importa IniciarSesion.java (interactions/)\n--- Fin Contexto ---\n\nAplicando el modelo de capas ISTQB CTAL-TAE v2.0, cuales hallazgos representan una violacion arquitectonica real?\n\nSeleccionar UNA opcion.");
  q50.setChoices([
    q50.createChoice("Solo H2 y H4: H2 viola la separacion porque un step definition (Guiones de Prueba) no deberia conocer localizadores directamente; debe llamar a una Interaction que los encapsule. H4 viola porque Hooks (Librerias Base) llama una Interaction (Logica de Negocio), creando dependencia hacia arriba en la jerarquia. H1 y H3 son correctos.", true),
    q50.createChoice("Todos (H1, H2, H3, H4) son violaciones: cada artefacto debe ser completamente independiente y recibir los Targets por inyeccion de dependencias en el constructor, sin importaciones directas entre capas.", false),
    q50.createChoice("Solo H2 es una violacion: los step definitions no deben conocer localizadores. H1, H3 y H4 son dependencias tecnicamente necesarias y aceptadas en el modelo de capas del curso.", false),
    q50.createChoice("Ninguno es una violacion real: el modelo de capas ISTQB CTAL-TAE v2.0 describe responsabilidades conceptuales, no restricciones de importacion Java. Las importaciones son decisiones de implementacion del equipo.", false)
  ]);
  q50.setPoints(3);

  Logger.log("Examen REAL creado exitosamente.");
  Logger.log("URL del formulario: " + form.getPublishedUrl());
  Logger.log("URL de edicion: " + form.getEditUrl());
}