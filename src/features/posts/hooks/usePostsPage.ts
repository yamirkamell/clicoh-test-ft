import { useCallback, useMemo } from 'react';
import { usePosts } from './usePosts';
import { Post } from '../services/api';

export function usePostsPage() {
  const {
    posts,
    loading,
    error,
    refetch,
    totalPosts,
    currentPage,
    totalPages,
    goToPage,
    itemsPerPage,
    setItemsPerPage,
  } = usePosts();

  const handleRefetch = useCallback(() => {
    refetch();
  }, [refetch]);

  const keyExtractor = useCallback((post: Post) => post.id, []);

  const titleWithCount = useMemo(
    () => `Posts (${totalPosts})`,
    [totalPosts]
  );

  return {
    posts,
    loading,
    error,
    refetch: handleRefetch,
    totalPosts,
    currentPage,
    totalPages,
    goToPage,
    itemsPerPage,
    setItemsPerPage,
    keyExtractor,
    titleWithCount,
  };
}

