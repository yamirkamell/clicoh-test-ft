import styled from 'styled-components';

export const MainContent = styled.main`
  min-height: 100vh;
  padding-top: ${props => props.theme.spacing[20]}; /* 80px para el header fijo */
  background: ${props => props.theme.colors.background};
  
  /* Transición suave al cambiar de página */
  transition: background-color ${props => props.theme.transitions.base};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    padding-top: ${props => props.theme.spacing[20]}; /* 80px base en tablet */
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding-top: ${props => props.theme.spacing[16]}; /* 64px base en móvil */
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding-top: ${props => props.theme.spacing[16]}; /* 64px en móvil pequeño */
  }
`;

