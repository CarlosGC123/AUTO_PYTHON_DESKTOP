// =============================================================
// EXAMEN FINAL — Automatización Web con Java y Patrón Screenplay
// Estilo ISTQB CTAL-TAE v2.0 | 50 preguntas | 86 pts máximo
// K2 = 1 pt | K3 = 2 pts | K4 = 3 pts
// Generado con Google Apps Script — FormApp API
// =============================================================

function crearExamenAutoJavaWeb() {
  var form = FormApp.create('Examen Final — Automatización Web con Java y Patrón Screenplay');
  form.setDescription(
    'Examen estilo ISTQB CTAL-TAE v2.0 | 50 preguntas | Puntaje máximo: 86 pts\n' +
    'K2 = 1 pt · K3 = 2 pts · K4 = 3 pts\n' +
    'Curso: Automatización Web con Java — Carlos Gamarra'
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);

  // ============================================================
  // CLASE 1 — Introducción, entorno, Java básico (Q1–Q13)
  // ============================================================

  // Q1 — K2 (1 pt)
  var q1 = form.addMultipleChoiceItem();
  q1.setTitle('PREGUNTA 1 [K2 — 1 pt]\n\nUn equipo de QA debate si automatizar la validación de estilo visual de una aplicación (colores, márgenes, tipografía). El argumento a favor es que los criterios de aceptación visuales son estables. Según los principios del curso, ¿cuál es la razón técnica más precisa para NO automatizar este tipo de prueba con Selenium WebDriver?\n\nSeleccionar UNA opción.');
  q1.setChoices([
    q1.createChoice('Selenium WebDriver no puede abrir el navegador en modo headless, lo que impide capturar estilos visuales.', false),
    q1.createChoice('Las pruebas de apariencia visual requieren criterio perceptivo humano que un script no puede sustituir con aserciones de DOM.', true),
    q1.createChoice('Las pruebas de estilos deben ejecutarse con JUnit directamente sin necesidad de Serenity BDD.', false),
    q1.createChoice('Selenium solo puede interactuar con elementos que tienen atributo id, por lo que los estilos CSS quedan fuera de su alcance.', false)
  ]);
  q1.setPoints(1);

  // Q2 — K2 (1 pt)
  var q2 = form.addMultipleChoiceItem();
  q2.setTitle('PREGUNTA 2 [K2 — 1 pt]\n\nEn Java, un framework de automatización declara la siguiente constante en una clase PageObject:\n\n  public static final String BTN_LOGIN = "loginButton";\n\nUn colega argumenta que "static" es suficiente y que "final" no agrega valor. ¿Qué propiedad específica otorga "final" que "static" solo no garantiza?\n\nSeleccionar UNA opción.');
  q2.setChoices([
    q2.createChoice('"static" hace el campo de clase, pero "final" impide que la referencia sea reasignada en tiempo de ejecución, garantizando inmutabilidad del localizador.', true),
    q2.createChoice('"final" permite que la constante sea heredada por subclases, mientras que "static" lo impide explícitamente.', false),
    q2.createChoice('"static" carga el campo en el heap; "final" lo mueve al stack de la JVM para optimizar el acceso desde los steps.', false),
    q2.createChoice('"final" obliga al compilador a verificar que el valor sea un String literal y no una expresión calculada en runtime.', false)
  ]);
  q2.setPoints(1);

  // Q3 — K2 (1 pt)
  var q3 = form.addMultipleChoiceItem();
  q3.setTitle('PREGUNTA 3 [K2 — 1 pt]\n\nEl equipo discute cuándo aplicar el principio DRY (Don\'t Repeat Yourself) en un framework de automatización. ¿Cuál describe con mayor precisión la consecuencia técnica de violar DRY en los step definitions?\n\nSeleccionar UNA opción.');
  q3.setChoices([
    q3.createChoice('Si se repite la lógica de interacción en cada step, un cambio en la API de Serenity exige modificaciones en múltiples puntos del código, aumentando el riesgo de introducir regresiones.', true),
    q3.createChoice('Violar DRY provoca que Cucumber no encuentre el archivo .feature correspondiente y lanza UndefinedStepException.', false),
    q3.createChoice('El principio DRY es relevante solo para las clases en src/test/java; src/main/java queda excluido por ser infraestructura del framework.', false),
    q3.createChoice('La duplicación de lógica en steps aumenta el tiempo de compilación de Maven pero no afecta la mantenibilidad del framework.', false)
  ]);
  q3.setPoints(1);

  // Q4 — K3 (2 pts)
  var q4 = form.addMultipleChoiceItem();
  q4.setTitle('PREGUNTA 4 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador recibe el siguiente método Java en un framework Screenplay:\n\n  public static void registrarAccion(Actor actor, Target target) {\n    actor.attemptsTo(Click.on(target));\n  }\n\nEl colega propone cambiar la firma a:\n\n  public String registrarAccion(Actor actor, Target target) {\n    actor.attemptsTo(Click.on(target));\n    return "click ejecutado";\n  }\n\nAmbas versiones compilan correctamente.\n--- Fin del Contexto ---\n\n¿Qué principio de diseño Java se viola con la segunda versión en el contexto de un framework de automatización Screenplay?\n\nSeleccionar UNA opción.');
  q4.setChoices([
    q4.createChoice('El principio de responsabilidad única: la segunda versión realiza una acción de UI y además construye un mensaje de log, mezclando dos responsabilidades en un mismo método.', true),
    q4.createChoice('El principio de sustitución de Liskov: retornar un String impide que el método sea sobreescrito correctamente en subclases de Actor.', false),
    q4.createChoice('El principio DRY: el String "click ejecutado" duplica información que ya está en el reporte Serenity, creando redundancia de estado.', false),
    q4.createChoice('El principio de inversión de dependencias: el método debería recibir una interfaz de retorno en vez de devolver directamente un String concreto.', false)
  ]);
  q4.setPoints(2);

  // Q5 — K3 (2 pts)
  var q5 = form.addMultipleChoiceItem();
  q5.setTitle('PREGUNTA 5 [K3 — 2 pts]\n\n--- Información de Contexto ---\nSe analiza el siguiente fragmento de código Java que aparece en un step definition:\n\n  if (visible == true) {\n    result = "ok";\n  } else if (visible == false) {\n    result = "fail";\n  }\n\nEl código compila y funciona correctamente durante la ejecución.\n--- Fin del Contexto ---\n\n¿Cuál es el problema técnico más relevante de este fragmento según las convenciones Java del curso?\n\nSeleccionar UNA opción.');
  q5.setChoices([
    q5.createChoice('Comparar un boolean con == true o == false es redundante; la condición directa (if (visible)) o su negación (if (!visible)) expresa la misma lógica de forma idiomática y reduce el riesgo de errores de asignación accidental.', true),
    q5.createChoice('El problema es que "result" no está declarada con tipo explícito, lo cual lanza NullPointerException en Java 17 por inferencia de tipo fallida.', false),
    q5.createChoice('El fragmento viola el principio de responsabilidad única porque mezcla lógica condicional con asignación de variables de resultado.', false),
    q5.createChoice('El bloque else if es innecesario en Java; un boolean solo puede ser true, por lo que el else solo bastaría. Sin embargo, esto no genera error de compilación.', false)
  ]);
  q5.setPoints(2);

  // Q6 — K2 (1 pt)
  var q6 = form.addMultipleChoiceItem();
  q6.setTitle('PREGUNTA 6 [K2 — 1 pt]\n\n¿Qué distinción técnica precisa existe entre el comando "mvn verify" y "mvn test" en el ciclo de vida Maven de un proyecto Serenity BDD?\n\nSeleccionar UNA opción.');
  q6.setChoices([
    q6.createChoice('"mvn test" ejecuta unit tests (fase test); "mvn verify" ejecuta también integration-tests y llama al serenity-maven-plugin para generar el reporte HTML en target/site/serenity/.', true),
    q6.createChoice('Ambos comandos son equivalentes en proyectos Serenity porque el plugin de Serenity reemplaza la fase test por verify automáticamente en el pom.xml.', false),
    q6.createChoice('"mvn verify" ejecuta solo los tests anotados con @Integration; "mvn test" ejecuta todos los escenarios Cucumber sin discriminar por tipo.', false),
    q6.createChoice('"mvn test" requiere que ChromeDriver esté configurado en PATH; "mvn verify" puede ejecutar en modo headless sin ChromeDriver instalado localmente.', false)
  ]);
  q6.setPoints(1);

  // Q7 — K2 (1 pt)
  var q7 = form.addMultipleChoiceItem();
  q7.setTitle('PREGUNTA 7 [K2 — 1 pt]\n\nEl curso usa Amazon Corretto 21 como SDK. Un colega propone usar el JDK 17 ya instalado argumentando que "Java es retrocompatible hacia arriba". ¿Cuál es la razón técnica más precisa para mantener Amazon Corretto 21 según la configuración del curso?\n\nSeleccionar UNA opción.');
  q7.setChoices([
    q7.createChoice('Amazon Corretto 21 es la versión configurada como Language Level en IntelliJ Project Structure; usar JDK 17 puede generar errores de compilación si el código usa características de Java 21 (records sellados, pattern matching extendido, etc.).', true),
    q7.createChoice('Serenity BDD solo está certificado para Java 21; ejecutar con Java 17 lanza UnsupportedClassVersionError al iniciar el runner de Cucumber.', false),
    q7.createChoice('Amazon Corretto 21 incluye ChromeDriver preinstalado en su distribución, lo que elimina la necesidad de descargarlo manualmente para el curso.', false),
    q7.createChoice('Maven 3.9 requiere Java 21 para resolver dependencias de serenity-screenplay-webdriver; con Java 17 falla la fase de dependency:resolve.', false)
  ]);
  q7.setPoints(1);

  // Q8 — K4 (3 pts)
  var q8 = form.addMultipleChoiceItem();
  q8.setTitle('PREGUNTA 8 [K4 — 3 pts]\n\n--- Información de Contexto ---\nUn equipo tiene dos proyectos con la misma base de código:\n\nProyecto A: Amazon Corretto 21, Language Level 21 en IntelliJ, Maven 3.9.x, ChromeDriver 125 manual en src/test/resources/drivers/.\n\nProyecto B: JAVA_HOME apuntando a JDK 11 del sistema, Language Level "Project Default (11)" en IntelliJ, serenity.conf con autodownload = true.\n\nAl ejecutar "mvn verify" en el Proyecto B, los tests fallan con:\n  java.lang.UnsupportedClassVersionError: tasks/DarClick has been compiled by a more recent version of the Java Runtime.\n--- Fin del Contexto ---\n\n¿Cuál es el análisis correcto de la causa raíz y la corrección mínima necesaria?\n\nSeleccionar UNA opción.');
  q8.setChoices([
    q8.createChoice('El bytecode fue compilado con Java 21 (class file version 65) pero la JVM que ejecuta Maven es Java 11 (max 55). La corrección es actualizar JAVA_HOME al JDK 21 en el sistema o en la configuración de Maven del Proyecto B.', true),
    q8.createChoice('autodownload = true en serenity.conf obliga a Serenity a recompilar las clases con la versión de ChromeDriver descargada, incompatible con Java 11. Desactivar autodownload resuelve el error.', false),
    q8.createChoice('Language Level 11 en IntelliJ genera bytecode para Java 11; al ejecutar mvn verify, Maven sobreescribe ese bytecode con Java 21 porque el pom.xml declara source/target 21. La solución es eliminar la declaración source/target del pom.xml.', false),
    q8.createChoice('El error indica que DarClick hereda de una clase de Serenity compilada en Java 21 y su class file version no es compatible. La solución es descargar serenity-core en versión compatible con Java 11 desde Maven Central.', false)
  ]);
  q8.setPoints(3);

  // Q9 — K2 (1 pt)
  var q9 = form.addMultipleChoiceItem();
  q9.setTitle('PREGUNTA 9 [K2 — 1 pt]\n\nEl curso establece tres estilos de nomenclatura según el tipo de elemento. ¿Qué combinación describe correctamente el estilo para variables de instancia, constantes de clase y nombres de clase?\n\nSeleccionar UNA opción.');
  q9.setChoices([
    q9.createChoice('Variables: camelCase | Constantes: UPPER_SNAKE_CASE | Clases: PascalCase', true),
    q9.createChoice('Variables: camelCase | Constantes: PascalCase | Clases: UPPER_SNAKE_CASE', false),
    q9.createChoice('Variables: snake_case | Constantes: UPPER_SNAKE_CASE | Clases: PascalCase', false),
    q9.createChoice('Variables: PascalCase | Constantes: UPPER_SNAKE_CASE | Clases: camelCase', false)
  ]);
  q9.setPoints(1);

  // Q10 — K3 (2 pts)
  var q10 = form.addMultipleChoiceItem();
  q10.setTitle('PREGUNTA 10 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador escribe el siguiente bucle para interactuar con múltiples elementos:\n\n  String[] ids = {"campo_usuario", "campo_pass", "btn_login"};\n  for (String id : ids) {\n    actor.attemptsTo(DarClick.enElElemento(\n      Target.the(id).located(By.id(id))));\n  }\n\nEl test pasa en entorno local pero falla intermitentemente en CI.\n--- Fin del Contexto ---\n\n¿Cuál es la causa técnica más probable del fallo intermitente y la corrección correcta?\n\nSeleccionar UNA opción.');
  q10.setChoices([
    q10.createChoice('El bucle crea un nuevo Target por iteración sin garantizar que el DOM esté estable entre clics. En CI el entorno es más lento; usar Targets declarados como static final en un PageObject con sincronización entre acciones corrige el problema.', true),
    q10.createChoice('El for-each en Java no es thread-safe; en CI Maven ejecuta en modo paralelo por defecto, lo que causa condición de carrera sobre el array. La solución es usar un Iterator explícito.', false),
    q10.createChoice('By.id() no es compatible con el método located() de Target en Serenity 3.x; en CI el ClassLoader no resuelve correctamente la importación de org.openqa.selenium.By.', false),
    q10.createChoice('DarClick.enElElemento() solo acepta Targets declarados con static final; un Target creado dinámicamente lanza ClassCastException en Serenity durante la ejecución.', false)
  ]);
  q10.setPoints(2);

  // Q11 — K2 (1 pt)
  var q11 = form.addMultipleChoiceItem();
  q11.setTitle('PREGUNTA 11 [K2 — 1 pt]\n\nEl comando "mvn dependency:resolve" se menciona en el curso. ¿Qué operación ejecuta específicamente y cuándo es necesario usarlo?\n\nSeleccionar UNA opción.');
  q11.setChoices([
    q11.createChoice('Descarga todas las dependencias declaradas en pom.xml al repositorio local ~/.m2/repository sin compilar ni ejecutar tests; útil cuando se abre el proyecto por primera vez o cuando el repositorio local está corrupto.', true),
    q11.createChoice('Compila el proyecto y resuelve los conflictos de versiones entre dependencias transitivas, generando un BOM (Bill of Materials) actualizado en target/.', false),
    q11.createChoice('Verifica que todas las dependencias del pom.xml estén disponibles en Maven Central y genera un reporte de vulnerabilidades de seguridad en target/dependency-check/.', false),
    q11.createChoice('Sincroniza el repositorio local con el repositorio remoto de Serenity para obtener la versión más reciente de serenity-core compatible con el JDK configurado.', false)
  ]);
  q11.setPoints(1);

  // Q12 — K4 (3 pts)
  var q12 = form.addMultipleChoiceItem();
  q12.setTitle('PREGUNTA 12 [K4 — 3 pts]\n\n--- Información de Contexto ---\nEl equipo evalúa qué pruebas automatizar en el sprint actual:\n\nA) Validación del flujo de pago completo (8 pasos, ejecutado en cada deploy, criterios estables desde hace 6 meses).\nB) Verificación de que el botón "Pagar" cambia de color a verde al hacer hover según el design system.\nC) Prueba exploratoria de un nuevo módulo de reportes que cambia de UX cada semana.\nD) Validación del login con 15 combinaciones de credenciales inválidas (código de error, mensaje y redirección).\n--- Fin del Contexto ---\n\nAplicando el criterio del curso (repetibilidad, estabilidad, costo manual), ¿qué combinación justifica mejor la automatización?\n\nSeleccionar UNA opción.');
  q12.setChoices([
    q12.createChoice('A y D: el flujo de pago es estable y se repite en cada deploy (alto ROI); las 15 combinaciones son costosas manualmente, estables y data-driven. B requiere percepción visual humana; C cambia semanalmente haciendo el mantenimiento más caro que el beneficio.', true),
    q12.createChoice('A, B y D: solo C queda fuera por ser exploratoria. El hover en B puede automatizarse con Actions de Selenium, lo que lo hace técnicamente viable y justificado.', false),
    q12.createChoice('Solo A: es el único caso con criterios de aceptación verdaderamente estables. B, C y D tienen riesgos de mantenimiento que superan el beneficio.', false),
    q12.createChoice('A, C y D: C debe automatizarse para detectar regresiones visuales aunque cambie de UX; el framework puede adaptarse usando localizadores dinámicos con Target.locatedBy("{0}").', false)
  ]);
  q12.setPoints(3);

  // Q13 — K3 (2 pts)
  var q13 = form.addMultipleChoiceItem();
  q13.setTitle('PREGUNTA 13 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador analiza la siguiente declaración en un PageObject:\n\n  public class LoginPage extends PageObject {\n    public static final Target BOTON_LOGIN =\n      Target.the("botón ingresar")\n        .located(By.xpath("//button[@type=\'submit\']"));\n  }\n\nUn colega propone declarar el Target directamente en cada step definition donde se necesite, argumentando que "es más directo".\n--- Fin del Contexto ---\n\n¿Cuál es la consecuencia técnica concreta de mover la declaración del Target al step definition?\n\nSeleccionar UNA opción.');
  q13.setChoices([
    q13.createChoice('El localizador se duplica en cada step que lo usa; si el XPath cambia, debe actualizarse en todos esos puntos. Además, el nombre del Target en el reporte Serenity pierde consistencia entre steps.', true),
    q13.createChoice('Target declarado dentro de un método de step definition no puede ser static final, lo que impide que Serenity lo registre en el ciclo de vida del WebDriver.', false),
    q13.createChoice('El step definition pertenece a src/test/java y no puede importar By de Selenium; mover el Target allí genera error de compilación por dependencia circular.', false),
    q13.createChoice('Declarar el Target en el step impide usar Scenario Outline porque el Target se crea antes de que los parámetros de la tabla Examples estén disponibles.', false)
  ]);
  q13.setPoints(2);

  // ============================================================
  // CLASE 2 — Arquitectura, BDD, Gherkin, Screenplay (Q14–Q26)
  // ============================================================

  // Q14 — K2 (1 pt)
  var q14 = form.addMultipleChoiceItem();
  q14.setTitle('PREGUNTA 14 [K2 — 1 pt]\n\nBDD, Gherkin y Cucumber son tres conceptos relacionados pero distintos. ¿Cuál de las siguientes combinaciones clasifica correctamente su naturaleza?\n\nSeleccionar UNA opción.');
  q14.setChoices([
    q14.createChoice('BDD: metodología de colaboración | Gherkin: lenguaje estructurado de escenarios | Cucumber: herramienta que lee Gherkin y ejecuta código Java', true),
    q14.createChoice('BDD: herramienta de CI/CD | Gherkin: framework de assertions | Cucumber: metodología ágil de desarrollo orientado a comportamiento', false),
    q14.createChoice('BDD: lenguaje de especificación | Gherkin: plugin de IntelliJ para resaltar .feature | Cucumber: orquestador de runners JUnit 5', false),
    q14.createChoice('BDD: metodología de testing | Gherkin: sintaxis del runner de Serenity | Cucumber: librería de assertions para Screenplay', false)
  ]);
  q14.setPoints(1);

  // Q15 — K3 (2 pts)
  var q15 = form.addMultipleChoiceItem();
  q15.setTitle('PREGUNTA 15 [K3 — 2 pts]\n\n--- Información de Contexto ---\nEl runner de un proyecto tiene la siguiente configuración:\n\n  @RunWith(CucumberWithSerenity.class)\n  @CucumberOptions(\n    features = "src/test/resources/features",\n    plugin = {"pretty", "json:target/cucumber/cucumber.json"},\n    glue = "pasos",\n    tags = "@regresion",\n    snippets = CucumberOptions.SnippetType.CAMELCASE\n  )\n  public class CucumberTestSuite {}\n\nAl ejecutar mvn verify, todos los escenarios fallan con:\n  "Undefined step: el usuario abre la página de login".\n--- Fin del Contexto ---\n\nSin ver los archivos de step definitions, ¿qué causa es la más probable y cuál es la corrección?\n\nSeleccionar UNA opción.');
  q15.setChoices([
    q15.createChoice('El parámetro glue = "pasos" debe coincidir con el nombre del package Java donde están las clases de step definitions. Si el package real es "stepdefinition", Cucumber no encuentra ningún step y los reporta como Undefined. Cambiar glue al nombre correcto del package resuelve el problema.', true),
    q15.createChoice('El plugin "pretty" entra en conflicto con "json:" en Serenity; al generar dos salidas simultáneas, el runner deshabilita la carga de step definitions. Eliminar "pretty" del array resuelve el problema.', false),
    q15.createChoice('CucumberWithSerenity.class no soporta la opción snippets = CAMELCASE; al encontrar esa configuración, ignora los archivos .feature y reporta todos los steps como Undefined.', false),
    q15.createChoice('El tag "@regresion" filtra escenarios pero también bloquea la carga de step definitions no etiquetados. Cambiar tags a "@regresion or @smoke" permite que Cucumber encuentre los steps.', false)
  ]);
  q15.setPoints(2);

  // Q16 — K2 (1 pt)
  var q16 = form.addMultipleChoiceItem();
  q16.setTitle('PREGUNTA 16 [K2 — 1 pt]\n\n¿Qué diferencia técnica precisa existe entre "serenity-cucumber7" y "serenity-screenplay-webdriver" como dependencias en pom.xml?\n\nSeleccionar UNA opción.');
  q16.setChoices([
    q16.createChoice('"serenity-cucumber7" integra Serenity con el runner de Cucumber 7 para procesar archivos .feature y generar reportes; "serenity-screenplay-webdriver" conecta el Patrón Screenplay con Selenium WebDriver, habilitando Actor.whoCan(BrowseTheWeb.with(driver)).', true),
    q16.createChoice('"serenity-cucumber7" es la dependencia del motor de assertions; "serenity-screenplay-webdriver" es el plugin Maven que genera el reporte HTML en target/site/serenity/.', false),
    q16.createChoice('Ambas son alternativas: se usa "serenity-cucumber7" en proyectos BDD y "serenity-screenplay-webdriver" en proyectos sin Cucumber. No pueden coexistir en el mismo pom.xml.', false),
    q16.createChoice('"serenity-screenplay-webdriver" incluye a "serenity-cucumber7" como dependencia transitiva; declarar ambas genera conflicto de versiones en Maven.', false)
  ]);
  q16.setPoints(1);

  // Q17 — K4 (3 pts)
  var q17 = form.addMultipleChoiceItem();
  q17.setTitle('PREGUNTA 17 [K4 — 3 pts]\n\n--- Información de Contexto ---\nSe revisa la arquitectura de carpetas de dos frameworks:\n\nFramework X:\n  src/main/java/stepdefinition/ — pasos Gherkin con lógica Selenium directa\n  src/main/java/tasks/ — clases vacías sin uso\n  src/test/java/runner/ — CucumberTestSuite\n  src/test/resources/features/ — archivos .feature\n\nFramework Y:\n  src/main/java/tasks/ — DarClick, EscribirTexto\n  src/main/java/interactions/ — IniciarSesion, BuscarTransaccion\n  src/main/java/question/ — ElementoEsVisible\n  src/main/java/userinterface/ — LoginPage, BuscadorPage\n  src/test/java/stepdefinition/ — pasos que llaman Tasks y Questions\n  src/test/java/runner/ — CucumberTestSuite\n--- Fin del Contexto ---\n\nAplicando el modelo de capas ISTQB CTAL-TAE v2.0, ¿qué problema arquitectónico crítico presenta el Framework X y cuál es su impacto?\n\nSeleccionar UNA opción.');
  q17.setChoices([
    q17.createChoice('El Framework X mezcla la capa de Guiones de Prueba (stepdefinition) con la Lógica de Negocio (localizadores, interacciones Selenium) en un único lugar. Un cambio en el HTML del SUT obliga a modificar los step definitions, acoplando el lenguaje de negocio con la implementación técnica.', true),
    q17.createChoice('El Framework X tiene stepdefinition en src/main/java en lugar de src/test/java, lo que impide que Maven empaquete las clases de prueba correctamente y lanza ClassNotFoundException al ejecutar mvn verify.', false),
    q17.createChoice('El Framework X no declara las clases en tasks/ como implementaciones de la interfaz Task de Screenplay, lo que impide a Serenity capturar los pasos en el reporte HTML y genera reportes vacíos.', false),
    q17.createChoice('El Framework X viola el principio DRY porque stepdefinition contiene la lógica Selenium que también podría estar en tasks/; el impacto es exclusivamente de duplicación de código, no de acoplamiento arquitectónico.', false)
  ]);
  q17.setPoints(3);

  // Q18 — K2 (1 pt)
  var q18 = form.addMultipleChoiceItem();
  q18.setTitle('PREGUNTA 18 [K2 — 1 pt]\n\nEn el Patrón Screenplay, ¿cuál es la diferencia de responsabilidad entre una "Task" y una "Interaction" según la terminología del curso?\n\nSeleccionar UNA opción.');
  q18.setChoices([
    q18.createChoice('Task = acción atómica general sobre el SUT (dar clic, escribir texto) aplicable a cualquier Target; Interaction = acción de negocio reutilizable que orquesta varias Tasks con Targets específicos del SUT (buscar una transacción, iniciar sesión).', true),
    q18.createChoice('Task = acción ejecutada por el Step Definition; Interaction = acción ejecutada por la Question. Ambas implementan la interfaz Performable pero en capas distintas del framework.', false),
    q18.createChoice('Task = acción que genera capturas de pantalla automáticas en Serenity; Interaction = acción silenciosa que no aparece en el reporte HTML.', false),
    q18.createChoice('Task e Interaction son sinónimos en Serenity BDD; la distinción es solo de nomenclatura del proyecto sin impacto técnico en la ejecución.', false)
  ]);
  q18.setPoints(1);

  // Q19 — K3 (2 pts)
  var q19 = form.addMultipleChoiceItem();
  q19.setTitle('PREGUNTA 19 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn archivo .feature tiene el siguiente escenario:\n\n  @smoke\n  Scenario Outline: Buscar transacción por código\n    Given Carlos ha iniciado sesión en el sistema\n    When Carlos busca la transacción "<transaccion>"\n    Then Carlos ve el resultado "<resultado>" en la lista\n    Examples:\n      | transaccion | resultado |\n      | TRX-001     | Aprobada  |\n      | TRX-002     | Pendiente |\n      | TRX-003     | Rechazada |\n\nEl step correspondiente al Then es:\n  @Then("Carlos ve el resultado {string} en la lista")\n  public void veResultado(String resultado) { ... }\n--- Fin del Contexto ---\n\n¿Cuántos tests individuales generará este escenario al ejecutar mvn verify?\n\nSeleccionar UNA opción.');
  q19.setChoices([
    q19.createChoice('3 tests, uno por cada fila de la tabla Examples. Cada fila se ejecuta como un Scenario independiente y cuenta como 1 en "Tests run: 3".', true),
    q19.createChoice('1 test: Scenario Outline es un solo escenario con datos iterados; Maven reporta "Tests run: 1" independientemente del número de filas en Examples.', false),
    q19.createChoice('6 tests: cada combinación de parámetros (transaccion × resultado) genera un test. Con 3 filas y 2 columnas, el producto es 6 tests independientes.', false),
    q19.createChoice('2 tests: el tag @smoke reduce la ejecución a los dos primeros registros de Examples; TRX-003 se omite por defecto salvo que se ejecute sin filtro de tag.', false)
  ]);
  q19.setPoints(2);

  // Q20 — K2 (1 pt)
  var q20 = form.addMultipleChoiceItem();
  q20.setTitle('PREGUNTA 20 [K2 — 1 pt]\n\nEn Gherkin, ¿cuál es la diferencia funcional entre el keyword "Background" y un "Given" repetido al inicio de cada Scenario?\n\nSeleccionar UNA opción.');
  q20.setChoices([
    q20.createChoice('"Background" contiene pasos que se ejecutan automáticamente antes de cada Scenario del mismo Feature sin necesidad de declararlos en cada uno; un "Given" repetido debe declararse manualmente en cada Scenario y cuenta como paso separado en el reporte.', true),
    q20.createChoice('"Background" ejecuta los pasos una sola vez antes del primer Scenario y los cachea; los Scenarios subsiguientes reutilizan el estado sin volver a ejecutar los pasos.', false),
    q20.createChoice('"Background" solo aplica a los Scenarios que tienen el mismo tag que él; "Given" aplica a todos los Scenarios independientemente de sus tags.', false),
    q20.createChoice('Ambos son equivalentes; la diferencia es solo de legibilidad. Cucumber genera el mismo bytecode para ambos durante la compilación de step definitions.', false)
  ]);
  q20.setPoints(1);

  // Q21 — K4 (3 pts)
  var q21 = form.addMultipleChoiceItem();
  q21.setTitle('PREGUNTA 21 [K4 — 3 pts]\n\n--- Información de Contexto ---\nSe analiza el siguiente Step Definition:\n\n  @When("el usuario busca la transacción {string}")\n  public void buscarTransaccion(String transaccion) {\n    WebDriver driver = WebDriverManager.edgeBrowser().create();\n    driver.findElement(By.xpath("//input[@id=\'search\']"))\n          .sendKeys(transaccion);\n    driver.findElement(By.id("btnSearch")).click();\n    theActorInTheSpotLight.should(\n      seeThat(ElementoEsVisible.enElPage(BuscadorPage.RESULTADO, 3, 500)));\n  }\n--- Fin del Contexto ---\n\nIdentifique TODOS los problemas arquitectónicos presentes según el modelo de capas ISTQB CTAL-TAE v2.0 y el estándar del curso.\n\nSeleccionar UNA opción.');
  q21.setChoices([
    q21.createChoice('(1) El Step Definition usa driver.findElement() directamente, violando la separación entre Guiones de Prueba y Lógica de Negocio. (2) Crea una instancia de WebDriver dentro del step, evitando el ciclo de vida gestionado por hooks/. (3) Mezcla interacción con el SUT (@When) y verificación (@Then) en el mismo paso.', true),
    q21.createChoice('El único problema es el uso de WebDriverManager.edgeBrowser() porque el curso usa ChromeDriver manual; reemplazar por el driver de serenity.conf resuelve todos los problemas arquitectónicos.', false),
    q21.createChoice('El problema principal es que theActorInTheSpotLight.should() no puede llamarse en un @When; solo es válido en métodos anotados con @Then según el contrato del Patrón Screenplay en Serenity.', false),
    q21.createChoice('El Step mezcla lenguaje de negocio con implementación técnica, pero dado que también llama a ElementoEsVisible (Question), técnicamente cumple el modelo de capas porque usa al menos una abstracción de Lógica de Negocio.', false)
  ]);
  q21.setPoints(3);

  // Q22 — K2 (1 pt)
  var q22 = form.addMultipleChoiceItem();
  q22.setTitle('PREGUNTA 22 [K2 — 1 pt]\n\nLa interfaz Question<T> en Serenity Screenplay define un contrato. ¿Qué método es obligatorio implementar y qué representa su parámetro?\n\nSeleccionar UNA opción.');
  q22.setChoices([
    q22.createChoice('"answeredBy(Actor actor)" — el parámetro Actor es el sujeto que interactúa con el WebDriver para responder la pregunta; el método retorna el valor de tipo T que se usa en la aserción del step.', true),
    q22.createChoice('"performAs(Actor actor)" — idéntico al de la interfaz Task; Question extiende Task en Serenity por lo que comparten el mismo contrato de ejecución.', false),
    q22.createChoice('"resolveFor(Actor actor)" — el Actor resuelve el Target asociado a la Question y retorna un WebElementFacade que se evalúa en la aserción.', false),
    q22.createChoice('"attemptsTo(Performable... tasks)" — la Question delega en el Actor la ejecución de las Tasks necesarias para obtener el valor de verificación.', false)
  ]);
  q22.setPoints(1);

  // Q23 — K3 (2 pts)
  var q23 = form.addMultipleChoiceItem();
  q23.setTitle('PREGUNTA 23 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUna clase Question tiene la siguiente implementación:\n\n  @Override\n  public Boolean answeredBy(Actor actor) {\n    int contador = 0;\n    while (contador < reintentosMax) {\n      try {\n        if (target.resolveFor(actor).isDisplayed()) {\n          return true;\n        }\n      } catch (Exception e) {\n        // captura y reintenta\n      }\n      contador++;\n      TimeUnit.SECONDS.sleep(tiempoEspera);\n    }\n    return false;\n  }\n--- Fin del Contexto ---\n\n¿Por qué el bloque catch captura Exception genérica en lugar de NoSuchElementException específica, y cuál es la implicación de este diseño?\n\nSeleccionar UNA opción.');
  q23.setChoices([
    q23.createChoice('resolveFor(actor) puede lanzar múltiples excepciones según el estado de la UI (NoSuchElementException, StaleElementReferenceException, ElementNotInteractableException). Capturar Exception genérica hace la Question robusta frente a cualquier condición de DOM inestable, aunque oculta información de diagnóstico si el error es sistemático (localizador incorrecto).', true),
    q23.createChoice('La captura de Exception genérica es un error; Serenity requiere que las Questions capturen únicamente AssertionError para que los fallos se reporten correctamente en el HTML.', false),
    q23.createChoice('En Java 17+, capturar NoSuchElementException específicamente lanza un warning de compilación porque es una RuntimeException no marcada; por eso se usa Exception genérica como buena práctica.', false),
    q23.createChoice('TimeUnit.SECONDS.sleep() lanza InterruptedException comprobada; el catch(Exception) es necesario para capturarla junto con las de Selenium en un único bloque sin declarar throws.', false)
  ]);
  q23.setPoints(2);

  // Q24 — K2 (1 pt)
  var q24 = form.addMultipleChoiceItem();
  q24.setTitle('PREGUNTA 24 [K2 — 1 pt]\n\nEl método factory estático es el estándar de instanciación en el proyecto (ej: ElementoEsVisible.enElPage(...)). ¿Qué ventaja específica ofrece sobre llamar al constructor directamente con "new"?\n\nSeleccionar UNA opción.');
  q24.setChoices([
    q24.createChoice('Permite que el nombre del método exprese la intención en lenguaje de negocio (enElPage, conCodigo, enElElemento), haciendo los steps legibles como frases, mientras oculta el detalle de construcción del objeto.', true),
    q24.createChoice('El método factory estático evita que la JVM cree múltiples instancias del mismo objeto, implementando implícitamente el patrón Singleton para cada clase del framework.', false),
    q24.createChoice('Usar "new" directamente en un step definition genera un error en Serenity porque el framework intercepta los constructores para inyectar el WebDriver; el factory estático evita esa interceptación.', false),
    q24.createChoice('El factory estático permite al compilador verificar en tiempo de compilación que los parámetros de tipo genérico (T extends Actor) son correctos, lo que "new" con raw types no garantiza.', false)
  ]);
  q24.setPoints(1);

  // Q25 — K3 (2 pts)
  var q25 = form.addMultipleChoiceItem();
  q25.setTitle('PREGUNTA 25 [K3 — 2 pts]\n\n--- Información de Contexto ---\nEl reporte Serenity de una ejecución muestra:\n\n  Tests run: 4, Failures: 0, Errors: 0, Skipped: 0\n  BUILD SUCCESS\n  [Serenity] Report generated: target/site/serenity/index.html\n\nSin embargo, al abrir el reporte HTML, todos los pasos aparecen vacíos (sin capturas, sin texto de paso). Al revisar el runner, se encuentra que usa @RunWith(JUnitPlatform.class) en lugar de @RunWith(CucumberWithSerenity.class).\n--- Fin del Contexto ---\n\n¿Por qué los tests pasan (Failures: 0) pero el reporte está vacío?\n\nSeleccionar UNA opción.');
  q25.setChoices([
    q25.createChoice('JUnitPlatform.class ejecuta los tests correctamente desde Cucumber pero no activa el ciclo de vida de Serenity (el listener que captura pasos y screenshots). Al no usar CucumberWithSerenity.class, Serenity genera un reporte vacío aunque los asserts pasen.', true),
    q25.createChoice('Los tests pasan porque los steps están marcados como @Pending en Serenity; los pasos pendientes no ejecutan assertions y por eso no hay fallos. El reporte vacío confirma que ningún step se ejecutó realmente.', false),
    q25.createChoice('JUnitPlatform.class genera los resultados en target/surefire-reports/ en lugar de target/site/serenity/; el reporte HTML aparece vacío porque Serenity lee el directorio equivocado.', false),
    q25.createChoice('El reporte está vacío porque take.screenshots está configurado como FOR_FAILURES en serenity.conf; al no haber fallos, no se captura ningún paso. Cambiar a AFTER_EACH_STEP mostraría el contenido.', false)
  ]);
  q25.setPoints(2);

  // Q26 — K4 (3 pts)
  var q26 = form.addMultipleChoiceItem();
  q26.setTitle('PREGUNTA 26 [K4 — 3 pts]\n\n--- Información de Contexto ---\nUn equipo discute dónde colocar la clase "HooksConfiguration" que inicializa el Actor y gestiona el ciclo de vida del WebDriver. Se proponen dos ubicaciones:\n\nOpción R: src/main/java/hooks/ — junto con tasks, interactions y question.\nOpción S: src/test/java/stepdefinition/ — junto con los step definitions.\n\nAmbas opciones son técnicamente válidas para Cucumber (la anotación @Before/@After funciona en cualquier clase accesible en el glue path).\n--- Fin del Contexto ---\n\nAplicando el modelo de capas ISTQB CTAL-TAE v2.0 y el criterio del curso, ¿qué ubicación es correcta y por qué?\n\nSeleccionar UNA opción.');
  q26.setChoices([
    q26.createChoice('Opción R (src/main/java/hooks/) es correcta: hooks pertenece a la capa de Librerías Base porque gestiona la infraestructura del framework (inicialización del Actor, WebDriver) sin conocer el SUT ni los escenarios específicos. Colocarlo en stepdefinition/ mezclaría infraestructura con Guiones de Prueba.', true),
    q26.createChoice('Opción S (src/test/java/stepdefinition/) es correcta: @Before/@After son anotaciones de prueba que solo deben existir en la capa de test. Maven no empaqueta src/test/java en producción, protegiendo la infraestructura del framework.', false),
    q26.createChoice('Ambas opciones son equivalentes desde la perspectiva ISTQB porque hooks/ no aparece explícitamente en el modelo de capas TAE v2.0; la ubicación es decisión de equipo sin impacto arquitectónico real.', false),
    q26.createChoice('La Opción R es incorrecta porque src/main/java/ es la capa de producción del framework; poner código de prueba (@Before/@After) allí viola el principio de que el código de test no debe estar en el empaquetado de producción.', false)
  ]);
  q26.setPoints(3);

  // ============================================================
  // CLASE 3 — DOM, Localizadores, Target, Waits (Q27–Q38)
  // ============================================================

  // Q27 — K2 (1 pt)
  var q27 = form.addMultipleChoiceItem();
  q27.setTitle('PREGUNTA 27 [K2 — 1 pt]\n\nSegún el orden de prioridad de localizadores del curso, ¿por qué "By.id()" tiene mayor prioridad que "By.cssSelector()" o "By.xpath()"?\n\nSeleccionar UNA opción.');
  q27.setChoices([
    q27.createChoice('El motor CSS del navegador optimiza internamente las búsquedas por ID porque son únicas en el documento; esto hace que By.id() sea el localizador más rápido y robusto cuando el elemento tiene un id estable.', true),
    q27.createChoice('By.id() tiene mayor prioridad porque Selenium WebDriver 4 eliminó el soporte para XPath absoluto; id es el único localizador que funciona en todos los navegadores modernos sin restricción.', false),
    q27.createChoice('By.id() es prioritario porque Serenity BDD genera automáticamente aserciones de unicidad para localizadores por ID, evitando que dos elementos compartan el mismo localizador en el reporte.', false),
    q27.createChoice('By.id() tiene mayor prioridad porque Target.the().located(By.id()) no requiere extends PageObject; los otros localizadores sí requieren herencia de PageObject para funcionar correctamente.', false)
  ]);
  q27.setPoints(1);

  // Q28 — K3 (2 pts)
  var q28 = form.addMultipleChoiceItem();
  q28.setTitle('PREGUNTA 28 [K3 — 2 pts]\n\n--- Información de Contexto ---\nSe tiene el siguiente HTML de una tabla dinámica:\n\n  <table id="transacciones">\n    <tr><td>TRX-001</td><td>Aprobada</td><td><button>Ver</button></td></tr>\n    <tr><td>TRX-002</td><td>Pendiente</td><td><button>Ver</button></td></tr>\n  </table>\n\nSe necesita hacer clic en el botón "Ver" de la fila donde aparece "TRX-002".\n--- Fin del Contexto ---\n\n¿Cuál de los siguientes XPath identifica correctamente ese botón sin ambigüedad?\n\nSeleccionar UNA opción.');
  q28.setChoices([
    q28.createChoice('//td[text()=\'TRX-002\']/following-sibling::td[last()]//button — usa el nodo ancla (texto TRX-002) y navega al hermano siguiente que contiene el botón.', true),
    q28.createChoice('//table[@id=\'transacciones\']//button[2] — selecciona el segundo botón dentro de la tabla, que corresponde a la fila TRX-002 por posición ordinal.', false),
    q28.createChoice('//tr[contains(.,\'TRX-002\')]//button — aunque puede funcionar, contains(.,texto) sobre un <tr> evalúa el texto concatenado de todas sus celdas; si "TRX-002" apareciera en otra celda de otra fila, seleccionaría el elemento incorrecto.', false),
    q28.createChoice('//td[@class=\'codigo\' and text()=\'TRX-002\']/parent::tr//button — requiere que el <td> tenga el atributo class="codigo", que no está presente en el HTML dado; el localizador no encontraría ningún elemento.', false)
  ]);
  q28.setPoints(2);

  // Q29 — K2 (1 pt)
  var q29 = form.addMultipleChoiceItem();
  q29.setTitle('PREGUNTA 29 [K2 — 1 pt]\n\nEn XPath, ¿cuál es la diferencia semántica entre los ejes "parent::" y "ancestor::"?\n\nSeleccionar UNA opción.');
  q29.setChoices([
    q29.createChoice('"parent::" navega exactamente un nivel hacia arriba (el nodo padre directo); "ancestor::" navega hacia cualquier nodo antepasado en la jerarquía del DOM, sin importar cuántos niveles existan.', true),
    q29.createChoice('"parent::" selecciona el nodo padre y todos sus hijos hermanos; "ancestor::" selecciona solo los nodos que tienen el mismo atributo que el nodo actual.', false),
    q29.createChoice('"parent::" y "ancestor::" son equivalentes en DOM plano; la diferencia solo aparece con más de 3 niveles de anidación.', false),
    q29.createChoice('"ancestor::" es un alias de "ancestor-or-self::"; ambos incluyen el nodo actual en el conjunto de resultados, a diferencia de "parent::" que lo excluye.', false)
  ]);
  q29.setPoints(1);

  // Q30 — K4 (3 pts)
  var q30 = form.addMultipleChoiceItem();
  q30.setTitle('PREGUNTA 30 [K4 — 3 pts]\n\n--- Información de Contexto ---\nUn automatizador necesita localizar un botón en el siguiente HTML generado dinámicamente:\n\n  <div class="card-actions">\n    <span data-icon="edit" class="action-icon editing active"></span>\n    <span data-icon="delete" class="action-icon deleting"></span>\n  </div>\n\nEl botón de editar es el <span> con data-icon="edit". Al usar:\n\n  Target.the("botón editar").located(By.className("editing"))\n\nel test falla con: "InvalidSelectorException: Compound class names not permitted".\n--- Fin del Contexto ---\n\n¿Cuál es la causa del fallo y cuál es el localizador correcto?\n\nSeleccionar UNA opción.');
  q30.setChoices([
    q30.createChoice('By.className() solo acepta una clase simple; el elemento tiene múltiples clases ("action-icon editing active"). El localizador correcto es By.cssSelector(".action-icon.editing.active") o By.xpath("//span[@data-icon=\'edit\']") usando el atributo único data-icon.', true),
    q30.createChoice('El fallo se debe a que "editing" contiene el sufijo "ing" que Selenium interpreta como una pseudo-clase CSS dinámica. Usar By.cssSelector("[class*=\'editing\']") resuelve el problema sin modificar By.className.', false),
    q30.createChoice('By.className() no funciona con elementos <span>; solo está soportado para elementos de formulario (<input>, <button>, <select>). El localizador correcto es By.tagName("span") con índice de posición.', false),
    q30.createChoice('El elemento tiene la clase "active" que es dinámica; Selenium no puede localizar elementos cuya clase cambia en runtime. La solución es usar By.linkText("edit").', false)
  ]);
  q30.setPoints(3);

  // Q31 — K2 (1 pt)
  var q31 = form.addMultipleChoiceItem();
  q31.setTitle('PREGUNTA 31 [K2 — 1 pt]\n\n¿Qué diferencia funcional precisa existe entre "isPresent()" e "isVisible()" en WebElementFacade de Serenity?\n\nSeleccionar UNA opción.');
  q31.setChoices([
    q31.createChoice('"isPresent()" retorna true si el elemento existe en el DOM aunque tenga display:none o visibility:hidden; "isVisible()" retorna true solo si el elemento existe Y es perceptible visualmente por el usuario.', true),
    q31.createChoice('"isPresent()" verifica la existencia en el DOM usando JavaScript; "isVisible()" usa el protocolo W3C WebDriver nativo. En apps SPA ambos devuelven el mismo resultado porque el DOM siempre refleja el estado visual.', false),
    q31.createChoice('"isPresent()" retorna true solo para elementos dentro del viewport visible; "isVisible()" verifica presencia en todo el DOM incluyendo elementos fuera de pantalla.', false),
    q31.createChoice('Ambos son equivalentes en Serenity BDD porque resolveFor(actor) aplica el timeout de serenity.timeout antes de evaluar cualquier condición.', false)
  ]);
  q31.setPoints(1);

  // Q32 — K3 (2 pts)
  var q32 = form.addMultipleChoiceItem();
  q32.setTitle('PREGUNTA 32 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn framework tiene configurado en serenity.conf:\n\n  serenity.timeout = 8000\n  webdriver.timeouts.implicitlywait = 5000\n\nDurante la ejecución, los tests con elementos de carga lenta demoran 25 segundos en completarse, siendo que el SUT debería responder en menos de 10s. El equipo sospecha de un conflicto de waits.\n--- Fin del Contexto ---\n\n¿Cuál es la causa técnica del comportamiento observado y la corrección?\n\nSeleccionar UNA opción.');
  q32.setChoices([
    q32.createChoice('La combinación de implicitlywait (5s) con serenity.timeout (8s) genera superposición: Selenium espera 5s implícitos antes de lanzar excepción, luego Serenity reintenta hasta 8s. El tiempo real puede ser multiplicativo en casos de elementos ausentes. La corrección es establecer webdriver.timeouts.implicitlywait = 0 y dejar solo serenity.timeout activo.', true),
    q32.createChoice('serenity.timeout = 8000 está en milisegundos (8s) pero webdriver.timeouts.implicitlywait = 5000 está en segundos (5000s). El valor de 5000 segundos causa los retrasos. Cambiar a implicitlywait = 5 resuelve el problema.', false),
    q32.createChoice('El problema es que serenity.timeout aplica solo a los métodos @Before y @After de hooks; para los steps se usa exclusivamente implicitlywait. Al tener ambos activos, los steps esperan el doble del tiempo configurado.', false),
    q32.createChoice('En Serenity BDD, serenity.timeout y implicitlywait son mutuamente excluyentes; tener ambos presentes hace que Serenity use el mayor de los dos valores para todos los elementos, resultando en 8s de espera mínima.', false)
  ]);
  q32.setPoints(2);

  // Q33 — K2 (1 pt)
  var q33 = form.addMultipleChoiceItem();
  q33.setTitle('PREGUNTA 33 [K2 — 1 pt]\n\n¿Por qué el curso recomienda evitar XPath absoluto (ej: /html/body/div[2]/form/input[1]) en los localizadores del framework?\n\nSeleccionar UNA opción.');
  q33.setChoices([
    q33.createChoice('El XPath absoluto depende de la posición exacta en el árbol DOM; cualquier cambio estructural en el HTML (agregar un div, cambiar el orden de elementos) rompe el localizador aunque el elemento target siga existiendo.', true),
    q33.createChoice('XPath absoluto no es soportado por By.xpath() en Selenium 4; el driver lanza InvalidSelectorException al encontrar una expresión que comience con /html.', false),
    q33.createChoice('El XPath absoluto es más lento que el relativo porque el motor XPath evalúa todos los nodos del árbol desde la raíz, pero sigue siendo técnicamente válido y mantenible en proyectos estables.', false),
    q33.createChoice('Target.the().located(By.xpath()) solo acepta XPath relativo que comience con //; el prefijo /html/ es ignorado silenciosamente por Serenity, lo que genera que el localizador no encuentre ningún elemento.', false)
  ]);
  q33.setPoints(1);

  // Q34 — K4 (3 pts)
  var q34 = form.addMultipleChoiceItem();
  q34.setTitle('PREGUNTA 34 [K4 — 3 pts]\n\n--- Información de Contexto ---\nSe tiene el siguiente PageObject:\n\n  public class FormularioPago extends PageObject {\n    public static final Target MONTO =\n      Target.the("campo monto").located(By.id("amount"));\n    public static final Target FILA_TRANSACCION =\n      Target.the("{0}").locatedBy("//td[text()=\'{0}\']");\n  }\n\nY el siguiente uso en una Interaction:\n\n  actor.attemptsTo(\n    DarClick.enElElemento(FormularioPago.FILA_TRANSACCION.of("TRX-007"))\n  );\n--- Fin del Contexto ---\n\n¿Qué ventaja específica tiene FILA_TRANSACCION sobre un Target declarado con .located(By.xpath("//td[text()=\'TRX-007\']"))?\n\nSeleccionar UNA opción.');
  q34.setChoices([
    q34.createChoice('.locatedBy("{0}") con .of(valor) permite parametrizar el Target en runtime; el mismo objeto Target puede localizar distintas filas (TRX-007, TRX-008...) sin crear un nuevo Target por cada valor. Además, "{0}" en el nombre se reemplaza por el valor real en el reporte Serenity, haciendo el log legible.', true),
    q34.createChoice('.locatedBy() es más eficiente que .located() porque Serenity cachea la expresión XPath compilada y la reutiliza entre llamadas; .located(By.xpath()) recompila el XPath en cada invocación.', false),
    q34.createChoice('La diferencia es solo de legibilidad; técnicamente .locatedBy("{0}").of("TRX-007") y .located(By.xpath("//td[text()=\'TRX-007\']")) generan exactamente el mismo selector para el WebDriver.', false),
    q34.createChoice('.locatedBy() permite usar expresiones XPath con espacios de nombres XML, lo que .located(By.xpath()) no soporta; esto es necesario para aplicaciones que generan HTML5 con atributos data-* personalizados.', false)
  ]);
  q34.setPoints(3);

  // Q35 — K3 (2 pts)
  var q35 = form.addMultipleChoiceItem();
  q35.setTitle('PREGUNTA 35 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador necesita localizar el input de email en el siguiente HTML donde ningún campo tiene id:\n\n  <div class="form-group">\n    <label for="user-email">Correo electrónico</label>\n    <input type="email" name="userEmail" autocomplete="email" />\n  </div>\n\nEl equipo propone cuatro localizadores:\n  A) By.name("userEmail")\n  B) By.xpath("//label[text()=\'Correo electrónico\']/following-sibling::input")\n  C) By.cssSelector("input[type=\'email\']")\n  D) By.xpath("//label[@for=\'user-email\']/parent::div//input")\n--- Fin del Contexto ---\n\n¿Qué localizador ofrece mayor robustez ante cambios futuros del formulario y por qué?\n\nSeleccionar UNA opción.');
  q35.setChoices([
    q35.createChoice('A (By.name("userEmail")) es el más robusto: el atributo name es estable (parte del contrato del formulario para el backend), no depende de texto visible (que puede cambiar con i18n), ni de la estructura DOM (que puede cambiar en refactoring de estilos).', true),
    q35.createChoice('D es el más robusto porque usa el atributo "for" del label, que es semánticamente correcto según HTML y no depende del texto visible ni de la posición ordinal del elemento.', false),
    q35.createChoice('B es el más robusto porque el texto "Correo electrónico" es el identificador más visible para el negocio y sirve como documentación viva del localizador en el reporte Serenity.', false),
    q35.createChoice('C es el más robusto porque type="email" es un atributo HTML5 estándar que no puede cambiar sin romper la funcionalidad del formulario; es más estable que el atributo name.', false)
  ]);
  q35.setPoints(2);

  // Q36 — K2 (1 pt)
  var q36 = form.addMultipleChoiceItem();
  q36.setTitle('PREGUNTA 36 [K2 — 1 pt]\n\nEn Serenity Screenplay, "Ensure.that(target).isDisplayed()" y "actor.should(seeThat(ElementoEsVisible.enElPage(target, 3, 500)))" son dos formas de verificar visibilidad. ¿Cuál es la diferencia técnica clave?\n\nSeleccionar UNA opción.');
  q36.setChoices([
    q36.createChoice('"Ensure.that()" es una aserción inmediata que usa el timeout global de serenity.timeout; "seeThat(ElementoEsVisible...)" permite configurar reintentos y tiempo de espera específicos por elemento, dando control granular para elementos con latencia variable.', true),
    q36.createChoice('Ambas son equivalentes; "Ensure.that()" es el alias oficial de Serenity para "seeThat()" y ambas generan el mismo bytecode en tiempo de compilación.', false),
    q36.createChoice('"Ensure.that()" solo funciona en pasos @Then; "seeThat()" puede usarse en cualquier paso porque no genera una aserción JUnit sino solo una consulta al DOM.', false),
    q36.createChoice('"seeThat()" lanza AssertionError si la Question retorna false; "Ensure.that()" lanza una excepción de tipo ElementNotFound de Serenity, que el runner reporta como error en lugar de fallo.', false)
  ]);
  q36.setPoints(1);

  // Q37 — K3 (2 pts)
  var q37 = form.addMultipleChoiceItem();
  q37.setTitle('PREGUNTA 37 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador declara el siguiente Target para un botón cuya clase CSS cambia dinámicamente entre "btn-active" y "btn-inactive" según el estado del formulario:\n\n  public static final Target BTN_GUARDAR =\n    Target.the("botón guardar")\n      .located(By.cssSelector(".btn-active"));\n\nEl test funciona cuando el formulario fue completado (botón activo), pero falla con NoSuchElementException cuando se ejecuta justo después de cargar la página (botón inactivo).\n--- Fin del Contexto ---\n\n¿Qué modificación al Target resuelve la localización independientemente del estado del botón?\n\nSeleccionar UNA opción.');
  q37.setChoices([
    q37.createChoice('Cambiar el localizador a un atributo estable que no dependa del estado: By.id() si existe, o By.cssSelector("[data-action=\'save\']") o By.xpath que use un prefijo de clase estable. La clase dinámica no debe ser el ancla del localizador.', true),
    q37.createChoice('Agregar .waitingForNoMoreThan(Duration.ofSeconds(10)) al Target; Serenity reintentará la localización durante 10 segundos hasta que la clase "btn-active" aparezca.', false),
    q37.createChoice('Declarar dos Targets alternativos (BTN_GUARDAR_ACTIVO y BTN_GUARDAR_INACTIVO) y usar un if en la Task para decidir cuál usar según el estado del formulario.', false),
    q37.createChoice('El problema es que cssSelector no soporta clases dinámicas; cambiar a By.xpath("//*[@type=\'button\']") localiza el botón por tipo de elemento, que es estático independientemente del estado CSS.', false)
  ]);
  q37.setPoints(2);

  // Q38 — K4 (3 pts)
  var q38 = form.addMultipleChoiceItem();
  q38.setTitle('PREGUNTA 38 [K4 — 3 pts]\n\n--- Información de Contexto ---\nSe inspecciona con DevTools el siguiente componente de navegación:\n\n  <nav id="menu-principal">\n    <a href="/dashboard">\n      <span class="icon icon-home"></span>\n      <span class="label">Inicio</span>\n    </a>\n    <a href="/reportes">\n      <span class="icon icon-report"></span>\n      <span class="label">Reportes</span>\n    </a>\n  </nav>\n\nSe necesita un Target para el enlace "Reportes". El equipo propone:\n  A) By.linkText("Reportes") — busca <a> por texto exacto.\n  B) By.xpath("//span[text()=\'Reportes\']/parent::a") — ancla en el span del label.\n  C) By.xpath("//a[@href=\'/reportes\']") — ancla en el atributo href.\n  D) By.cssSelector("nav#menu-principal a:nth-child(2)") — por posición ordinal.\n--- Fin del Contexto ---\n\nEvalúe los cuatro localizadores y seleccione el que ofrece el mejor balance entre robustez y mantenibilidad.\n\nSeleccionar UNA opción.');
  q38.setChoices([
    q38.createChoice('C (By.xpath("//a[@href=\'/reportes\']")): el atributo href es parte del contrato de navegación de la aplicación; si cambia, la funcionalidad de la página también cambia. Es independiente del texto visible (puede cambiar con i18n) y de la posición ordinal (puede cambiar con reorganización del menú).', true),
    q38.createChoice('A (By.linkText("Reportes")): es el localizador semánticamente más correcto para un enlace porque usa el texto visible. Si el texto cambia, la prueba falla correctamente reflejando un cambio real en la UI.', false),
    q38.createChoice('B (By.xpath("//span[text()=\'Reportes\']/parent::a")): el span con el texto del label es el elemento más estable porque los frameworks de accesibilidad requieren que el texto de los labels no cambie.', false),
    q38.createChoice('D (By.cssSelector("nav#menu-principal a:nth-child(2)")): anclar en el id del nav (único y estable) y usar nth-child garantiza que el localizador no depende de texto ni de href.', false)
  ]);
  q38.setPoints(3);

  // ============================================================
  // CLASE 4 — Capas ISTQB, Tasks, Interactions, Question (Q39–Q50)
  // ============================================================

  // Q39 — K2 (1 pt)
  var q39 = form.addMultipleChoiceItem();
  q39.setTitle('PREGUNTA 39 [K2 — 1 pt]\n\nSegún el modelo de capas ISTQB CTAL-TAE v2.0, ¿cuál es el criterio que determina si un artefacto pertenece a la capa de "Lógica de Negocio" y no a "Librerías Base"?\n\nSeleccionar UNA opción.');
  q39.setChoices([
    q39.createChoice('Si el código cambiaría al cambiar el Sistema Bajo Prueba (SUT), pertenece a Lógica de Negocio; si permanecería igual para cualquier SUT, pertenece a Librerías Base.', true),
    q39.createChoice('Si el artefacto usa la anotación @Step de Serenity, pertenece a Lógica de Negocio; si no usa esa anotación, pertenece a Librerías Base independientemente de su contenido.', false),
    q39.createChoice('Si el artefacto está en src/main/java/, pertenece a Lógica de Negocio; si está en src/test/java/, pertenece a Guiones de Prueba o Librerías Base.', false),
    q39.createChoice('Si el artefacto interactúa con el WebDriver directamente, pertenece a Librerías Base; si solo llama a métodos de otras capas, pertenece a Lógica de Negocio.', false)
  ]);
  q39.setPoints(1);

  // Q40 — K3 (2 pts)
  var q40 = form.addMultipleChoiceItem();
  q40.setTitle('PREGUNTA 40 [K3 — 2 pts]\n\n--- Información de Contexto ---\nSe analiza la siguiente clase:\n\n  public class IniciarSesion implements Task {\n    private final String usuario;\n    private final String contrasena;\n    public static IniciarSesion conCredenciales(String u, String p) {\n      return new IniciarSesion(u, p);\n    }\n    @Override\n    public <T extends Actor> void performAs(T actor) {\n      actor.attemptsTo(\n        DarClick.enElElemento(LoginPage.CAMPO_USUARIO),\n        Enter.theValue(usuario).into(LoginPage.CAMPO_USUARIO),\n        DarClick.enElElemento(LoginPage.CAMPO_PASS),\n        Enter.theValue(contrasena).into(LoginPage.CAMPO_PASS),\n        DarClick.enElElemento(LoginPage.BOTON_LOGIN));\n    }\n  }\n--- Fin del Contexto ---\n\nSegún la terminología del curso, ¿IniciarSesion es una Task o una Interaction, y qué evidencia lo confirma?\n\nSeleccionar UNA opción.');
  q40.setChoices([
    q40.createChoice('Es una Interaction: orquesta múltiples Tasks (DarClick, Enter) con Targets específicos del SUT (LoginPage.CAMPO_USUARIO, CAMPO_PASS, BOTON_LOGIN). Su performAs() contiene lógica de negocio específica del formulario de login, no una acción atómica genérica.', true),
    q40.createChoice('Es una Task: implementa la interfaz Task de Screenplay y tiene el método performAs() con @Override. El nombre "IniciarSesion" describe la acción del usuario, característica definitoria de una Task.', false),
    q40.createChoice('No puede determinarse sin ver LoginPage: si LoginPage.CAMPO_USUARIO usa By.id(), IniciarSesion es una Task; si usa By.xpath(), es una Interaction porque XPath implica lógica de negocio compleja.', false),
    q40.createChoice('Es una Task de alto nivel: en el Patrón Screenplay todas las clases que implementan Task son Tasks independientemente de cuántas acciones internas tengan; el término "Interaction" es informal.', false)
  ]);
  q40.setPoints(2);

  // Q41 — K2 (1 pt)
  var q41 = form.addMultipleChoiceItem();
  q41.setTitle('PREGUNTA 41 [K2 — 1 pt]\n\nEn el flujo de ejecución del framework (Feature → StepDef → Task → Interaction → Target), ¿qué responsabilidad tiene el Step Definition que lo distingue del resto de la cadena?\n\nSeleccionar UNA opción.');
  q41.setChoices([
    q41.createChoice('El Step Definition es el puente entre el lenguaje Gherkin (texto de negocio) y el código Java; mapea cada paso Given/When/Then a una llamada a Tasks o Questions, pero no contiene lógica de automatización ni conoce localizadores.', true),
    q41.createChoice('El Step Definition ejecuta directamente las Interactions y gestiona el ciclo de vida del Actor; es el único componente con acceso al WebDriver a través de theActorInTheSpotLight.', false),
    q41.createChoice('El Step Definition es responsable de crear los Targets de los elementos web; los Tasks los reciben como parámetro para ejecutar las interacciones correspondientes.', false),
    q41.createChoice('El Step Definition define el orden de ejecución de los Scenarios mediante anotaciones de prioridad; sin esa coordinación, Cucumber ejecutaría los pasos en orden alfabético.', false)
  ]);
  q41.setPoints(1);

  // Q42 — K4 (3 pts)
  var q42 = form.addMultipleChoiceItem();
  q42.setTitle('PREGUNTA 42 [K4 — 3 pts]\n\n--- Información de Contexto ---\nEl equipo revisa el siguiente step definition:\n\n  @When("el usuario busca la transacción {string}")\n  public void buscarTransaccion(String codigo) {\n    WebDriver driver = theActorInTheSpotLight\n      .abilityTo(BrowseTheWeb.class).getDriver();\n    driver.findElement(By.xpath("//input[@id=\'searchBox\']")).clear();\n    driver.findElement(By.xpath("//input[@id=\'searchBox\']")).sendKeys(codigo);\n    driver.findElement(By.id("btnBuscar")).click();\n  }\n\nUn colega defiende que "funciona y el test pasa".\n--- Fin del Contexto ---\n\n¿Qué argumentos técnicos concretos justifican la refactorización, más allá de que "funciona"?\n\nSeleccionar UNA opción.');
  q42.setChoices([
    q42.createChoice('(1) Viola la separación de capas: el step tiene lógica de automatización que debería estar en una Interaction. (2) El localizador XPath está duplicado (findElement dos veces); como Target static final, se actualiza en un solo lugar. (3) Si el XPath cambia, hay que buscar y modificar todos los steps donde esté. (4) El reporte Serenity no captura los pasos individuales (clear, sendKeys, click) como pasos instrumentados.', true),
    q42.createChoice('El único problema es que driver.findElement() no es compatible con Amazon Corretto 21; en Java 21 se deprecó la API directa de WebDriver y debe usarse exclusivamente a través del Actor de Screenplay.', false),
    q42.createChoice('El fragmento viola el principio de inversión de dependencias porque el step depende directamente de BrowseTheWeb, que es una implementación concreta. La refactorización debería inyectar una interfaz de capacidades.', false),
    q42.createChoice('El problema principal es que clear() y sendKeys() deben ejecutarse en la misma línea encadenada para evitar StaleElementReferenceException; el código actual es frágil por hacer dos findElement separados.', false)
  ]);
  q42.setPoints(3);

  // Q43 — K3 (2 pts)
  var q43 = form.addMultipleChoiceItem();
  q43.setTitle('PREGUNTA 43 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador tiene el siguiente código en hooks/:\n\n  @Before\n  public void setUp() {\n    carlos = Actor.named("Carlos")\n      .whoCan(BrowseTheWeb.with(driver));\n    carlos.attemptsTo(InicializaNavegador(driver));\n  }\n  @After\n  public void tearDown() {\n    carlos.attemptsTo(DesloguearUsuario());\n  }\n\nUn colega propone mover InicializaNavegador al primer @Given de cada Scenario en lugar de @Before.\n--- Fin del Contexto ---\n\n¿Cuál es el problema técnico de mover InicializaNavegador al @Given?\n\nSeleccionar UNA opción.');
  q43.setChoices([
    q43.createChoice('El Actor (carlos) se crea en @Before con whoCan(BrowseTheWeb.with(driver)); si InicializaNavegador está en @Given, se ejecuta después de que el Actor ya fue creado sin navegador inicializado. Además, @Before garantiza ejecución antes de cada Scenario sin depender de que todos los scenarios tengan ese paso.', true),
    q43.createChoice('Mover al @Given es equivalente porque Cucumber ejecuta los pasos Given antes de cualquier otra acción del Scenario; @Before y el primer @Given se ejecutan en el mismo contexto de lifecycle de Serenity.', false),
    q43.createChoice('El problema es que InicializaNavegador en @Given genera una captura de pantalla innecesaria en Serenity porque @Given activa take.screenshots = AFTER_EACH_STEP independientemente de la configuración.', false),
    q43.createChoice('En Cucumber 7, @Before pertenece al package io.cucumber.java y no puede acceder a la variable "carlos" declarada en el mismo step definition; moverlo al @Given evita ese problema de visibilidad de scope.', false)
  ]);
  q43.setPoints(2);

  // Q44 — K2 (1 pt)
  var q44 = form.addMultipleChoiceItem();
  q44.setTitle('PREGUNTA 44 [K2 — 1 pt]\n\n¿Qué subcapa de la Lógica de Negocio es responsable exclusivamente de definir los Targets del SUT, y qué clase Java extiende por convención en el framework del curso?\n\nSeleccionar UNA opción.');
  q44.setChoices([
    q44.createChoice('userinterface/ — las clases extienden PageObject de Serenity para integrarse con el ciclo de vida del WebDriver y habilitar los waits automáticos sobre los Targets.', true),
    q44.createChoice('tasks/ — las clases extienden Target de Screenplay para declarar los localizadores como atributos estáticos finales accesibles desde los Steps.', false),
    q44.createChoice('util/ — las clases extienden ScreenplayPage de Serenity para centralizar los localizadores de forma transversal a todos los flujos del SUT.', false),
    q44.createChoice('interactions/ — las clases extienden PageInteractions de Serenity y declaran los Targets internamente para garantizar que los localizadores solo sean accesibles desde la capa de negocio.', false)
  ]);
  q44.setPoints(1);

  // Q45 — K4 (3 pts)
  var q45 = form.addMultipleChoiceItem();
  q45.setTitle('PREGUNTA 45 [K4 — 3 pts]\n\n--- Información de Contexto ---\nSe evalúan cuatro artefactos para clasificarlos en las capas ISTQB CTAL-TAE v2.0:\n\n1) CucumberTestSuite.java — @RunWith(CucumberWithSerenity.class), configura features, glue y tags.\n2) HooksConfiguration.java — @Before inicializa Actor y WebDriver; @After lo cierra.\n3) BuscadorPage.java — extiende PageObject, declara Targets con XPath del buscador del SUT.\n4) BuscarTransaccion.java — implements Task, orquesta DarClick y Enter sobre Targets de BuscadorPage.\n--- Fin del Contexto ---\n\n¿Cuál de las siguientes asignaciones de capas es completamente correcta?\n\nSeleccionar UNA opción.');
  q45.setChoices([
    q45.createChoice('1→Librerías Base | 2→Librerías Base | 3→Lógica de Negocio | 4→Lógica de Negocio — CucumberTestSuite y Hooks son infraestructura que no cambia con el SUT; BuscadorPage y BuscarTransaccion son específicos del SUT.', true),
    q45.createChoice('1→Guiones de Prueba | 2→Guiones de Prueba | 3→Lógica de Negocio | 4→Librerías Base — CucumberTestSuite lanza los tests (Guiones); Hooks configura el entorno de prueba (Guiones); BuscarTransaccion es infraestructura reutilizable (Librerías Base).', false),
    q45.createChoice('1→Guiones de Prueba | 2→Librerías Base | 3→Lógica de Negocio | 4→Guiones de Prueba — CucumberTestSuite es el punto de entrada de pruebas (Guiones); BuscarTransaccion llama steps de negocio y pertenece a Guiones de Prueba.', false),
    q45.createChoice('1→Librerías Base | 2→Lógica de Negocio | 3→Lógica de Negocio | 4→Lógica de Negocio — Hooks gestiona el Actor que usa credenciales del SUT, por eso es Lógica de Negocio.', false)
  ]);
  q45.setPoints(3);

  // Q46 — K3 (2 pts)
  var q46 = form.addMultipleChoiceItem();
  q46.setTitle('PREGUNTA 46 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUna Question implementa:\n\n  @Override\n  public String answeredBy(Actor actor) {\n    return Text.of(ResultadoPage.MENSAJE_ESTADO).answeredBy(actor);\n  }\n\nEl step definition la usa así:\n\n  actor.should(seeThat(ObtenerMensaje.delPage(),\n    equalTo("Transacción aprobada")));\n\nSi el texto real en la UI es "Transacción Aprobada" (con A mayúscula), ¿qué ocurre?\n--- Fin del Contexto ---\n\n¿Cómo se corrige sin cambiar el archivo .feature?\n\nSeleccionar UNA opción.');
  q46.setChoices([
    q46.createChoice('El assertion falla porque equalTo() es sensible a mayúsculas. Sin cambiar el .feature, la corrección en el step definition es reemplazar equalTo("Transacción aprobada") por equalToIgnoringCase("Transacción aprobada"), o normalizar el texto en answeredBy() con .toLowerCase().', true),
    q46.createChoice('La Question retorna null porque Text.of() en Serenity lanza NullPointerException cuando el texto tiene caracteres especiales como "ó". La corrección es usar Text.of().asString() con manejo de encoding UTF-8.', false),
    q46.createChoice('El fallo no es por mayúsculas sino porque seeThat() pasa el valor como String nativo de Java y equalTo() de Hamcrest no soporta comparación de Strings con acentos en Java 17.', false),
    q46.createChoice('El assertion pasa: Serenity normaliza automáticamente el texto del DOM a minúsculas antes de pasarlo al Matcher, por lo que "Transacción Aprobada" y "Transacción aprobada" son equivalentes.', false)
  ]);
  q46.setPoints(2);

  // Q47 — K2 (1 pt)
  var q47 = form.addMultipleChoiceItem();
  q47.setTitle('PREGUNTA 47 [K2 — 1 pt]\n\nEn el modelo ISTQB CTAL-TAE v2.0, ¿qué subcapa pertenece a "Guiones de Prueba" pero NO a "Lógica de Negocio"?\n\nSeleccionar UNA opción.');
  q47.setChoices([
    q47.createChoice('stepdefinition/ — mapea pasos Gherkin a llamadas de Tasks y Questions; coordina el flujo del test sin contener lógica de automatización ni conocer el SUT directamente.', true),
    q47.createChoice('interactions/ — orquesta Tasks con Targets del SUT; pertenece a Guiones de Prueba porque sus métodos se llaman directamente desde los pasos @When.', false),
    q47.createChoice('hooks/ — ejecuta @Before y @After en cada Scenario; como los Scenarios son Guiones de Prueba, hooks/ pertenece a esa capa por proximidad al ciclo de vida del test.', false),
    q47.createChoice('question/ — las Questions verifican el resultado visible en la UI, que es el criterio de aceptación del Scenario; por eso pertenecen a la capa de Guiones de Prueba.', false)
  ]);
  q47.setPoints(1);

  // Q48 — K4 (3 pts)
  var q48 = form.addMultipleChoiceItem();
  q48.setTitle('PREGUNTA 48 [K4 — 3 pts]\n\n--- Información de Contexto ---\nEl equipo diseña la clase "VerificarEstadoTransaccion" que debe obtener el texto del elemento ResultadoPage.ESTADO_LABEL y compararlo con el valor esperado.\n\nPropuesta A: Implementar como Question<Boolean> con answeredBy(Actor actor) que obtiene el texto y lo compara internamente con el valor esperado recibido en el constructor.\n\nPropuesta B: Implementar como Question<String> con answeredBy(Actor actor) que solo retorna el texto; la comparación con equalTo("Aprobada") se hace en el step con seeThat(...).\n--- Fin del Contexto ---\n\nEvaluando ambas propuestas según los principios del framework, ¿cuál es más mantenible y por qué?\n\nSeleccionar UNA opción.');
  q48.setChoices([
    q48.createChoice('Propuesta B es más mantenible: la Question solo observa el estado de la UI (responsabilidad de una Question) y el Matcher define el criterio de verificación en el step (responsabilidad del Guión de Prueba). La Propuesta A acopla el valor esperado dentro de la Question, dificultando su reutilización con distintos valores esperados.', true),
    q48.createChoice('Propuesta A es más mantenible: encapsula la lógica de comparación dentro de la Question siguiendo el principio de encapsulamiento. El step queda más limpio porque solo llama seeThat(VerificarEstadoTransaccion.conValorEsperado("Aprobada")).', false),
    q48.createChoice('Ambas son equivalentes en mantenibilidad; la elección depende del estilo del equipo. ISTQB CTAL-TAE v2.0 no prescribe dónde debe estar la lógica de comparación.', false),
    q48.createChoice('Propuesta A viola el contrato de Question<Boolean> porque answeredBy() debe retornar solo el estado observado del DOM. Question<Boolean> está reservada para preguntas de existencia (isVisible, isPresent), no para comparaciones de texto.', false)
  ]);
  q48.setPoints(3);

  // Q49 — K3 (2 pts)
  var q49 = form.addMultipleChoiceItem();
  q49.setTitle('PREGUNTA 49 [K3 — 2 pts]\n\n--- Información de Contexto ---\nUn automatizador implementa el step @Given así:\n\n  @Given("Carlos ha iniciado sesión como administrador")\n  public void iniciarSesion() {\n    theActorInTheSpotLight.attemptsTo(\n      DarClick.enElElemento(LoginPage.CAMPO_USUARIO),\n      Enter.theValue("admin").into(LoginPage.CAMPO_USUARIO),\n      DarClick.enElElemento(LoginPage.CAMPO_PASS),\n      Enter.theValue("Admin123!").into(LoginPage.CAMPO_PASS),\n      DarClick.enElElemento(LoginPage.BOTON_LOGIN));\n  }\n--- Fin del Contexto ---\n\n¿Qué problema arquitectónico presenta esta implementación y cómo debería refactorizarse?\n\nSeleccionar UNA opción.');
  q49.setChoices([
    q49.createChoice('El step contiene lógica de automatización (orquestación de DarClick y Enter sobre Targets específicos de LoginPage) que debería estar en una Interaction (IniciarSesion.comoAdministrador()). El step solo debería llamar: theActorInTheSpotLight.attemptsTo(IniciarSesion.comoAdministrador()).', true),
    q49.createChoice('El problema es que las credenciales están hardcodeadas en el step; deberían leerse de serenity.conf o un archivo YAML via LectorConfiguracion para seguir el principio de externalización de datos.', false),
    q49.createChoice('El @Given está bien estructurado porque llama Tasks (DarClick, Enter) correctamente. El único problema es que falta una Question al final del @Given para verificar que el login fue exitoso antes de continuar con el @When.', false),
    q49.createChoice('DarClick.enElElemento() no puede llamarse más de dos veces en secuencia dentro del mismo attemptsTo(); Serenity lanza ConcurrentModificationException al procesar más de dos Tasks en el mismo attemptsTo().', false)
  ]);
  q49.setPoints(2);

  // Q50 — K4 (3 pts)
  var q50 = form.addMultipleChoiceItem();
  q50.setTitle('PREGUNTA 50 [K4 — 3 pts]\n\n--- Información de Contexto ---\nUn framework tiene el siguiente flujo para el Scenario "Buscar transacción TRX-001":\n\n  Feature → StepDef (@When busca "TRX-001")\n    → theActor.attemptsTo(BuscarTransaccion.conCodigo("TRX-001"))\n      → actor.attemptsTo(\n          DarClick.enElElemento(BuscadorPage.CAMPO_BUSQUEDA),\n          Enter.theValue("TRX-001").into(BuscadorPage.CAMPO_BUSQUEDA),\n          DarClick.enElElemento(BuscadorPage.BTN_BUSCAR))\n  → StepDef (@Then ve resultado)\n    → theActor.should(seeThat(\n        ElementoEsVisible.enElPage(BuscadorPage.RESULTADO, 3, 500),\n        is(true)))\n\nEl test falla con AssertionError: Expected: is <true> but: was <false>.\nLa revisión manual confirma que el resultado SÍ aparece en la pantalla.\n--- Fin del Contexto ---\n\nIdentifique la causa más probable del fallo y el diagnóstico correcto.\n\nSeleccionar UNA opción.');
  q50.setChoices([
    q50.createChoice('ElementoEsVisible.enElPage(target, 3, 500) espera máximo 3 reintentos con 500ms entre cada uno (1.5s total). Si el SUT tarda más de 1.5s en mostrar el resultado, la Question retorna false antes de que el elemento aparezca. La corrección es aumentar los parámetros: enElPage(target, 10, 1000) o revisar el localizador de BuscadorPage.RESULTADO.', true),
    q50.createChoice('El fallo se debe a que DarClick.enElElemento(BuscadorPage.BTN_BUSCAR) ejecuta el clic antes de que Enter.theValue() termine de escribir el texto. La solución es agregar una espera explícita entre Enter y DarClick usando TimeUnit.SECONDS.sleep(2).', false),
    q50.createChoice('AssertionError con is(true) indica que la Question lanzó NullPointerException internamente; Serenity convierte las NPE a false sin registrar el error. La causa es que BuscadorPage.RESULTADO tiene el localizador mal formado.', false),
    q50.createChoice('El problema es que theActor.should(seeThat(...)) solo puede ejecutarse si el Actor tiene BrowseTheWeb asignado explícitamente en el step; si BrowseTheWeb se asigna solo en @Before del hooks, la Question no puede acceder al WebDriver desde el step @Then.', false)
  ]);
  q50.setPoints(3);

  Logger.log('Examen creado exitosamente.');
  Logger.log('URL del formulario: ' + form.getPublishedUrl());
  Logger.log('URL de edicion: ' + form.getEditUrl());
}