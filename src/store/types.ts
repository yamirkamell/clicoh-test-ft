/**
 * Tipos para el estado global de la aplicación
 * 
 * Centraliza todas las interfaces y tipos relacionados
 * con el estado global de UI.
 */

import { Post } from '@/features/posts/services/api';

/**
 * Estado de favoritos
 */
export interface FavoritesState {
  /**
   * IDs de posts favoritos
   */
  favoritePostIds: Set<number>;
  /**
   * Agregar un post a favoritos
   */
  addFavorite: (postId: number) => void;
  /**
   * Remover un post de favoritos
   */
  removeFavorite: (postId: number) => void;
  /**
   * Verificar si un post es favorito
   */
  isFavorite: (postId: number) => boolean;
  /**
   * Limpiar todos los favoritos
   */
  clearFavorites: () => void;
  /**
   * Obtener cantidad de favoritos
   */
  getFavoritesCount: () => number;
}

/**
 * Estado de selección
 */
export interface SelectionState {
  /**
   * IDs de posts seleccionados
   */
  selectedPostIds: Set<number>;
  /**
   * Seleccionar un post
   */
  selectPost: (postId: number) => void;
  /**
   * Deseleccionar un post
   */
  deselectPost: (postId: number) => void;
  /**
   * Verificar si un post está seleccionado
   */
  isSelected: (postId: number) => boolean;
  /**
   * Seleccionar todos los posts
   */
  selectAll: (postIds: number[]) => void;
  /**
   * Limpiar selección
   */
  clearSelection: () => void;
  /**
   * Obtener cantidad de seleccionados
   */
  getSelectionCount: () => number;
}

/**
 * Estado de caché
 */
export interface CacheState {
  /**
   * Posts cacheados por ID
   */
  cachedPosts: Map<number, Post>;
  /**
   * Timestamp de última actualización
   */
  lastUpdated: number | null;
  /**
   * Agregar post al caché
   */
  cachePost: (post: Post) => void;
  /**
   * Obtener post del caché
   */
  getCachedPost: (postId: number) => Post | undefined;
  /**
   * Verificar si un post está en caché
   */
  isCached: (postId: number) => boolean;
  /**
   * Limpiar caché
   */
  clearCache: () => void;
  /**
   * Limpiar caché antiguo (más de X minutos)
   */
  clearOldCache: (maxAgeMinutes?: number) => void;
}

/**
 * Estado de UI (flags, modales, etc.)
 */
export interface UIState {
  /**
   * Si el sidebar está abierto
   */
  sidebarOpen: boolean;
  /**
   * Si el modal está abierto
   */
  modalOpen: boolean;
  /**
   * ID del post en el modal (si aplica)
   */
  modalPostId: number | null;
  /**
   * Toggle del sidebar
   */
  toggleSidebar: () => void;
  /**
   * Abrir sidebar
   */
  openSidebar: () => void;
  /**
   * Cerrar sidebar
   */
  closeSidebar: () => void;
  /**
   * Abrir modal
   */
  openModal: (postId?: number) => void;
  /**
   * Cerrar modal
   */
  closeModal: () => void;
}

/**
 * Estado global completo de la aplicación
 */
export interface AppState
  extends FavoritesState,
    SelectionState,
    CacheState,
    UIState {}

