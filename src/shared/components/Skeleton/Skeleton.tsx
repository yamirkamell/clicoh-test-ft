import React from 'react';
import { SkeletonContainer, SkeletonLine, SkeletonCircle } from './Skeleton.styled';

export interface SkeletonProps {
  lines?: number;
  showCircle?: boolean;
  width?: string;
  lineHeight?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  lines = 3,
  showCircle = false,
  width = '100%',
  lineHeight = '1rem',
}) => {
  return (
    <SkeletonContainer width={width} data-testid="skeleton">
      {showCircle && <SkeletonCircle />}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {Array.from({ length: lines }).map((_, index) => (
          <SkeletonLine
            key={index}
            $lineHeight={lineHeight}
            width={index === lines - 1 ? '60%' : '100%'}
          />
        ))}
      </div>
    </SkeletonContainer>
  );
};

