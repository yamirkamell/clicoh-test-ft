import { defineConfig } from 'cypress';

/**
 * Configuración de Cypress
 * 
 * Configuración optimizada para tests E2E con:
 * - Timeouts apropiados
 * - Retries configurados
 * - Videos y screenshots
 * - Support files
 */
export default defineConfig({
  e2e: {
    // URL base de la aplicación
    baseUrl: 'http://localhost:3000',
    
    // Configuración del viewport (desktop por defecto)
    viewportWidth: 1280,
    viewportHeight: 720,
    
    // Tiempo de espera por defecto para comandos
    defaultCommandTimeout: 10000,
    
    // Tiempo de espera para requests
    requestTimeout: 10000,
    
    // Tiempo de espera para respuestas
    responseTimeout: 10000,
    
    // Configuración de videos y screenshots
    video: true,
    screenshotOnRunFailure: true,
    videosFolder: 'cypress/videos',
    screenshotsFolder: 'cypress/screenshots',
    
    // Configuración de retries
    // runMode: para CI/CD (2 reintentos)
    // openMode: para desarrollo local (sin reintentos)
    retries: {
      runMode: 2,
      openMode: 0,
    },
    
    // Archivo de support (comandos personalizados)
    supportFile: 'cypress/support/e2e.ts',
    
    // Especificar archivos de spec
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    
    // Setup y teardown
    setupNodeEvents(on, config) {
      // Implementar plugins aquí si es necesario
      // Ejemplo: code coverage, custom tasks, etc.
      return config;
    },
    
    // Configuración experimental
    experimentalStudio: false, // Desactivar studio por defecto
  },
  
  // Configuración de componente testing (opcional)
  component: {
    devServer: {
      framework: 'next',
      bundler: 'webpack',
    },
    specPattern: 'src/**/*.cy.{js,jsx,ts,tsx}',
  },
});

