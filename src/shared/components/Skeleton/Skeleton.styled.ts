import styled, { keyframes } from 'styled-components';

/**
 * Animación de pulso para el efecto skeleton
 */
const pulse = keyframes`
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
`;

interface SkeletonContainerProps {
  width: string;
}

interface SkeletonLineProps {
  $lineHeight: string;
  width: string;
}

/**
 * SkeletonContainer - Contenedor del skeleton
 * 
 * Layout flex para organizar círculo y líneas.
 */
export const SkeletonContainer = styled.div<SkeletonContainerProps>`
  display: flex;
  gap: ${props => props.theme.spacing[4]};
  width: ${props => props.width};
  padding: ${props => props.theme.spacing[4]};
`;

/**
 * SkeletonLine - Línea del skeleton
 * 
 * Línea animada con efecto de pulso.
 */
export const SkeletonLine = styled.div<SkeletonLineProps>`
  height: ${props => props.$lineHeight};
  width: ${props => props.width};
  background: linear-gradient(
    90deg,
    ${props => props.theme.colors.gray200} 25%,
    ${props => props.theme.colors.gray100} 50%,
    ${props => props.theme.colors.gray200} 75%
  );
  background-size: 200% 100%;
  border-radius: ${props => props.theme.borderRadius.md};
  animation: ${pulse} 1.5s ease-in-out infinite,
    shimmer 1.5s infinite;
  
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
`;

/**
 * SkeletonCircle - Círculo del skeleton
 * 
 * Para avatares o iconos circulares.
 */
export const SkeletonCircle = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: linear-gradient(
    90deg,
    ${props => props.theme.colors.gray200} 25%,
    ${props => props.theme.colors.gray100} 50%,
    ${props => props.theme.colors.gray200} 75%
  );
  background-size: 200% 100%;
  animation: ${pulse} 1.5s ease-in-out infinite,
    shimmer 1.5s infinite;
  flex-shrink: 0;
  
  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    width: 40px;
    height: 40px;
  }
`;

