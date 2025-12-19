import styled from 'styled-components';

/**
 * EmptyContainer - Contenedor del estado vacío
 * 
 * Centrado vertical y horizontal con espaciado adecuado.
 */
export const EmptyContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing[4]};
  padding: ${props => props.theme.spacing[16]};
  min-height: 300px;
  text-align: center;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[12]};
    min-height: 200px;
  }
`;

/**
 * EmptyIcon - Icono del estado vacío
 * 
 * Icono grande para indicar visualmente el estado vacío.
 */
export const EmptyIcon = styled.div`
  font-size: 4rem;
  line-height: 1;
  margin-bottom: ${props => props.theme.spacing[2]};
  opacity: 0.6;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: 3rem;
  }
`;

/**
 * EmptyTitle - Título del estado vacío
 * 
 * Título principal del mensaje.
 */
export const EmptyTitle = styled.h3`
  font-size: ${props => props.theme.typography.fontSize['2xl']};
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  color: ${props => props.theme.colors.text};
  margin: 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.xl};
  }
`;

/**
 * EmptyMessage - Mensaje del estado vacío
 * 
 * Descripción adicional opcional.
 */
export const EmptyMessage = styled.p`
  font-size: ${props => props.theme.typography.fontSize.base};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  max-width: 400px;
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.sm};
  }
`;

/**
 * EmptyActions - Contenedor de acciones
 * 
 * Contenedor para botones y acciones relacionadas.
 */
export const EmptyActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[3]};
  margin-top: ${props => props.theme.spacing[4]};
  flex-wrap: wrap;
  justify-content: center;
`;

