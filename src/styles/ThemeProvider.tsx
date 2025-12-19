'use client';

import React, { ReactNode } from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { theme } from './theme';

/**
 * ThemeProvider Component
 * 
 * Proporciona el tema a todos los componentes hijos mediante Styled Components ThemeProvider.
 * 
 * El tema se puede acceder en componentes estilizados usando props.theme:
 * 
 * @example
 * ```tsx
 * const StyledButton = styled.button`
 *   background-color: ${props => props.theme.colors.primary};
 * `;
 * ```
 * 
 * Para acceder al tema en componentes regulares, importa directamente el objeto theme:
 * 
 * @example
 * ```tsx
 * import { theme } from '@/styles/theme';
 * 
 * const RegularComponent = () => {
 *   return <div style={{ color: theme.colors.primary }}>Texto</div>;
 * };
 * ```
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <StyledThemeProvider theme={theme}>
      {children}
    </StyledThemeProvider>
  );
}

