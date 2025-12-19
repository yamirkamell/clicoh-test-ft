import React, { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { Card } from '@/shared/components/Card';
import { FavoriteButton } from '@/shared/components/FavoriteButton';
import { Post } from '@/features/posts/services/api';

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  padding-top: ${props => props.theme.spacing[4]};
  gap: ${props => props.theme.spacing[2]};
`;

const CardMeta = styled.div`
  font-size: ${props => props.theme.typography.fontSize.sm};
  color: ${props => props.theme.colors.textSecondary};
`;

export interface PostCardProps {

  post: Post;
  /**
   * Callback cuando se hace click en el card
   */
  onClick?: (post: Post) => void;
}

export const PostCard = React.memo<PostCardProps>(({ post, onClick }) => {
  const router = useRouter();

  const handleClick = useCallback(() => {
    if (onClick) {
      onClick(post);
    } else {
      router.push(`/posts/${post.id}`);
    }
  }, [onClick, post, router]);

  const truncatedBody =
    post.body.length > 150 ? `${post.body.substring(0, 150)}...` : post.body;

  return (
    <Card
      title={post.title}
      subtitle={truncatedBody}
      clickable={true}
      onClick={handleClick}
      data-testid={`post-card-${post.id}`}
    >
      <CardFooter>
        <CardMeta>
          Post #{post.id} • Usuario {post.userId}
        </CardMeta>
        <div onClick={(e) => e.stopPropagation()}>
          <FavoriteButton postId={post.id} size="sm" iconOnly />
        </div>
      </CardFooter>
    </Card>
  );
});

PostCard.displayName = 'PostCard';

