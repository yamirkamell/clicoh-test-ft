import styled from 'styled-components';

interface StyledContainerProps {
  $maxWidth: boolean;
}

/**
 * StyledContainer - Contenedor principal
 * 
 * Contenedor flexible con:
 * - Padding responsive
 * - Ancho máximo opcional (1280px)
 * - Centrado automático
 * - Transiciones suaves
 * 
 * Nota: Usamos $maxWidth en lugar de maxWidth para evitar que React
 * intente pasar el prop al DOM element.
 */
export const StyledContainer = styled.div<StyledContainerProps>`
  width: 100%;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[6]} ${props => props.theme.spacing[6]};
  
  /* Ancho máximo opcional */
  ${props =>
    props.$maxWidth &&
    `
    max-width: 1280px;
  `}
  
  /* Responsive padding */
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding: ${props => props.theme.spacing[5]} ${props => props.theme.spacing[5]};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[4]};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[3]};
  }
  
  /* Transición suave para cambios de contenido */
  transition: padding ${props => props.theme.transitions.base};
`;

