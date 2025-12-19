/**
 * Type declarations for Styled Components
 * 
 * Extiende el DefaultTheme de styled-components con nuestro tema personalizado.
 * Esto permite que TypeScript reconozca las propiedades del tema en todos los
 * styled components.
 */

import 'styled-components';
import { Theme } from './theme';

declare module 'styled-components' {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends Theme {}
}

