import styled from 'styled-components';

interface FavoriteButtonContainerProps {
  size: 'sm' | 'md' | 'lg';
  $isFavorite: boolean;
}

interface FavoriteIconProps {
  $isFavorite: boolean;
  size: 'sm' | 'md' | 'lg';
}

/**
 * FavoriteButtonContainer - Contenedor del botón
 * 
 * Botón estilizado con estados hover y active.
 */
export const FavoriteButtonContainer = styled.button<FavoriteButtonContainerProps>`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  padding: ${props => {
    switch (props.size) {
      case 'sm':
        return `${props.theme.spacing[1]} ${props.theme.spacing[2]}`;
      case 'md':
        return `${props.theme.spacing[2]} ${props.theme.spacing[3]}`;
      case 'lg':
        return `${props.theme.spacing[3]} ${props.theme.spacing[4]}`;
    }
  }};
  
  background: ${props =>
    props.$isFavorite
      ? props.theme.colors.surface
      : 'transparent'};
  border: 1px solid ${props =>
    props.$isFavorite
      ? props.theme.colors.primary
      : props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.md};
  color: ${props =>
    props.$isFavorite
      ? props.theme.colors.primary
      : props.theme.colors.textSecondary};
  
  font-size: ${props => {
    switch (props.size) {
      case 'sm':
        return props.theme.typography.fontSize.sm;
      case 'md':
        return props.theme.typography.fontSize.base;
      case 'lg':
        return props.theme.typography.fontSize.lg;
    }
  }};
  
  cursor: pointer;
  transition: all ${props => props.theme.transitions.base};
  
  &:hover {
    background: ${props => props.theme.colors.surface};
    border-color: ${props => props.theme.colors.primary};
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
  
  span {
    font-weight: ${props => props.theme.typography.fontWeight.medium};
  }
`;

/**
 * FavoriteIcon - Icono del favorito
 * 
 * Icono con animación suave al cambiar de estado.
 */
export const FavoriteIcon = styled.span<FavoriteIconProps>`
  font-size: ${props => {
    switch (props.size) {
      case 'sm':
        return '1rem';
      case 'md':
        return '1.25rem';
      case 'lg':
        return '1.5rem';
    }
  }};
  line-height: 1;
  transition: transform ${props => props.theme.transitions.base};
  
  ${props =>
    props.$isFavorite &&
    `
    animation: pulse 0.3s ease-in-out;
  `}
  
  @keyframes pulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.2);
    }
  }
`;

