'use client';

import { Suspense } from 'react';
import { Layout } from '@/shared/components/Layout';
import { Detail } from '@/features/posts/components/Detail';
import { LazyBreadcrumb } from '@/shared/components/LazyComponents';
import { FavoriteButton } from '@/shared/components/FavoriteButton';
import { usePostDetailPage } from '@/features/posts/hooks/usePostDetailPage';
import { LazyErrorState } from '@/shared/components/LazyComponents';
import { CardSkeleton } from '@/shared/components/CardSkeleton';
import {
  DetailWrapper,
  BreadcrumbContainer,
  MetaContainer,
  MetaItem,
  MetaLabel,
  MetaValue,
  MetaDivider,
  FavoriteButtonContainer,
  PostBody,
} from './PostDetailPage.styled';

export function PostDetailPage() {
  const {
    post,
    loading,
    error,
    refetch,
    breadcrumbItems,
    metaItems,
  } = usePostDetailPage();

  if (loading) {
    return (
      <Layout>
        <DetailWrapper>
          <CardSkeleton lines={3} />
        </DetailWrapper>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <Suspense fallback={<CardSkeleton lines={2} />}>
          <LazyErrorState
            title="Error al cargar el post"
            message={error.message}
            onRetry={refetch}
          />
        </Suspense>
      </Layout>
    );
  }

  if (!post) {
    return (
      <Layout>
        <Suspense fallback={<CardSkeleton lines={2} />}>
          <LazyErrorState
            title="Post no encontrado"
            message="El post que buscas no existe o fue eliminado"
          />
        </Suspense>
      </Layout>
    );
  }

  return (
    <Layout>
      <DetailWrapper>
        <BreadcrumbContainer>
          <Suspense fallback={<div>Cargando navegación...</div>}>
            <LazyBreadcrumb items={breadcrumbItems} />
          </Suspense>
        </BreadcrumbContainer>
        
        <Detail
          title={post.title}
          meta={
            metaItems ? (
              <MetaContainer>
                <MetaItem>
                  <MetaLabel>Post ID</MetaLabel>
                  <MetaValue>#{metaItems.postId}</MetaValue>
                </MetaItem>
                <MetaDivider />
                <MetaItem>
                  <MetaLabel>Usuario</MetaLabel>
                  <MetaValue>Usuario {metaItems.userId}</MetaValue>
                </MetaItem>
              </MetaContainer>
            ) : null
          }
          actions={
            <FavoriteButtonContainer>
              <FavoriteButton postId={post.id} size="lg" iconOnly={false} />
            </FavoriteButtonContainer>
          }
        >
          <PostBody>{post.body}</PostBody>
        </Detail>
      </DetailWrapper>
    </Layout>
  );
}

