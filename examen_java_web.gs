/**
 * examen_java_web.gs
 * ─────────────────────────────────────────────────────────────────
 * Crea un examen de Google Forms estilo ISTQB CTAL-TAE v2.0 basado
 * en las Clases 1–4 del curso de Automatización Web Java.
 *
 * Distribución de puntos:
 *   K2 ×20 → 1 pt c/u = 20 pt  (opción única / radio)
 *   K3 ×14 → 2 pt c/u = 28 pt  (selección múltiple / checkbox)
 *   K4 × 6 → 3 pt c/u = 18 pt  (respuesta libre — revisión manual)
 *   ─────────────────────────
 *   TOTAL = 66 puntos | 40 preguntas
 *
 * Instrucciones de uso:
 *   1. Ir a https://script.google.com → "Nuevo proyecto"
 *   2. Pegar el contenido de este archivo
 *   3. Ejecutar la función  crearExamenJavaWeb()
 *   4. Autorizar los permisos cuando el IDE lo solicite
 *   5. Ver las URLs del formulario en el Log (Ver → Registros)
 *   6. Las preguntas K4 requieren puntuación MANUAL en Google Forms
 *      (Respuestas → icono de hoja de cálculo → revisar respuesta por respuesta)
 * ─────────────────────────────────────────────────────────────────
 */

// ══════════════════════════════════════════════════════════════════
// FUNCIÓN PRINCIPAL
// ══════════════════════════════════════════════════════════════════
function crearExamenJavaWeb() {

  var form = FormApp.create('Examen Teórico – Automatización Web Java (Clases 1–4)');
  form.setDescription(
    'Examen teórico estilo ISTQB CTAL-TAE v2.0 | 66 puntos | 40 preguntas\n' +
    'K2 = 1 pt (opción única) | K3 = 2 pts (selección múltiple) | K4 = 3 pts (respuesta libre)\n' +
    'Tiempo sugerido: 60 minutos. Las preguntas K4 serán revisadas manualmente por el instructor.'
  );
  form.setIsQuiz(true);
  form.setCollectEmail(true);
  form.setLimitOneResponsePerUser(true);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Tu examen fue enviado correctamente. ' +
    'El instructor revisará las preguntas K4 (análisis) y publicará la nota final.'
  );

  // ── Helpers ────────────────────────────────────────────────────

  /** K2: opción única (radio). correctIndex = índice 0-based de la respuesta correcta. */
  function addK2(question, choices, correctIndex) {
    var item = form.addMultipleChoiceItem();
    item.setTitle(question);
    item.setPoints(1);
    item.setRequired(true);
    item.setChoices(choices.map(function(c, i) {
      return item.createChoice(c, i === correctIndex);
    }));
  }

  /** K3: selección múltiple (checkbox). correctIndices = array de índices correctos. */
  function addK3(question, choices, correctIndices) {
    var item = form.addCheckboxItem();
    item.setTitle(question);
    item.setPoints(2);
    item.setRequired(true);
    item.setChoices(choices.map(function(c, i) {
      return item.createChoice(c, correctIndices.indexOf(i) !== -1);
    }));
  }

  /** K4: respuesta de párrafo libre (revisión manual). */
  function addK4(question) {
    var item = form.addParagraphTextItem();
    item.setTitle(question);
    item.setPoints(3);
    item.setRequired(true);
  }

  // ══════════════════════════════════════════════════════════════
  // CLASE 1 – Introducción e Instalación  (5 × K2)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Clase 1 — Introducción a la Automatización Web')
    .setHelpText('Preguntas de nivel K2 (comprensión y recuerdo) sobre los conceptos introductorios del curso.');

  addK2(
    'Q1 [K2] ¿Qué hace Selenium WebDriver en la automatización web?',
    [
      'Genera reportes HTML de los resultados de prueba',
      'Controla el navegador sin intervención humana manual',
      'Administra las dependencias del proyecto en el pom.xml',
      'Escribe los escenarios de prueba en lenguaje Gherkin'
    ],
    1
  );

  addK2(
    'Q2 [K2] ¿Con qué lenguaje de programación se implementa el framework de automatización en este curso?',
    ['Python', 'JavaScript', 'Java', 'Kotlin'],
    2
  );

  addK2(
    'Q3 [K2] ¿Qué herramienta se utiliza para gestionar las dependencias del proyecto?',
    ['Gradle', 'npm', 'pip', 'Maven (pom.xml)'],
    3
  );

  addK2(
    'Q4 [K2] ¿Cuál es la principal diferencia entre pruebas manuales y automatizadas?',
    [
      'Las pruebas manuales siempre detectan más defectos',
      'Las automatizadas usan código para repetir pruebas sin intervención humana',
      'Las automatizadas no requieren ningún conocimiento del dominio del negocio',
      'Las pruebas manuales son más rápidas en ejecución'
    ],
    1
  );

  addK2(
    'Q5 [K2] ¿A quién está principalmente dirigido este curso de automatización web Java?',
    [
      'Desarrolladores Java con experiencia previa en Selenium',
      'QA Testers manuales con nociones básicas de programación',
      'Analistas de seguridad informática',
      'Administradores de base de datos'
    ],
    1
  );

  // ══════════════════════════════════════════════════════════════
  // CLASE 2 – Arquitectura del Framework  (5 × K2)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Clase 2 — Arquitectura del Framework')
    .setHelpText('Preguntas K2 sobre estructura de carpetas, configuración y capas del framework.');

  addK2(
    'Q6 [K2] ¿Qué archivo del framework define el driver del navegador y la URL base del proyecto?',
    ['pom.xml', 'serenity.properties', 'serenity.conf', 'features/login.feature'],
    2
  );

  addK2(
    'Q7 [K2] ¿En qué carpeta del framework se ubican las ACCIONES GENERALES sobre el SUT (System Under Test)?',
    ['interactions/', 'question/', 'tasks/', 'userinterface/'],
    2
  );

  addK2(
    'Q8 [K2] ¿Cuál es la responsabilidad principal de la carpeta stepdefinition/?',
    [
      'Almacenar los localizadores CSS del SUT',
      'Mapear los pasos Gherkin a métodos Java',
      'Configurar el driver del navegador',
      'Lanzar la ejecución de Cucumber con Serenity'
    ],
    1
  );

  addK2(
    'Q9 [K2] ¿Qué dependencia de Maven une Serenity BDD con Cucumber 7?',
    ['serenity-core', 'serenity-screenplay-webdriver', 'serenity-screenplay', 'serenity-cucumber7'],
    3
  );

  addK2(
    'Q10 [K2] ¿Cuál es la responsabilidad de la capa question/ en el Patrón Screenplay?',
    [
      'Ejecutar acciones sobre la interfaz del SUT',
      'Definir los localizadores de los elementos de la página',
      'Realizar verificaciones y assertions sobre el SUT',
      'Configurar el ambiente de pruebas antes de cada escenario'
    ],
    2
  );

  // ══════════════════════════════════════════════════════════════
  // CLASE 3 – Selenium y Localizadores  (5 × K2)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Clase 3 — Selenium y Estrategias de Localización')
    .setHelpText('Preguntas K2 sobre DOM, DevTools, localizadores básicos, CSS, XPath y Target en Screenplay.');

  addK2(
    'Q11 [K2] ¿Qué es el DOM (Document Object Model) en el contexto de la automatización web?',
    [
      'Un formato XML para escribir casos de prueba',
      'Representación en árbol de nodos HTML de la página con la que interactúa Selenium',
      'El protocolo de comunicación entre Selenium y el servidor remoto',
      'El lenguaje utilizado por Cucumber para describir escenarios'
    ],
    1
  );

  addK2(
    'Q12 [K2] ¿Cuál localizador de Selenium es más estable y recomendado cuando el elemento lo tiene disponible?',
    ['XPath absoluto', 'ClassName', 'ID', 'TagName'],
    2
  );

  addK2(
    'Q13 [K2] ¿Cómo se abre DevTools en Chrome para inspeccionar el DOM de una página web?',
    ['Ctrl + S', 'F12', 'Ctrl + F', 'Alt + Tab'],
    1
  );

  addK2(
    'Q14 [K2] ¿Qué hace Target.the("campo email").located(By.css("#email")) en el Patrón Screenplay?',
    [
      'Ejecuta un clic en el elemento con id "email"',
      'Verifica que el elemento #email sea visible en la página',
      'Crea un localizador con nombre para identificar el elemento en el SUT',
      'Genera un reporte con información del elemento encontrado'
    ],
    2
  );

  addK2(
    'Q15 [K2] ¿Qué significa el doble slash "//" al inicio de una expresión XPath?',
    [
      'Busca solo el hijo directo del elemento raíz <html>',
      'Indica una búsqueda relativa desde el elemento padre actual',
      'Busca el elemento en cualquier parte del árbol DOM',
      'Selecciona todos los atributos del nodo objetivo'
    ],
    2
  );

  // ══════════════════════════════════════════════════════════════
  // CLASE 4 – Capas ISTQB + Código  (5 × K2)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Clase 4 — Capas ISTQB TAE v2.0 + Implementación del Código')
    .setHelpText('Preguntas K2 sobre el modelo de tres capas, features, step definitions y hooks.');

  addK2(
    'Q16 [K2] Según ISTQB CTAL-TAE v2.0, ¿cuántas capas tiene el modelo del framework de automatización?',
    ['Dos', 'Tres', 'Cuatro', 'Cinco'],
    1
  );

  addK2(
    'Q17 [K2] ¿En qué capa del modelo ISTQB TAE se encuentra el archivo .feature?',
    [
      'Lógica de Negocio (Business Logic Layer)',
      'Librerías Base (Support Libraries Layer)',
      'Guiones de Prueba (Test Script Layer)',
      'Capa de Configuración'
    ],
    2
  );

  addK2(
    'Q18 [K2] ¿Qué anotación de Cucumber se usa para ejecutar código ANTES de cada escenario de prueba?',
    ['@AfterSuite', '@BeforeClass', '@Before', '@Setup'],
    2
  );

  addK2(
    'Q19 [K2] ¿En qué carpeta del framework se definen los Targets del SUT (localizadores de la interfaz de usuario)?',
    ['tasks/', 'interactions/', 'question/', 'userinterface/'],
    3
  );

  addK2(
    'Q20 [K2] ¿Qué método del Actor se invoca para que ejecute una tarea en el Patrón Screenplay con Serenity?',
    [
      'actor.answeredBy(task)',
      'actor.attemptsTo(task)',
      'actor.performTask(task)',
      'actor.run(task)'
    ],
    1
  );

  // ══════════════════════════════════════════════════════════════
  // PREGUNTAS K3 — Selección Múltiple  (14 × 2 pts)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Preguntas K3 — Aplicación (Selección Múltiple, 2 pts c/u)')
    .setHelpText(
      'Selecciona TODAS las opciones correctas. ' +
      'La puntuación completa se otorga únicamente si marcas todas las respuestas correctas y ninguna incorrecta.'
    );

  // Q21
  addK3(
    'Q21 [K3] ¿Cuáles de las siguientes son VENTAJAS REALES de la automatización de pruebas web? (Marca todas las correctas)',
    [
      'Reproducibilidad exacta en cada ejecución del test',
      'Reducción del tiempo en pruebas de regresión',
      'Garantiza el 100% de detección de todos los defectos',
      'Elimina completamente la necesidad del QA manual',
      'Retroalimentación rápida en pipelines de integración continua (CI)'
    ],
    [0, 1, 4]   // correctas: A, B, E
  );

  // Q22
  addK3(
    'Q22 [K3] ¿Cuáles elementos del framework pertenecen a la capa LÓGICA DE NEGOCIO (Business Logic Layer) según ISTQB? (Marca todas las correctas)',
    ['tasks/', 'features/', 'interactions/', 'question/', 'userinterface/', 'runner/'],
    [0, 2, 3, 4]   // correctas: tasks/, interactions/, question/, userinterface/
  );

  // Q23
  addK3(
    'Q23 [K3] ¿Cuáles de las siguientes dependencias de Maven son necesarias para el framework de este curso? (Marca todas las correctas)',
    [
      'serenity-core',
      'serenity-junit5',
      'serenity-cucumber7',
      'serenity-screenplay-webdriver',
      'serenity-screenplay'
    ],
    [0, 2, 3, 4]   // correctas: core, cucumber7, screenplay-webdriver, screenplay
  );

  // Q24
  addK3(
    'Q24 [K3] ¿Cuáles afirmaciones sobre BDD (Behavior-Driven Development) son CORRECTAS? (Marca todas las correctas)',
    [
      'Los escenarios BDD se escriben en lenguaje Gherkin',
      'BDD requiere obligatoriamente la herramienta Cucumber',
      'BDD facilita la comunicación entre QA, desarrolladores y el negocio',
      'Un escenario BDD sigue la estructura Given / When / Then',
      'BDD reemplaza completamente la necesidad de pruebas unitarias'
    ],
    [0, 2, 3]
  );

  // Q25
  addK3(
    'Q25 [K3] ¿Cuáles de los siguientes son localizadores disponibles en Selenium WebDriver? (Marca todos los correctos)',
    [
      'By.id()',
      'By.attribute()',
      'By.cssSelector()',
      'By.xpath()',
      'By.className()',
      'By.textContent()'
    ],
    [0, 2, 3, 4]
  );

  // Q26
  addK3(
    'Q26 [K3] Para el HTML: <input id="email" class="form-control" name="userEmail">  ¿Cuáles selectores CSS son VÁLIDOS para localizar ese elemento? (Marca todos los correctos)',
    [
      '#email',
      '.form-control',
      'input[name="userEmail"]',
      '@id=\'email\'  (sintaxis XPath, no CSS)',
      'input.form-control'
    ],
    [0, 1, 2, 4]
  );

  // Q27
  addK3(
    'Q27 [K3] ¿Cuáles de los siguientes son EJES XPATH válidos para navegar por el árbol DOM? (Marca todos los correctos)',
    [
      'parent::',
      'following-sibling::',
      'child-element::',
      'ancestor::',
      'preceding-sibling::'
    ],
    [0, 1, 3, 4]
  );

  // Q28
  addK3(
    'Q28 [K3] ¿Cuáles elementos pertenecen a la capa GUIONES DE PRUEBA (Test Script Layer) según ISTQB TAE? (Marca todos los correctos)',
    ['features/', 'stepdefinition/', 'hooks/', 'tasks/', 'runner/'],
    [0, 1]
  );

  // Q29
  addK3(
    'Q29 [K3] ¿Cuáles anotaciones de Cucumber son válidas para mapear pasos en una Step Definition? (Marca todas las correctas)',
    ['@Given', '@When', '@Then', '@And', '@Perform', '@Step'],
    [0, 1, 2, 3]
  );

  // Q30
  addK3(
    'Q30 [K3] ¿Cuáles elementos pertenecen a la capa LIBRERÍAS BASE (Support Libraries) según ISTQB TAE? (Marca todos los correctos)',
    ['hooks/', 'util/', 'runner/', 'drivers/', 'interactions/', 'features/'],
    [0, 1, 2, 3]
  );

  // Q31
  addK3(
    'Q31 [K3] ¿Cuáles son BUENAS PRÁCTICAS al escribir un archivo .feature? (Marca todas las correctas)',
    [
      'Un archivo .feature por funcionalidad del sistema',
      'Incluir lógica de automatización Java directamente en los pasos Gherkin',
      'Usar Scenario Outline para probar con múltiples conjuntos de datos',
      'Escribir los pasos con lenguaje natural del negocio',
      'Importar clases Java desde dentro del archivo .feature'
    ],
    [0, 2, 3]
  );

  // Q32
  addK3(
    'Q32 [K3] ¿En cuáles situaciones conviene usar XPath relativo en lugar del localizador ID? (Marca todas las correctas)',
    [
      'Cuando el elemento no tiene un ID estable o único en la página',
      'Cuando el elemento debe identificarse por su relación con un elemento padre o hermano',
      'Cuando se requiere el localizador con mayor velocidad de ejecución',
      'Cuando necesitas navegar al elemento partiendo del texto de un nodo cercano'
    ],
    [0, 1, 3]
  );

  // Q33
  addK3(
    'Q33 [K3] ¿Cuáles afirmaciones sobre Target en el Patrón Screenplay son CORRECTAS? (Marca todas las correctas)',
    [
      'Un Target encapsula el nombre descriptivo y el localizador del elemento',
      'Los Target se almacenan normalmente en la carpeta userinterface/',
      'Un Target puede reutilizarse en múltiples tasks e interactions',
      'Los Target reemplazan la necesidad de escribir archivos .feature',
      'Centralizar Targets en userinterface/ facilita el mantenimiento ante cambios de UI'
    ],
    [0, 1, 2, 4]
  );

  // Q34
  addK3(
    'Q34 [K3] ¿Cuáles son características del Patrón Screenplay implementado con Serenity BDD? (Marca todas las correctas)',
    [
      'Usa un Actor que realiza tareas (attemptsTo) y responde preguntas (answeredBy)',
      'Separa las interacciones atómicas (interactions/) de las tareas de alto nivel (tasks/)',
      'Requiere conocimiento de SQL para poder ejecutar los tests',
      'Las Questions permiten verificar el estado del sistema bajo prueba',
      'Los actores pueden "recordar" información para usarla en pasos posteriores del escenario'
    ],
    [0, 1, 3, 4]
  );

  // ══════════════════════════════════════════════════════════════
  // PREGUNTAS K4 — Respuesta Libre  (6 × 3 pts — Revisión Manual)
  // ══════════════════════════════════════════════════════════════
  form.addSectionHeaderItem()
    .setTitle('Preguntas K4 — Análisis (Respuesta Libre, 3 pts c/u — Revisión Manual del Instructor)')
    .setHelpText(
      'Escribe una respuesta desarrollada y bien fundamentada. ' +
      'El instructor asignará los puntos manualmente en la pestaña "Respuestas" de Google Forms. ' +
      'No hay respuesta única correcta; se evalúa la profundidad y precisión del análisis.'
    );

  addK4(
    'Q35 [K4 – C1/C2] Explica con tus propias palabras qué es el Patrón Screenplay y en qué se diferencia del Patrón Page Object Model (POM) tradicional. Menciona al menos dos ventajas que ofrece el Patrón Screenplay en un framework de automatización web.'
  );

  addK4(
    'Q36 [K4 – C2] Describe la diferencia entre la carpeta tasks/ y la carpeta interactions/ en la arquitectura del framework de este curso. ¿Por qué conviene separar estas responsabilidades en lugar de colocar toda la lógica de acción en una sola clase?'
  );

  addK4(
    'Q37 [K4 – C3] Dado el siguiente fragmento HTML:\n' +
    '<div class="login-form">\n' +
    '  <input type="email" id="userEmail" name="email" placeholder="Ingrese su correo">\n' +
    '</div>\n\n' +
    'Proporciona TRES localizadores diferentes (usando CSS y/o XPath) para el campo de email y explica en qué situación usarías preferentemente cada uno.'
  );

  addK4(
    'Q38 [K4 – C3/C4] ¿Por qué se recomienda definir los localizadores como Target.the("...").located(By.css("...")) en la carpeta userinterface/ en lugar de escribir el selector directamente en el step definition o en la task? ¿Qué problema de mantenimiento resuelve esta separación cuando la interfaz de usuario cambia?'
  );

  addK4(
    'Q39 [K4 – C4] Describe las TRES capas del modelo ISTQB CTAL-TAE v2.0 tal como se implementan en el framework del curso (nombra las carpetas que corresponden a cada capa). ¿Qué consecuencias concretas tendría para el mantenimiento del proyecto mezclar código de lógica de negocio (tasks/, interactions/) directamente dentro de los step definitions?'
  );

  addK4(
    'Q40 [K4 – C1–C4] Un equipo de QA tiene 150 casos de prueba manuales para una aplicación web. Aplicando los conceptos del curso (pirámide de pruebas, tipos de prueba, ventajas y riesgos de la automatización), analiza qué criterios deberían guiar la decisión de cuáles casos automatizar primero y cuáles mantener como pruebas manuales.'
  );

  // ══════════════════════════════════════════════════════════════
  // Log de URLs
  // ══════════════════════════════════════════════════════════════
  Logger.log('══════════════════════════════════════');
  Logger.log('EXAMEN CREADO EXITOSAMENTE');
  Logger.log('══════════════════════════════════════');
  Logger.log('URL para EDITAR (admin/instructor): ' + form.getEditUrl());
  Logger.log('URL para RESPONDER (estudiantes):   ' + form.getPublishedUrl());
  Logger.log('──────────────────────────────────────');
  Logger.log('Distribución: K2×20(1pt) + K3×14(2pt) + K4×6(3pt) = 66 puntos | 40 preguntas');
  Logger.log('IMPORTANTE: Las preguntas Q35–Q40 (K4) requieren revisión y puntuación MANUAL.');
  Logger.log('  → Google Forms → Respuestas → ícono de lápiz en cada respuesta K4');
}
