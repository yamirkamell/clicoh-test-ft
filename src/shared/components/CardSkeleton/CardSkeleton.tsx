import React from 'react';
import { Skeleton } from '../Skeleton';
import { CardSkeletonContainer } from './CardSkeleton.styled';

export interface CardSkeletonProps {
  lines?: number;
}

export const CardSkeleton: React.FC<CardSkeletonProps> = ({ lines = 2 }) => {
  return (
    <CardSkeletonContainer data-testid="card-skeleton">
      <Skeleton lines={lines} width="100%" />
    </CardSkeletonContainer>
  );
};

