/** @type {import('next').NextConfig} */
const nextConfig = {
  // Compilador optimizado para mejor rendimiento
  compiler: {
    // Elimina console.log en producción
    removeConsole: process.env.NODE_ENV === 'production',
  },
  
  // Nota: Styled Components no requiere configuración especial en next.config.js
  // El soporte SSR se maneja mediante StyledComponentsRegistry en layout.tsx
  // Next.js transpila automáticamente styled-components en el bundle
  // Configuración de imágenes
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  // Configuración experimental para App Router
  experimental: {
    // Optimizaciones adicionales si es necesario
  },
  // Headers de seguridad
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

