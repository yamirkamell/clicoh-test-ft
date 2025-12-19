import styled from 'styled-components';

export const Header = styled.div`
  margin-bottom: ${props => props.theme.spacing[8]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    margin-bottom: ${props => props.theme.spacing[6]};
  }
`;

export const Title = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['4xl']};
  margin: 0;
  color: ${props => props.theme.colors.text};
  outline: none;
  border: none;
  
  /* Eliminar cualquier outline o border que pueda aparecer */
  &:focus {
    outline: none;
    border: none;
  }
  
  &:focus-visible {
    outline: none;
    border: none;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize['3xl']};
    margin-top: ${props => props.theme.spacing[6]};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: ${props => props.theme.typography.fontSize['2xl']};
  }
`;

