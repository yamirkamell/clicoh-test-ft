import styled from 'styled-components';
import Link from 'next/link';

/**
 * HeaderContainer - Contenedor principal del header
 * 
 * Header fijo en la parte superior con:
 * - Fondo blanco con sombra sutil
 * - Z-index alto para estar sobre el contenido
 * - Transición suave al hacer scroll
 */
export const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: ${props => props.theme.zIndex.fixed};
  
  background-color: ${props => props.theme.colors.background};
  border-bottom: 1px solid ${props => props.theme.colors.border};
  box-shadow: ${props => props.theme.shadows.sm};
  
  /* Transición suave para cambios de estado */
  transition: box-shadow ${props => props.theme.transitions.base},
    background-color ${props => props.theme.transitions.base};
  
  /* Mejora de rendimiento */
  will-change: box-shadow;
`;

/**
 * HeaderContent - Contenedor interno del header
 * 
 * Contiene el logo y la navegación con:
 * - Flexbox para distribución horizontal
 * - Espaciado consistente
 * - Siempre mantiene space-between (sin wrap)
 */
export const HeaderContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[6]};
  
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${props => props.theme.spacing[6]};
  flex-wrap: nowrap; /* Nunca hacer wrap */
  
  /* Mantener padding consistente en todas las resoluciones */
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[6]};
    gap: ${props => props.theme.spacing[4]}; /* Reducir gap en móvil pero mantener space-between */
  }
`;

/**
 * Logo - Título/Logo del proyecto
 * 
 * Estilo moderno y elegante para el nombre del proyecto.
 * Se ajusta en tamaño pero mantiene su posición.
 */
export const Logo = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['3xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  background: linear-gradient(135deg, ${props => props.theme.colors.primary} 0%, ${props => props.theme.colors.primaryDark} 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  cursor: pointer;
  transition: all ${props => props.theme.transitions.fast};
  letter-spacing: -0.5px;
  flex-shrink: 0; /* No se encoge para mantener space-between */
  white-space: nowrap; /* Evita que el texto se parta */
  
  &:hover {
    transform: scale(1.05);
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize['2xl']};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: ${props => props.theme.typography.fontSize.xl};
  }
`;

/**
 * Nav - Contenedor de navegación
 * 
 * Flexbox horizontal para los enlaces de navegación.
 * Mantiene su ancho natural para preservar space-between del header.
 */
export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  flex-shrink: 0; /* No se encoge para mantener space-between */
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    gap: ${props => props.theme.spacing[1]};
  }
`;

interface NavLinkProps {
  $active?: boolean;
}

/**
 * NavLink - Enlace de navegación
 * 
 * Enlaces estilizados con:
 * - Estados hover y active
 * - Indicador visual de página actual
 * - Accesibilidad mejorada
 * - Iconos en tablet/móvil, texto en desktop
 */
export const NavLink = styled(Link)<NavLinkProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing[2]};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  
  font-size: ${props => props.theme.typography.fontSize.base};
  font-weight: ${props => 
    props.$active 
      ? props.theme.typography.fontWeight.semibold 
      : props.theme.typography.fontWeight.medium};
  color: ${props => 
    props.$active 
      ? props.theme.colors.primary 
      : props.theme.colors.textSecondary};
  text-decoration: none;
  
  border-radius: ${props => props.theme.borderRadius.md};
  transition: all ${props => props.theme.transitions.fast};
  
  /* Estado hover */
  &:hover {
    color: ${props => props.theme.colors.primary};
    background-color: ${props => props.theme.colors.surface};
  }
  
  /* Estado active/página actual */
  ${props => props.$active && `
    color: ${props.theme.colors.primary};
    background-color: ${props.theme.colors.surface};
    font-weight: ${props.theme.typography.fontWeight.semibold};
  `}
  
  /* Focus visible para accesibilidad */
  &:focus-visible {
    outline: 2px solid ${props => props.theme.colors.primary};
    outline-offset: 2px;
  }
  
  /* Tablet y móvil: solo iconos, padding más compacto */
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[3]};
    min-width: 44px; /* Tamaño táctil mínimo */
  }
`;

/**
 * NavIcon - Icono del enlace de navegación
 * 
 * Visible en todas las resoluciones, más prominente en tablet/móvil.
 * Usa react-icons para iconos profesionales.
 */
export const NavIcon = styled.span`
  font-size: ${props => props.theme.typography.fontSize.xl};
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  
  svg {
    width: 1.25em;
    height: 1.25em;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    font-size: ${props => props.theme.typography.fontSize['2xl']};
    
    svg {
      width: 1.5em;
      height: 1.5em;
    }
  }
`;

/**
 * NavText - Texto del enlace de navegación
 * 
 * Visible solo en desktop, oculto en tablet/móvil para mostrar solo iconos.
 */
export const NavText = styled.span`
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    display: none;
  }
`;

