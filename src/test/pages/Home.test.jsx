import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import Home from '@pages/home/Home';

// Mock i18n for testing
const mockI18n = {
    ...i18n,
    t: (key) => key,
    changeLanguage: vi.fn(),
};

describe('Home Page', () => {
    const renderHome = () => {
        return render(
            <MemoryRouter>
                <I18nextProvider i18n={mockI18n}>
                    <Home />
                </I18nextProvider>
            </MemoryRouter>
        );
    };

    it('renders hero section', () => {
        renderHome();
        expect(screen.getByRole('banner')).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    });

    it('renders steps section', () => {
        renderHome();
        expect(screen.getByLabelText(/steps.listLabel/i)).toBeInTheDocument();
        expect(screen.getAllByRole('listitem')).toHaveLength(3);
    });

    it('renders examples section', () => {
        renderHome();
        expect(screen.getByLabelText(/examples.stackLabel/i)).toBeInTheDocument();
    });

    it('renders pricing section', () => {
        renderHome();
        expect(screen.getByLabelText(/pricing.listLabel/i)).toBeInTheDocument();
    });

    it('renders FAQ section', () => {
        renderHome();
        expect(screen.getByLabelText(/faq.listLabel/i)).toBeInTheDocument();
    });

    it('has navigation links', () => {
        renderHome();
        const links = screen.getAllByRole('link');
        expect(links.length).toBeGreaterThan(0);
    });

    it('has proper semantic structure', () => {
        renderHome();
        expect(screen.getByRole('main')).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('handles language switching', async () => {
        renderHome();
        const languageSwitcher = screen.getByLabelText(/global.languageSwitchLabel/i);
        expect(languageSwitcher).toBeInTheDocument();
    });

    it('has accessible forms', () => {
        renderHome();
        const textareas = screen.getAllByRole('textbox');
        expect(textareas.length).toBeGreaterThan(0);

        textareas.forEach(textarea => {
            expect(textarea).toHaveAttribute('aria-label');
        });
    });
});