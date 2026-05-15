/**
 * examen_java_web_v2.gs
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 *  Examen Teórico · Automatización Web Java · Clases 1–4
 *  Estilo ISTQB CTAL-TAE v2.0
 *
 *  Distribución de puntos:
 *  ┌──────┬──────────┬─────┬─────────┬───────────────────────────┐
 *  │ Nivel│ Preguntas│ Pts │  Total  │ Tipo                      │
 *  ├──────┼──────────┼─────┼─────────┼───────────────────────────┤
 *  │  K1  │    20    │  1  │  20 pt  │ Recuerdo · sin contexto   │
 *  │  K2  │    14    │  2  │  28 pt  │ Comprensión · con contexto│
 *  │  K3  │     6    │  3  │  18 pt  │ Análisis · contexto comp. │
 *  ├──────┼──────────┼─────┼─────────┼───────────────────────────┤
 *  │ TOTAL│    40    │  –  │  66 pt  │ Opción única (radio)      │
 *  └──────┴──────────┴─────┴─────────┴───────────────────────────┘
 *
 *  Instrucciones de uso:
 *  1. Ir a https://script.google.com → "Nuevo proyecto"
 *  2. Pegar el contenido de este archivo y guardar
 *  3. Ejecutar la función  crearExamenJavaWeb()
 *  4. Autorizar los permisos cuando el IDE lo solicite
 *  5. Ver URLs del formulario en:  Ver → Registros de ejecución
 *
 *  DISEÑO OSCURO (aplicar manualmente en Google Forms):
 *  → Abrir el formulario como editor
 *  → Clic en el ícono de paleta (esquina superior derecha)
 *  → Personalizar tema:
 *     · Color de encabezado : #1A237E  (azul profundo)
 *     · Color de fondo      : #212121  (carbón)
 *     · Fuente de texto     : Playfair Display o Raleway
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

// ══════════════════════════════════════════════════════════════════
//  FUNCIÓN PRINCIPAL
// ══════════════════════════════════════════════════════════════════
function crearExamenJavaWeb() {

  // ── Creación y configuración del formulario ────────────────────
  var form = FormApp.create('EXAMEN TEÓRICO — Automatización Web Java (Clases 1–4)');

  form.setDescription(
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n' +
    '   EVALUACIÓN TEÓRICA · ISTQB CTAL-TAE v2.0 · 66 PUNTOS\n' +
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n' +
    '  ◆  K1 · 20 preguntas · 1 punto c/u  ·  Recuerdo\n' +
    '  ◆  K2 · 14 preguntas · 2 puntos c/u ·  Comprensión (con contexto)\n' +
    '  ◆  K3 ·  6 preguntas · 3 puntos c/u ·  Análisis    (con contexto)\n\n' +
    '  Tiempo sugerido: 60 minutos\n' +
    '  Todas las preguntas son de opción única (seleccione UNA respuesta).\n\n' +
    '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━'
  );

  form.setIsQuiz(true);
  form.setCollectEmail(true);
  form.setLimitOneResponsePerUser(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    '✔  Su examen fue enviado correctamente.\n' +
    'El instructor publicará la nota final una vez revisadas todas las respuestas.\n' +
    '¡Muchas gracias por participar!'
  );

  // ── Contador global de preguntas ───────────────────────────────
  var numPregunta = 0;

  // ── Helper: construye el título con encabezado profesional ──────
  /**
   * @param {number} nivel  - 1, 2 o 3
   * @param {string} texto  - Enunciado de la pregunta
   * @param {string} [ctx]  - Texto del contexto (K2 y K3 solamente)
   */
  function tituloQ(nivel, texto, ctx) {
    numPregunta++;
    var pts    = nivel === 1 ? '1 punto'  : (nivel === 2 ? '2 puntos' : '3 puntos');
    var header = '▶  PREGUNTA ' + numPregunta + '   ·   Nivel K' + nivel + '   ·   ' + pts;
    var linea  = '─────────────────────────────────────────────────────────────';
    if (ctx) {
      return (
        header + '\n' + linea + '\n\n' +
        '■  INFORMACIÓN DE CONTEXTO\n\n' + ctx + '\n\n' +
        linea + '\n\n' +
        texto
      );
    }
    return header + '\n' + linea + '\n\n' + texto;
  }

  /** K1 – Opción única, 1 pt, sin contexto */
  function k1(texto, opciones, correcta) {
    var item = form.addMultipleChoiceItem();
    item.setTitle(tituloQ(1, texto));
    item.setPoints(1);
    item.setRequired(true);
    item.setChoices(opciones.map(function(op, i) {
      return item.createChoice(op, i === correcta);
    }));
  }

  /** K2 – Opción única, 2 pt, con contexto */
  function k2(ctx, texto, opciones, correcta) {
    var item = form.addMultipleChoiceItem();
    item.setTitle(tituloQ(2, texto, ctx));
    item.setPoints(2);
    item.setRequired(true);
    item.setChoices(opciones.map(function(op, i) {
      return item.createChoice(op, i === correcta);
    }));
  }

  /** K3 – Opción única, 3 pt, contexto complejo */
  function k3(ctx, texto, opciones, correcta) {
    var item = form.addMultipleChoiceItem();
    item.setTitle(tituloQ(3, texto, ctx));
    item.setPoints(3);
    item.setRequired(true);
    item.setChoices(opciones.map(function(op, i) {
      return item.createChoice(op, i === correcta);
    }));
  }

  /** Encabezado de sección */
  function seccion(titulo, ayuda) {
    form.addSectionHeaderItem()
      .setTitle('◈  ' + titulo)
      .setHelpText(ayuda || '');
  }


  // ════════════════════════════════════════════════════════════════
  //  NIVEL K1 — RECUERDO  (20 preguntas × 1 pt = 20 pt)
  // ════════════════════════════════════════════════════════════════
  seccion(
    'NIVEL K1 — Recuerdo  │  1 punto por pregunta',
    'Preguntas de reconocimiento y recuerdo directo. No hay contexto adicional. ' +
    'Seleccione la única opción correcta.'
  );

  // ── Clase 1: Introducción e Instalación ──────────────────────
  k1(
    '¿Cuál de las siguientes herramientas proporciona la capacidad de controlar ' +
    'un navegador web mediante código Java?',
    [
      'JUnit 5',
      'Selenium WebDriver',
      'Cucumber',
      'Allure Report'
    ],
    1   // Selenium WebDriver
  );

  k1(
    '¿Qué archivo de configuración define las dependencias y los plugins de compilación ' +
    'en un proyecto Maven?',
    [
      'settings.gradle',
      'build.xml',
      'pom.xml',
      'serenity.properties'
    ],
    2   // pom.xml
  );

  k1(
    '¿Qué significa el acrónimo BDD en el contexto de la automatización de pruebas?',
    [
      'Backend-Driven Design',
      'Binary Data Definition',
      'Behavior-Driven Development',
      'Build-Deploy-Debug'
    ],
    2   // Behavior-Driven Development
  );

  k1(
    '¿Cuál es el lenguaje natural estructurado que usa Cucumber para describir los escenarios?',
    [
      'YAML',
      'JSON',
      'Gherkin',
      'Markdown'
    ],
    2   // Gherkin
  );

  k1(
    '¿Qué framework del curso genera automáticamente reportes HTML detallados ' +
    'e implementa el Patrón Screenplay?',
    [
      'JUnit 5',
      'Serenity BDD',
      'TestNG',
      'Mockito'
    ],
    1   // Serenity BDD
  );

  // ── Clase 2: Arquitectura del Framework ──────────────────────
  k1(
    '¿Cuál es la responsabilidad principal de los objetos de la clase Task ' +
    'en el Patrón Screenplay?',
    [
      'Definir los localizadores CSS o XPath del SUT',
      'Verificar el estado de la UI después de una acción',
      'Representar acciones de alto nivel que realiza el Actor sobre el SUT',
      'Ejecutar los casos de prueba y generar reportes'
    ],
    2   // Representar acciones de alto nivel
  );

  k1(
    '¿En qué carpeta del framework se ubican los archivos .feature de Gherkin?',
    [
      'test/stepdefinition/',
      'main/tasks/',
      'test/resources/features/',
      'test/runner/'
    ],
    2   // test/resources/features/
  );

  k1(
    '¿Qué método del Actor en Serenity Screenplay se invoca para ejecutar una Task ' +
    'o una Interaction?',
    [
      'actor.perform()',
      'actor.execute()',
      'actor.answeredBy()',
      'actor.attemptsTo()'
    ],
    3   // actor.attemptsTo()
  );

  k1(
    '¿Cuál dependencia Maven habilita la integración entre Serenity BDD y Cucumber 7?',
    [
      'selenium-java',
      'serenity-core',
      'serenity-cucumber7',
      'junit-platform-launcher'
    ],
    2   // serenity-cucumber7
  );

  k1(
    '¿En qué carpeta del framework Screenplay se recomienda centralizar los objetos Target del SUT?',
    [
      'tasks/',
      'interactions/',
      'stepdefinition/',
      'userinterface/'
    ],
    3   // userinterface/
  );

  // ── Clase 3: Selenium y Localizadores ────────────────────────
  k1(
    '¿Qué representa el DOM (Document Object Model) en el contexto de la automatización web?',
    [
      'El código fuente de la aplicación almacenado en el servidor',
      'Un árbol de nodos en memoria que representa la estructura HTML de la página',
      'El protocolo de comunicación entre el navegador y el servidor web',
      'El conjunto de reglas CSS que determinan la apariencia visual del sitio'
    ],
    1   // Árbol de nodos HTML
  );

  k1(
    '¿Cuál selector CSS localiza un elemento HTML por su atributo ID?',
    [
      '.login-button',
      'input[type="text"]',
      '#login-button',
      'button > span'
    ],
    2   // #login-button
  );

  k1(
    '¿Qué significa "//" al inicio de una expresión XPath?',
    [
      'Selecciona exclusivamente el elemento raíz <html>',
      'Indica que el XPath es absoluto y parte desde /html',
      'Busca el elemento en cualquier nivel del árbol DOM',
      'Selecciona todos los atributos del nodo indicado'
    ],
    2   // Busca en cualquier nivel
  );

  k1(
    '¿Qué clase de Selenium encapsula la estrategia de localización (ID, CSS, XPath, etc.)?',
    [
      'WebDriver',
      'WebElement',
      'By',
      'Actions'
    ],
    2   // By
  );

  k1(
    '¿Cuál localizador de Selenium es el más estable y recomendado cuando el elemento ' +
    'lo tiene disponible y es único en la página?',
    [
      'XPath absoluto',
      'ClassName',
      'TagName',
      'ID'
    ],
    3   // ID
  );

  // ── Clase 4: Capas ISTQB ──────────────────────────────────────
  k1(
    'Según ISTQB CTAL-TAE v2.0, ¿cuántas capas componen el modelo de un ' +
    'framework de automatización de pruebas?',
    [
      'Dos',
      'Tres',
      'Cuatro',
      'Cinco'
    ],
    1   // Tres
  );

  k1(
    '¿Cuál carpeta del framework pertenece a la capa "Guiones de Prueba" (Test Script Layer)?',
    [
      'main/tasks/',
      'main/interactions/',
      'test/resources/features/',
      'main/userinterface/'
    ],
    2   // test/resources/features/
  );

  k1(
    '¿Qué anotación de Cucumber mapea un paso Gherkin que comienza con la palabra "Cuando" (When)?',
    [
      '@Given',
      '@Step',
      '@Then',
      '@When'
    ],
    3   // @When
  );

  k1(
    '¿En cuál capa ISTQB CTAL-TAE v2.0 se ubica el archivo de configuración serenity.conf?',
    [
      'Guiones de Prueba (Test Script Layer)',
      'Lógica de Negocio (Business Logic Layer)',
      'Librerías Base (Support Libraries Layer)',
      'Capa de Presentación'
    ],
    2   // Librerías Base
  );

  k1(
    '¿Qué método del Actor permite obtener el estado del SUT (verificación) ' +
    'en el Patrón Screenplay?',
    [
      'actor.attemptsTo()',
      'actor.remember()',
      'actor.wasAbleTo()',
      'actor.answeredBy()'
    ],
    3   // actor.answeredBy()
  );


  // ════════════════════════════════════════════════════════════════
  //  NIVEL K2 — COMPRENSIÓN  (14 preguntas × 2 pt = 28 pt)
  // ════════════════════════════════════════════════════════════════
  seccion(
    'NIVEL K2 — Comprensión  │  2 puntos por pregunta',
    'Cada pregunta incluye una Información de Contexto. ' +
    'Lea el contexto completo antes de seleccionar la opción correcta. ' +
    'Seleccione UNA opción.'
  );

  // ── K2 - Q21 ──────────────────────────────────────────────────
  k2(
    'Ana es QA manual en una empresa que ejecuta 200 casos de regresión por sprint. ' +
    'El ciclo completo tarda 3 días y el equipo libera nuevas versiones cada 2 semanas. ' +
    'El gerente le pide definir cuáles casos automatizar primero.',

    '¿Cuál criterio NO es relevante para priorizar la automatización de un caso de prueba?',
    [
      'Frecuencia de ejecución del caso en el ciclo de regresión',
      'Estabilidad de la funcionalidad cubierta por el caso',
      'El nombre del desarrollador que implementó la funcionalidad bajo prueba',
      'Esfuerzo estimado de mantenimiento del script automatizado'
    ],
    2   // El nombre del desarrollador
  );

  // ── K2 - Q22 ──────────────────────────────────────────────────
  k2(
    'Pedro configura por primera vez el proyecto Maven con las dependencias de Selenium y ' +
    'Serenity BDD en el pom.xml. Al ejecutar los tests, el WebDriver no encuentra el ' +
    'navegador Chrome y lanza una excepción en tiempo de ejecución. El pom.xml tiene ' +
    'correctamente declaradas las dependencias de Serenity y Selenium, y el .feature ' +
    'tiene todos los pasos implementados en el step definition.',

    '¿Cuál es la causa más probable del problema?',
    [
      'El archivo pom.xml no incluye la dependencia serenity-core',
      'Los archivos .feature tienen pasos sin implementar en el step definition',
      'No se configuró WebDriverManager para gestionar automáticamente el driver de Chrome',
      'La anotación @Before no está importada correctamente en la clase de hooks'
    ],
    2   // WebDriverManager no configurado
  );

  // ── K2 - Q23 ──────────────────────────────────────────────────
  k2(
    'Laura implementa la funcionalidad de login para el Patrón Screenplay: el Actor ' +
    'debe escribir el email, la contraseña y hacer clic en "Ingresar". Escribe la lógica ' +
    'con llamadas directas a driver.findElement(By.id("email")).sendKeys(email) dentro ' +
    'del método @When del step definition.',

    '¿Dónde es correcto ubicar esta lógica según la arquitectura Screenplay del curso?',
    [
      'En el archivo .feature, como un paso parametrizado de Gherkin',
      'Directamente en el método @When del step definition',
      'En una clase Interaction dentro de interactions/, invocada por una Task en tasks/',
      'En el archivo serenity.conf, como configuración de la acción'
    ],
    2   // Interaction → Task
  );

  // ── K2 - Q24 ──────────────────────────────────────────────────
  k2(
    'Carlos escribe su primer archivo .feature para el módulo de login. ' +
    'El escenario quedó así:\n\n' +
    '  Scenario: Login exitoso\n' +
    '  Given navegar a https://app.com/login\n' +
    '  When driver.findElement(By.id("email")).sendKeys("user@test.com")\n' +
    '  Then driver.findElement(By.id("submit")).click()',

    '¿Cuál es el principal problema con este escenario Gherkin?',
    [
      'El escenario usa "Scenario" en inglés en lugar de "Escenario" en español',
      'Los pasos mezclan código Java de automatización con lenguaje Gherkin de negocio',
      'El escenario no tiene ningún paso de verificación (Then/Entonces)',
      'La URL del SUT no debe incluirse directamente en un archivo .feature'
    ],
    1   // Mezcla código Java con Gherkin
  );

  // ── K2 - Q25 ──────────────────────────────────────────────────
  k2(
    'El HTML del botón de login es:\n' +
    '<button id="btn-login" class="btn primary" data-testid="login-btn">\n\n' +
    'El equipo de desarrollo informa que en la próxima versión el ID y la clase CSS ' +
    'cambiarán, pero el atributo data-testid está protegido por contrato de equipo ' +
    'y no cambiará entre versiones.',

    '¿Cuál localizador garantiza la mayor estabilidad del script ante el cambio anunciado?',
    [
      '#btn-login',
      '.btn.primary',
      'button[data-testid="login-btn"]',
      'By.xpath("//button[@class=\'btn primary\']")'
    ],
    2   // data-testid
  );

  // ── K2 - Q26 ──────────────────────────────────────────────────
  k2(
    'Valentina necesita localizar el mensaje de error en este fragmento HTML:\n\n' +
    '  <div class="form-group">\n' +
    '    <label>Email</label>\n' +
    '    <input id="email" type="text">\n' +
    '    <span class="error-msg">El email es requerido</span>\n' +
    '  </div>\n\n' +
    'El selector By.className("error-msg") falla porque existen múltiples ' +
    '<span class="error-msg"> en distintos campos de la página.',

    '¿Cuál expresión XPath localiza con precisión el <span> de error que sigue ' +
    'al <input id="email">?',
    [
      '//span[@class="error-msg"]',
      '//input[@id="email"]/following-sibling::span',
      '//div[@class="form-group"]/span[1]',
      '/html/body/div/span[@class="error-msg"]'
    ],
    1   // following-sibling
  );

  // ── K2 - Q27 ──────────────────────────────────────────────────
  k2(
    'Miguel trabaja en un framework con 50 step definitions que usan ' +
    'By.id("email") codificado como String directamente en el código Java. ' +
    'El equipo de UI cambia el atributo id a "user-email". Miguel debe actualizar ' +
    'manualmente 50 archivos distintos.',

    '¿Qué práctica del Patrón Screenplay habría evitado completamente este problema?',
    [
      'Usar XPath absoluto en lugar de CSS o ID para todos los localizadores',
      'Definir el localizador en una constante Target en userinterface/ y referenciarlo ' +
        'desde todas las Tasks e Interactions',
      'Escribir el selector directamente en el .feature como parámetro del escenario',
      'Crear una copia del localizador en cada step definition con un comentario explicativo'
    ],
    1   // Target en userinterface/
  );

  // ── K2 - Q28 ──────────────────────────────────────────────────
  k2(
    'El equipo agrega un módulo al framework que lee parámetros de configuración ' +
    'desde archivos YAML (URLs, credenciales de entorno, timeouts). Este módulo no ' +
    'conoce la estructura interna del SUT ni contiene lógica de negocio; solo provee ' +
    'utilidades de carga de datos compartidas por todo el framework.',

    '¿En cuál capa ISTQB CTAL-TAE v2.0 corresponde ubicar este módulo?',
    [
      'Guiones de Prueba (Test Script Layer), junto con los archivos .feature',
      'Lógica de Negocio (Business Logic Layer), junto con tasks/ e interactions/',
      'Librerías Base (Support Libraries Layer), junto con los hooks y utilidades del framework',
      'En una cuarta capa de infraestructura, fuera del modelo ISTQB'
    ],
    2   // Librerías Base
  );

  // ── K2 - Q29 ──────────────────────────────────────────────────
  k2(
    'Sofía simplifica la estructura del framework colocando el código de inicialización ' +
    'del Actor y el cierre del navegador directamente dentro de los métodos @Given y ' +
    '@Then de los step definitions, sin crear una clase de hooks separada.',

    '¿Cuál es la principal consecuencia de este enfoque según la arquitectura del curso?',
    [
      'JUnit 5 no ejecutará el código de ciclo de vida dentro de los step definitions',
      'El navegador no se cerrará si el escenario falla antes de llegar al paso @Then',
      'Se mezcla la responsabilidad del ciclo de vida con la lógica de prueba en los ' +
        'step definitions, violando la separación de capas',
      'Cucumber no reconocerá la inicialización del Actor fuera de la clase runner'
    ],
    2   // Violación de separación de capas
  );

  // ── K2 - Q30 ──────────────────────────────────────────────────
  k2(
    'Roberto ejecuta los tests en dos ambientes: desarrollo (https://dev.app.com) y ' +
    'producción (https://app.com). Los scripts deben funcionar en ambos sin modificar ' +
    'el código Java ni los archivos .feature. El equipo usa integración continua con ' +
    'configuraciones distintas por ambiente.',

    '¿Cuál es la forma correcta de gestionar la URL base en el framework del curso?',
    [
      'Crear dos ramas de Git con la URL codificada directamente en los step definitions',
      'Parametrizar la URL base en serenity.conf y seleccionarla mediante variable de entorno',
      'Duplicar todos los archivos .feature con la URL de cada ambiente en los pasos Gherkin',
      'Crear una clase Java distinta por ambiente que sobreescribe los step definitions'
    ],
    1   // serenity.conf + variable de entorno
  );

  // ── K2 - Q31 ──────────────────────────────────────────────────
  k2(
    'El equipo de QA automatizó 500 casos de prueba end-to-end con Selenium. ' +
    'La suite tarda 4 horas en ejecutarse y el equipo de desarrollo no recibe ' +
    'retroalimentación oportuna sobre regresiones. El arquitecto propone reestructurar ' +
    'la estrategia de pruebas.',

    '¿Qué principio de la pirámide de pruebas respalda la propuesta del arquitecto?',
    [
      'Automatizar primero las pruebas E2E garantiza la mayor cobertura posible del sistema',
      'La base de la pirámide debe concentrar más pruebas unitarias y de integración rápidas; ' +
        'las E2E deben ser pocas y bien enfocadas',
      'El número de pruebas automatizadas debe ser igual en todos los niveles de la pirámide',
      'Las pruebas E2E con Selenium son siempre más confiables que las pruebas unitarias'
    ],
    1   // Pirámide: más unitarias, pocas E2E
  );

  // ── K2 - Q32 ──────────────────────────────────────────────────
  k2(
    'El campo de email en la página tiene este HTML:\n' +
    '<input class="form-control" type="email" id="userEmail" name="email">\n\n' +
    'El selector input.form-control falla intermitentemente porque hay varios campos ' +
    'con esa clase en la misma página.',

    '¿Cuál selector CSS resuelve la ambigüedad localizando únicamente el campo de email?',
    [
      '.form-control',
      'input.form-control',
      'input[type="email"][name="email"]',
      'input[placeholder]'
    ],
    2   // input[type="email"][name="email"]
  );

  // ── K2 - Q33 ──────────────────────────────────────────────────
  k2(
    'Diego revisa el framework y encuentra step definitions con este código:\n\n' +
    '  @When("el usuario hace clic en el botón registrar")\n' +
    '  public void clickRegistrar() {\n' +
    '      WebDriver driver = DriverManager.getDriver();\n' +
    '      driver.findElement(By.id("btn-register")).click();\n' +
    '  }',

    '¿Qué problema arquitectónico tiene esta implementación?',
    [
      'La anotación @When es incorrecta; debería ser @Step para acciones del usuario',
      'El localizador By.id() no es compatible con Selenium WebDriver 4',
      'El step definition accede directamente al WebDriver y al localizador, violando ' +
        'la separación de capas del Patrón Screenplay',
      'El método requiere el parámetro Actor como primer argumento en el Patrón Screenplay'
    ],
    2   // Violación de separación: step definition accede a WebDriver
  );

  // ── K2 - Q34 ──────────────────────────────────────────────────
  k2(
    'El hook @Before inicializa al Actor de la siguiente forma:\n' +
    '  actor = Actor.named("QA Tester");\n\n' +
    'Al ejecutar la primera Task "AbrirAplicacion" — que internamente usa ' +
    'BrowseTheWeb.as(actor) — el test falla con la excepción:\n' +
    '  CannotBrowseTheWebException',

    '¿Cuál es la causa del error?',
    [
      'El nombre del Actor debe estar vacío para ejecutar tasks de navegación web',
      'La Task debe estar ubicada en la carpeta hooks/ para acceder a BrowseTheWeb',
      'El Actor no tiene asignada la Ability BrowseTheWeb.with(driver) antes de ejecutar la Task',
      'El método BrowseTheWeb.as() requiere dos parámetros: el actor y la URL base'
    ],
    2   // Actor sin Ability BrowseTheWeb
  );


  // ════════════════════════════════════════════════════════════════
  //  NIVEL K3 — ANÁLISIS  (6 preguntas × 3 pt = 18 pt)
  // ════════════════════════════════════════════════════════════════
  seccion(
    'NIVEL K3 — Análisis  │  3 puntos por pregunta',
    'Las preguntas de este nivel presentan escenarios complejos y requieren análisis, ' +
    'evaluación y síntesis de los conceptos del curso. Lea con detenimiento el contexto ' +
    'completo. Seleccione UNA opción.'
  );

  // ── K3 - Q35 ──────────────────────────────────────────────────
  k3(
    'Un equipo automatiza un flujo de tres módulos con el Patrón Screenplay:\n\n' +
    '  1) Login en el módulo A → obtiene un token JWT\n' +
    '  2) Creación de pedido en el módulo B → requiere el token del paso 1\n' +
    '  3) Verificación del pedido en el módulo C → requiere el ID del pedido del paso 2\n\n' +
    'El desarrollador guarda el token JWT en una variable local Java dentro del método ' +
    '@Given del step definition. Al ejecutar el paso @When del módulo B, el token ' +
    'no está disponible porque la variable local quedó fuera de scope.',

    '¿Cuál es el diseño correcto en Screenplay para compartir datos entre pasos ' +
    'de un mismo escenario?',
    [
      'Usar variables estáticas en una clase compartida entre todos los step definitions',
      'Almacenar el token en el archivo serenity.conf para que sea accesible a todos ' +
        'los módulos del framework',
      'El Actor debe usar actor.remember("token", jwt) para almacenarlo y ' +
        'actor.recall("token") para recuperarlo en pasos posteriores',
      'Unir todos los step definitions en una única clase para compartir ' +
        'variables de instancia'
    ],
    2   // actor.remember() / actor.recall()
  );

  // ── K3 - Q36 ──────────────────────────────────────────────────
  k3(
    'Al auditar el framework, se encuentran archivos .feature con pasos como:\n\n' +
    '  When el usuario hace clic en By.xpath("//button[@id=\'submit\']")\n\n' +
    'Los step definitions correspondientes son:\n\n' +
    '  actor.attemptsTo(\n' +
    '    Click.on(Target.the("submit")\n' +
    '      .located(By.xpath("//button[@id=\'submit\']")))\n' +
    '  );\n\n' +
    'El equipo argumenta que así los .feature son "más explícitos" sobre qué elemento ' +
    'se interactúa.',

    '¿Qué principio del Patrón Screenplay y de ISTQB CTAL-TAE v2.0 se está violando ' +
    'con los archivos .feature escritos de esta manera?',
    [
      'El Actor no puede ejecutar acciones de tipo Click desde un step definition',
      'El localizador XPath en el .feature expone detalles técnicos de implementación ' +
        'en la capa de Guiones de Prueba, violando la separación entre capas del modelo ISTQB',
      'La dependencia serenity-screenplay no soporta la combinación de @When y Click.on()',
      'Los archivos .feature no pueden contener XPath; solo se permiten selectores CSS'
    ],
    1   // Exposición de detalles técnicos en la capa de Guiones de Prueba
  );

  // ── K3 - Q37 ──────────────────────────────────────────────────
  k3(
    'Una empresa mantiene un framework donde:\n\n' +
    '  • Los step definitions invocan WebDriver directamente (driver.click(), driver.sendKeys())\n' +
    '  • Los localizadores están codificados como String en cada step definition\n' +
    '  • Los hooks gestionan correctamente el ciclo de vida\n\n' +
    'Después de 1 año y 300 step definitions, el equipo reporta que cualquier cambio ' +
    'de UI requiere actualizar decenas de archivos y el tiempo de mantenimiento ' +
    'supera al de desarrollo de nuevos scripts.',

    '¿Cuál afirmación describe mejor el impacto de este diseño y la corrección ' +
    'según ISTQB CTAL-TAE v2.0?',
    [
      'El framework es más eficiente porque elimina capas intermedias que añaden ' +
        'overhead en el tiempo de ejecución',
      'El framework es aceptable; el único cambio necesario es documentar los step ' +
        'definitions con comentarios Javadoc para facilitar la búsqueda de localizadores',
      'La duplicación de localizadores y la mezcla de responsabilidades incrementan el ' +
        'costo de mantenimiento; la solución es centralizar localizadores en Target de ' +
        'userinterface/ y delegar acciones a interactions/ y tasks/',
      'El framework no puede ejecutarse con Serenity BDD porque Serenity requiere ' +
        'obligatoriamente el Patrón Screenplay'
    ],
    2   // Centralizar en Target + separar capas
  );

  // ── K3 - Q38 ──────────────────────────────────────────────────
  k3(
    'Un equipo automatiza una aplicación bancaria con alta seguridad. El HTML de los ' +
    'campos de formulario se regenera dinámicamente en cada sesión:\n\n' +
    '  • Los IDs son autogenerados (ej: field_2a4f8b)\n' +
    '  • Las clases CSS varían según el tema del usuario\n' +
    '  • Los atributos aria-label son estables por normas de accesibilidad corporativa\n' +
    '    (ej: aria-label="Número de cuenta")\n\n' +
    'El equipo usa By.id(campoId) pero los tests fallan intermitentemente. ' +
    'Proponen tres soluciones:\n' +
    '  A) XPath absoluto desde /html/body\n' +
    '  B) CSS basado en aria-label: input[aria-label="Número de cuenta"]\n' +
    '  C) Actualizar los IDs en el Target antes de cada sprint mediante búsqueda manual',

    '¿Cuál solución garantiza la máxima estabilidad sin depender de coordinación ' +
    'manual con el equipo de desarrollo?',
    [
      'Solución A: XPath absoluto, ya que no depende de atributos dinámicos del elemento',
      'Solución B: CSS basado en aria-label, porque ese atributo es estable por contrato ' +
        'de accesibilidad corporativa',
      'Solución C: actualizar IDs antes de cada sprint mediante búsqueda en el DOM',
      'Ninguna es válida; la aplicación debe corregirse para usar IDs estáticos'
    ],
    1   // aria-label estable
  );

  // ── K3 - Q39 ──────────────────────────────────────────────────
  k3(
    'Se deben agregar al framework tres nuevos componentes:\n\n' +
    '  (1) Una clase que lee parámetros de conexión a la base de datos desde un ' +
    'archivo .properties — no conoce la estructura del SUT.\n\n' +
    '  (2) Una clase que inserta registros de precondición directamente en la base de ' +
    'datos del SUT antes de cada escenario — conoce el esquema de tablas del SUT.\n\n' +
    '  (3) Una clase que ejecuta queries SQL para verificar el estado de la base de ' +
    'datos del SUT después de cada acción del Actor — conoce el esquema del SUT.\n\n' +
    'El equipo debate en cuáles capas ISTQB CTAL-TAE v2.0 ubicar cada componente.',

    '¿Cuál asignación de capas es correcta para los tres componentes, respectivamente?',
    [
      '(1) Librerías Base,  (2) Lógica de Negocio,  (3) Lógica de Negocio',
      '(1) Guiones de Prueba,  (2) Librerías Base,  (3) Lógica de Negocio',
      '(1) Lógica de Negocio,  (2) Guiones de Prueba,  (3) Librerías Base',
      '(1) Librerías Base,  (2) Guiones de Prueba,  (3) Guiones de Prueba'
    ],
    0   // (1) LibBase, (2) Negocio, (3) Negocio
  );

  // ── K3 - Q40 ──────────────────────────────────────────────────
  k3(
    'Una empresa adopta el framework del curso para un SUT de e-commerce con tres módulos. ' +
    'Después de tres meses el equipo reporta tres problemas:\n\n' +
    '  (A) Un cambio de UI en el módulo de pagos obliga a actualizar 40 step definitions\n\n' +
    '  (B) Los escenarios Gherkin mezclan términos técnicos Java con lenguaje de negocio\n\n' +
    '  (C) Incorporar nuevos miembros es difícil porque la arquitectura no tiene capas claras\n\n' +
    'Un consultor propone refactorizar aplicando correctamente el Patrón Screenplay ' +
    'con ISTQB CTAL-TAE v2.0.',

    '¿Cuál refactorización resuelve SIMULTÁNEAMENTE los tres problemas descritos?',
    [
      'Migrar todos los localizadores a XPath absoluto (A) y documentar los step ' +
        'definitions con Javadoc (B y C)',
      'Eliminar la capa interactions/ y que los step definitions llamen directamente ' +
        'a WebDriver para simplificar la arquitectura (resuelve C)',
      'Centralizar localizadores en Target de userinterface/ (resuelve A), escribir ' +
        'pasos Gherkin en lenguaje de negocio sin código técnico (resuelve B), y separar ' +
        'interactions/tasks/questions con responsabilidades claras por módulo (resuelve C)',
      'Crear una única clase con todos los métodos de automatización accesible desde ' +
        'cualquier capa para centralizar el conocimiento (resuelve A, B y C)'
    ],
    2   // Centralizar Target + Gherkin limpio + separar capas
  );


  // ════════════════════════════════════════════════════════════════
  //  LOG DE RESULTADO
  // ════════════════════════════════════════════════════════════════
  Logger.log('══════════════════════════════════════════════════════════');
  Logger.log('  EXAMEN CREADO CORRECTAMENTE');
  Logger.log('══════════════════════════════════════════════════════════');
  Logger.log('  URL EDITAR   (instructor) : ' + form.getEditUrl());
  Logger.log('  URL RESPONDER (estudiante): ' + form.getPublishedUrl());
  Logger.log('──────────────────────────────────────────────────────────');
  Logger.log('  K1×20 (1pt) + K2×14 (2pt) + K3×6 (3pt) = 66 pt │ 40 preguntas');
  Logger.log('──────────────────────────────────────────────────────────');
  Logger.log('  TEMA OSCURO — aplicar manualmente en Google Forms:');
  Logger.log('  1. Abrir el formulario → ícono de paleta (esquina sup. derecha)');
  Logger.log('  2. Personalizar:');
  Logger.log('     · Color de encabezado : #1A237E  (azul índigo profundo)');
  Logger.log('     · Color de fondo      : #212121  (carbón oscuro)');
  Logger.log('     · Fuente              : Raleway  o  Playfair Display');
  Logger.log('     · Color de botón      : #7C4DFF  (violeta)');
  Logger.log('══════════════════════════════════════════════════════════');
}
