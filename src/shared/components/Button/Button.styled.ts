import styled from 'styled-components';

interface StyledButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size: 'sm' | 'md' | 'lg';
}

export const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: ${props => props.theme.typography.fontWeight.semibold};
  border-radius: ${props => props.theme.borderRadius.md};
  transition: all ${props => props.theme.transitions.base};
  cursor: pointer;
  
  /* Variantes */
  ${props => {
    switch (props.variant) {
      case 'primary':
        return `
          background-color: ${props.theme.colors.primary};
          color: ${props.theme.colors.white};
          border: 2px solid ${props.theme.colors.primary};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primaryDark};
            border-color: ${props.theme.colors.primaryDark};
          }
        `;
      case 'secondary':
        return `
          background-color: ${props.theme.colors.secondary};
          color: ${props.theme.colors.white};
          border: 2px solid ${props.theme.colors.secondary};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.secondaryDark};
            border-color: ${props.theme.colors.secondaryDark};
          }
        `;
      case 'outline':
        return `
          background-color: transparent;
          color: ${props.theme.colors.primary};
          border: 2px solid ${props.theme.colors.primary};
          
          &:hover:not(:disabled) {
            background-color: ${props.theme.colors.primary};
            color: ${props.theme.colors.white};
          }
        `;
    }
  }}
  
  /* Tamaños */
  ${props => {
    switch (props.size) {
      case 'sm':
        return `
          padding: ${props.theme.spacing[2]} ${props.theme.spacing[4]};
          font-size: ${props.theme.typography.fontSize.sm};
        `;
      case 'md':
        return `
          padding: ${props.theme.spacing[3]} ${props.theme.spacing[6]};
          font-size: ${props.theme.typography.fontSize.base};
        `;
      case 'lg':
        return `
          padding: ${props.theme.spacing[4]} ${props.theme.spacing[8]};
          font-size: ${props.theme.typography.fontSize.lg};
        `;
    }
  }}
  
  /* Estados */
  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
`;

