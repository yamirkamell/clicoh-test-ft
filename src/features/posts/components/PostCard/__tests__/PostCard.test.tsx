import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/styles/ThemeProvider';
import { PostCard } from '../PostCard';
import { Post } from '@/features/posts/services/api';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

const mockPost: Post = {
  userId: 1,
  id: 1,
  title: 'Test Post Title',
  body: 'This is a test post body that is longer than 150 characters to test truncation functionality. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
};

describe('PostCard', () => {
  it('debe renderizar el título del post', () => {
    renderWithTheme(<PostCard post={mockPost} />);
    expect(screen.getByText('Test Post Title')).toBeInTheDocument();
  });

  it('debe truncar el body si es muy largo', () => {
    renderWithTheme(<PostCard post={mockPost} />);
    const body = screen.getByText(/This is a test post body/);
    expect(body.textContent).toContain('...');
    expect(body.textContent?.length).toBeLessThanOrEqual(153); // 150 + "..."
  });

  it('debe mostrar el ID y userId del post', () => {
    renderWithTheme(<PostCard post={mockPost} />);
    expect(screen.getByText(/Post #1/)).toBeInTheDocument();
    expect(screen.getByText(/Usuario 1/)).toBeInTheDocument();
  });

  it('debe llamar onClick cuando se proporciona y se hace click', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    renderWithTheme(<PostCard post={mockPost} onClick={handleClick} />);
    const card = screen.getByTestId('post-card-1');
    
    await user.click(card);
    expect(handleClick).toHaveBeenCalledWith(mockPost);
  });

  it('debe ser clickeable siempre (navega al detalle por defecto)', () => {
    // Mock de useRouter
    const mockPush = jest.fn();
    jest.mock('next/navigation', () => ({
      useRouter: () => ({
        push: mockPush,
      }),
    }));
    
    renderWithTheme(<PostCard post={mockPost} />);
    const card = screen.getByTestId('post-card-1');
    expect(card).toHaveAttribute('role', 'button');
  });
});

