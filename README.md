
# FIT TRACK

FIT TRACK es una aplicación web desarrollada con React y Vite para consultar rutinas de entrenamiento, revisar sus ejercicios y registrar el progreso de actividad física.

Proyecto académico de la asignatura Desarrollo Frontend II.

## Funcionalidades

- Visualización de entrenamientos por categoría y duración.
- Consulta de detalles y ejercicios de cada entrenamiento.
- Descripciones breves para comprender cómo realizar los ejercicios.
- Registro de entrenamientos completados.
- Seguimiento de minutos y calorías estimadas.
- Historial de entrenamientos con persistencia local.
- Navegación mediante menú lateral.

## Tecnologías utilizadas

- React y Vite
- JavaScript y CSS
- Apollo Client y GraphQL
- REST API simulada
- Mock Service Worker (MSW)
- Jest y React Testing Library
- Cypress
- Oxlint

## Requisitos

- Node.js 24
- npm

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/poblo-13/fitness_front.git
```

Entrar al directorio:

```bash
cd fitness_front
```

Instalar las dependencias:

```bash
npm install
```

## Ejecución

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir la dirección indicada por Vite, normalmente:

http://localhost:5173

## Servicios simulados

FIT TRACK utiliza MSW para simular dos servicios:

- REST: obtiene el listado general de entrenamientos.
- GraphQL: obtiene los detalles de cada entrenamiento, incluidos los ejercicios y sus descripciones.

Los servicios simulados se utilizan durante el desarrollo, por lo que no se necesita configurar un backend externo.

## Persistencia

El historial de entrenamientos completados se almacena mediante localStorage.

Esto permite conservar el progreso al recargar la página.

## Pruebas automatizadas

### Jest y React Testing Library

Ejecutar las pruebas:

```bash
npm test
```

Generar el reporte de cobertura:

```bash
npm run test:coverage
```

### Cypress

Con el servidor de desarrollo funcionando, ejecutar:

```bash
npm run test:e2e -- --browser chrome
```

También se puede abrir la interfaz interactiva:

```bash
npm run cypress:open
```

Las pruebas E2E verifican el listado de entrenamientos, la consulta de detalles, el registro de una rutina y la persistencia del progreso.

## Resultados de las pruebas

Última verificación:

- 39 pruebas aprobadas con Jest y MSW.
- 4 pruebas E2E aprobadas con Cypress.
- 96 % de cobertura de sentencias.
- 100 % de cobertura de funciones.
- 97,89 % de cobertura de líneas.

Los porcentajes corresponden a los archivos incluidos en la configuración de cobertura de Jest.

## Validación del proyecto

Comprobar el código:

```bash
npm run lint
```

Generar la versión de producción:

```bash
npm run build
```

## Consideraciones

La aplicación utiliza datos simulados y no necesita conexión con una base de datos externa.

Las calorías son valores estimados de demostración y no cálculos personalizados.
