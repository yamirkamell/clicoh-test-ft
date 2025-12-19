'use client';

import { Layout } from '@/shared/components/Layout';
import { List } from '@/shared/components/List';
import { PostCard } from '@/features/posts/components/PostCard';
import { EmptyState } from '@/shared/components/EmptyState';
import { useFavoritesPage } from '@/features/favorites/hooks/useFavoritesPage';
import { Header, Title } from './FavoritesPage.styled';


export function FavoritesPage() {
  const {
    favoritePosts,
    loading,
    error,
    favoritesCount,
    keyExtractor,
  } = useFavoritesPage();

  if (loading) {
    return (
      <Layout>
        <EmptyState
          title="Cargando favoritos..."
          message="Por favor espera mientras cargamos tus posts favoritos"
        />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <EmptyState
          title="Error al cargar favoritos"
          message={error.message}
          icon="⚠️"
        />
      </Layout>
    );
  }

  if (favoritePosts.length === 0) {
    return (
      <Layout>
        <EmptyState
          title="No tienes favoritos"
          message="Agrega posts a tus favoritos desde el listado para verlos aquí"
          icon="⭐"
        />
      </Layout>
    );
  }

  return (
    <Layout>
      <Header>
        <Title>Mis Favoritos ({favoritesCount})</Title>
      </Header>

      <List
        items={favoritePosts}
        renderItem={(post) => <PostCard post={post} />}
        keyExtractor={keyExtractor}
        layout="grid"
        data-testid="favorites-list"
      />
    </Layout>
  );
}

