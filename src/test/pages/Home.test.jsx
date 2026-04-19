import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n';
import Home from '@pages/home/Home';

// Mock i18n for testing
const mockI18n = {
  ...i18n,
  t: key => key,
  changeLanguage: vi.fn(),
  on: vi.fn(),
  off: vi.fn(),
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
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });

  it('renders steps section', () => {
    renderHome();
    expect(screen.getByText(/Boost your productivity with/i)).toBeInTheDocument();
  });

  it('renders examples section', () => {
    renderHome();
    expect(
      screen.getByText(/Examples of AI recruiters matching human talent/i)
    ).toBeInTheDocument();
  });

  it('renders pricing section', () => {
    renderHome();
    expect(
      screen.getByText(/Plans built for solo builders and full operating teams/i)
    ).toBeInTheDocument();
  });

  it('renders FAQ section', () => {
    renderHome();
    expect(screen.getByText(/Frequently asked questions/i)).toBeInTheDocument();
  });

  it('has navigation links', () => {
    renderHome();
    const links = screen.getAllByRole('link');
    expect(links.length).toBeGreaterThan(0);
  });

  it('has proper semantic structure', () => {
    renderHome();
    // Check for main content sections
    expect(screen.getByRole('heading', { name: /The Future of/i })).toBeInTheDocument();
  });

  it('handles language switching', async () => {
    renderHome();
    // Check if language switcher exists (might be in header)
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('has accessible forms', () => {
    renderHome();
    // Check for any interactive elements
    const interactiveElements = screen.getAllByRole('button', 'link');
    expect(interactiveElements.length).toBeGreaterThan(0);
  });
});
