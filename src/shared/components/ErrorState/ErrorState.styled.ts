import styled from 'styled-components';

/**
 * ErrorContainer - Contenedor del estado de error
 * 
 * Centrado vertical y horizontal con espaciado adecuado.
 */
export const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing[4]};
  padding: ${props => props.theme.spacing[16]};
  min-height: 200px;
  text-align: center;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[12]};
    min-height: 150px;
  }
`;

/**
 * ErrorIcon - Icono visual del error
 * 
 * Emoji o icono grande para indicar visualmente el error.
 */
export const ErrorIcon = styled.div`
  font-size: 4rem;
  line-height: 1;
  margin-bottom: ${props => props.theme.spacing[2]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: 3rem;
  }
`;

/**
 * ErrorTitle - Título del error
 * 
 * Título principal del mensaje de error.
 */
export const ErrorTitle = styled.h2`
  font-size: ${props => props.theme.typography.fontSize['2xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.error};
  margin: 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.xl};
  }
`;

/**
 * ErrorMessage - Mensaje detallado del error
 * 
 * Descripción adicional del error.
 */
export const ErrorMessage = styled.p`
  font-size: ${props => props.theme.typography.fontSize.base};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  max-width: 500px;
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.sm};
  }
`;

/**
 * ErrorActions - Contenedor de acciones
 * 
 * Contenedor para botones y acciones relacionadas con el error.
 */
export const ErrorActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[3]};
  margin-top: ${props => props.theme.spacing[4]};
  flex-wrap: wrap;
  justify-content: center;
`;

