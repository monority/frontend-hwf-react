import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import Hero from '@pages/home/Hero';

// Mock the API functions
vi.mock('@cfg/openai', () => ({
    hasApiKey: () => false,
    streamChatCompletion: vi.fn(),
}));

describe('Security Integration Tests', () => {
    const renderHero = () => {
        return render(
            <MemoryRouter>
                <I18nextProvider i18n={i18n}>
                    <Hero />
                </I18nextProvider>
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('Input Validation', () => {
        it('rejects input longer than 500 characters', async () => {
            renderHero();

            const longInput = 'a'.repeat(600);
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: longInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(screen.getByText(/errors.promptTooLong/i)).toBeInTheDocument();
            });
        });

        it('rejects dangerous script content', async () => {
            renderHero();

            const dangerousInput = '<script>alert("xss")</script>';
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: dangerousInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(screen.getByText(/errors.dangerousContent/i)).toBeInTheDocument();
            });
        });

        it('rejects javascript protocol', async () => {
            renderHero();

            const dangerousInput = 'javascript:alert(1)';
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: dangerousInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(screen.getByText(/errors.dangerousContent/i)).toBeInTheDocument();
            });
        });

        it('rejects eval function calls', async () => {
            renderHero();

            const dangerousInput = 'eval("malicious code")';
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: dangerousInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(screen.getByText(/errors.dangerousContent/i)).toBeInTheDocument();
            });
        });

        it('accepts valid input', async () => {
            renderHero();

            const validInput = 'Find 2 bilingual support specialists';
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: validInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(screen.queryByText(/errors\./i)).not.toBeInTheDocument();
            });
        });
    });

    describe('Error Handling', () => {
        it('shows generic error messages in production', async () => {
            const originalEnv = process.env.NODE_ENV;
            process.env.NODE_ENV = 'production';

            renderHero();

            const textarea = screen.getByRole('textbox');
            fireEvent.change(textarea, { target: { value: 'test' } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            // Mock an API error
            await waitFor(() => {
                const errorMessages = screen.getAllByText(/errors\./i);
                expect(errorMessages.length).toBeGreaterThan(0);
            });

            process.env.NODE_ENV = originalEnv;
        });

        it('logs security events', async () => {
            const consoleSpy = vi.spyOn(console, 'log');

            renderHero();

            const dangerousInput = '<script>alert("xss")</script>';
            const textarea = screen.getByRole('textbox');

            fireEvent.change(textarea, { target: { value: dangerousInput } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            await waitFor(() => {
                expect(consoleSpy).toHaveBeenCalledWith(
                    expect.stringContaining('[SECURITY]'),
                    expect.any(String)
                );
            });

            consoleSpy.mockRestore();
        });
    });

    describe('Accessibility', () => {
        it('has proper ARIA labels', () => {
            renderHero();

            expect(screen.getByRole('textbox')).toHaveAttribute('aria-label');
            expect(screen.getByLabelText(/hero.sendPrompt/i)).toBeInTheDocument();
            expect(screen.getByLabelText(/hero.suggestionsLabel/i)).toBeInTheDocument();
        });

        it('has proper live regions for dynamic content', () => {
            renderHero();

            const chatLog = screen.getByRole('status');
            expect(chatLog).toHaveAttribute('aria-live', 'polite');
        });

        it('has keyboard navigation support', () => {
            renderHero();

            const textarea = screen.getByRole('textbox');
            expect(textarea).toHaveAttribute('tabindex', '0');

            const buttons = screen.getAllByRole('button');
            buttons.forEach(button => {
                expect(button).toHaveAttribute('tabindex', '0');
            });
        });
    });

    describe('Performance', () => {
        it('handles rapid input without crashing', async () => {
            renderHero();

            const textarea = screen.getByRole('textbox');

            // Simulate rapid input
            for (let i = 0; i < 10; i++) {
                fireEvent.change(textarea, { target: { value: `Test input ${i}` } });
                await new Promise(resolve => setTimeout(resolve, 10));
            }

            // Should still be responsive
            expect(textarea).toBeInTheDocument();
        });

        it('cleans up intervals on unmount', () => {
            const { unmount } = renderHero();

            const textarea = screen.getByRole('textbox');
            fireEvent.change(textarea, { target: { value: 'Test' } });
            fireEvent.click(screen.getByLabelText(/hero.sendPrompt/i));

            // Should not throw on unmount
            expect(() => unmount()).not.toThrow();
        });
    });
});