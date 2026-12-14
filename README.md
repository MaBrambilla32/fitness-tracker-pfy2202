# Fitness Tracker | PFY2202, Semana 8
Aplicación de seguimiento de entrenamientos con **React + Vite**, catálogo REST simulado, detalles GraphQL simulados, pruebas unitarias y E2E.

## Requisitos
Node.js 20 o superior y npm.

## Instalación
```bash
npm install
npm run dev
```
Abrir http://127.0.0.1:5173. En desarrollo, **MSW** intercepta `/api/workouts` (REST) y `/graphql` (GraphQL), sin necesitar un servidor real.

## Comandos de evaluación
```bash
npm test
npm run test:coverage
npm run lint
npm run build
```
El umbral de Jest es **90%** en sentencias, funciones y líneas. Consultar `coverage/lcov-report/index.html` después de ejecutar la cobertura. El porcentaje real debe verificarse ejecutando las pruebas.

## Cypress: cuatro pruebas E2E
Con `npm run dev` ejecutándose en otra terminal:
```bash
npm run test:e2e
```
1. Carga de portada y catálogo. 2. Filtro por categoría. 3. Detalle GraphQL. 4. Marcar completado y persistencia.

## Arquitectura
- `src/components`: tarjetas y vista de detalle.
- `src/services`: solicitudes REST y GraphQL.
- `src/mocks`: interceptores MSW para navegador y Jest.
- `src/__tests__`: pruebas de integración y servicios.
- `cypress/e2e`: pruebas de usuario de extremo a extremo.
- `localStorage`: seguimiento de rutinas completadas.

## Entrega
Crear repositorio GitHub **fitness-maria-brambilla-pfy2202**, subir el contenido de esta carpeta y compartir la URL con el docente. No subir `node_modules`, `dist` ni `coverage`.

> Nota: los datos son ficticios para fines académicos. La API mock funciona durante desarrollo; para desplegar en producción debe configurarse un backend o habilitar MSW explícitamente.
