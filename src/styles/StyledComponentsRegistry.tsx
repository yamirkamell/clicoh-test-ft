'use client';

import React, { useState } from 'react';
import { useServerInsertedHTML } from 'next/navigation';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';

/**
 * StyledComponentsRegistry Component
 * 
 * Este componente es CRÍTICO para el soporte SSR de Styled Components en Next.js App Router.
 * 
 * Funcionamiento:
 * 1. Crea un ServerStyleSheet SOLO en el servidor para recopilar estilos
 * 2. Usa useServerInsertedHTML para inyectar los estilos antes de que React hidrate
 * 3. En el cliente, simplemente renderiza los children sin el StyleSheetManager
 * 
 * Sin este componente, los estilos de Styled Components no se renderizarían
 * correctamente en el servidor, causando FOUC (Flash of Unstyled Content).
 * 
 * IMPORTANTE: Este componente debe ser 'use client' pero el ServerStyleSheet
 * solo se crea y usa en el servidor.
 * 
 * @see https://nextjs.org/docs/app/building-your-application/styling/css-in-js#styled-components
 */
export default function StyledComponentsRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  // Solo crear ServerStyleSheet en el servidor (cuando window es undefined)
  // useState con función inicializadora asegura que solo se ejecute una vez
  const [styledComponentsStyleSheet] = useState(() => {
    // En el cliente, retornar null ya que no necesitamos ServerStyleSheet
    if (typeof window !== 'undefined') {
      return null;
    }
    // En el servidor, crear el ServerStyleSheet
    return new ServerStyleSheet();
  });

  // useServerInsertedHTML solo se ejecuta en el servidor
  useServerInsertedHTML(() => {
    // Si estamos en el servidor y tenemos el styleSheet
    if (styledComponentsStyleSheet) {
      const styles = styledComponentsStyleSheet.getStyleElement();
      // Limpiar el tag para evitar duplicados
      styledComponentsStyleSheet.instance.clearTag();
      return <>{styles}</>;
    }
    return null;
  });

  // En el cliente, no necesitamos el StyleSheetManager
  // Styled Components maneja los estilos automáticamente en el cliente
  if (typeof window !== 'undefined') {
    return <>{children}</>;
  }

  // En el servidor, envuelve con StyleSheetManager para recopilar estilos
  if (!styledComponentsStyleSheet) {
    return <>{children}</>;
  }

  return (
    <StyleSheetManager sheet={styledComponentsStyleSheet.instance}>
      {children}
    </StyleSheetManager>
  );
}

