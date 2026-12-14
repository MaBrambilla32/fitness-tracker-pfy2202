# Fitness Tracker 🏋️

## Descripción del proyecto

Fitness Tracker es una aplicación web desarrollada con React que permite consultar rutinas de entrenamiento, filtrar ejercicios por categoría, revisar detalles de cada rutina y registrar entrenamientos completados.

El proyecto simula la integración con servicios backend mediante una API REST y GraphQL, utilizando datos simulados con Mock Service Worker (MSW).

## Tecnologías utilizadas

- React 18
- Vite
- JavaScript
- React Router
- Mock Service Worker (MSW)
- GraphQL
- Vitest
- React Testing Library
- Cypress
- ESLint
- CSS

## Funcionalidades principales

- Visualización del catálogo de rutinas.
- Consulta de rutinas mediante una API REST simulada.
- Filtrado de entrenamientos por categoría.
- Consulta de ejercicios y detalles mediante GraphQL.
- Registro de entrenamientos completados.
- Almacenamiento del progreso utilizando localStorage.
- Navegación entre las distintas vistas.
- Diseño adaptable a diferentes tamaños de pantalla.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/MaBrambilla32/fitness-tracker-pfy2202.git
```

### 2. Ingresar a la carpeta

```bash
cd fitness-tracker-pfy2202
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Ejecutar la aplicación

```bash
npm run dev
```

Abrir en el navegador la dirección que indique Vite, normalmente:

`http://127.0.0.1:5173/`

## Pruebas y validaciones

El proyecto incorpora diferentes herramientas para verificar su funcionamiento.

### Pruebas unitarias y de componentes

Se utiliza Vitest junto con React Testing Library para comprobar los componentes, servicios, interacciones y manejo de datos.

Ejecutar:

```bash
npm test
```

### Cobertura de pruebas

Para generar el informe de cobertura:

```bash
npm run test:coverage
```

### Pruebas end-to-end

Se utiliza Cypress para validar los principales flujos de la aplicación.

Ejecutar:

```bash
npm run test:e2e
```

### Análisis de código

Para revisar posibles errores de código:

```bash
npm run lint
```

### Compilación de producción

Para generar la versión de producción:

```bash
npm run build
```

## Estructura general del proyecto

```text
fitness-tracker-pfy2202/
├── cypress/
│   └── e2e/
├── public/
├── src/
│   ├── __tests__/
│   ├── components/
│   ├── mocks/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── setupTests.js
├── index.html
├── package.json
├── vite.config.js
├── vitest.config.js
└── README.md
```

## Evidencias de funcionamiento

Se consideran las siguientes evidencias para respaldar la validación del proyecto:

- Captura de la aplicación funcionando.
- Resultados de las pruebas unitarias.
- Informe de cobertura.
- Resultados de las cuatro pruebas Cypress.
- Compilación de producción.
- Validación ESLint.

## Repositorio

[Fitness Tracker - GitHub](https://github.com/MaBrambilla32/fitness-tracker-pfy2202)

## Autora

María Gracia Brambilla

Proyecto académico desarrollado para la asignatura PFY2202.
