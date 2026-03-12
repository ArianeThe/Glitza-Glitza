import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AddImageForm from './AddImageForm';

describe('AddImageForm', () => {
  it('should render URL input field', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        placeholder="Image URL"
        buttonText="Add Image"
      />
    );

    expect(screen.getByPlaceholderText('Image URL')).toBeInTheDocument();
  });

  it('should render alt text input field', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        buttonText="Add Image"
      />
    );

    expect(screen.getByPlaceholderText('Alt text (optional)')).toBeInTheDocument();
  });

  it('should render submit button with custom text', () => {
    const mockSubmit = vi.fn();
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={vi.fn()}
        buttonText="Custom Button"
      />
    );

    expect(screen.getByText('Custom Button')).toBeInTheDocument();
  });

  it('should call onChange when URL is typed', () => {
    const mockChange = vi.fn();
    const mockSubmit = vi.fn();
    
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: '', alt: '' }}
        onChange={mockChange}
        buttonText="Add"
      />
    );

    const urlInput = screen.getByPlaceholderText('Image URL');
    fireEvent.change(urlInput, { target: { value: 'https://example.com/image.jpg' } });

    expect(mockChange).toHaveBeenCalled();
  });

  it('should call onSubmit when form is submitted', () => {
    const mockSubmit = vi.fn();
    
    render(
      <AddImageForm
        onSubmit={mockSubmit}
        value={{ url: 'https://example.com/image.jpg', alt: 'Test' }}
        onChange={vi.fn()}
        buttonText="Add"
      />
    );

    const button = screen.getByText('Add');
    fireEvent.click(button);

    expect(mockSubmit).toHaveBeenCalled();
  });

  it('should update URL and alt text independently', () => {
    const mockChange = vi.fn();
    render(
      <AddImageForm
        onSubmit={vi.fn()}
        value={{ url: 'https://example.com/image.jpg', alt: 'My Image' }}
        onChange={mockChange}
        buttonText="Update"
      />
    );

    const altInput = screen.getByPlaceholderText('Alt text (optional)');
    fireEvent.change(altInput, { target: { value: 'Updated Alt' } });

    expect(mockChange).toHaveBeenCalled();
  });
});
