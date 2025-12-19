import React, { useCallback } from 'react';
import { useAppStore } from '@/store';
import { FavoriteIcon, FavoriteButtonContainer } from './FavoriteButton.styled';

export interface FavoriteButtonProps {
  postId: number;
  size?: 'sm' | 'md' | 'lg';
  iconOnly?: boolean;
  className?: string;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({
  postId,
  size = 'md',
  iconOnly = true,
  className,
}) => {
  const isFavorite = useAppStore((state) => state.isFavorite(postId));
  const addFavorite = useAppStore((state) => state.addFavorite);
  const removeFavorite = useAppStore((state) => state.removeFavorite);

  const handleToggle = useCallback(() => {
    if (isFavorite) {
      removeFavorite(postId);
    } else {
      addFavorite(postId);
    }
  }, [isFavorite, postId, addFavorite, removeFavorite]);

  return (
    <FavoriteButtonContainer
      onClick={handleToggle}
      size={size}
      $isFavorite={isFavorite}
      className={className}
      aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      aria-pressed={isFavorite}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleToggle();
        }
      }}
    >
      <FavoriteIcon $isFavorite={isFavorite} size={size}>
        {isFavorite ? '❤️' : '🤍'}
      </FavoriteIcon>
      {!iconOnly && (
        <span>{isFavorite ? 'En favoritos' : 'Agregar a favoritos'}</span>
      )}
    </FavoriteButtonContainer>
  );
};

