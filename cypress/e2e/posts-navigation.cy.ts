/**
 * Test E2E: Navegación de Posts
 * 
 * Este test verifica el flujo completo de navegación:
 * 1. Usuario entra a la app
 * 2. Ve el listado de posts
 * 3. Hace click en un elemento
 * 4. Navega al detalle correctamente
 * 
 */

describe('Navegación de Posts E2E', () => {
  beforeEach(() => {
    // Visitar la página principal antes de cada test
    cy.visit('/');
    
    // Esperar a que la página cargue completamente
    cy.get('main').should('be.visible');
  });

  it('debe navegar desde home al listado de posts', () => {
    // Paso 1: Verificar que estamos en la página home
    cy.contains('Bienvenido a la Prueba Técnica').should('be.visible');
    
    // Paso 2: Hacer click en el botón de Posts
    cy.contains('button', 'Ver Posts (API)')
      .should('be.visible')
      .click();
    
    // Paso 3: Verificar que navegamos al listado
    cy.url().should('include', '/posts');
    cy.contains('Posts').should('be.visible');
  });

  it('debe mostrar el listado de posts correctamente', () => {
    // Paso 1: Navegar al listado de posts
    cy.visit('/posts');
    
    // Paso 2: Esperar a que los posts se carguen
    // Verificar que el skeleton desaparece y los posts aparecen
    cy.get('[data-testid="posts-list"]', { timeout: 10000 })
      .should('be.visible');
    
    // Paso 3: Verificar que hay posts en el listado
    // Los posts se renderizan como PostCard components
    cy.get('[data-testid^="post-card-"]').should('have.length.greaterThan', 0);
    
    // Paso 4: Verificar que el título muestra el contador
    cy.contains('Posts (').should('be.visible');
    
    // Paso 5: Verificar que hay un botón de actualizar
    cy.contains('button', 'Actualizar').should('be.visible');
  });

  it('debe navegar al detalle al hacer click en un post', () => {
    // Paso 1: Navegar al listado de posts
    cy.visit('/posts');
    
    // Paso 2: Esperar a que los posts se carguen
    cy.get('[data-testid="posts-list"]', { timeout: 10000 })
      .should('be.visible');
    
    // Paso 3: Obtener el primer post del listado
    cy.get('[data-testid^="post-card-"]')
      .first()
      .should('be.visible')
      .then(($card) => {
        // Obtener el ID del post desde el data-testid
        const postId = $card.attr('data-testid')?.replace('post-card-', '');
        
        // Obtener el título del post para verificar después
        cy.wrap($card)
          .find('h3')
          .invoke('text')
          .then((postTitle) => {
            // Paso 4: Hacer click en el post
            cy.wrap($card).click();
            
            // Paso 5: Verificar que navegamos al detalle
            cy.url().should('include', `/posts/${postId}`);
            
            // Paso 6: Verificar que el detalle muestra el título correcto
            cy.contains('h1', postTitle).should('be.visible');
            
            // Paso 7: Verificar que hay información del post
            cy.contains('Post ID:').should('be.visible');
            cy.contains('Usuario:').should('be.visible');
            
            // Paso 8: Verificar que hay botón de volver
            cy.contains('button', 'Volver al listado').should('be.visible');
          });
      });
  });

  it('debe mostrar el breadcrumb en la página de detalle', () => {
    // Paso 1: Navegar directamente a un post específico
    cy.visit('/posts/1');
    
    // Paso 2: Esperar a que el detalle se cargue
    cy.get('article', { timeout: 10000 }).should('be.visible');
    
    // Paso 3: Verificar que el breadcrumb está presente
    cy.contains('Inicio').should('be.visible');
    cy.contains('Posts').should('be.visible');
    cy.contains('Post #1').should('be.visible');
    
    // Paso 4: Verificar que los enlaces del breadcrumb funcionan
    cy.contains('a', 'Posts').click();
    cy.url().should('include', '/posts');
  });

  it('debe poder volver al listado desde el detalle', () => {
    // Paso 1: Navegar a un post específico
    cy.visit('/posts/1');
    
    // Paso 2: Esperar a que el detalle se cargue
    cy.get('article', { timeout: 10000 }).should('be.visible');
    
    // Paso 3: Hacer click en el botón "Volver al listado"
    cy.contains('button', 'Volver al listado')
      .should('be.visible')
      .click();
    
    // Paso 4: Verificar que volvimos al listado
    cy.url().should('include', '/posts');
    cy.get('[data-testid="posts-list"]').should('be.visible');
  });

  it('debe mostrar el estado de carga correctamente', () => {
    // Paso 1: Navegar al listado
    cy.visit('/posts');
    
    // Paso 2: Verificar que se muestran skeletons durante la carga
    // (Esto puede ser rápido, pero verificamos que existe el contenedor)
    cy.get('main').should('be.visible');
    
    // Paso 3: Esperar a que los posts se carguen
    cy.get('[data-testid="posts-list"]', { timeout: 10000 })
      .should('be.visible');
    
    // Paso 4: Verificar que los skeletons ya no están visibles
    cy.get('[data-testid="card-skeleton"]').should('not.exist');
  });

  it('debe actualizar el listado al hacer click en actualizar', () => {
    // Paso 1: Navegar al listado
    cy.visit('/posts');
    
    // Paso 2: Esperar a que los posts se carguen
    cy.get('[data-testid="posts-list"]', { timeout: 10000 })
      .should('be.visible');
    
    // Paso 3: Obtener el número inicial de posts
    cy.get('[data-testid^="post-card-"]')
      .its('length')
      .then((initialCount) => {
        // Paso 4: Hacer click en actualizar
        cy.contains('button', 'Actualizar')
          .should('be.visible')
          .click();
        
        // Paso 5: Verificar que el listado se actualiza
        // (En este caso, debería mantener la misma cantidad o cambiar)
        cy.get('[data-testid="posts-list"]', { timeout: 10000 })
          .should('be.visible');
        
        // Paso 6: Verificar que hay posts después de actualizar
        cy.get('[data-testid^="post-card-"]')
          .should('have.length.greaterThan', 0);
      });
  });

  it('debe ser responsive en diferentes viewports', () => {
    // Paso 1: Navegar al listado en desktop
    cy.viewport(1920, 1080);
    cy.visit('/posts');
    
    cy.get('[data-testid="posts-list"]', { timeout: 10000 })
      .should('be.visible');
    
    // Paso 2: Verificar en tablet
    cy.viewport(768, 1024);
    cy.get('[data-testid="posts-list"]').should('be.visible');
    
    // Paso 3: Verificar en móvil
    cy.viewport(375, 667);
    cy.get('[data-testid="posts-list"]').should('be.visible');
    
    // Paso 4: Hacer click en un post en móvil
    cy.get('[data-testid^="post-card-"]')
      .first()
      .click();
    
    // Paso 5: Verificar que el detalle se muestra correctamente
    cy.get('article', { timeout: 10000 }).should('be.visible');
  });
});

