import styled from 'styled-components';

interface ListGridProps {
  layout: 'grid' | 'list';
  columns: number | 'auto';
}

export const ListContainer = styled.div`
  width: 100%;
`;

export const ListGrid = styled.div<ListGridProps>`
  display: grid;
  gap: ${props => props.theme.spacing[6]};
  
  ${props => {
    if (props.layout === 'grid') {
      if (props.columns === 'auto') {
        return `
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          
          @media (max-width: ${props.theme.breakpoints.md}) {
            grid-template-columns: 1fr;
          }
        `;
      }
      return `
        grid-template-columns: repeat(${props.columns}, 1fr);
        
        @media (max-width: ${props.theme.breakpoints.lg}) {
          grid-template-columns: repeat(${Math.max(1, props.columns - 1)}, 1fr);
        }
        
        @media (max-width: ${props.theme.breakpoints.md}) {
          grid-template-columns: 1fr;
        }
      `;
    }
    
    // Layout list
    return `
      grid-template-columns: 1fr;
    `;
  }}
`;

export const ListItem = styled.div<{ layout: 'grid' | 'list' }>`
  /* Asegurar que el item ocupe toda la altura disponible */
  display: flex;
  height: 100%;
  
  /* Transición suave para cambios */
  transition: transform ${props => props.theme.transitions.base},
    opacity ${props => props.theme.transitions.base};
  
  /* Animación de entrada (opcional, puede activarse con CSS) */
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  animation: fadeIn 0.3s ease-out;
  
  /* Asegurar que los hijos ocupen toda la altura */
  > * {
    width: 100%;
    height: 100%;
  }
`;

