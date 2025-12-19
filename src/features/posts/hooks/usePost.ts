import { useState, useEffect, useCallback } from 'react';
import { apiService, Post, ApiError } from '@/features/posts/services/api';

export interface UsePostResult {
  post: Post | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function usePost(id: number | string): UsePostResult {
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchPost = useCallback(async () => {
    const postId = typeof id === 'string' ? parseInt(id, 10) : id;
    
    if (isNaN(postId) || postId <= 0) {
      setError(new Error('ID de post inválido'));
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getPost(postId);
      setPost(data);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 404) {
          setError(new Error('Post no encontrado'));
        } else {
          setError(err);
        }
      } else {
        setError(err instanceof Error ? err : new Error('Error desconocido'));
      }
      setPost(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchPost();
  }, [fetchPost]);

  return {
    post,
    loading,
    error,
    refetch: fetchPost,
  };
}

