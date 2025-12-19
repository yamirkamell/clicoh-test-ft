import React, { ReactNode } from 'react';
import { StyledContainer } from './Container.styled';

export interface ContainerProps {
  children: ReactNode;
  maxWidth?: boolean;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  maxWidth = true,
  className,
}) => {
  return (
    <StyledContainer $maxWidth={maxWidth} className={className}>
      {children}
    </StyledContainer>
  );
};

