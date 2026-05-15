/**
 * EXAMEN FINAL — AUTO JAVA WEB (Serenity BDD + Screenplay)
 * Versión 3 · 50 preguntas · 142 puntos · 2 horas
 * K2×20(2pt) + K3×18(3pt) + K4×12(4pt)
 * Estructura: 5 bloques por tema + integración final
 *
 * Para ejecutar: Abrir en Google Apps Script → Ejecutar → createExamen
 */

function createExamen() {

  var form = FormApp.create('EXAMEN FINAL — Automatización Java Web con Serenity BDD');
  form.setDescription(
    '⏱  Duración: 2 horas  |  50 preguntas  |  142 puntos totales\n' +
    'K2 × 20 preguntas (2 pt c/u)  ·  K3 × 18 preguntas (3 pt c/u)  ·  K4 × 12 preguntas (4 pt c/u)\n\n' +
    'Instrucciones:\n' +
    '• Selecciona UNA sola opción por pregunta.\n' +
    '• Las preguntas K3 y K4 incluyen un bloque de contexto que debes leer antes de responder.\n' +
    '• La puntuación mínima para aprobar es 85 puntos (60%).\n\n' +
    'Temario cubierto: Clase 1 — Introducción  ·  Clase 2 — Arquitectura Screenplay  ·  ' +
    'Clase 3 — Selenium y Localizadores  ·  Clase 4 — Capas ISTQB CTAL-TAE v2.0  ·  ' +
    'Bloque 5 — Integración y Diseño de Frameworks'
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setCollectEmail(true);
  form.setLimitOneResponsePerUser(true);

  // ─────────────────────────────────────────────────────────────────────────────
  // ◈  BLOQUE 1 · Clase 1 — Introducción e Instalación  (Q1–Q6 | 16 pt)
  // ─────────────────────────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('◈  BLOQUE 1 · Clase 1 — Introducción e Instalación')
    .setHelpText('6 preguntas  ·  16 puntos  (3×K2 + 2×K3 + 1×K4)');

  // Q1 · K2 · 2pt
  var q1 = form.addMultipleChoiceItem();
  q1.setTitle('▶  PREGUNTA 1   ·   Nivel K2   ·   2 puntos\n\n¿Cuál es la diferencia conceptual fundamental entre una prueba manual ejecutada por un tester y una prueba automatizada con Serenity BDD?')
    .setRequired(true)
    .setChoices([
      q1.createChoice('La prueba manual no puede detectar regresiones; la automatizada sí lo hace en todos los casos.', false),
      q1.createChoice('La automatización reemplaza al tester humano, eliminando la necesidad de criterios de aceptación.', false),
      q1.createChoice('La prueba automatizada ejecuta pasos predefinidos de manera repetible sin intervención humana, mientras que la manual depende del juicio del tester en cada ejecución.', true),
      q1.createChoice('Serenity BDD sólo puede automatizar pruebas de regresión; las pruebas exploratorias siempre deben ser manuales.', false)
    ])
    .setPoints(2);

  // Q2 · K2 · 2pt
  var q2 = form.addMultipleChoiceItem();
  q2.setTitle('▶  PREGUNTA 2   ·   Nivel K2   ·   2 puntos\n\nEn un proyecto Maven con Serenity BDD y Cucumber, ¿qué rol cumple el archivo pom.xml en la ejecución de los tests?')
    .setRequired(true)
    .setChoices([
      q2.createChoice('Define los escenarios Gherkin que Serenity debe ejecutar.', false),
      q2.createChoice('Declara las dependencias del framework (Serenity, Cucumber, WebDriver) y el plugin de Maven que orquesta la compilación y ejecución de tests.', true),
      q2.createChoice('Contiene la configuración del navegador y las URLs base del entorno de pruebas.', false),
      q2.createChoice('Es el archivo donde se definen los Tasks y Interactions del patrón Screenplay.', false)
    ])
    .setPoints(2);

  // Q3 · K2 · 2pt
  var q3 = form.addMultipleChoiceItem();
  q3.setTitle('▶  PREGUNTA 3   ·   Nivel K2   ·   2 puntos\n\n¿Qué describe correctamente la "pirámide de automatización" en el contexto de un framework Java Web?')
    .setRequired(true)
    .setChoices([
      q3.createChoice('La base ancha contiene pruebas E2E (más costosas), y el vértice contiene pruebas unitarias (menos costosas).', false),
      q3.createChoice('La base ancha contiene pruebas unitarias (rápidas, baratas), el medio pruebas de integración, y el vértice pruebas E2E/UI (lentas, costosas).', true),
      q3.createChoice('Serenity BDD opera exclusivamente en el vértice de la pirámide porque gestiona solo pruebas de interfaz de usuario.', false),
      q3.createChoice('La pirámide indica que todos los tipos de prueba tienen el mismo costo y deben implementarse en igual proporción.', false)
    ])
    .setPoints(2);

  // Q4 · K3 · 3pt
  var q4 = form.addMultipleChoiceItem();
  q4.setTitle('▶  PREGUNTA 4   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn equipo instala el proyecto base de Serenity BDD. Al ejecutar mvn verify por primera vez obtiene el error: "No se encontró ChromeDriver compatible con la versión instalada de Chrome". Chrome instalado: versión 124. El pom.xml declara webdriver.chrome.driver con una ruta fija a chromedriver 114.\n\n¿Cuál es la acción MÁS APROPIADA para resolver este problema de forma mantenible a largo plazo?')
    .setRequired(true)
    .setChoices([
      q4.createChoice('Desinstalar Chrome 124 e instalar Chrome 114 para que coincida con el driver declarado en pom.xml.', false),
      q4.createChoice('Agregar la dependencia de WebDriverManager en pom.xml y eliminar la ruta fija a chromedriver, permitiendo la gestión automática del driver.', true),
      q4.createChoice('Copiar manualmente el ejecutable de chromedriver 124 a la ruta declarada en pom.xml y actualizar la versión en el archivo.', false),
      q4.createChoice('Cambiar el test runner de Maven a Gradle porque Maven no soporta la gestión dinámica de drivers.', false)
    ])
    .setPoints(3);

  // Q5 · K3 · 3pt
  var q5 = form.addMultipleChoiceItem();
  q5.setTitle('▶  PREGUNTA 5   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene definido el siguiente escenario Gherkin:\n\n  Escenario: Login exitoso\n    Dado que el usuario accede a la página de login\n    Cuando ingresa credenciales válidas\n    Entonces debería ver el panel de bienvenida\n\nAl ejecutar, Serenity reporta el escenario como "PENDING" (amarillo) en lugar de "PASS" (verde).\n\n¿Cuál es la causa MÁS PROBABLE de este resultado?')
    .setRequired(true)
    .setChoices([
      q5.createChoice('El archivo .feature tiene un error de sintaxis Gherkin que impide la compilación del escenario.', false),
      q5.createChoice('Los métodos @Dado, @Cuando y @Entonces existen en la clase StepDefinition pero contienen únicamente la anotación @Pending de Serenity o están vacíos sin implementar.', true),
      q5.createChoice('El navegador no está instalado en el equipo donde se ejecuta la prueba.', false),
      q5.createChoice('El escenario está marcado con la etiqueta @Ignore en el archivo .feature.', false)
    ])
    .setPoints(3);

  // Q6 · K4 · 4pt
  var q6 = form.addMultipleChoiceItem();
  q6.setTitle('▶  PREGUNTA 6   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn equipo nuevo enfrenta simultáneamente los siguientes problemas al arrancar el proyecto:\n(A) Las pruebas pasan en la máquina del desarrollador pero fallan en el pipeline CI/CD porque no hay pantalla gráfica disponible.\n(B) La versión de ChromeDriver en el servidor CI es diferente a la local, causando errores de incompatibilidad.\n(C) El equipo quiere ejecutar pruebas en paralelo pero la configuración actual no lo soporta.\n\n¿Cuál de las siguientes soluciones arquitectónicas resuelve SIMULTÁNEAMENTE los tres problemas?')
    .setRequired(true)
    .setChoices([
      q6.createChoice('Instalar un agente Jenkins en la máquina del desarrollador para que CI/CD use el mismo entorno local.', false),
      q6.createChoice('Configurar Serenity con modo headless (--headless), integrar WebDriverManager para gestión automática de drivers, y declarar surefire-plugin con forks paralelos en pom.xml.', true),
      q6.createChoice('Ejecutar las pruebas únicamente en Firefox porque su geckodriver tiene mayor compatibilidad cross-platform que ChromeDriver.', false),
      q6.createChoice('Dividir el proyecto en dos módulos Maven: uno para local y otro para CI/CD, cada uno con su propia configuración de driver.', false)
    ])
    .setPoints(4);


  // ─────────────────────────────────────────────────────────────────────────────
  // ◈  BLOQUE 2 · Clase 2 — Arquitectura Screenplay  (Q7–Q13 | 20 pt)
  // ─────────────────────────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('◈  BLOQUE 2 · Clase 2 — Arquitectura del Framework Screenplay')
    .setHelpText('7 preguntas  ·  20 puntos  (3×K2 + 2×K3 + 2×K4)');

  // Q7 · K2 · 2pt
  var q7 = form.addMultipleChoiceItem();
  q7.setTitle('▶  PREGUNTA 7   ·   Nivel K2   ·   2 puntos\n\n¿Cuál es la responsabilidad específica del componente "Actor" en el patrón Screenplay de Serenity BDD?')
    .setRequired(true)
    .setChoices([
      q7.createChoice('Contiene los localizadores XPath/CSS de los elementos de la interfaz de usuario.', false),
      q7.createChoice('Es el sujeto que posee habilidades (Abilities) y ejecuta Tasks para interactuar con el sistema bajo prueba.', true),
      q7.createChoice('Encapsula una acción atómica de Selenium como click() o sendKeys() sobre un elemento Web.', false),
      q7.createChoice('Representa una condición que el Actor verifica al final de un escenario de prueba.', false)
    ])
    .setPoints(2);

  // Q8 · K2 · 2pt
  var q8 = form.addMultipleChoiceItem();
  q8.setTitle('▶  PREGUNTA 8   ·   Nivel K2   ·   2 puntos\n\n¿Qué diferencia conceptual existe entre un "Task" y una "Interaction" en Screenplay?')
    .setRequired(true)
    .setChoices([
      q8.createChoice('Un Task es una acción de alto nivel compuesta por pasos de negocio, mientras que una Interaction es una acción atómica de bajo nivel sobre la UI (click, type, etc.).', true),
      q8.createChoice('Un Task interactúa directamente con el DOM del navegador; una Interaction llama a APIs REST.', false),
      q8.createChoice('Ambos son equivalentes; la diferencia es solo de nomenclatura según la versión de Serenity.', false),
      q8.createChoice('Un Task verifica el estado del sistema (assertion), mientras que una Interaction modifica el estado.', false)
    ])
    .setPoints(2);

  // Q9 · K2 · 2pt
  var q9 = form.addMultipleChoiceItem();
  q9.setTitle('▶  PREGUNTA 9   ·   Nivel K2   ·   2 puntos\n\n¿Qué función cumple el archivo serenity.conf en un proyecto Serenity BDD?')
    .setRequired(true)
    .setChoices([
      q9.createChoice('Define los escenarios BDD usando la sintaxis Given/When/Then en formato HOCON.', false),
      q9.createChoice('Centraliza la configuración del framework: navegador, URL base, timeouts, rutas de reportes y opciones de WebDriver.', true),
      q9.createChoice('Contiene únicamente las credenciales de acceso a los distintos entornos (dev, QA, producción).', false),
      q9.createChoice('Es el archivo que Maven lee para resolver las dependencias del proyecto al compilar.', false)
    ])
    .setPoints(2);

  // Q10 · K3 · 3pt
  var q10 = form.addMultipleChoiceItem();
  q10.setTitle('▶  PREGUNTA 10   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn desarrollador implementa la funcionalidad "Completar formulario de registro" directamente dentro del método @Cuando del StepDefinition de la siguiente forma:\n\n  @Cuando("completa el formulario de registro")\n  public void completaFormulario() {\n    driver.findElement(By.id("nombre")).sendKeys("Juan");\n    driver.findElement(By.id("email")).sendKeys("juan@test.com");\n    driver.findElement(By.id("submit")).click();\n  }\n\n¿Cuál es el problema principal de este enfoque en el contexto de Screenplay?')
    .setRequired(true)
    .setChoices([
      q10.createChoice('El método no puede compilar porque @Cuando no acepta expresiones con acentos en Java.', false),
      q10.createChoice('La lógica de interacción con la UI está acoplada directamente al step definition, violando la separación de capas de Screenplay y haciendo el código no reutilizable.', true),
      q10.createChoice('driver.findElement() no es compatible con Serenity BDD; se debe usar SerenityRest en su lugar.', false),
      q10.createChoice('El problema es que falta un @Y paso intermedio para hacer la prueba válida en Gherkin.', false)
    ])
    .setPoints(3);

  // Q11 · K3 · 3pt
  var q11 = form.addMultipleChoiceItem();
  q11.setTitle('▶  PREGUNTA 11   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene el siguiente hook en BeforeAll:\n\n  @BeforeAll\n  static void configurarDriver() {\n    actor = Actor.named("Tester").whoCan(BrowseTheWeb.with(new ChromeDriver()));\n  }\n\nLas pruebas se ejecutan en paralelo con 4 threads. Después de la ejecución se detectan fallos intermitentes: algunos tests pasan a veces y fallan otras sin cambios en el código.\n\n¿Cuál es la causa más probable de los fallos intermitentes?')
    .setRequired(true)
    .setChoices([
      q11.createChoice('ChromeDriver no soporta ejecución en paralelo bajo ninguna circunstancia.', false),
      q11.createChoice('El actor estático compartido entre threads provoca condiciones de carrera: múltiples threads interactúan con la misma instancia de ChromeDriver simultáneamente.', true),
      q11.createChoice('BeforeAll no es compatible con Serenity; se debe usar @Before (por método) para inicializar el driver.', false),
      q11.createChoice('El problema es que el nombre "Tester" está duplicado en distintas clases de prueba.', false)
    ])
    .setPoints(3);

  // Q12 · K4 · 4pt
  var q12 = form.addMultipleChoiceItem();
  q12.setTitle('▶  PREGUNTA 12   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo debe migrar un framework de pruebas legacy basado en Page Object Model (POM) puro a Screenplay. El líder técnico plantea tres estrategias:\n(A) Convertir cada PageObject en un Task directamente, moviendo todo el código de interacción con el DOM al interior del Task.\n(B) Separar el código existente: los localizadores pasan a ser Targets en clases UserInterface, las acciones pasan a ser Interactions, y los flujos de negocio pasan a ser Tasks que componen Interactions.\n(C) Mantener los PageObjects existentes y envolver cada método público en un Task que delega al PageObject.\n\n¿Cuál estrategia produce la arquitectura Screenplay MÁS CORRECTA a largo plazo?')
    .setRequired(true)
    .setChoices([
      q12.createChoice('Estrategia A: convierte directamente cada PageObject en Task para minimizar cambios estructurales.', false),
      q12.createChoice('Estrategia B: separa responsabilidades correctamente (Target/Interaction/Task) alineando el código con los principios de Screenplay y ISTQB.', true),
      q12.createChoice('Estrategia C: mantiene compatibilidad hacia atrás, lo cual es siempre la opción más segura en migraciones.', false),
      q12.createChoice('Ninguna estrategia es correcta; Screenplay no es compatible con proyectos que previamente usaron POM.', false)
    ])
    .setPoints(4);

  // Q13 · K4 · 4pt
  var q13 = form.addMultipleChoiceItem();
  q13.setTitle('▶  PREGUNTA 13   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn framework Screenplay tiene los siguientes síntomas simultáneos:\n(A) Los Tasks tienen más de 200 líneas de código cada uno.\n(B) Cuando cambia un selector CSS, hay que actualizar 7 archivos distintos.\n(C) Los StepDefinitions instancian directamente new ChromeDriver() en lugar de usar el Actor.\n\n¿Cuál refactorización resuelve SIMULTÁNEAMENTE los tres síntomas?')
    .setRequired(true)
    .setChoices([
      q13.createChoice('Aumentar el número de escenarios Gherkin para cubrir más flujos y detectar regresiones más rápido.', false),
      q13.createChoice('Descomponer los Tasks en Interactions atómicas reutilizables, mover todos los selectores a clases Target/UserInterface, y delegar la gestión del driver al Actor a través de BrowseTheWeb.with().', true),
      q13.createChoice('Convertir los StepDefinitions en Tasks y eliminar la capa de Interactions para simplificar la arquitectura.', false),
      q13.createChoice('Reemplazar Serenity BDD por Selenide porque tiene una arquitectura más simple que no requiere separación en capas.', false)
    ])
    .setPoints(4);


  // ─────────────────────────────────────────────────────────────────────────────
  // ◈  BLOQUE 3 · Clase 3 — Selenium y Localizadores  (Q14–Q24 | 32 pt)
  // ─────────────────────────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('◈  BLOQUE 3 · Clase 3 — Selenium WebDriver y Localizadores')
    .setHelpText('11 preguntas  ·  32 puntos  (4×K2 + 4×K3 + 3×K4)');

  // Q14 · K2 · 2pt
  var q14 = form.addMultipleChoiceItem();
  q14.setTitle('▶  PREGUNTA 14   ·   Nivel K2   ·   2 puntos\n\n¿Cuál de los siguientes tipos de localizadores Selenium se considera MÁS ESTABLE ante cambios de diseño visual en la interfaz?')
    .setRequired(true)
    .setChoices([
      q14.createChoice('XPath absoluto (//html/body/div[2]/form/input[1])', false),
      q14.createChoice('Atributo id único del elemento (By.id("username"))', true),
      q14.createChoice('Posición del elemento en la tabla DOM (By.tagName("input"))', false),
      q14.createChoice('Selector por clase CSS genérica compartida con múltiples elementos (By.className("btn"))', false)
    ])
    .setPoints(2);

  // Q15 · K2 · 2pt
  var q15 = form.addMultipleChoiceItem();
  q15.setTitle('▶  PREGUNTA 15   ·   Nivel K2   ·   2 puntos\n\n¿Qué representa un "Target" en el framework Serenity BDD con Screenplay?')
    .setRequired(true)
    .setChoices([
      q15.createChoice('Un servidor remoto donde se ejecutan las pruebas de Selenium Grid.', false),
      q15.createChoice('Una abstracción con nombre semántico que encapsula un localizador de elemento UI, separando la definición del localizador de su uso en Interactions y Tasks.', true),
      q15.createChoice('El entorno (dev/QA/prod) al que apuntan las pruebas según la configuración de serenity.conf.', false),
      q15.createChoice('Una anotación de JUnit que marca un método como objetivo de prueba de rendimiento.', false)
    ])
    .setPoints(2);

  // Q16 · K2 · 2pt
  var q16 = form.addMultipleChoiceItem();
  q16.setTitle('▶  PREGUNTA 16   ·   Nivel K2   ·   2 puntos\n\n¿Cuál es la diferencia entre XPath relativo y XPath absoluto en el contexto de pruebas automatizadas?')
    .setRequired(true)
    .setChoices([
      q16.createChoice('El XPath absoluto usa // para buscar en cualquier nivel del DOM; el relativo usa / y comienza siempre desde html.', false),
      q16.createChoice('El XPath relativo (// desde cualquier nodo) es menos frágil que el absoluto (ruta completa desde html), porque un cambio de estructura intermedio no lo invalida.', true),
      q16.createChoice('Ambos tipos tienen la misma fragilidad; la elección depende únicamente de la velocidad de búsqueda en el DOM.', false),
      q16.createChoice('XPath absoluto es preferido en Serenity porque Selenium lo optimiza internamente mejor que el relativo.', false)
    ])
    .setPoints(2);

  // Q17 · K2 · 2pt
  var q17 = form.addMultipleChoiceItem();
  q17.setTitle('▶  PREGUNTA 17   ·   Nivel K2   ·   2 puntos\n\n¿Para qué sirve la herramienta DevTools del navegador en el proceso de creación de localizadores?')
    .setRequired(true)
    .setChoices([
      q17.createChoice('Para ejecutar los scripts de Selenium directamente en el navegador sin necesidad de Maven.', false),
      q17.createChoice('Para inspeccionar el DOM del navegador, identificar atributos únicos de los elementos y probar selectores CSS/XPath antes de incorporarlos al código de automatización.', true),
      q17.createChoice('Para medir el rendimiento de las pruebas y generar reportes equivalentes a los de Serenity.', false),
      q17.createChoice('Para modificar el código fuente de la aplicación web bajo prueba en tiempo real.', false)
    ])
    .setPoints(2);

  // Q18 · K3 · 3pt
  var q18 = form.addMultipleChoiceItem();
  q18.setTitle('▶  PREGUNTA 18   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene el siguiente Target en su código:\n\n  Target BOTON_ENVIAR = Target.the("botón enviar")\n    .located(By.xpath("//div[@class=\'container\']/form/div[3]/button[2]"));\n\nDurante una actualización del frontend, el equipo de desarrollo reorganizó el HTML y el test comenzó a fallar con NoSuchElementException.\n\n¿Cuál es la refactorización CORRECTA del localizador para mayor robustez?')
    .setRequired(true)
    .setChoices([
      q18.createChoice('Cambiar a By.xpath("//button[2]") para simplificar el XPath y reducir su longitud.', false),
      q18.createChoice('Refactorizar a By.xpath("//button[@data-testid=\'submit-btn\']") o By.id("submit-btn"), usando atributos semánticos estables en lugar de la posición estructural en el DOM.', true),
      q18.createChoice('Agregar un wait explícito de 10 segundos antes de usar el Target para que el DOM termine de cargarse.', false),
      q18.createChoice('Reemplazar el Target por una llamada directa a driver.findElement() dentro del Task para mayor flexibilidad.', false)
    ])
    .setPoints(3);

  // Q19 · K3 · 3pt
  var q19 = form.addMultipleChoiceItem();
  q19.setTitle('▶  PREGUNTA 19   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn selector CSS debe localizar el elemento de error de validación únicamente cuando está visible. El HTML es:\n\n  <span class="error-msg" style="display:none">Campo requerido</span>\n  <span class="error-msg" style="display:block">Email inválido</span>\n\nEl selector actual By.cssSelector(".error-msg") encuentra ambos elementos y el test falla al verificar el texto.\n\n¿Cuál selector CSS resuelve correctamente el problema?')
    .setRequired(true)
    .setChoices([
      q19.createChoice('By.cssSelector(".error-msg:first-child") para seleccionar siempre el primer mensaje.', false),
      q19.createChoice('By.cssSelector(".error-msg[style*=\'display:block\']") para filtrar únicamente el elemento visible por su estilo inline.', true),
      q19.createChoice('By.cssSelector(".error-msg:visible") usando la pseudo-clase CSS de visibilidad de jQuery.', false),
      q19.createChoice('By.tagName("span") para obtener todos los spans y luego filtrar por texto en el código Java.', false)
    ])
    .setPoints(3);

  // Q20 · K3 · 3pt
  var q20 = form.addMultipleChoiceItem();
  q20.setTitle('▶  PREGUNTA 20   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn test de Serenity con Screenplay ejecuta la interacción:\n\n  actor.attemptsTo(Click.on(LINK_MENU));\n\nEl test falla con ElementNotInteractableException. Las herramientas de análisis muestran que el elemento existe en el DOM (isDisplayed() = true) pero tiene un z-index inferior a un overlay modal que actualmente está visible sobre él.\n\n¿Cuál es la causa CORRECTA del error y la solución apropiada?')
    .setRequired(true)
    .setChoices([
      q20.createChoice('El localizador del Target LINK_MENU es incorrecto; hay que actualizarlo con un XPath más específico.', false),
      q20.createChoice('El overlay modal bloquea la interacción con el elemento aunque esté en el DOM. La solución es esperar a que el modal desaparezca con una condición de espera explícita (WaitUntil) antes de ejecutar el Click.', true),
      q20.createChoice('ElementNotInteractableException siempre indica que el elemento está fuera del viewport; la solución es hacer scroll hasta el elemento.', false),
      q20.createChoice('El problema es que Click.on() no está disponible en la versión actual de Serenity; se debe usar Perform.on() en su lugar.', false)
    ])
    .setPoints(3);

  // Q21 · K3 · 3pt
  var q21 = form.addMultipleChoiceItem();
  q21.setTitle('▶  PREGUNTA 21   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo define la clase de localizadores:\n\n  public class LoginPage {\n    public static Target CAMPO_USUARIO = Target.the("campo usuario")\n      .located(By.id("username"));\n    public static Target CAMPO_PASS = Target.the("campo contraseña")\n      .located(By.id("password"));\n    public static Target BOTON_LOGIN = Target.the("botón login")\n      .located(By.cssSelector("button[type=\'submit\']"));\n  }\n\nUn nuevo miembro del equipo propone mover los localizadores directamente a los Tasks que los usan. ¿Por qué es incorrecto este cambio?')
    .setRequired(true)
    .setChoices([
      q21.createChoice('Los localizadores solo funcionan cuando están declarados como campos estáticos en clases separadas; en Tasks no compilan.', false),
      q21.createChoice('Mover localizadores a los Tasks viola la separación de responsabilidades: los Tasks deberían describir comportamiento de negocio, no conocer los detalles técnicos de la UI. Cualquier cambio de selector obligaría a modificar múltiples Tasks.', true),
      q21.createChoice('Los Tasks no tienen acceso a By.id() ni By.cssSelector() en la API de Serenity.', false),
      q21.createChoice('El cambio es correcto porque simplifica la estructura del proyecto al reducir el número de clases.', false)
    ])
    .setPoints(3);

  // Q22 · K4 · 4pt
  var q22 = form.addMultipleChoiceItem();
  q22.setTitle('▶  PREGUNTA 22   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene 120 tests de regresión. Los síntomas observados son:\n(A) 35 tests fallan después de cada deploy aunque la funcionalidad no cambió.\n(B) El análisis muestra que los selectores CSS usan clases generadas dinámicamente como "sc-abc123".\n(C) Los tests que usan atributos id fallan porque el backend cambia los IDs en cada sesión de usuario.\n\n¿Cuál estrategia de localizadores resuelve SIMULTÁNEAMENTE los tres problemas de manera sostenible?')
    .setRequired(true)
    .setChoices([
      q22.createChoice('Actualizar los 35 selectores fallidos manualmente después de cada deploy para mantener el suite actualizado.', false),
      q22.createChoice('Coordinar con el equipo de desarrollo para agregar atributos data-testid estáticos a los elementos clave, y reemplazar todos los selectores dinámicos por referencias a estos atributos.', true),
      q22.createChoice('Cambiar todos los localizadores a XPath absoluto desde html porque el XPath es más preciso que CSS.', false),
      q22.createChoice('Deshabilitar los 35 tests fallidos con @Ignore hasta que el equipo de frontend estabilice el diseño.', false)
    ])
    .setPoints(4);

  // Q23 · K4 · 4pt
  var q23 = form.addMultipleChoiceItem();
  q23.setTitle('▶  PREGUNTA 23   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nSe pide diseñar el sistema de localizadores para una tabla de datos con filas dinámicas donde:\n• El número de filas varía según los datos del test.\n• Cada fila tiene un botón "Editar" y un botón "Eliminar".\n• Las filas se identifican por un campo "código" visible en la primera columna.\n\n¿Cuál diseño de Target es MÁS ADECUADO para este caso?')
    .setRequired(true)
    .setChoices([
      q23.createChoice('Definir Targets estáticos BOTON_EDITAR_FILA1, BOTON_EDITAR_FILA2... para cada posición posible de fila.', false),
      q23.createChoice('Usar Target.the("botón editar de {0}").locatedBy("//tr[td[text()=\'{0}\']]/td/button[@title=\'Editar\']") con parámetro dinámico {0} recibiendo el código de fila como argumento.', true),
      q23.createChoice('Usar By.tagName("button") y filtrar en el test por índice numérico según el número de fila esperado.', false),
      q23.createChoice('Evitar la interacción con tablas dinámicas en pruebas automatizadas; estas deberían cubrirse solo con pruebas manuales.', false)
    ])
    .setPoints(4);

  // Q24 · K4 · 4pt
  var q24 = form.addMultipleChoiceItem();
  q24.setTitle('▶  PREGUNTA 24   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl arquitecto de QA recibe tres propuestas del equipo para gestionar los localizadores del módulo de checkout (45 elementos en 6 páginas distintas):\n(A) Una clase Java con 45 constantes Target estáticas mezclando todas las páginas.\n(B) Seis clases separadas (CheckoutStep1UI, CheckoutStep2UI, ...) cada una con los Targets de su página.\n(C) Un archivo JSON externo con los selectores, cargado en tiempo de ejecución por una clase TargetFactory.\n\n¿Cuál propuesta representa el MEJOR balance entre mantenibilidad, legibilidad y alineación con los principios de Screenplay en un proyecto de escala mediana?')
    .setRequired(true)
    .setChoices([
      q24.createChoice('Propuesta A: centralizar todos los Targets en una clase simplifica la búsqueda y evita la proliferación de archivos.', false),
      q24.createChoice('Propuesta B: una clase de UI por página alinea la organización del código con la estructura de la aplicación, facilita el mantenimiento cuando cambia una página específica y mantiene la cohesión de Screenplay.', true),
      q24.createChoice('Propuesta C: externalizar los selectores en JSON elimina la recompilación al cambiar un selector, lo que la hace superior en todos los escenarios.', false),
      q24.createChoice('Propuesta A y C son equivalentes en mantenibilidad; la elección depende únicamente de la preferencia del equipo.', false)
    ])
    .setPoints(4);


  // ─────────────────────────────────────────────────────────────────────────────
  // ◈  BLOQUE 4 · Clase 4 — Capas ISTQB CTAL-TAE v2.0  (Q25–Q37 | 37 pt)
  // ─────────────────────────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('◈  BLOQUE 4 · Clase 4 — Capas ISTQB CTAL-TAE v2.0')
    .setHelpText('13 preguntas  ·  37 puntos  (5×K2 + 5×K3 + 3×K4)');

  // Q25 · K2 · 2pt
  var q25 = form.addMultipleChoiceItem();
  q25.setTitle('▶  PREGUNTA 25   ·   Nivel K2   ·   2 puntos\n\n¿Cuáles son las tres capas del modelo ISTQB CTAL-TAE v2.0 y cuál es la responsabilidad principal de cada una?')
    .setRequired(true)
    .setChoices([
      q25.createChoice('Capa de Datos / Capa de Lógica / Capa de Presentación — siguiendo el patrón MVC estándar.', false),
      q25.createChoice('Guiones de Prueba (escenarios BDD ejecutables) / Librerías Base (infraestructura técnica reutilizable) / Lógica de Negocio (interacciones y flujos del dominio de la aplicación).', true),
      q25.createChoice('Capa de Selenium / Capa de Serenity / Capa de Cucumber — correspondiendo a cada herramienta del stack tecnológico.', false),
      q25.createChoice('Capa de Pruebas Unitarias / Capa de Integración / Capa de Sistema — según el nivel de la pirámide de pruebas.', false)
    ])
    .setPoints(2);

  // Q26 · K2 · 2pt
  var q26 = form.addMultipleChoiceItem();
  q26.setTitle('▶  PREGUNTA 26   ·   Nivel K2   ·   2 puntos\n\nEn el framework Java Web con Serenity BDD, ¿en cuál capa ISTQB se ubican los archivos .feature de Cucumber?')
    .setRequired(true)
    .setChoices([
      q26.createChoice('Capa de Lógica de Negocio, porque describen el comportamiento del negocio.', false),
      q26.createChoice('Capa de Guiones de Prueba, porque son los escenarios ejecutables escritos en Gherkin que orquestan la ejecución.', true),
      q26.createChoice('Capa de Librerías Base, porque son la infraestructura sobre la que se construyen los tests.', false),
      q26.createChoice('Los archivos .feature no pertenecen a ninguna capa ISTQB; son artefactos de documentación externos al framework.', false)
    ])
    .setPoints(2);

  // Q27 · K2 · 2pt
  var q27 = form.addMultipleChoiceItem();
  q27.setTitle('▶  PREGUNTA 27   ·   Nivel K2   ·   2 puntos\n\n¿Qué componentes del framework Java Web pertenecen a la "Capa de Librerías Base" según ISTQB CTAL-TAE v2.0?')
    .setRequired(true)
    .setChoices([
      q27.createChoice('Los archivos .feature, los StepDefinitions y el Runner de Cucumber.', false),
      q27.createChoice('Los Tasks, Interactions, Questions y clases UserInterface/Target.', false),
      q27.createChoice('Los Hooks del ciclo de vida (@Before/@After), las clases utilitarias (util/), y los archivos de configuración (serenity.conf, pom.xml).', true),
      q27.createChoice('El Actor, las Abilities y las clases de configuración de Screenplay.', false)
    ])
    .setPoints(2);

  // Q28 · K2 · 2pt
  var q28 = form.addMultipleChoiceItem();
  q28.setTitle('▶  PREGUNTA 28   ·   Nivel K2   ·   2 puntos\n\n¿Por qué el modelo ISTQB CTAL-TAE v2.0 recomienda separar la "Lógica de Negocio" de los "Guiones de Prueba" en capas distintas?')
    .setRequired(true)
    .setChoices([
      q28.createChoice('Para cumplir con una restricción técnica de Serenity BDD que impide que los .feature files contengan código Java.', false),
      q28.createChoice('Para que la lógica de interacción con la aplicación sea reutilizable en múltiples escenarios y los cambios en la UI requieran modificaciones únicamente en la capa de negocio, no en los escenarios.', true),
      q28.createChoice('Porque los escenarios Gherkin son escritos por testers manuales que no saben Java, y la separación permite asignar cada capa a un perfil distinto.', false),
      q28.createChoice('Para cumplir con las reglas de nomenclatura de paquetes de Maven que prohíben mezclar Java con archivos .feature.', false)
    ])
    .setPoints(2);

  // Q29 · K2 · 2pt
  var q29 = form.addMultipleChoiceItem();
  q29.setTitle('▶  PREGUNTA 29   ·   Nivel K2   ·   2 puntos\n\n¿En cuál capa ISTQB se ubican las clases "UserInterface" (o sus equivalentes con Targets) en el framework Java Web?')
    .setRequired(true)
    .setChoices([
      q29.createChoice('Capa de Guiones de Prueba, porque los Targets definen qué elementos del UI se prueban.', false),
      q29.createChoice('Capa de Librerías Base, porque son infraestructura técnica de bajo nivel de Selenium.', false),
      q29.createChoice('Capa de Lógica de Negocio, porque encapsulan el conocimiento del dominio de la UI y son utilizadas por Tasks e Interactions del sistema bajo prueba.', true),
      q29.createChoice('Las clases UserInterface no tienen una capa asignada; pueden ubicarse en cualquier paquete según conveniencia del equipo.', false)
    ])
    .setPoints(2);

  // Q30 · K3 · 3pt
  var q30 = form.addMultipleChoiceItem();
  q30.setTitle('▶  PREGUNTA 30   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn StepDefinition tiene el siguiente código:\n\n  @Cuando("el usuario completa el checkout")\n  public void completaCheckout() {\n    actor.attemptsTo(\n      Click.on(By.id("cart-icon")),\n      Enter.theValue("Juan García").into(By.id("name")),\n      Click.on(By.cssSelector("button.checkout-btn"))\n    );\n  }\n\n¿Cuál violación de capas ISTQB comete este código?')
    .setRequired(true)
    .setChoices([
      q30.createChoice('El StepDefinition no debería usar @Cuando; debería usar @Given para configurar precondiciones.', false),
      q30.createChoice('Los localizadores (By.id, By.cssSelector) y las acciones atómicas (Click, Enter) están directamente en la Capa de Guiones de Prueba, cuando deberían estar en la Capa de Lógica de Negocio (Interactions/UserInterface).', true),
      q30.createChoice('actor.attemptsTo() no es compatible con Cucumber; este método solo funciona con JUnit5 directamente.', false),
      q30.createChoice('No existe ninguna violación; es una implementación válida y alineada con los principios ISTQB.', false)
    ])
    .setPoints(3);

  // Q31 · K3 · 3pt
  var q31 = form.addMultipleChoiceItem();
  q31.setTitle('▶  PREGUNTA 31   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene el siguiente hook:\n\n  @Before\n  public void setUp() {\n    System.setProperty("webdriver.chrome.driver", "drivers/chromedriver.exe");\n    driver = new ChromeDriver();\n    actor = Actor.named("Usuario").whoCan(BrowseTheWeb.with(driver));\n    actor.attemptsTo(Open.browserOn().thePageNamed("homepage"));\n  }\n\n¿Qué capa ISTQB debería contener este hook y qué mejora debe aplicarse según las mejores prácticas?')
    .setRequired(true)
    .setChoices([
      q31.createChoice('Debe estar en la Capa de Guiones de Prueba, dentro del StepDefinition que lo necesita.', false),
      q31.createChoice('Debe estar en la Capa de Librerías Base (hooks/), y debe refactorizarse para usar WebDriverManager en lugar de System.setProperty con ruta fija.', true),
      q31.createChoice('Debe estar en la Capa de Lógica de Negocio porque configura el Actor, que es parte del dominio de pruebas.', false),
      q31.createChoice('El hook está bien ubicado; la única mejora es cambiar @Before a @BeforeEach para compatibilidad con JUnit5.', false)
    ])
    .setPoints(3);

  // Q32 · K3 · 3pt
  var q32 = form.addMultipleChoiceItem();
  q32.setTitle('▶  PREGUNTA 32   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn framework tiene la siguiente estructura de paquetes:\n\n  src/test/java/\n    stepdefinition/LoginSteps.java\n    stepdefinition/CheckoutSteps.java\n    tasks/IniciarSesion.java\n    interactions/IngresarCredenciales.java\n    userinterface/LoginPageUI.java\n  src/test/resources/\n    features/login.feature\n    features/checkout.feature\n    serenity.conf\n  src/main/java/\n    hooks/TestHooks.java\n    util/DataHelper.java\n\n¿Cómo se mapean estos paquetes a las tres capas ISTQB CTAL-TAE v2.0?')
    .setRequired(true)
    .setChoices([
      q32.createChoice('Todo en src/test pertenece a "Guiones de Prueba" y todo en src/main pertenece a "Librerías Base".', false),
      q32.createChoice('Guiones: features/ + stepdefinition/ + runner/. Librerías Base: hooks/ + util/ + serenity.conf. Lógica de Negocio: tasks/ + interactions/ + userinterface/.', true),
      q32.createChoice('Guiones: features/. Librerías Base: stepdefinition/ + hooks/ + serenity.conf. Lógica de Negocio: tasks/ + interactions/ + userinterface/ + util/.', false),
      q32.createChoice('El modelo ISTQB no especifica cómo se mapean paquetes Java a capas; la asignación es libre.', false)
    ])
    .setPoints(3);

  // Q33 · K3 · 3pt
  var q33 = form.addMultipleChoiceItem();
  q33.setTitle('▶  PREGUNTA 33   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUna "Question" de Serenity Screenplay es:\n\n  public class TituloActualDeLaPagina implements Question<String> {\n    @Override\n    public String answeredBy(Actor actor) {\n      return Text.of(TITULO_H1).viewedBy(actor).asString();\n    }\n  }\n\n¿En cuál capa ISTQB se ubica esta clase y por qué?')
    .setRequired(true)
    .setChoices([
      q33.createChoice('Capa de Guiones de Prueba, porque las preguntas son las verificaciones que se ejecutan en los pasos "Entonces" del escenario.', false),
      q33.createChoice('Capa de Lógica de Negocio, porque encapsula el conocimiento de qué estado de la UI observar (TITULO_H1 es un Target del dominio) y cómo recuperarlo, reutilizable en múltiples escenarios.', true),
      q33.createChoice('Capa de Librerías Base, porque Question es una interfaz del framework Serenity que forma parte de la infraestructura técnica.', false),
      q33.createChoice('Las Questions no pertenecen a ninguna capa ISTQB porque son un concepto exclusivo de Screenplay sin equivalente en el modelo de capas.', false)
    ])
    .setPoints(3);

  // Q34 · K3 · 3pt
  var q34 = form.addMultipleChoiceItem();
  q34.setTitle('▶  PREGUNTA 34   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn nuevo integrante del equipo pregunta: "¿Por qué tenemos tres capas si podríamos poner todo en los StepDefinitions y sería más simple?"\n\nEl líder técnico debe explicar las consecuencias de tener un StepDefinition con 500 líneas que incluye localizadores, lógica de negocio e infraestructura.\n\n¿Cuál argumento técnico es el MÁS SÓLIDO?')
    .setRequired(true)
    .setChoices([
      q34.createChoice('Los StepDefinitions con más de 100 líneas no compilan correctamente en Java por limitaciones del compilador.', false),
      q34.createChoice('Sin separación de capas, un cambio en un selector CSS obliga a buscar y editar en StepDefinitions de múltiples escenarios; una nueva funcionalidad duplica código de interacción; y los tests se vuelven imposibles de mantener a escala.', true),
      q34.createChoice('Maven no puede ejecutar StepDefinitions con más de 200 líneas debido a limitaciones de su classpath.', false),
      q34.createChoice('Poner todo en StepDefinitions es válido para proyectos pequeños pero Serenity impone la separación por requisito técnico en proyectos grandes.', false)
    ])
    .setPoints(3);

  // Q35 · K4 · 4pt
  var q35 = form.addMultipleChoiceItem();
  q35.setTitle('▶  PREGUNTA 35   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn framework Java Web tiene los siguientes síntomas:\n(A) Al cambiar el texto de un botón en la app, fallan 23 StepDefinitions que contienen By.xpath("//button[text()=\'Confirmar\']").\n(B) La misma lógica de "iniciar sesión como administrador" está duplicada en 15 StepDefinitions diferentes.\n(C) El runner de Cucumber importa directamente clases de Selenium (WebElement, By) en su paquete runner/.\n\n¿Cuál refactorización resuelve los tres síntomas aplicando el modelo de capas ISTQB?')
    .setRequired(true)
    .setChoices([
      q35.createChoice('Crear una clase BaseStepDefinition con los métodos comunes y hacer que todos los StepDefinitions la extiendan.', false),
      q35.createChoice('Mover el localizador del botón a un Target en UserInterface (resuelve A), extraer IniciarSesionComoAdmin como Task reutilizable (resuelve B), y eliminar las importaciones de Selenium del runner moviendo esa lógica a la capa de Lógica de Negocio (resuelve C).', true),
      q35.createChoice('Agregar una constante String TEXTO_BOTON_CONFIRMAR en una clase de constantes compartida y reemplazar el texto literal en los XPath.', false),
      q35.createChoice('Convertir los 23 XPath fallidos a selectores CSS porque los selectores CSS son inmunes a cambios de texto en los elementos.', false)
    ])
    .setPoints(4);

  // Q36 · K4 · 4pt
  var q36 = form.addMultipleChoiceItem();
  q36.setTitle('▶  PREGUNTA 36   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo debate la estructura del paquete "hooks" del framework. Tienen tres propuestas:\n(A) Un único @Before que inicializa ChromeDriver, configura el Actor, abre la URL base, carga datos de prueba desde la BD y configura el reporte de Allure.\n(B) Separar en: @Before para driver/Actor, @Before con tag @loadData para carga de datos, @AfterStep para captura de pantalla en fallo, @After para cierre del driver.\n(C) Eliminar los hooks y manejar todo el ciclo de vida del driver dentro de cada StepDefinition con setUp() y tearDown() manuales.\n\n¿Cuál propuesta se alinea MEJOR con los principios ISTQB CTAL-TAE v2.0 para la Capa de Librerías Base?')
    .setRequired(true)
    .setChoices([
      q36.createChoice('Propuesta A: centralizar todo en un único @Before garantiza que todas las configuraciones se ejecuten en el orden correcto.', false),
      q36.createChoice('Propuesta B: hooks especializados con responsabilidades únicas (Single Responsibility), ejecutados condicionalmente según etiquetas, son mantenibles, reutilizables y alineados con ISTQB.', true),
      q36.createChoice('Propuesta C: eliminar hooks y gestionar el driver en cada StepDefinition da máxima flexibilidad por escenario.', false),
      q36.createChoice('Propuesta A y B son equivalentes; la elección depende únicamente del tamaño del equipo.', false)
    ])
    .setPoints(4);

  // Q37 · K4 · 4pt
  var q37 = form.addMultipleChoiceItem();
  q37.setTitle('▶  PREGUNTA 37   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn auditor ISTQB revisa el framework y encuentra:\n(A) La clase DataHelper.java (utilidad de datos) contiene llamadas directas a WebDriver para hacer screenshots.\n(B) Los Tasks realizan assertions con assertThat() en lugar de retornar la verificación como una Question.\n(C) Los StepDefinitions inyectan directamente la instancia del ChromeDriver en lugar de usar el Actor con BrowseTheWeb.\n\n¿Cuál diagnóstico describe CORRECTAMENTE las violaciones de capa en los tres síntomas?')
    .setRequired(true)
    .setChoices([
      q37.createChoice('Los tres síntomas son violaciones de estilo de código pero no de arquitectura de capas ISTQB.', false),
      q37.createChoice('(A) mezcla responsabilidades de Librerías Base con lógica de UI de Negocio; (B) viola la separación Task/Question, los Tasks no deberían tener responsabilidad de verificación; (C) viola la Capa de Guiones de Prueba al acceder a infraestructura técnica de bajo nivel directamente en los steps.', true),
      q37.createChoice('Solo (C) es una violación real; (A) y (B) son prácticas aceptables en ISTQB para frameworks de escala pequeña.', false),
      q37.createChoice('(A) es la única violación grave; hacer screenshots en utilidades es un antipatrón crítico que hace falla el runner de Serenity.', false)
    ])
    .setPoints(4);


  // ─────────────────────────────────────────────────────────────────────────────
  // ◈  BLOQUE 5 · Integración Clases 1–4  (Q38–Q50 | 37 pt)
  // ─────────────────────────────────────────────────────────────────────────────
  form.addSectionHeaderItem()
    .setTitle('◈  BLOQUE 5 · Integración Clases 1–4 — Preguntas Cruzadas')
    .setHelpText('13 preguntas  ·  37 puntos  (5×K2 + 5×K3 + 3×K4)');

  // Q38 · K2 · 2pt
  var q38 = form.addMultipleChoiceItem();
  q38.setTitle('▶  PREGUNTA 38   ·   Nivel K2   ·   2 puntos\n\n¿Cuál es la relación correcta entre un archivo .feature de Cucumber y los StepDefinitions en el modelo ISTQB CTAL-TAE v2.0?')
    .setRequired(true)
    .setChoices([
      q38.createChoice('El .feature y los StepDefinitions pertenecen ambos a la Capa de Lógica de Negocio porque ambos describen comportamiento.', false),
      q38.createChoice('El .feature (Gherkin) pertenece a la Capa de Guiones de Prueba como especificación ejecutable; los StepDefinitions también están en esa capa como puentes que conectan el lenguaje natural con la Capa de Lógica de Negocio (Tasks/Interactions).', true),
      q38.createChoice('El .feature pertenece a la Capa de Librerías Base como recurso técnico, y los StepDefinitions a la Capa de Guiones.', false),
      q38.createChoice('No hay relación directa; los .feature y los StepDefinitions son artefactos independientes en capas separadas.', false)
    ])
    .setPoints(2);

  // Q39 · K2 · 2pt
  var q39 = form.addMultipleChoiceItem();
  q39.setTitle('▶  PREGUNTA 39   ·   Nivel K2   ·   2 puntos\n\n¿Cómo se relaciona el componente "Ability" de Screenplay (BrowseTheWeb) con la Capa de Librerías Base de ISTQB?')
    .setRequired(true)
    .setChoices([
      q39.createChoice('BrowseTheWeb es una Interaction de bajo nivel y pertenece a la Capa de Lógica de Negocio.', false),
      q39.createChoice('BrowseTheWeb es la capacidad técnica del Actor de usar WebDriver; al encapsular la infraestructura del navegador, actúa como el puente entre la Capa de Librerías Base (driver) y el Actor de la Capa de Guiones.', true),
      q39.createChoice('BrowseTheWeb pertenece a la Capa de Guiones de Prueba porque es usado directamente en los StepDefinitions.', false),
      q39.createChoice('BrowseTheWeb no tiene relación con ISTQB; es un concepto exclusivo de la API de Serenity sin correspondencia en el modelo de capas.', false)
    ])
    .setPoints(2);

  // Q40 · K2 · 2pt
  var q40 = form.addMultipleChoiceItem();
  q40.setTitle('▶  PREGUNTA 40   ·   Nivel K2   ·   2 puntos\n\n¿Cuál herramienta del stack tecnológico (Serenity, Cucumber, Selenium, Maven) tiene mayor correspondencia con cada capa ISTQB?')
    .setRequired(true)
    .setChoices([
      q40.createChoice('Selenium = Guiones, Cucumber = Librerías Base, Serenity = Lógica de Negocio, Maven = transversal.', false),
      q40.createChoice('Cucumber = Guiones de Prueba (features/steps), Serenity = Librerías Base + orquestación + reportes, Selenium = infraestructura dentro de Librerías Base, Maven = gestión transversal del ciclo de vida.', true),
      q40.createChoice('Maven = Guiones (define qué tests correr), Serenity = Lógica de Negocio, Selenium = Librerías Base, Cucumber = herramienta transversal.', false),
      q40.createChoice('Las herramientas no se mapean a capas ISTQB porque el modelo de capas es independiente del stack tecnológico elegido.', false)
    ])
    .setPoints(2);

  // Q41 · K2 · 2pt
  var q41 = form.addMultipleChoiceItem();
  q41.setTitle('▶  PREGUNTA 41   ·   Nivel K2   ·   2 puntos\n\nEn el flujo completo de ejecución de un escenario Serenity BDD, ¿cuál es el orden correcto de activación de los componentes?')
    .setRequired(true)
    .setChoices([
      q41.createChoice('Task → StepDefinition → .feature → Interaction → Target → Question', false),
      q41.createChoice('.feature (Gherkin) → Runner → StepDefinition → Task → Interaction → Target (UI) → Question (verificación)', true),
      q41.createChoice('Runner → Target → Interaction → Task → StepDefinition → .feature → Question', false),
      q41.createChoice('Hook @Before → .feature → Question → Task → Interaction → StepDefinition → Target', false)
    ])
    .setPoints(2);

  // Q42 · K2 · 2pt
  var q42 = form.addMultipleChoiceItem();
  q42.setTitle('▶  PREGUNTA 42   ·   Nivel K2   ·   2 puntos\n\n¿Cuál es la diferencia entre las esperas implícitas (implicitlyWait) y explícitas (WebDriverWait/WaitUntil) en Serenity BDD?')
    .setRequired(true)
    .setChoices([
      q42.createChoice('Las implícitas aplican a todo el script globalmente esperando que el elemento aparezca en el DOM; las explícitas esperan una condición específica (visible, clickeable, con texto) en un punto concreto del test.', true),
      q42.createChoice('Las esperas implícitas son más precisas y recomendadas; las explícitas se usan solo como último recurso.', false),
      q42.createChoice('Las esperas explícitas causan que el test siempre espere el timeout completo, haciendo el suite más lento.', false),
      q42.createChoice('Serenity BDD no soporta WebDriverWait; solo usa implicitlyWait definido en serenity.conf.', false)
    ])
    .setPoints(2);

  // Q43 · K3 · 3pt
  var q43 = form.addMultipleChoiceItem();
  q43.setTitle('▶  PREGUNTA 43   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn escenario de prueba falla con el error:\n"StaleElementReferenceException: stale element reference: element is not attached to the page document"\n\nEl error ocurre en la segunda llamada a Click.on(BOTON_ACEPTAR) dentro del mismo escenario. La primera llamada funciona correctamente.\n\n¿Cuál es la causa probable y la solución adecuada?')
    .setRequired(true)
    .setChoices([
      q43.createChoice('El Target BOTON_ACEPTAR tiene un selector incorrecto que solo funciona la primera vez que se usa.', false),
      q43.createChoice('Después de la primera acción, el DOM fue modificado por JavaScript (por ejemplo, una re-renderización) y la referencia al elemento Web quedó obsoleta. La solución es que Serenity/Screenplay re-localice el elemento en cada interacción, lo cual ocurre automáticamente al usar Target correctamente, o agregar una espera explícita antes de la segunda llamada.', true),
      q43.createChoice('StaleElementReferenceException indica que el driver perdió la sesión del navegador; se debe reiniciar el Actor.', false),
      q43.createChoice('El problema es que Click.on() no puede usarse dos veces con el mismo Target en un escenario; se deben crear Targets distintos para cada llamada.', false)
    ])
    .setPoints(3);

  // Q44 · K3 · 3pt
  var q44 = form.addMultipleChoiceItem();
  q44.setTitle('▶  PREGUNTA 44   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo tiene 80 escenarios de regresión que tardan 45 minutos en ejecutarse secuencialmente. El Product Owner solicita reducir el tiempo de ejecución a menos de 15 minutos.\n\nEl equipo propone ejecutar los escenarios en paralelo pero identifica que varias clases de StepDefinitions comparten una variable estática "actor" que es inicializada en @Before.\n\n¿Cuál es el cambio MÍNIMO necesario para habilitar la ejecución paralela correctamente?')
    .setRequired(true)
    .setChoices([
      q44.createChoice('Comprar una máquina con más cores para que la ejecución secuencial sea más rápida sin modificar el código.', false),
      q44.createChoice('Cambiar la variable estática "actor" a una variable de instancia (o usar ThreadLocal<Actor>) para garantizar que cada thread del pool paralelo tenga su propia instancia del Actor y su propio ChromeDriver.', true),
      q44.createChoice('Ejecutar los 80 escenarios en Selenium Grid con un nodo para que el servidor distribuya los tests automáticamente sin cambios en el código Java.', false),
      q44.createChoice('Dividir los 80 escenarios en 3 archivos .feature separados y ejecutar cada archivo en un proceso Maven independiente.', false)
    ])
    .setPoints(3);

  // Q45 · K3 · 3pt
  var q45 = form.addMultipleChoiceItem();
  q45.setTitle('▶  PREGUNTA 45   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl reporte de Serenity muestra que un escenario llamado "Proceso de compra completo" tiene las siguientes métricas:\n• Duración: 8 minutos\n• Pasos: 47 steps\n• Estado: PASS\n• Capturas: 47 screenshots\n\nEl equipo considera que este escenario es difícil de mantener y lento.\n\n¿Cuál refactorización ISTQB mejora la mantenibilidad SIN sacrificar cobertura?')
    .setRequired(true)
    .setChoices([
      q45.createChoice('Eliminar las capturas de pantalla automáticas de Serenity para reducir la duración del escenario.', false),
      q45.createChoice('Descomponer el escenario en escenarios más pequeños por funcionalidad (agregar al carrito, confirmar pago, verificar confirmación), cada uno con sus propios Tasks atómicos, reduciendo el alcance por escenario y facilitando el diagnóstico de fallos.', true),
      q45.createChoice('Convertir el escenario a una prueba JUnit pura sin Gherkin para reducir el overhead de Cucumber.', false),
      q45.createChoice('Aumentar los timeouts de Serenity para que los 8 minutos no sean reportados como lentos en el reporte.', false)
    ])
    .setPoints(3);

  // Q46 · K3 · 3pt
  var q46 = form.addMultipleChoiceItem();
  q46.setTitle('▶  PREGUNTA 46   ·   Nivel K3   ·   3 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn tester nuevo implementa la verificación de un mensaje de éxito directamente en el Task:\n\n  public class EnviarFormulario implements Task {\n    @Override\n    @Step("{0} envía el formulario y verifica el mensaje")\n    public <T extends Actor> void performAs(T actor) {\n      actor.attemptsTo(Click.on(BOTON_ENVIAR));\n      assertThat(Text.of(MENSAJE_EXITO).viewedBy(actor).asString())\n        .contains("Formulario enviado");\n    }\n  }\n\n¿Qué violación ISTQB existe en este código y cuál es la solución correcta?')
    .setRequired(true)
    .setChoices([
      q46.createChoice('No hay violación; es correcto verificar el resultado en el mismo Task que realiza la acción para mayor atomicidad.', false),
      q46.createChoice('La aserción (assertThat) pertenece a la responsabilidad de una Question, no de un Task. El Task debe solo ejecutar la acción; la verificación debe separarse en una Question<String> usada desde el StepDefinition con actor.should(seeThat()).', true),
      q46.createChoice('El problema es técnico: assertThat no está disponible dentro del método performAs() de Screenplay.', false),
      q46.createChoice('La violación es que @Step no debe usarse en Tasks que hacen aserciones; esta anotación es exclusiva de Tasks de acción pura.', false)
    ])
    .setPoints(3);

  // Q47 · K4 · 4pt
  var q47 = form.addMultipleChoiceItem();
  q47.setTitle('▶  PREGUNTA 47   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo debe diseñar el framework para un sistema bancario con las siguientes restricciones:\n(A) Diferentes tipos de usuarios (cliente, operador, auditor) tienen flujos de login distintos.\n(B) Los mismos datos de cuenta bancaria son usados en 40 escenarios distintos con variaciones.\n(C) El equipo de cumplimiento exige evidencia de cada paso con screenshot y log de datos.\n\n¿Cuál arquitectura de framework resuelve SIMULTÁNEAMENTE las tres restricciones aplicando principios ISTQB?')
    .setRequired(true)
    .setChoices([
      q47.createChoice('Crear tres runners de Cucumber separados (uno por tipo de usuario) y duplicar los escenarios que comparten datos de cuenta.', false),
      q47.createChoice('Diseñar un Task IniciarSesionComo(TipoUsuario) polimórfico (resuelve A), usar Scenario Outline con Examples tables para parametrizar los datos de cuenta (resuelve B), y configurar Serenity con @Steps + screenshots automáticos en @AfterStep en los hooks de Librerías Base (resuelve C).', true),
      q47.createChoice('Implementar una clase GodTask con switch-case para los tres tipos de usuario y generar manualmente los screenshots con File.write() en cada verificación.', false),
      q47.createChoice('Usar un único usuario genérico para simplificar el framework y generar los logs de evidencia con System.out.println() en cada step.', false)
    ])
    .setPoints(4);

  // Q48 · K4 · 4pt
  var q48 = form.addMultipleChoiceItem();
  q48.setTitle('▶  PREGUNTA 48   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nEl equipo detecta que el framework tiene los siguientes antipatrones simultáneos:\n(A) Los escenarios Gherkin tienen más de 20 pasos cada uno con detalles técnicos (XPath, IDs de campos).\n(B) Existe duplicación masiva: el mismo flujo de "buscar producto" está escrito 12 veces en 12 StepDefinitions distintos.\n(C) Los tests de dos módulos (Inventario y Facturación) comparten un @Before que inicializa datos de ambos módulos, causando que tests de Inventario fallen cuando la BD de Facturación no está disponible.\n\n¿Cuál plan de refactorización resuelve los tres antipatrones?')
    .setRequired(true)
    .setChoices([
      q48.createChoice('Reescribir todos los escenarios Gherkin en inglés para reducir la longitud del texto y reorganizar los @Before por módulo usando tags @inventario y @facturacion.', false),
      q48.createChoice('Reescribir los escenarios en Gherkin declarativo de alto nivel eliminando detalles técnicos (resuelve A); extraer el flujo de buscar producto como un Task BuscarProducto reutilizable (resuelve B); separar los @Before con tags @inventario y @facturacion para aislar las dependencias de datos (resuelve C).', true),
      q48.createChoice('Fusionar todos los StepDefinitions en una única clase GodStepDefs para eliminar la duplicación y centralizar toda la lógica.', false),
      q48.createChoice('Aumentar el timeout de conexión a la BD para que los fallos de Facturación no impacten los tests de Inventario.', false)
    ])
    .setPoints(4);

  // Q49 · K4 · 4pt
  var q49 = form.addMultipleChoiceItem();
  q49.setTitle('▶  PREGUNTA 49   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUna empresa decide incorporar el framework Java Web en su pipeline CI/CD. Se identifican los siguientes requerimientos:\n(A) Los tests deben ejecutarse en cada Pull Request pero sin bloquear el merge si los tests E2E son lentos.\n(B) El reporte de Serenity debe publicarse automáticamente en un servidor web accesible al equipo.\n(C) Los tests de smoke (etiqueta @smoke) deben ejecutarse en el entorno de staging inmediatamente después de cada deploy; los de regresión (@regression) solo de noche.\n\n¿Cuál configuración de CI/CD + Serenity resuelve los tres requerimientos?')
    .setRequired(true)
    .setChoices([
      q49.createChoice('Ejecutar todos los tests en un único stage del pipeline sin distinción de tags y publicar el reporte como artefacto ZIP descargable.', false),
      q49.createChoice('Configurar el pipeline con: stage de @smoke en paralelo al build (no-blocking, falla después del merge si fallan), stage de publicación del reporte HTML de Serenity en servidor web/GitHub Pages post-ejecución, y job nocturno de @regression con mvn verify -Dcucumber.filter.tags="@regression" apuntando a staging.', true),
      q49.createChoice('Desactivar los tests E2E del pipeline y ejecutarlos solo localmente antes de hacer el Pull Request para no afectar la velocidad de CI.', false),
      q49.createChoice('Usar dos proyectos Maven separados: uno para @smoke y otro para @regression, cada uno con su propio pom.xml y repositorio Git.', false)
    ])
    .setPoints(4);

  // Q50 · K4 · 4pt
  var q50 = form.addMultipleChoiceItem();
  q50.setTitle('▶  PREGUNTA 50   ·   Nivel K4   ·   4 puntos\n\n■  INFORMACIÓN DE CONTEXTO\nUn equipo de QA tiene que decidir la estrategia de mantenimiento del framework para el próximo año. Los datos disponibles son:\n• 40% de los fallos en el último trimestre fueron por selectores CSS/XPath desactualizados.\n• 30% fueron por cambios en el flujo de negocio no reflejados en los Tasks.\n• 20% fueron por problemas de entorno (driver incompatible, BD no disponible).\n• 10% fueron por errores genuinos en la aplicación (bugs encontrados).\n\nCon base en el análisis, ¿cuál estrategia de mantenimiento ISTQB tiene mayor impacto sobre la estabilidad del framework?')
    .setRequired(true)
    .setChoices([
      q50.createChoice('Priorizar la actualización manual de todos los selectores CSS/XPath después de cada sprint del equipo de desarrollo.', false),
      q50.createChoice('Coordinar con desarrollo para adoptar data-testid estáticos (elimina el 40% de fallos por selectores), implementar revisión de Tasks como parte del Definition of Done de cada historia de usuario (elimina el 30% por cambios de flujo), e integrar WebDriverManager + healthcheck de BD en el @Before (elimina el 20% de problemas de entorno). Total: 90% de fallos prevenibles.', true),
      q50.createChoice('Contratar un tester dedicado exclusivamente al mantenimiento del framework para actualizar selectores y flujos continuamente.', false),
      q50.createChoice('Reducir el número de tests automatizados al 50% más estable y eliminar los que fallan frecuentemente para mejorar la métrica de estabilidad.', false)
    ])
    .setPoints(4);


  // ─────────────────────────────────────────────────────────────────────────────
  // LOGGING
  // ─────────────────────────────────────────────────────────────────────────────
  Logger.log('═══════════════════════════════════════════════════════════');
  Logger.log('  EXAMEN FINAL — AUTO JAVA WEB v3  ·  CREADO EXITOSAMENTE');
  Logger.log('═══════════════════════════════════════════════════════════');
  Logger.log('  URL de edición : ' + form.getEditUrl());
  Logger.log('  URL publicada  : ' + form.getPublishedUrl());
  Logger.log('───────────────────────────────────────────────────────────');
  Logger.log('  DISTRIBUCIÓN DE PREGUNTAS:');
  Logger.log('  K2 × 20 preguntas (2 pt c/u) =  40 pt');
  Logger.log('     Bloque 1: Q1, Q2, Q3');
  Logger.log('     Bloque 2: Q7, Q8, Q9');
  Logger.log('     Bloque 3: Q14, Q15, Q16, Q17');
  Logger.log('     Bloque 4: Q25, Q26, Q27, Q28, Q29');
  Logger.log('     Bloque 5: Q38, Q39, Q40, Q41, Q42');
  Logger.log('  K3 × 18 preguntas (3 pt c/u) =  54 pt');
  Logger.log('     Bloque 1: Q4, Q5');
  Logger.log('     Bloque 2: Q10, Q11');
  Logger.log('     Bloque 3: Q18, Q19, Q20, Q21');
  Logger.log('     Bloque 4: Q30, Q31, Q32, Q33, Q34');
  Logger.log('     Bloque 5: Q43, Q44, Q45, Q46');
  Logger.log('  K4 × 12 preguntas (4 pt c/u) =  48 pt');
  Logger.log('     Bloque 1: Q6');
  Logger.log('     Bloque 2: Q12, Q13');
  Logger.log('     Bloque 3: Q22, Q23, Q24');
  Logger.log('     Bloque 4: Q35, Q36, Q37');
  Logger.log('     Bloque 5: Q47, Q48, Q49, Q50');
  Logger.log('───────────────────────────────────────────────────────────');
  Logger.log('  PUNTUACIÓN TOTAL : 142 puntos');
  Logger.log('  MÍNIMO APROBADO  : 85 puntos (60%)');
  Logger.log('  DURACIÓN         : 2 horas');
  Logger.log('───────────────────────────────────────────────────────────');
  Logger.log('  TEMA OSCURO — Aplicar manualmente en Google Forms:');
  Logger.log('  Header background : #1A237E  (azul profundo ISTQB)');
  Logger.log('  Page background   : #212121  (casi negro)');
  Logger.log('  Accent / Button   : #7C4DFF  (violeta premium)');
  Logger.log('  Font              : Raleway');
  Logger.log('═══════════════════════════════════════════════════════════');
}
