import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ShopLinkForm from '../ShopLinkForm';

describe('ShopLinkForm', () => {
    const mockValue = {
        url: 'https://www.etsy.com/shop/test',
        text: 'Visit Our Shop',
    };

    const mockOnChange = vi.fn();
    const mockOnSave = vi.fn();
    const mockOnCancel = vi.fn();

    it('should render URL input with value', () => {
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const urlInput = screen.getByPlaceholderText(/https:\/\/www\.etsy\.com/i);
        expect(urlInput).toHaveValue(mockValue.url);
    });

    it('should render button text input with value', () => {
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const textInput = screen.getByPlaceholderText(/Visit our Etsy Shop/i);
        expect(textInput).toHaveValue(mockValue.text);
    });

    it('should call onChange when URL changes', async () => {
        const user = userEvent.setup();
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const urlInput = screen.getByPlaceholderText(/https:\/\/www\.etsy\.com/i);
        await user.clear(urlInput);
        await user.type(urlInput, 'https://shop.example.com');
        expect(mockOnChange).toHaveBeenCalled();
    });

    it('should call onChange when button text changes', async () => {
        const user = userEvent.setup();
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const textInput = screen.getByPlaceholderText(/Visit our Etsy Shop/i);
        await user.clear(textInput);
        await user.type(textInput, 'Buy Now');
        expect(mockOnChange).toHaveBeenCalled();
    });

    it('should render Save button with custom text', () => {
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
                buttonText="Update Shop"
            />
        );
        expect(screen.getByRole('button', { name: /Update Shop/i })).toBeInTheDocument();
    });

    it('should render Cancel button', () => {
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        expect(screen.getByRole('button', { name: /Cancel/i })).toBeInTheDocument();
    });

    it('should call onSave when Save button is clicked', async () => {
        const user = userEvent.setup();
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const saveButton = screen.getByRole('button', { name: /Save/i });
        await user.click(saveButton);
        expect(mockOnSave).toHaveBeenCalled();
    });

    it('should call onCancel when Cancel button is clicked', async () => {
        const user = userEvent.setup();
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        const cancelButton = screen.getByRole('button', { name: /Cancel/i });
        await user.click(cancelButton);
        expect(mockOnCancel).toHaveBeenCalled();
    });

    it('should have proper labels for accessibility', () => {
        render(
            <ShopLinkForm
                value={mockValue}
                onChange={mockOnChange}
                onSave={mockOnSave}
                onCancel={mockOnCancel}
            />
        );
        expect(screen.getByLabelText(/Shop URL:/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/Button Text:/i)).toBeInTheDocument();
    });
});
