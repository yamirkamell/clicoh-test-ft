import { useState, useEffect, useMemo, useCallback } from 'react';
import { useAppStore } from '@/store';
import { apiService, Post } from '@/features/posts/services/api';

export function useFavoritesPage() {
  const favoritePostIds = useAppStore((state) => state.favoritePostIds);
  const getFavoritesCount = useAppStore((state) => state.getFavoritesCount);

  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchAllPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const posts = await apiService.getPosts(true);
        if (Array.isArray(posts)) {
          setAllPosts(posts);
        } else {
          setAllPosts([]);
        }
      } catch (err) {
        console.error('Error fetching all posts:', err);
        setError(err instanceof Error ? err : new Error('Unknown error'));
        setAllPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAllPosts();
  }, []);

  const favoritePosts = useMemo(() => {
    if (!allPosts || favoritePostIds.size === 0) return [];
    return allPosts.filter((post) => favoritePostIds.has(post.id));
  }, [allPosts, favoritePostIds]);

  const keyExtractor = useCallback((post: Post) => post.id, []);

  return {
    favoritePosts,
    loading,
    error,
    favoritesCount: getFavoritesCount(),
    keyExtractor,
  };
}

