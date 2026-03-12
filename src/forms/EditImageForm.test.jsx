import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import EditImageForm from './EditImageForm';

describe('EditImageForm', () => {
  const mockData = {
    url: 'https://example.com/image.jpg',
    alt: 'Test Image'
  };

  it('should render URL input with current value', () => {
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const urlInput = screen.getByDisplayValue('https://example.com/image.jpg');
    expect(urlInput).toBeInTheDocument();
  });

  it('should render alt text input with current value', () => {
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const altInput = screen.getByDisplayValue('Test Image');
    expect(altInput).toBeInTheDocument();
  });

  it('should render Save button', () => {
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByText('Save')).toBeInTheDocument();
  });

  it('should render Cancel button with correct class', () => {
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const cancelBtn = screen.getByText('Cancel');
    expect(cancelBtn).toHaveClass('btn-cancel');
  });

  it('should call onChange when URL is modified', () => {
    const mockChange = vi.fn();
    render(
      <EditImageForm
        data={mockData}
        onChange={mockChange}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const urlInput = screen.getByDisplayValue('https://example.com/image.jpg');
    fireEvent.change(urlInput, { target: { value: 'https://newurl.com/image.jpg' } });

    expect(mockChange).toHaveBeenCalled();
  });

  it('should call onChange when alt text is modified', () => {
    const mockChange = vi.fn();
    render(
      <EditImageForm
        data={mockData}
        onChange={mockChange}
        onSave={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    const altInput = screen.getByDisplayValue('Test Image');
    fireEvent.change(altInput, { target: { value: 'Updated Alt Text' } });

    expect(mockChange).toHaveBeenCalled();
  });

  it('should call onSave when Save button is clicked', () => {
    const mockSave = vi.fn();
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={mockSave}
        onCancel={vi.fn()}
      />
    );

    const saveBtn = screen.getByText('Save');
    fireEvent.click(saveBtn);

    expect(mockSave).toHaveBeenCalled();
  });

  it('should call onCancel when Cancel button is clicked', () => {
    const mockCancel = vi.fn();
    render(
      <EditImageForm
        data={mockData}
        onChange={vi.fn()}
        onSave={vi.fn()}
        onCancel={mockCancel}
      />
    );

    const cancelBtn = screen.getByText('Cancel');
    fireEvent.click(cancelBtn);

    expect(mockCancel).toHaveBeenCalled();
  });
});
