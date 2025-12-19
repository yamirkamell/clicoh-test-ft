const nextJest = require('next/jest');

const createJestConfig = nextJest({
  // Ruta al directorio de Next.js para cargar next.config.js y archivos .env
  dir: './',
});

// Configuración personalizada de Jest
const customJestConfig = {
  // Configuración del entorno de pruebas
  testEnvironment: 'jest-environment-jsdom',
  
  // Directorios donde Jest buscará archivos de prueba
  testMatch: [
    '**/__tests__/**/*.[jt]s?(x)',
    '**/?(*.)+(spec|test).[jt]s?(x)',
  ],
  
  // Rutas de módulos (debe coincidir con tsconfig.json paths)
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@/features/(.*)$': '<rootDir>/src/features/$1',
    '^@/shared/(.*)$': '<rootDir>/src/shared/$1',
    '^@/styles/(.*)$': '<rootDir>/src/styles/$1',
    '^@/store/(.*)$': '<rootDir>/src/store/$1',
    '^@/types/(.*)$': '<rootDir>/src/types/$1',
  },
  
  // Archivos a ejecutar antes de cada test
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  
  // Cobertura de código
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/__tests__/**',
  ],
  
  // Umbrales de cobertura (opcional, ajustar según necesidades)
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },
};

// createJestConfig se exporta de esta manera para asegurar que next/jest pueda cargar la configuración de Next.js
module.exports = createJestConfig(customJestConfig);

