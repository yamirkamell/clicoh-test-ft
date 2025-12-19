/**
 * Support file para tests E2E
 * 
 * Este archivo se ejecuta antes de cada test E2E.
 * Aquí se pueden configurar:
 * - Comandos personalizados
 * - Mocks globales
 * - Configuraciones de Cypress
 */

// Importar comandos personalizados
import './commands';

// Configuración global de Cypress
// Interceptar requests a la API para controlar respuestas en tests
// (Opcional: descomentar si necesitas mockear la API)

// cy.intercept('GET', 'https://jsonplaceholder.typicode.com/posts', {
//   statusCode: 200,
//   body: [
//     {
//       id: 1,
//       userId: 1,
//       title: 'Mock Post 1',
//       body: 'Mock body 1',
//     },
//   ],
// }).as('getPosts');

// Configuración de errores no capturados
Cypress.on('uncaught:exception', (err, runnable) => {
  // Retornar false previene que Cypress falle el test
  // Útil para errores de librerías externas que no afectan la funcionalidad
  if (err.message.includes('ResizeObserver loop limit exceeded')) {
    return false;
  }
  // Permitir que otros errores fallen el test
  return true;
});

