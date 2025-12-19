import styled from 'styled-components';

/**
 * CardSkeletonContainer - Contenedor del skeleton de card
 * 
 * Mantiene la misma estructura visual que un Card real
 * para una transición suave de loading a contenido.
 */
export const CardSkeletonContainer = styled.div`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing[6]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[4]};
  }
`;

