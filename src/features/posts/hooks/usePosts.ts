import { useState, useEffect, useCallback, useRef } from 'react';
import { apiService, Post } from '@/features/posts/services/api';

export interface UsePostsResult {
  posts: Post[];
  loading: boolean;
  error: Error | null;
  refetch: () => void;
  totalPosts: number;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  goToPage: (page: number) => void;
  nextPage: () => void;
  previousPage: () => void;
  setItemsPerPage: (itemsPerPage: number) => void;
}

const DEFAULT_POSTS_PER_PAGE = 12;

export function usePosts(): UsePostsResult {
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPageState] = useState<number>(DEFAULT_POSTS_PER_PAGE);
  const hasFetchedRef = useRef<boolean>(false);

  const fetchPosts = useCallback(async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getPosts(forceRefresh);
      
      if (Array.isArray(data)) {
        setAllPosts(data);
        hasFetchedRef.current = true;
        setLoading(false);
      } else {
        console.error('Expected array but got:', typeof data, data);
        setAllPosts([]);
        setLoading(false);
      }
    } catch (err) {
      console.error('Error fetching posts:', err);
      if (err instanceof Error && err.message.includes('304') && !forceRefresh) {
        try {
          const freshData = await apiService.getPosts(true);
          if (Array.isArray(freshData)) {
            setAllPosts(freshData);
            setError(null);
            hasFetchedRef.current = true;
            setLoading(false);
            return;
          }
        } catch (retryErr) {
          console.error('Retry failed:', retryErr);
        }
      }
      setError(err instanceof Error ? err : new Error('Unknown error'));
      setAllPosts([]);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasFetchedRef.current) {
      fetchPosts(true);
    }
  }, [fetchPosts]);

  const totalPosts = allPosts.length;
  const totalPages = Math.ceil(totalPosts / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const posts = allPosts.slice(startIndex, endIndex);

  useEffect(() => {
    const newTotalPages = Math.ceil(totalPosts / itemsPerPage);
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(newTotalPages);
    }
  }, [itemsPerPage, totalPosts, currentPage]);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [totalPages]);

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, totalPages, goToPage]);

  const previousPage = useCallback(() => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  const setItemsPerPage = useCallback((newItemsPerPage: number) => {
    setItemsPerPageState(newItemsPerPage);
    setCurrentPage(1);
  }, []);

  return {
    posts,
    loading,
    error,
    refetch: () => fetchPosts(true),
    totalPosts,
    currentPage,
    totalPages,
    itemsPerPage,
    goToPage,
    nextPage,
    previousPage,
    setItemsPerPage,
  };
}

