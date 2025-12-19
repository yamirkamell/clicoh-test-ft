import React, { ReactNode, memo } from 'react';
import { Header } from '../Header';
import { Container } from '../Container';
import { MainContent } from './Layout.styled';

export interface LayoutProps {
  /**
   * Contenido principal de la página
   */
  children: ReactNode;
  /**
   * Si el contenedor debe tener ancho máximo
   * @default true
   */
  maxWidth?: boolean;
}

/**
 * Layout Component
 * 
 * Layout base de la aplicación con header y contenedor principal.
 * Proporciona una estructura consistente para todas las páginas.
 * 
 * Características:
 * - Header fijo en la parte superior
 * - Contenedor principal responsive
 * - Diseño mobile-first
 * - Accesible y semántico
 */
export const Layout = memo<LayoutProps>(
  ({ children, maxWidth = true }) => {
    return (
      <>
        <Header />
        <MainContent>
          <Container maxWidth={maxWidth}>{children}</Container>
        </MainContent>
      </>
    );
  }
);

Layout.displayName = 'Layout';
