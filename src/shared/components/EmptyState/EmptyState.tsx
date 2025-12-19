import React, { ReactNode } from 'react';
import { EmptyContainer, EmptyIcon, EmptyTitle, EmptyMessage, EmptyActions } from './EmptyState.styled';

export interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: string | ReactNode;
  actions?: ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No hay elementos',
  message,
  icon = '📭',
  actions,
}) => {
  return (
    <EmptyContainer role="status" aria-live="polite">
      {typeof icon === 'string' ? (
        <EmptyIcon aria-hidden="true">{icon}</EmptyIcon>
      ) : (
        icon
      )}
      <EmptyTitle>{title}</EmptyTitle>
      {message && <EmptyMessage>{message}</EmptyMessage>}
      {actions && <EmptyActions>{actions}</EmptyActions>}
    </EmptyContainer>
  );
};

