import React, { ReactNode } from 'react';
import { ErrorContainer, ErrorIcon, ErrorTitle, ErrorMessage, ErrorActions } from './ErrorState.styled';
import { Button } from '../Button';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  actions?: ReactNode;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Algo salió mal',
  message,
  actions,
  onRetry,
}) => {
  return (
    <ErrorContainer role="alert" aria-live="assertive">
      <ErrorIcon aria-hidden="true">⚠️</ErrorIcon>
      <ErrorTitle>{title}</ErrorTitle>
      {message && <ErrorMessage>{message}</ErrorMessage>}
      <ErrorActions>
        {onRetry && (
          <Button onClick={onRetry} variant="primary">
            Reintentar
          </Button>
        )}
        {actions}
      </ErrorActions>
    </ErrorContainer>
  );
};

