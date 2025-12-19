/**
 * Comandos personalizados de Cypress
 * 
 * Comandos reutilizables para hacer los tests más legibles y mantenibles.
 * 
 * Uso:
 * cy.navigateToPosts()
 * cy.waitForPosts()
 * cy.clickPost(1)
 */

/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Navega al listado de posts
       * @example
       * cy.navigateToPosts()
       */
      navigateToPosts(): Chainable<void>;

      /**
       * Espera a que el listado de posts se cargue completamente
       * @example
       * cy.waitForPosts()
       */
      waitForPosts(): Chainable<void>;

      /**
       * Hace click en un post específico por su ID
       * @param postId - ID del post
       * @example
       * cy.clickPost(1)
       */
      clickPost(postId: number): Chainable<void>;

      /**
       * Verifica que estamos en la página de detalle de un post
       * @param postId - ID del post esperado
       * @example
       * cy.shouldBeOnPostDetail(1)
       */
      shouldBeOnPostDetail(postId: number): Chainable<void>;

      /**
       * Navega a la página de detalle de un post directamente
       * @param postId - ID del post
       * @example
       * cy.visitPostDetail(1)
       */
      visitPostDetail(postId: number): Chainable<void>;
    }
  }
}

/**
 * Navega al listado de posts desde cualquier página
 */
Cypress.Commands.add('navigateToPosts', () => {
  cy.visit('/posts');
  cy.waitForPosts();
});

/**
 * Espera a que el listado de posts se cargue completamente
 * Verifica que el skeleton desaparece y los posts aparecen
 */
Cypress.Commands.add('waitForPosts', () => {
  cy.get('[data-testid="posts-list"]', { timeout: 10000 })
    .should('be.visible');
  
  // Verificar que hay al menos un post
  cy.get('[data-testid^="post-card-"]', { timeout: 5000 })
    .should('have.length.greaterThan', 0);
});

/**
 * Hace click en un post específico por su ID
 */
Cypress.Commands.add('clickPost', (postId: number) => {
  cy.get(`[data-testid="post-card-${postId}"]`)
    .should('be.visible')
    .click();
  
  // Verificar que navegamos al detalle
  cy.shouldBeOnPostDetail(postId);
});

/**
 * Verifica que estamos en la página de detalle de un post
 */
Cypress.Commands.add('shouldBeOnPostDetail', (postId: number) => {
  cy.url().should('include', `/posts/${postId}`);
  cy.get('article', { timeout: 10000 }).should('be.visible');
});

/**
 * Navega directamente a la página de detalle de un post
 */
Cypress.Commands.add('visitPostDetail', (postId: number) => {
  cy.visit(`/posts/${postId}`);
  cy.shouldBeOnPostDetail(postId);
});

export {};

