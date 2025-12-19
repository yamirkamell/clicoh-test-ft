# Clicoh Test - Frontend Technical Test

## 📋 Descripción del Proyecto

Esta aplicación es una SPA (Single Page Application) que consume una API REST pública (JSONPlaceholder) para mostrar un listado de posts con funcionalidades de navegación, favoritos y detalle. El proyecto demuestra competencias en arquitectura frontend, optimización de performance, testing y buenas prácticas de desarrollo.

### Características Principales

- ✅ **Listado de Posts**: Visualización de posts con estados de carga, error y vacío
- ✅ **Vista de Detalle**: Navegación dinámica a posts individuales
- ✅ **Sistema de Favoritos**: Persistencia local de posts favoritos
- ✅ **Layout Responsive**: Diseño mobile-first completamente responsive
- ✅ **Testing Completo**: Tests unitarios (Jest + RTL) y E2E (Cypress)
- ✅ **Optimización de Performance**: Lazy loading, memoización y code splitting

## 🛠️ Stack Tecnológico

### Core
- **Next.js 14** (App Router) - Framework React con SSR/SSG
- **TypeScript 5.3** - Tipado estático para mayor seguridad
- **React 18** - Biblioteca UI con Server Components

### Estilos
- **Styled Components 6** - CSS-in-JS con soporte SSR completo
- **Inter Font** - Tipografía moderna optimizada con Next.js

### Estado
- **Zustand 4** - Manejo de estado global ligero y performante

### Testing
- **Jest 29** - Framework de testing unitario
- **React Testing Library** - Testing orientado a comportamiento
- **Cypress 13** - Testing end-to-end

### Herramientas
- **ESLint** - Linting y calidad de código
- **TypeScript** - Type checking estricto

## 🚀 Cómo Correr el Proyecto

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd clicoh-test-ft

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:3000
```

### Producción

```bash
# Compilar para producción
npm run build

# Ejecutar build de producción
npm start
```

### Testing

```bash
# Tests unitarios
npm test

# Tests en modo watch (desarrollo)
npm run test:watch

# Tests con cobertura
npm run test:coverage

# Tests E2E con Cypress (interfaz gráfica)
npm run cypress:open

# Tests E2E con Cypress (headless, para CI)
npm run cypress:run
```

### Calidad de Código

```bash
# Verificar tipos TypeScript
npm run type-check

# Ejecutar ESLint
npm run lint
```

## 🏗️ Decisiones Técnicas

### 1. Next.js App Router vs Pages Router

**Decisión**: App Router

**Justificación**:
- **React Server Components**: Mejor rendimiento y menor bundle size
- **Layouts Anidados**: Organización más flexible y mantenible
- **Streaming**: Soporte nativo para carga progresiva
- **Futuro de Next.js**: Dirección oficial del framework
- **Metadata API**: Sistema moderno para SEO

**Trade-offs**:
- ⚠️ Curva de aprendizaje más pronunciada
- ⚠️ Algunas librerías aún en transición
- ✅ Beneficios superan los costos a largo plazo

### 2. Styled Components vs CSS Modules vs Tailwind

**Decisión**: Styled Components

**Justificación**:
- **CSS-in-JS**: Estilos co-localizados con componentes
- **Tema Dinámico**: Integración nativa con sistema de temas
- **TypeScript**: Inferencia de tipos excelente
- **SSR Completo**: Configuración correcta para App Router
- **Ecosistema**: Amplia adopción y comunidad

**Trade-offs**:
- ⚠️ Bundle size ligeramente mayor (~15KB)
- ⚠️ Requiere configuración SSR específica
- ✅ Flexibilidad y mantenibilidad superan el overhead

### 3. Zustand vs Context API vs Redux

**Decisión**: Zustand

**Justificación**:
- **Simplicidad**: API minimalista, menos boilerplate (90% menos código que Redux)
- **Rendimiento**: Solo re-renderiza componentes suscritos, sin providers
- **Bundle Size**: Extremadamente ligero (~1KB vs ~10KB de Redux)
- **TypeScript**: Inferencia de tipos superior
- **Escalabilidad**: Suficiente para la mayoría de casos de uso

**Cuándo usar cada uno**:
- **Zustand**: Estado de UI global, favoritos, selección, flags
- **Context API**: Temas, configuración estática, evitar prop drilling en árboles pequeños
- **Redux**: Aplicaciones muy complejas, time-travel debugging, middleware complejo

**Trade-offs**:
- ⚠️ Menos herramientas de debugging que Redux (mitigado con DevTools middleware)
- ⚠️ Comunidad más pequeña (pero creciente)
- ✅ Simplicidad y performance superan las limitaciones

### 4. Arquitectura: Feature-based

**Decisión**: Arquitectura basada en features

**Justificación**:
- **Escalabilidad**: Fácil agregar nuevas features sin afectar existentes
- **Mantenibilidad**: Código relacionado agrupado por dominio
- **Separación de responsabilidades**: Cada feature es independiente
- **Testing**: Estructura que facilita testing aislado

**Estructura actual**:
```
src/
├── app/                    # Next.js App Router (rutas)
├── features/               # Features del dominio
│   ├── posts/              # Feature de posts
│   │   ├── components/     # Componentes específicos
│   │   ├── hooks/          # Hooks específicos
│   │   ├── pages/          # Páginas de la feature
│   │   └── services/       # Servicios de API
│   └── favorites/          # Feature de favoritos
├── shared/                  # Código compartido
│   ├── components/         # Componentes reutilizables
│   ├── hooks/              # Hooks compartidos
│   └── utils/              # Utilidades
├── store/                   # Estado global (Zustand)
├── styles/                  # Sistema de estilos
└── types/                   # Tipos TypeScript globales
```

**Trade-offs**:
- ⚠️ Puede generar duplicación inicial si no se planifica bien
- ⚠️ Requiere disciplina para mantener componentes compartidos
- ✅ Escalabilidad y mantenibilidad a largo plazo

### 5. Testing: Jest + RTL vs Vitest

**Decisión**: Jest + React Testing Library

**Justificación**:
- **Estándar de la Industria**: Ampliamente adoptado
- **Integración Next.js**: Soporte oficial y documentado
- **Ecosistema**: Amplia comunidad y recursos
- **Mature**: Estable y confiable

**Trade-offs**:
- ⚠️ Configuración inicial más compleja que Vitest
- ⚠️ Puede ser más lento en proyectos muy grandes
- ✅ Estabilidad y ecosistema compensan

### 6. Cypress vs Playwright

**Decisión**: Cypress

**Justificación**:
- **Developer Experience**: Interfaz excelente y debugging intuitivo
- **Time Travel**: Capacidad de ver el estado en cada paso
- **Documentación**: Muy completa y ejemplos claros
- **Ecosistema**: Amplia adopción y plugins

**Trade-offs**:
- ⚠️ Solo Chrome/Chromium (Playwright soporta múltiples navegadores)
- ⚠️ No soporta múltiples tabs nativamente
- ✅ DX superior compensa las limitaciones para este caso de uso

## 🔮 Qué Mejoraría con Más Tiempo

### 1. Gestión de Datos Avanzada

**Actual**: Custom hooks con fetch nativo

**Mejora**: React Query o SWR
- Caché automático e inteligente
- Revalidación en background
- Optimistic updates
- Mejor manejo de estados de carga/error
- Sincronización entre componentes

**Impacto**: Mejor UX y menos código boilerplate

### 2. Paginación y Filtrado Avanzado

**Actual**: Paginación básica implementada

**Mejora**: 
- Infinite scroll como alternativa
- Filtrado por usuario, título, etc.
- Búsqueda en tiempo real
- Ordenamiento avanzado
- Persistencia de filtros en URL

**Impacto**: Mejor performance y UX en listados grandes

### 3. Virtualización

**Actual**: Renderizado completo de todos los items

**Mejora**: React Window o React Virtual
- Renderizado solo de items visibles
- Mejor performance con 1000+ items
- Scroll suave

**Impacto**: Performance significativamente mejor en listados grandes

### 4. Optimización de Imágenes

**Actual**: No hay imágenes

**Mejora**:
- Next.js Image component
- Lazy loading de imágenes
- Formatos modernos (WebP, AVIF)
- Responsive images

**Impacto**: Mejor Core Web Vitals y UX

### 5. Internacionalización (i18n)

**Actual**: Solo español

**Mejora**:
- next-intl o react-i18next
- Múltiples idiomas
- Formateo de fechas/números por locale

**Impacto**: Accesibilidad global

### 6. Accesibilidad Avanzada

**Actual**: Accesibilidad básica (ARIA, roles, labels)

**Mejora**:
- Auditoría completa con axe
- Tests automatizados de accesibilidad
- Navegación por teclado completa
- Screen reader testing
- Contraste mejorado

**Impacto**: Cumplimiento WCAG 2.1 AA

### 7. CI/CD Pipeline

**Actual**: Scripts manuales

**Mejora**:
- GitHub Actions o GitLab CI
- Tests automáticos en PR
- Deploy automático
- Lighthouse CI
- Bundle size tracking

**Impacto**: Calidad y velocidad de desarrollo

### 8. Error Tracking y Monitoring

**Actual**: Console logs

**Mejora**:
- Sentry o similar
- Error boundaries mejorados
- Tracking de errores en producción
- Analytics de performance
- Real User Monitoring (RUM)

**Impacto**: Mejor debugging y monitoreo

### 9. Documentación de Componentes

**Actual**: Comentarios en código

**Mejora**:
- Storybook para documentación visual
- Props documentados
- Ejemplos interactivos
- Design system documentado

**Impacto**: Mejor onboarding y mantenibilidad

### Comandos de Verificación

```bash
# Verificar que todo compila
npm run build## ✅ Proyecto Funcional

# Verificar tipos
npm run type-check

# Ejecutar tests
npm test

# Ejecutar tests E2E
npm run cypress:run
```
