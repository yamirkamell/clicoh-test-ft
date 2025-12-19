/**
 * Test E2E para la página Home
 * 
 * Este test verifica que la página se carga correctamente
 * y muestra el contenido esperado.
 */

describe('Home Page E2E', () => {
  beforeEach(() => {
    // Visitar la página home antes de cada test
    cy.visit('/');
  });

  it('debe cargar la página correctamente', () => {
    // Verificar que el título de la página es correcto
    cy.title().should('include', 'Clicoh Test');
  });

  it('debe mostrar el título de bienvenida', () => {
    // Verificar que el título principal está visible
    cy.contains('Bienvenido a la Prueba Técnica').should('be.visible');
  });

  it('debe mostrar la descripción del proyecto', () => {
    // Verificar que la descripción está presente
    cy.contains('Next.js App Router').should('be.visible');
    cy.contains('TypeScript').should('be.visible');
    cy.contains('Styled Components').should('be.visible');
  });

  it('debe tener estilos aplicados correctamente', () => {
    // Verificar que los estilos de Styled Components se aplican
    cy.get('main').should('have.css', 'display', 'flex');
    cy.get('h1').should('be.visible');
  });

  it('debe ser responsive', () => {
    // Verificar en viewport móvil
    cy.viewport(375, 667);
    cy.contains('Bienvenido a la Prueba Técnica').should('be.visible');
    
    // Verificar en viewport desktop
    cy.viewport(1920, 1080);
    cy.contains('Bienvenido a la Prueba Técnica').should('be.visible');
  });
});

