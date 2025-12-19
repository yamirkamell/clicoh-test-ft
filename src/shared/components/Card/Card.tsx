import React, { ReactNode } from 'react';
import { StyledCard } from './Card.styled';

export interface CardProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  clickable?: boolean;
  onClick?: () => void;
  className?: string;
  'data-testid'?: string;
}

export const Card = React.memo<CardProps>(
  ({
    children,
    title,
    subtitle,
    clickable = false,
    onClick,
    className,
    'data-testid': testId,
  }) => {
    const handleClick = () => {
      if (clickable && onClick) {
        onClick();
      }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (clickable && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        onClick?.();
      }
    };

    return (
      <StyledCard
        $clickable={clickable}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className={className}
        data-testid={testId}
        tabIndex={clickable ? 0 : undefined}
        role={clickable ? 'button' : undefined}
        aria-label={clickable && title ? title : undefined}
      >
        {(title || subtitle) && (
          <div>
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </div>
        )}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </StyledCard>
    );
  }
);

Card.displayName = 'Card';

