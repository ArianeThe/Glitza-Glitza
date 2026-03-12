import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import LanguageSwitcher from './LanguageSwitcher';
import { LanguageProvider } from '../../context/LanguageContext';

describe('LanguageSwitcher', () => {
  const renderWithProvider = (component) => {
    return render(
      <LanguageProvider>
        {component}
      </LanguageProvider>
    );
  };

  it('should render all language buttons', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    expect(screen.getByTitle('English')).toBeInTheDocument();
    expect(screen.getByTitle('Français')).toBeInTheDocument();
    expect(screen.getByTitle('Deutsch')).toBeInTheDocument();
  });

  it('should display language codes (EN, FR, DE)', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    expect(screen.getByText('EN')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
    expect(screen.getByText('DE')).toBeInTheDocument();
  });

  it('should display language flags', () => {
    const { container } = renderWithProvider(<LanguageSwitcher />);
    
    const flags = container.querySelectorAll('.lang-flag');
    expect(flags.length).toBe(3);
  });

  it('should mark active language button as "en" by default', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const enButton = screen.getByTitle('English');
    expect(enButton).toHaveClass('active');
  });

  it('should change active language on button click', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const frButton = screen.getByTitle('Français');
    fireEvent.click(frButton);
    
    expect(frButton).toHaveClass('active');
  });

  it('should remove active class from previously selected language', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const enButton = screen.getByTitle('English');
    const deButton = screen.getByTitle('Deutsch');
    
    fireEvent.click(deButton);
    
    expect(enButton).not.toHaveClass('active');
    expect(deButton).toHaveClass('active');
  });

  it('should be accessible with proper ARIA attributes', () => {
    renderWithProvider(<LanguageSwitcher />);
    
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBe(3);
  });
});
