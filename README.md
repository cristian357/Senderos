```markdown
# Senderos

Este proyecto se generó utilizando [Angular CLI](https://github.com/angular/angular-cli) versión 22.2.0.

## Servidor de desarrollo

Para iniciar el servidor de desarrollo local de **Senderos**, ejecuta:

```bash
ng serve

```

Una vez que el servidor esté en ejecución, abre tu navegador y ve a `http://localhost:4200/`. La aplicación se recargará automáticamente cada vez que modifiques alguno de los archivos fuente dentro de `src/`.

## Generación de código

Angular CLI incluye herramientas para escalar los módulos de **Senderos**. Por ejemplo, para generar componentes propios del dominio (como una vista de rutas o mapas), ejecuta:

```bash
ng generate component features/mapa-senderos
ng generate component shared/tarjeta-ruta

```

Si necesitas crear servicios para gestionar los datos de las rutas o el estado de la aplicación:

```bash
ng generate service core/services/senderos

```

Para ver la lista completa de esquemas disponibles (como `components`, `directives`, `pipes` o `guards`), ejecuta:

```bash
ng generate --help

```

## Compilación

Para compilar **Senderos**, ejecuta:

```bash
ng build

```

Esto compilará el proyecto y guardará los artefactos listos para despliegue en el directorio `dist/senderos/`. Por defecto, la compilación de producción optimiza la aplicación para obtener el máximo rendimiento y velocidad.

## Ejecución de pruebas unitarias

Para ejecutar las pruebas unitarias de los componentes y servicios de **Senderos** con el corredor de pruebas [Vitest](https://vitest.dev/), usa el siguiente comando:

```bash
ng test

```

## Ejecución de pruebas de extremo a extremo

Para realizar pruebas de extremo a extremo (*end-to-end* o *e2e*) sobre los flujos principales de **Senderos**, ejecuta:

```bash
ng e2e

```

Angular CLI no incluye un marco de pruebas de extremo a extremo por defecto. Puedes elegir el que mejor se adapte a tus necesidades (como Cypress o Playwright).

## Recursos adicionales

Para obtener más información sobre el uso de Angular CLI, incluidas referencias detalladas de comandos, visita la página [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli).

```

<ElicitationsGroup message="¿Qué te gustaría agregar a este archivo README.md?">
  <Elicitation label="Añadir instalación y variables de entorno" query="Añade secciones de requisitos previos, instalación de dependencias y configuración de variables de entorno al README de Senderos."/>
  <Elicitation label="Agregar estructura de carpetas del proyecto" query="Agrega una sección con el árbol de estructura de carpetas recomendada para el proyecto Senderos en Angular."/>
  <Elicitation label="Incluir introducción y funcionalidades" query="Redacta una introducción descriptiva para el README explicando qué es Senderos y cuáles son sus funcionalidades principales."/>
</ElicitationsGroup>

```
