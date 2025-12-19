import styled from 'styled-components';

export const DetailContainer = styled.article`
  width: 100%;
  background: ${props => props.theme.colors.surface};
  border: 1px solid ${props => props.theme.colors.border};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: 0;
  box-shadow: ${props => props.theme.shadows.md};
  overflow: hidden;
  transition: box-shadow ${props => props.theme.transitions.base};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    border-radius: ${props => props.theme.borderRadius.lg};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    border-radius: ${props => props.theme.borderRadius.md};
    border-left: none;
    border-right: none;
  }
`;

export const DetailHeader = styled.header`
  padding: ${props => props.theme.spacing[8]} ${props => props.theme.spacing[8]} ${props => props.theme.spacing[6]};
  background: linear-gradient(
    135deg,
    ${props => props.theme.colors.surface} 0%,
    ${props => props.theme.colors.background} 100%
  );
  border-bottom: 1px solid ${props => props.theme.colors.border};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[6]} ${props => props.theme.spacing[6]} ${props => props.theme.spacing[4]};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: ${props => props.theme.spacing[4]};
  }
`;

export const DetailTitle = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['5xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0 0 ${props => props.theme.spacing[6]} 0;
  line-height: ${props => props.theme.typography.lineHeight.tight};
  letter-spacing: -0.5px;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize['4xl']};
    margin-bottom: ${props => props.theme.spacing[4]};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: ${props => props.theme.typography.fontSize['3xl']};
    line-height: ${props => props.theme.typography.lineHeight.tight};
  }
`;

export const DetailMeta = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[4]};
  font-size: ${props => props.theme.typography.fontSize.base};
  color: ${props => props.theme.colors.textSecondary};
  margin-bottom: ${props => props.theme.spacing[4]};
  flex-wrap: wrap;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.sm};
    gap: ${props => props.theme.spacing[3]};
  }
`;

export const ActionsWrapper = styled.div`
  margin-top: ${props => props.theme.spacing[6]};
  padding-top: ${props => props.theme.spacing[6]};
  border-top: 1px solid ${props => props.theme.colors.border};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    margin-top: ${props => props.theme.spacing[4]};
    padding-top: ${props => props.theme.spacing[4]};
  }
`;

export const DetailContent = styled.div`
  padding: ${props => props.theme.spacing[8]};
  font-size: ${props => props.theme.typography.fontSize.base};
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
  color: ${props => props.theme.colors.text};
  
  p {
    margin-bottom: ${props => props.theme.spacing[4]};
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  ul, ol {
    margin: ${props => props.theme.spacing[4]} 0;
    padding-left: ${props => props.theme.spacing[6]};
    
    li {
      margin-bottom: ${props => props.theme.spacing[2]};
    }
  }
  
  > div {
    margin: 0;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[6]};
    font-size: ${props => props.theme.typography.fontSize.sm};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: ${props => props.theme.spacing[4]};
  }
`;

