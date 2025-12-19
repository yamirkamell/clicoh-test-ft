import React from 'react';
import { LoadingContainer, Spinner, LoadingText } from './LoadingState.styled';

export interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Cargando...',
  size = 'md',
}) => {
  return (
    <LoadingContainer role="status" aria-live="polite" aria-label={message}>
      <Spinner size={size} aria-hidden="true" />
      <LoadingText>{message}</LoadingText>
    </LoadingContainer>
  );
};

