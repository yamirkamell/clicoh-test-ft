import styled from 'styled-components';

interface StyledCardProps {
  $clickable: boolean;
}

/**
 * StyledCard - Componente de tarjeta estilizado
 * 
 * Diseño moderno tipo dashboard con:
 * - Fondo claro con borde sutil
 * - Efectos hover y transiciones
 * - Responsive
 * - Accesibilidad mejorada
 */
export const StyledCard = styled.article<StyledCardProps>`
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing[6]};
  
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[4]};
  
  /* Altura uniforme para todas las cards */
  height: 100%;
  min-height: 200px;
  
  /* Contenedor de contenido para que el footer esté al final */
  > div:last-child {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  
  /* Transiciones suaves */
  transition: transform ${props => props.theme.transitions.base},
    box-shadow ${props => props.theme.transitions.base},
    border-color ${props => props.theme.transitions.base};
  
  /* Estados hover y focus para cards clickeables */
  ${props =>
    props.$clickable &&
    `
    cursor: pointer;
    
    &:hover {
      transform: translateY(-2px);
      box-shadow: ${props.theme.shadows.md};
      border-color: ${props.theme.colors.primary};
    }
    
    &:active {
      transform: translateY(0);
      box-shadow: ${props.theme.shadows.sm};
    }
    
    &:focus-visible {
      outline: 2px solid ${props.theme.colors.primary};
      outline-offset: 2px;
    }
  `}
  
  /* Títulos dentro del card */
  h3 {
    font-size: ${props => props.theme.typography.fontSize.xl};
    font-weight: ${props => props.theme.typography.fontWeight.semibold};
    color: ${props => props.theme.colors.text};
    margin: 0 0 ${props => props.theme.spacing[2]} 0;
    line-height: ${props => props.theme.typography.lineHeight.tight};
  }
  
  /* Subtítulos dentro del card */
  p {
    font-size: ${props => props.theme.typography.fontSize.base};
    color: ${props => props.theme.colors.textSecondary};
    margin: 0;
    line-height: ${props => props.theme.typography.lineHeight.relaxed};
  }
  
  /* Responsive */
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[4]};
    gap: ${props => props.theme.spacing[3]};
    
    h3 {
      font-size: ${props => props.theme.typography.fontSize.lg};
    }
    
    p {
      font-size: ${props => props.theme.typography.fontSize.sm};
    }
  }
`;

