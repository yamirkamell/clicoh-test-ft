import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { AppState } from './types';
import { Post } from '@/features/posts/services/api';

/**
 * Store global de la aplicación usando Zustand
 * 
 * Este store centraliza todo el estado de UI de la aplicación:
 * - Favoritos: Posts marcados como favoritos
 * - Selección: Posts seleccionados para acciones en lote
 * - Caché: Posts cacheados para mejor performance
 * - UI: Flags y estados de componentes UI (sidebar, modales, etc.)
 * 
 * Características:
 * - Persistencia automática en localStorage (solo favoritos y selección)
 * - DevTools para debugging
 * - TypeScript completo
 * - Optimizado para rendimiento
 * 
 * @example
 * ```tsx
 * // En un componente
 * const { favoritePostIds, addFavorite, isFavorite } = useAppStore();
 * 
 * const handleToggleFavorite = (postId: number) => {
 *   if (isFavorite(postId)) {
 *     removeFavorite(postId);
 *   } else {
 *     addFavorite(postId);
 *   }
 * };
 * ```
 */

// Store base
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const storeBase = (set: any, get: any): AppState => ({
  // ============================================
  // FAVORITOS
  // ============================================
  favoritePostIds: new Set<number>(),

  addFavorite: (postId: number) => {
    set(
      (state: AppState) => {
        const newFavorites = new Set(state.favoritePostIds);
        newFavorites.add(postId);
        return { favoritePostIds: newFavorites };
      },
      false,
      'addFavorite'
    );
  },

  removeFavorite: (postId: number) => {
    set(
      (state: AppState) => {
        const newFavorites = new Set(state.favoritePostIds);
        newFavorites.delete(postId);
        return { favoritePostIds: newFavorites };
      },
      false,
      'removeFavorite'
    );
  },

  isFavorite: (postId: number) => {
    return get().favoritePostIds.has(postId);
  },

  clearFavorites: () => {
    set({ favoritePostIds: new Set<number>() }, false, 'clearFavorites');
  },

  getFavoritesCount: () => {
    return get().favoritePostIds.size;
  },

  // ============================================
  // SELECCIÓN
  // ============================================
  selectedPostIds: new Set<number>(),

  selectPost: (postId: number) => {
    set(
      (state: AppState) => {
        const newSelection = new Set(state.selectedPostIds);
        newSelection.add(postId);
        return { selectedPostIds: newSelection };
      },
      false,
      'selectPost'
    );
  },

  deselectPost: (postId: number) => {
    set(
      (state: AppState) => {
        const newSelection = new Set(state.selectedPostIds);
        newSelection.delete(postId);
        return { selectedPostIds: newSelection };
      },
      false,
      'deselectPost'
    );
  },

  isSelected: (postId: number) => {
    return get().selectedPostIds.has(postId);
  },

  selectAll: (postIds: number[]) => {
    set(
      { selectedPostIds: new Set(postIds) },
      false,
      'selectAll'
    );
  },

  clearSelection: () => {
    set(
      { selectedPostIds: new Set<number>() },
      false,
      'clearSelection'
    );
  },

  getSelectionCount: () => {
    return get().selectedPostIds.size;
  },

  // ============================================
  // CACHÉ
  // ============================================
  cachedPosts: new Map<number, Post>(),
  lastUpdated: null,

  cachePost: (post: Post) => {
    set(
      (state: AppState) => {
        const newCache = new Map(state.cachedPosts);
        newCache.set(post.id, post);
        return {
          cachedPosts: newCache,
          lastUpdated: Date.now(),
        };
      },
      false,
      'cachePost'
    );
  },

  getCachedPost: (postId: number) => {
    return get().cachedPosts.get(postId);
  },

  isCached: (postId: number) => {
    return get().cachedPosts.has(postId);
  },

  clearCache: () => {
    set(
      {
        cachedPosts: new Map<number, Post>(),
        lastUpdated: null,
      },
      false,
      'clearCache'
    );
  },

  clearOldCache: (maxAgeMinutes: number = 30) => {
    const now = Date.now();
    const maxAge = maxAgeMinutes * 60 * 1000;
    const lastUpdated = get().lastUpdated;

    if (!lastUpdated || now - lastUpdated > maxAge) {
      get().clearCache();
    }
  },

  // ============================================
  // UI STATE
  // ============================================
  sidebarOpen: false,
  modalOpen: false,
  modalPostId: null,

  toggleSidebar: () => {
    set(
      (state: AppState) => ({ sidebarOpen: !state.sidebarOpen }),
      false,
      'toggleSidebar'
    );
  },

  openSidebar: () => {
    set({ sidebarOpen: true }, false, 'openSidebar');
  },

  closeSidebar: () => {
    set({ sidebarOpen: false }, false, 'closeSidebar');
  },

  openModal: (postId?: number) => {
    set(
      {
        modalOpen: true,
        modalPostId: postId || null,
      },
      false,
      'openModal'
    );
  },

  closeModal: () => {
    set(
      {
        modalOpen: false,
        modalPostId: null,
      },
      false,
      'closeModal'
    );
  },
});

// Storage personalizado con protección SSR
const createStorage = () => {
  if (typeof window === 'undefined') {
    // Mock storage para SSR
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }

  return {
    getItem: (name: string) => {
      try {
        const value = localStorage.getItem(name);
        return value ? JSON.parse(value) : null;
      } catch {
        return null;
      }
    },
    setItem: (name: string, value: unknown) => {
      try {
        localStorage.setItem(name, JSON.stringify(value));
      } catch {
        // Ignorar errores de localStorage
      }
    },
    removeItem: (name: string) => {
      try {
        localStorage.removeItem(name);
      } catch {
        // Ignorar errores de localStorage
      }
    },
  };
};

// Crear store con middlewares
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      storeBase,
      {
        name: 'app-store',
        storage: createStorage(),
        // Serializar solo favoritos (Sets se convierten a arrays)
        partialize: (state) => ({
          favoritePostIds: Array.from(state.favoritePostIds),
        }),
        // Convertir arrays de vuelta a Sets al rehidratar
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        merge: (persistedState: any, currentState: AppState) => {
          const merged = { ...currentState, ...persistedState };
          // Convertir array de favoritos de vuelta a Set
          if (Array.isArray(merged.favoritePostIds)) {
            merged.favoritePostIds = new Set(merged.favoritePostIds);
          }
          return merged;
        },
      }
    ),
    { name: 'AppStore' }
  )
);
