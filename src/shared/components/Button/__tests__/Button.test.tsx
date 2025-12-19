import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '@/styles/ThemeProvider';
import { Button } from '../Button';

/**
 * Helper para renderizar componentes con ThemeProvider
 * Útil para tests que requieren el contexto del tema
 */
const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('Button Component', () => {
  it('debe renderizar correctamente con texto', () => {
    renderWithTheme(<Button>Click me</Button>);
    expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
  });

  it('debe aplicar la variante primary por defecto', () => {
    renderWithTheme(<Button>Primary Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ backgroundColor: 'rgb(0, 112, 243)' });
  });

  it('debe aplicar la variante secondary cuando se especifica', () => {
    renderWithTheme(<Button variant="secondary">Secondary Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ backgroundColor: 'rgb(121, 40, 202)' });
  });

  it('debe aplicar la variante outline cuando se especifica', () => {
    renderWithTheme(<Button variant="outline">Outline Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ backgroundColor: 'transparent' });
  });

  it('debe aplicar el tamaño md por defecto', () => {
    renderWithTheme(<Button>Default Size</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ padding: '0.75rem 1.5rem' });
  });

  it('debe aplicar el tamaño sm cuando se especifica', () => {
    renderWithTheme(<Button size="sm">Small Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ padding: '0.5rem 1rem' });
  });

  it('debe aplicar el tamaño lg cuando se especifica', () => {
    renderWithTheme(<Button size="lg">Large Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveStyle({ padding: '1rem 2rem' });
  });

  it('debe estar deshabilitado cuando se pasa la prop disabled', () => {
    renderWithTheme(<Button disabled>Disabled Button</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('debe llamar onClick cuando se hace clic', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    renderWithTheme(<Button onClick={handleClick}>Clickable</Button>);
    const button = screen.getByRole('button');
    
    await user.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('no debe llamar onClick cuando está deshabilitado', async () => {
    const handleClick = jest.fn();
    const user = userEvent.setup();
    
    renderWithTheme(
      <Button disabled onClick={handleClick}>
        Disabled
      </Button>
    );
    const button = screen.getByRole('button');
    
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('debe pasar props HTML adicionales al botón', () => {
    renderWithTheme(
      <Button data-testid="custom-button" aria-label="Custom label">
        Button
      </Button>
    );
    
    const button = screen.getByTestId('custom-button');
    expect(button).toHaveAttribute('aria-label', 'Custom label');
  });
});

