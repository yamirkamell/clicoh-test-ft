import styled from 'styled-components';

/**
 * BreadcrumbContainer - Contenedor del breadcrumb
 * 
 * Contenedor con padding y espaciado.
 */
export const BreadcrumbContainer = styled.nav`
  margin-bottom: ${props => props.theme.spacing[6]};
  padding: ${props => props.theme.spacing[4]} 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    margin-bottom: ${props => props.theme.spacing[4]};
    padding: ${props => props.theme.spacing[3]} 0;
  }
`;

/**
 * BreadcrumbItem - Item individual del breadcrumb
 * 
 * Estilo para cada item del breadcrumb.
 */
export const BreadcrumbItem = styled.li`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
  
  a {
    color: ${props => props.theme.colors.textSecondary};
    text-decoration: none;
    transition: color ${props => props.theme.transitions.fast};
    
    &:hover {
      color: ${props => props.theme.colors.primary};
    }
    
    &:focus-visible {
      outline: 2px solid ${props => props.theme.colors.primary};
      outline-offset: 2px;
      border-radius: ${props => props.theme.borderRadius.sm};
    }
  }
  
  span[aria-current="page"] {
    color: ${props => props.theme.colors.text};
    font-weight: ${props => props.theme.typography.fontWeight.medium};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.xs};
  }
`;

/**
 * BreadcrumbSeparator - Separador entre items
 * 
 * Separador visual entre items del breadcrumb.
 */
export const BreadcrumbSeparator = styled.span`
  color: ${props => props.theme.colors.textSecondary};
  margin: 0 ${props => props.theme.spacing[1]};
  user-select: none;
`;

