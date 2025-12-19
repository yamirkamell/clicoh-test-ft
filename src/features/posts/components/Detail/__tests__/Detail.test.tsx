import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@/styles/ThemeProvider';
import { Detail } from '../Detail';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('Detail Component', () => {
  it('debe renderizar el título correctamente', () => {
    renderWithTheme(
      <Detail title="Test Title">
        <p>Test content</p>
      </Detail>
    );
    expect(screen.getByText('Test Title')).toBeInTheDocument();
  });

  it('debe renderizar el contenido', () => {
    renderWithTheme(
      <Detail title="Test Title">
        <p>Test content</p>
      </Detail>
    );
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('debe renderizar la información meta si se proporciona', () => {
    renderWithTheme(
      <Detail title="Test Title" meta={<span>Meta info</span>}>
        <p>Test content</p>
      </Detail>
    );
    expect(screen.getByText('Meta info')).toBeInTheDocument();
  });

  it('debe renderizar las acciones si se proporcionan', () => {
    renderWithTheme(
      <Detail
        title="Test Title"
        actions={<button>Action Button</button>}
      >
        <p>Test content</p>
      </Detail>
    );
    expect(screen.getByText('Action Button')).toBeInTheDocument();
  });

  it('debe tener el rol article para accesibilidad', () => {
    renderWithTheme(
      <Detail title="Test Title">
        <p>Test content</p>
      </Detail>
    );
    const article = screen.getByRole('article');
    expect(article).toBeInTheDocument();
  });
});

