'use client';

import { Layout } from '@/shared/components/Layout';
import { Button } from '@/shared/components/Button';
import Link from 'next/link';
import styled from 'styled-components';

const NotFoundContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  min-height: 60vh;
  gap: ${props => props.theme.spacing[6]};
`;

const Title = styled.h1`
  font-size: ${props => props.theme.typography.fontSize['5xl']};
  font-weight: ${props => props.theme.typography.fontWeight.bold};
  color: ${props => props.theme.colors.text};
  margin: 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize['3xl']};
  }
`;

const Description = styled.p`
  font-size: ${props => props.theme.typography.fontSize.xl};
  color: ${props => props.theme.colors.textSecondary};
  margin: 0;
  max-width: 500px;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.typography.fontSize.base};
  }
`;

export default function NotFound() {
  return (
    <Layout>
      <NotFoundContainer>
        <Title>404 - Página no encontrada</Title>
        <Description>
          Lo sentimos, la página que buscas no existe.
        </Description>
        <Link href="/">
          <Button variant="primary" size="lg">
            Volver al inicio
          </Button>
        </Link>
      </NotFoundContainer>
    </Layout>
  );
}

