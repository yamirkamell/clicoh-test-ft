import { useMemo } from 'react';
import { useParams } from 'next/navigation';
import { usePost } from './usePost';

export function usePostDetailPage() {
  const params = useParams();
  const postId = params.id as string;
  
  const { post, loading, error, refetch } = usePost(postId);

  const breadcrumbItems = useMemo(
    () => [
      { label: 'Posts', href: '/posts' },
      { label: post?.title || `Post #${postId}` },
    ],
    [post?.title, postId]
  );

  const metaItems = useMemo(() => {
    if (!post) return null;
    
    return {
      postId: post.id,
      userId: post.userId,
    };
  }, [post]);

  return {
    post,
    loading,
    error,
    refetch,
    postId,
    breadcrumbItems,
    metaItems,
  };
}

