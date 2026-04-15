import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Alert from '@components/utils/ui/Alert';

describe('Alert Component', () => {
    it('renders alert with message', () => {
        render(<Alert>Test message</Alert>);
        expect(screen.getByRole('alert')).toBeInTheDocument();
        expect(screen.getByText('Test message')).toBeInTheDocument();
    });

    it('applies variant classes', () => {
        const variants = ['info', 'success', 'warning', 'error'];

        variants.forEach(variant => {
            const { container } = render(<Alert variant={variant}>Test</Alert>);
            expect(container.firstChild).toHaveClass(`bg-${variant}-50`);
        });
    });

    it('renders title when provided', () => {
        render(<Alert title="Alert Title">Test message</Alert>);
        expect(screen.getByText('Alert Title')).toBeInTheDocument();
    });

    it('renders custom icon', () => {
        const CustomIcon = () => <svg data-testid="custom-icon" />;
        render(<Alert icon={CustomIcon}>Test</Alert>);
        expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });

    it('handles dismissible alerts', () => {
        const onDismiss = vi.fn();
        render(
            <Alert dismissible onDismiss={onDismiss}>
                Dismissible alert
            </Alert>
        );

        const closeButton = screen.getByLabelText('Close');
        expect(closeButton).toBeInTheDocument();

        fireEvent.click(closeButton);
        expect(onDismiss).toHaveBeenCalledTimes(1);
    });

    it('does not show close button when not dismissible', () => {
        render(<Alert>Non-dismissible</Alert>);
        expect(screen.queryByLabelText('Close')).not.toBeInTheDocument();
    });

    it('applies custom className', () => {
        const { container } = render(<Alert className="custom-class">Test</Alert>);
        expect(container.firstChild).toHaveClass('custom-class');
    });

    it('has proper accessibility attributes', () => {
        render(<Alert role="status">Test</Alert>);
        expect(screen.getByRole('status')).toBeInTheDocument();
    });
});