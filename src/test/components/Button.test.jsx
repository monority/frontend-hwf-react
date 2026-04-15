import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '@components/utils/ui/Button';

describe('Button Component', () => {
    it('renders button with text', () => {
        render(<Button>Click me</Button>);
        expect(screen.getByRole('button', { name: /click me/i })).toBeInTheDocument();
    });

    it('applies variant classes', () => {
        const { container } = render(<Button variant="primary">Test</Button>);
        expect(container.firstChild).toHaveClass('button--primary');
    });

    it('applies size classes', () => {
        const { container } = render(<Button size="lg">Test</Button>);
        expect(container.firstChild).toHaveClass('button--lg');
    });

    it('handles click events', () => {
        const handleClick = vi.fn();
        render(<Button onClick={handleClick}>Click me</Button>);

        fireEvent.click(screen.getByRole('button'));
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('renders as a link when as prop is provided', () => {
        render(
            <Button as="a" href="/test">
                Link Button
            </Button>
        );

        const link = screen.getByRole('link', { name: /link button/i });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', '/test');
    });

    it('is disabled when disabled prop is true', () => {
        render(<Button disabled>Disabled</Button>);
        expect(screen.getByRole('button')).toBeDisabled();
    });

    it('shows loading state', () => {
        render(<Button loading>Loading</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
        expect(screen.getByText('Loading')).toBeInTheDocument();
    });

    it('applies custom className', () => {
        const { container } = render(<Button className="custom-class">Test</Button>);
        expect(container.firstChild).toHaveClass('custom-class');
    });

    it('has proper accessibility attributes', () => {
        render(<Button aria-label="Custom label">Test</Button>);
        expect(screen.getByRole('button')).toHaveAttribute('aria-label', 'Custom label');
    });
});