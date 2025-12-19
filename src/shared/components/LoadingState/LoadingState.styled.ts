import styled, { keyframes } from 'styled-components';

/**
 * Animación de rotación para el spinner
 */
const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

interface SpinnerProps {
  size: 'sm' | 'md' | 'lg';
}

/**
 * LoadingContainer - Contenedor del estado de carga
 * 
 * Centrado vertical y horizontal con espaciado adecuado.
 */
export const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing[4]};
  padding: ${props => props.theme.spacing[16]};
  min-height: 200px;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[12]};
    min-height: 150px;
  }
`;

/**
 * Spinner - Indicador de carga animado
 * 
 * Spinner circular con animación suave.
 * Tamaños configurables para diferentes contextos.
 */
export const Spinner = styled.div<SpinnerProps>`
  border: 3px solid ${props => props.theme.colors.gray200};
  border-top-color: ${props => props.theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  
  ${props => {
    switch (props.size) {
      case 'sm':
        return `
          width: 24px;
          height: 24px;
          border-width: 2px;
        `;
      case 'md':
        return `
          width: 40px;
          height: 40px;
          border-width: 3px;
        `;
      case 'lg':
        return `
          width: 56px;
          height: 56px;
          border-width: 4px;
        `;
    }
  }}
`;

/**
 * LoadingText - Texto del estado de carga
 * 
 * Texto secundario con color suave.
 */
export const LoadingText = styled.p`
  font-size: ${props => props.theme.typography.fontSize.base};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  text-align: center;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.sm};
  }
`;

