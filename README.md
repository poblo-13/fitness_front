
# FIT TRACK

Aplicación web desarrollada con React y Vite para consultar rutinas de entrenamiento, conocer sus ejercicios y registrar el progreso de actividad física.

**Asignatura:** Desarrollo Frontend II (PFY2202)  
**Evaluación:** Sumativa, Semana 8

## Enlaces del proyecto

- Aplicación: https://poblo-13.github.io/fitness_front/
- Repositorio: https://github.com/poblo-13/fitness_front

## Funcionalidades

- Listado de entrenamientos con título, categoría y duración.
- Consulta de detalles mediante GraphQL.
- Ejercicios con series, repeticiones y descripciones claras.
- Registro de entrenamientos completados.
- Confirmación antes de registrar una actividad.
- Estadísticas de entrenamientos, minutos y calorías estimadas.
- Historial de actividades con persistencia local.
- Interfaz responsive para computadores, tablets y celulares.
- Navegación mediante menú lateral o inferior.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React | Construcción de componentes |
| Vite | Desarrollo y compilación |
| JavaScript y CSS | Lógica y estilos |
| Apollo Client y GraphQL | Consulta de detalles |
| API REST mock | Listado de entrenamientos |
| MSW | Simulación de servicios |
| Jest | Pruebas automatizadas |
| React Testing Library | Pruebas de componentes |
| Cypress | Pruebas End-to-End |
| Oxlint | Análisis estático |

## Requisitos

- Node.js 24
- npm

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/poblo-13/fitness_front.git
cd fitness_front
```

Instalar dependencias:

```bash
npm ci
```

## Ejecución local

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir http://localhost:5173

## Servicios simulados

FIT TRACK utiliza Mock Service Worker (MSW) para simular las comunicaciones con el backend.

**REST:** entrega el listado general de entrenamientos con sus identificadores, títulos, categorías y duraciones.

**GraphQL:** entrega los detalles de una rutina, incluidos ejercicios, series, repeticiones, descripciones y calorías estimadas.

Los datos simulados se encuentran en `src/mocks/entrenamientos.js`.

No se requiere instalar una base de datos ni ejecutar un backend externo.

## Persistencia de datos

Los entrenamientos completados se registran mediante React Context y se almacenan en `localStorage`.

La información permanece disponible después de recargar la página.

## Pruebas automatizadas

El proyecto utiliza pruebas unitarias, de componentes, de integración y End-to-End.

### Jest y React Testing Library

Ejecutar todas las pruebas:

```bash
npm test
```

Generar el reporte de cobertura:

```bash
npm run test:coverage
```

Se utiliza React Testing Library para comprobar el comportamiento visible de los componentes y sus interacciones.

### Organización de las pruebas

| Archivo de prueba | Casos | Funcionalidad evaluada |
|---|---:|---|
| App.test.jsx | 3 | Composición y secciones principales |
| Sidebar.test.jsx | 5 | Navegación, sección activa y expansión del menú |
| ListaEntrenamientos.test.jsx | 6 | Listado, carga, errores y selección |
| DetalleEntrenamiento.test.jsx | 7 | GraphQL, ejercicios, errores y registro |
| MiProgreso.test.jsx | 2 | Estadísticas e historial |
| ProgresoContext.test.jsx | 3 | Registro y recuperación de datos locales |
| entrenamientosApi.test.js | 5 | REST, errores y validación de respuestas |
| client.test.js | 3 | Configuración de Apollo Client |
| integracion.test.js | 5 | Integración REST y GraphQL con MSW |
| **Total** | **39** | **9 suites de pruebas** |

### Estrategia de pruebas

Las pruebas comprueban tanto el funcionamiento normal como situaciones excepcionales.

Se utilizan respuestas simuladas para aislar componentes y servicios.

La integración con MSW comprueba solicitudes REST y GraphQL, incluyendo errores HTTP 500, respuestas vacías y fallos de conexión.

Las pruebas de componentes también verifican estados de carga, mensajes de error, confirmación y cancelación del registro de entrenamientos.

### Cobertura del código

Resultados de la última medición registrada:

| Métrica | Cobertura |
|---|---:|
| Sentencias (Stmts) | 96 % |
| Funciones (Funcs) | 100 % |
| Líneas (Lines) | 97,89 % |
| Ramificaciones (Branch) | 84,09 % |

La configuración de Jest establece un umbral mínimo global de 90 % para sentencias, funciones y líneas.

Las métricas corresponden a los archivos incluidos en `collectCoverageFrom` dentro de `jest.config.cjs`. Se excluyen el punto de entrada, los archivos de mocks y los archivos de pruebas.

El reporte HTML se genera en la carpeta `coverage`.

### Cypress: pruebas End-to-End

Con el servidor de desarrollo funcionando, ejecutar:

```bash
npm run test:e2e -- --browser chrome
```

Para abrir la interfaz de Cypress:

```bash
npm run cypress:open
```

Las cuatro pruebas E2E se encuentran en:

`cypress/e2e/entrenamientos.cy.js`

| Prueba | Flujo verificado |
|---|---|
| 1 | Visualización de entrenamientos mediante REST |
| 2 | Consulta y cierre de detalles mediante GraphQL |
| 3 | Registro de una rutina y actualización del progreso |
| 4 | Persistencia de datos después de recargar la página |

Estas pruebas simulan acciones reales del usuario en el navegador.

### Resultados de ejecución

En las verificaciones registradas se obtuvieron:

- 39 pruebas de Jest y MSW aprobadas.
- 4 pruebas E2E de Cypress aprobadas.
- 0 errores y 0 advertencias de Oxlint.
- Compilación de producción exitosa.

## Validación del proyecto

Ejecutar el análisis estático:

```bash
npm run lint
```

Generar la compilación de producción:

```bash
npm run build
```

La carpeta `dist` contiene los archivos compilados.

## Publicación

FIT TRACK se encuentra publicado mediante GitHub Pages.

El archivo `.github/workflows/deploy.yml` configura GitHub Actions para instalar las dependencias, compilar la aplicación y publicar su contenido.

## Consideraciones

- El proyecto utiliza información simulada.
- Las calorías son valores estimados de demostración.
- Los datos de progreso se almacenan localmente en el navegador.
- Las pruebas de Cypress requieren que el servidor de desarrollo esté ejecutándose.
