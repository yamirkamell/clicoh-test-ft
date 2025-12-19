/**
 * Tests para PostsPage Component
 * 
 * Este archivo contiene tests unitarios completos para la página de listado de posts.
 * 
 * Estrategia de testing:
 * - Mock del hook usePosts para controlar estados
 * - Verificar todos los estados: loading, error, empty, success
 * - Verificar interacciones del usuario
 * - Usar React Testing Library siguiendo buenas prácticas
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PostsPage from '../page';
import { usePosts } from '@/features/posts/hooks/usePosts';
import { Post } from '@/features/posts/services/api';
import { ThemeProvider } from '@/styles/ThemeProvider';

// Mock del hook usePosts
jest.mock('@/features/posts/hooks/usePosts');

// Mock de los componentes lazy para evitar problemas con Suspense
interface LazyComponentProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  actions?: React.ReactNode;
}

jest.mock('@/shared/components/LazyComponents', () => ({
  LazyEmptyState: ({ title, message, actions }: LazyComponentProps) => (
    <div data-testid="empty-state">
      <h2>{title}</h2>
      <p>{message}</p>
      {actions}
    </div>
  ),
  LazyErrorState: ({ title, message, onRetry, actions }: LazyComponentProps) => (
    <div data-testid="error-state">
      <h2>{title}</h2>
      <p>{message}</p>
      {onRetry && (
        <button onClick={onRetry} data-testid="retry-button">
          Reintentar
        </button>
      )}
      {actions}
    </div>
  ),
}));

// Helper para renderizar con ThemeProvider
const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

// Datos de prueba mock
const mockPosts: Post[] = [
  {
    id: 1,
    userId: 1,
    title: 'Test Post 1',
    body: 'This is the body of test post 1',
  },
  {
    id: 2,
    userId: 2,
    title: 'Test Post 2',
    body: 'This is the body of test post 2',
  },
  {
    id: 3,
    userId: 1,
    title: 'Test Post 3',
    body: 'This is the body of test post 3',
  },
];

describe('PostsPage', () => {
  // Limpiar mocks después de cada test
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('Estado de carga (Loading)', () => {
    it('debe mostrar skeletons durante la carga', () => {
      // Arrange: Mock del hook con estado de carga
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: true,
        error: null,
        refetch: jest.fn(),
      });

      // Act: Renderizar el componente
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que se muestran los skeletons
      // Buscar por el título "Posts" que aparece en el header
      expect(screen.getByText('Posts')).toBeInTheDocument();
      
      // Verificar que hay skeletons (CardSkeleton se renderiza 6 veces)
      const skeletons = screen.getAllByTestId('card-skeleton');
      expect(skeletons.length).toBe(6);
    });

    it('debe mostrar el título correcto durante la carga', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: true,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert
      expect(screen.getByText('Posts')).toBeInTheDocument();
    });
  });

  describe('Estado de error (Error)', () => {
    it('debe mostrar el estado de error cuando falla la carga', () => {
      // Arrange: Mock del hook con estado de error
      const mockRefetch = jest.fn();
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: false,
        error: new Error('Error al cargar posts'),
        refetch: mockRefetch,
      });

      // Act: Renderizar el componente
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que se muestra el estado de error
      expect(screen.getByTestId('error-state')).toBeInTheDocument();
      expect(screen.getByText('Error al cargar posts')).toBeInTheDocument();
      expect(screen.getByText('Error al cargar posts')).toBeInTheDocument();
    });

    it('debe llamar refetch cuando se hace click en reintentar', async () => {
      // Arrange
      const mockRefetch = jest.fn();
      const user = userEvent.setup();
      
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: false,
        error: new Error('Error al cargar posts'),
        refetch: mockRefetch,
      });

      // Act
      renderWithTheme(<PostsPage />);
      const retryButton = screen.getByTestId('retry-button');
      await user.click(retryButton);

      // Assert: Verificar que se llamó refetch
      expect(mockRefetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('Estado vacío (Empty)', () => {
    it('debe mostrar el estado vacío cuando no hay posts', () => {
      // Arrange: Mock del hook con array vacío
      const mockRefetch = jest.fn();
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: false,
        error: null,
        refetch: mockRefetch,
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que se muestra el estado vacío
      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
      expect(screen.getByText('No hay posts')).toBeInTheDocument();
      expect(
        screen.getByText('No se encontraron posts para mostrar')
      ).toBeInTheDocument();
    });

    it('debe tener un botón para recargar en el estado vacío', () => {
      // Arrange
      const mockRefetch = jest.fn();
      (usePosts as jest.Mock).mockReturnValue({
        posts: [],
        loading: false,
        error: null,
        refetch: mockRefetch,
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que hay un botón de recargar
      const reloadButton = screen.getByRole('button', { name: /recargar/i });
      expect(reloadButton).toBeInTheDocument();
    });
  });

  describe('Estado exitoso (Success)', () => {
    it('debe renderizar la lista de posts cuando hay datos', () => {
      // Arrange: Mock del hook con posts
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que se renderiza la lista
      expect(screen.getByTestId('posts-list')).toBeInTheDocument();
    });

    it('debe mostrar el título con el contador de posts', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que el título incluye el contador
      expect(screen.getByText('Posts (3)')).toBeInTheDocument();
    });

    it('debe renderizar todos los posts en la lista', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que todos los posts se renderizan
      expect(screen.getByText('Test Post 1')).toBeInTheDocument();
      expect(screen.getByText('Test Post 2')).toBeInTheDocument();
      expect(screen.getByText('Test Post 3')).toBeInTheDocument();
    });

    it('debe mostrar el botón de actualizar', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que hay un botón de actualizar
      const updateButton = screen.getByRole('button', { name: /actualizar/i });
      expect(updateButton).toBeInTheDocument();
    });

    it('debe llamar refetch cuando se hace click en actualizar', async () => {
      // Arrange
      const mockRefetch = jest.fn();
      const user = userEvent.setup();
      
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: mockRefetch,
      });

      // Act
      renderWithTheme(<PostsPage />);
      const updateButton = screen.getByRole('button', { name: /actualizar/i });
      await user.click(updateButton);

      // Assert: Verificar que se llamó refetch
      expect(mockRefetch).toHaveBeenCalledTimes(1);
    });
  });

  describe('Interacciones del usuario', () => {
    it('debe actualizar el contador cuando cambia el número de posts', () => {
      // Arrange: Primero con 3 posts
      const { rerender } = renderWithTheme(<PostsPage />);
      
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      rerender(<PostsPage />);
      expect(screen.getByText('Posts (3)')).toBeInTheDocument();

      // Act: Cambiar a 5 posts
      const morePosts = [...mockPosts, 
        { id: 4, userId: 2, title: 'Test Post 4', body: 'Body 4' },
        { id: 5, userId: 3, title: 'Test Post 5', body: 'Body 5' },
      ];
      
      (usePosts as jest.Mock).mockReturnValue({
        posts: morePosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      rerender(<PostsPage />);

      // Assert: Verificar que el contador se actualizó
      expect(screen.getByText('Posts (5)')).toBeInTheDocument();
    });
  });

  describe('Accesibilidad', () => {
    it('debe tener estructura semántica correcta', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar elementos semánticos
      const heading = screen.getByRole('heading', { level: 1 });
      expect(heading).toBeInTheDocument();
      expect(heading).toHaveTextContent('Posts (3)');
    });

    it('debe tener botones accesibles', () => {
      // Arrange
      (usePosts as jest.Mock).mockReturnValue({
        posts: mockPosts,
        loading: false,
        error: null,
        refetch: jest.fn(),
      });

      // Act
      renderWithTheme(<PostsPage />);

      // Assert: Verificar que los botones son accesibles
      const buttons = screen.getAllByRole('button');
      expect(buttons.length).toBeGreaterThan(0);
      
      // Verificar que el botón de actualizar tiene texto descriptivo
      const updateButton = screen.getByRole('button', { name: /actualizar/i });
      expect(updateButton).toBeInTheDocument();
    });
  });
});

