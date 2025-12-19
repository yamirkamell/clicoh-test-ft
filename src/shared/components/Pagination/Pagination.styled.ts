import styled from 'styled-components';

interface PageButtonProps {
  $active?: boolean;
  disabled?: boolean;
  $iconOnly?: boolean;
}

/**
 * PaginationContainer - Contenedor de paginación
 */
export const PaginationContainer = styled.nav`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: ${props => props.theme.spacing[4]};
  margin-top: ${props => props.theme.spacing[8]};
  padding: ${props => props.theme.spacing[4]} 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing[4]};
  }
`;

/**
 * PaginationLeft - Controles de navegación
 */
export const PaginationLeft = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  justify-content: center;
  grid-column: 2;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-column: 1;
    justify-content: center;
  }
`;

/**
 * PagesContainer - Contenedor de números de página
 */
export const PagesContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[1]};
`;

/**
 * Ellipsis - Puntos suspensivos
 */
export const Ellipsis = styled.span`
  padding: 0 ${props => props.theme.spacing[2]};
  color: ${props => props.theme.colors.textSecondary};
  font-size: ${props => props.theme.typography.fontSize.base};
`;

/**
 * PaginationRight - Información y controles adicionales
 */
export const PaginationRight = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: ${props => props.theme.spacing[4]};
  grid-column: 3;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    grid-column: 1;
    flex-direction: column;
    gap: ${props => props.theme.spacing[2]};
    justify-content: center;
  }
`;

/**
 * PageButton - Botón de página
 */
export const PageButton = styled.button<PageButtonProps>`
  padding: ${props => 
    props.$iconOnly 
      ? `${props.theme.spacing[2]} ${props.theme.spacing[3]}`
      : `${props.theme.spacing[2]} ${props.theme.spacing[4]}`};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.md};
  background: ${props =>
    props.$active
      ? props.theme.colors.primary
      : props.theme.colors.surface};
  color: ${props =>
    props.$active
      ? props.theme.colors.white
      : props.theme.colors.text};
  font-size: ${props => 
    props.$iconOnly 
      ? props.theme.typography.fontSize['2xl']
      : props.theme.typography.fontSize.base};
  font-weight: ${props =>
    props.$active
      ? props.theme.typography.fontWeight.semibold
      : props.theme.typography.fontWeight.normal};
  cursor: ${props => (props.disabled ? 'not-allowed' : 'pointer')};
  transition: all ${props => props.theme.transitions.base};
  min-width: ${props => props.$iconOnly ? '36px' : '40px'};
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
  
  &:hover:not(:disabled) {
    background: ${props =>
      props.$active
        ? props.theme.colors.primaryDark
        : props.theme.colors.surface};
    border-color: ${props => props.theme.colors.primary};
    ${props => !props.$active && 'color: ' + props.theme.colors.primary + ';'}
  }
  
  &:active:not(:disabled) {
    transform: scale(0.95);
  }
  
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  
  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
`;

/**
 * ResultsInfo - Información de resultados
 */
export const ResultsInfo = styled.span`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
  white-space: nowrap;
`;

/**
 * ItemsPerPageSelect - Selector de items por página
 */
export const ItemsPerPageSelect = styled.select`
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[3]};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.md};
  background: ${props => props.theme.colors.surface};
  color: ${props => props.theme.colors.text};
  font-size: ${props => props.theme.typography.fontSize.sm};
  cursor: pointer;
  transition: all ${props => props.theme.transitions.base};
  min-width: 80px;
  height: 36px;
  
  &:hover {
    border-color: ${props => props.theme.colors.primary};
  }
  
  &:focus {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
    border-color: ${props => props.theme.colors.primary};
  }
`;

