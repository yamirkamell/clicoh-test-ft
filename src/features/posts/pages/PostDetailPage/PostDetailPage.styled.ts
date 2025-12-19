import styled from 'styled-components';

export const DetailWrapper = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[6]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing[4]};
  }
`;

export const BreadcrumbContainer = styled.div`
  margin-bottom: ${props => props.theme.spacing[6]};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    margin-bottom: ${props => props.theme.spacing[4]};
  }
`;

export const MetaContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[6]};
  flex-wrap: wrap;
  padding: ${props => props.theme.spacing[4]} 0;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    flex-direction: column;
    align-items: flex-start;
    gap: ${props => props.theme.spacing[4]};
  }
`;

export const MetaItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[1]};
`;

export const MetaLabel = styled.span`
  font-size: ${props => props.theme.typography.fontSize.xs};
  color: ${props => props.theme.colors.textSecondary};
  font-weight: ${props => props.theme.typography.fontWeight.medium};
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

export const MetaValue = styled.span`
  font-size: ${props => props.theme.typography.fontSize.lg};
  color: ${props => props.theme.colors.text};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
`;

export const MetaDivider = styled.div`
  width: 1px;
  height: 50px;
  background: ${props => props.theme.colors.border};
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    display: none;
  }
`;

export const FavoriteButtonContainer = styled.div`
  display: flex;
  justify-content: flex-start;
  margin-top: ${props => props.theme.spacing[2]};
`;

export const PostBody = styled.div`
  white-space: pre-wrap;
  word-wrap: break-word;
  font-size: ${props => props.theme.typography.fontSize.lg};
  line-height: ${props => props.theme.typography.lineHeight.relaxed};
  color: ${props => props.theme.colors.text};
  padding: ${props => props.theme.spacing[8]};
  background: linear-gradient(
    135deg,
    ${props => props.theme.colors.background} 0%,
    ${props => props.theme.colors.surface} 100%
  );
  border-radius: ${props => props.theme.borderRadius.lg};
  border: 1px solid ${props => props.theme.colors.border};
  box-shadow: ${props => props.theme.shadows.sm};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.base};
    padding: ${props => props.theme.spacing[6]};
    line-height: ${props => props.theme.typography.lineHeight.normal};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: ${props => props.theme.spacing[4]};
    border-radius: ${props => props.theme.borderRadius.md};
  }
`;

