'use client';

import { Suspense } from 'react';
import { Layout } from '@/shared/components/Layout';
import { usePostsPage } from '@/features/posts/hooks/usePostsPage';
import { List } from '@/shared/components/List';
import { PostCard } from '@/features/posts/components/PostCard';
import { CardSkeleton } from '@/shared/components/CardSkeleton';
import { LazyEmptyState, LazyErrorState } from '@/shared/components/LazyComponents';
import { Button } from '@/shared/components/Button';
import { Pagination } from '@/shared/components/Pagination';
import {
  Header,
  Title,
  SkeletonGrid,
} from './PostsPage.styled';

export function PostsPage() {
  const {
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
  } = usePostsPage();

  if (loading) {
    return (
      <Layout>
        <Header>
          <Title>Posts</Title>
        </Header>
        <SkeletonGrid>
          {Array.from({ length: 6 }).map((_, index) => (
            <CardSkeleton key={index} lines={2} />
          ))}
        </SkeletonGrid>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <Suspense fallback={<CardSkeleton lines={2} />}>
          <LazyErrorState
            title="Error al cargar posts"
            message={error.message}
            onRetry={handleRefetch}
          />
        </Suspense>
      </Layout>
    );
  }

  if (posts.length === 0) {
    return (
      <Layout>
        <Suspense fallback={<CardSkeleton lines={2} />}>
          <LazyEmptyState
            title="No hay posts"
            message="No se encontraron posts para mostrar"
            icon="📭"
            actions={
              <Button onClick={handleRefetch} variant="primary">
                Recargar
              </Button>
            }
          />
        </Suspense>
      </Layout>
    );
  }

  return (
    <Layout>
      <Header>
        <Title>{titleWithCount}</Title>
      </Header>

      <List
        items={posts}
        renderItem={(post) => <PostCard post={post} />}
        keyExtractor={keyExtractor}
        layout="grid"
        data-testid="posts-list"
      />

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalPosts}
          itemsPerPage={itemsPerPage}
          onPageChange={goToPage}
          onItemsPerPageChange={setItemsPerPage}
        />
      )}
    </Layout>
  );
}

