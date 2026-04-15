import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('has correct title', async ({ page }) => {
        await expect(page).toHaveTitle(/Human Workforce Cloud/);
    });

    test('has hero section', async ({ page }) => {
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByRole('textbox')).toBeVisible();
    });

    test('has navigation', async ({ page }) => {
        await expect(page.getByRole('navigation')).toBeVisible();
        await expect(page.getByRole('link', { name: /home/i })).toBeVisible();
        await expect(page.getByRole('link', { name: /features/i })).toBeVisible();
        await expect(page.getByRole('link', { name: /pricing/i })).toBeVisible();
        await expect(page.getByRole('link', { name: /contact/i })).toBeVisible();
    });

    test('has steps section', async ({ page }) => {
        await expect(page.getByLabel(/steps.listLabel/i)).toBeVisible();
        const steps = page.locator('.steps__item');
        await expect(steps).toHaveCount(3);
    });

    test('has pricing section', async ({ page }) => {
        await expect(page.getByLabel(/pricing.listLabel/i)).toBeVisible();
        const pricingCards = page.locator('.pricing__card');
        await expect(pricingCards).toHaveCount(3);
    });

    test('has FAQ section', async ({ page }) => {
        await expect(page.getByLabel(/faq.listLabel/i)).toBeVisible();
        const faqItems = page.locator('.faq__item');
        await expect(faqItems).toHaveCount(4);
    });

    test('has footer', async ({ page }) => {
        await expect(page.getByRole('contentinfo')).toBeVisible();
        await expect(page.getByText(/all rights reserved/i)).toBeVisible();
    });

    test('language switcher works', async ({ page }) => {
        const languageSwitcher = page.getByLabel(/language switch/i);
        await expect(languageSwitcher).toBeVisible();

        // Test language switching
        await languageSwitcher.click();
        await expect(page.getByRole('menuitem', { name: /english/i })).toBeVisible();
        await expect(page.getByRole('menuitem', { name: /français/i })).toBeVisible();
    });

    test('chat input validation', async ({ page }) => {
        const textarea = page.getByRole('textbox');
        const sendButton = page.getByLabel(/send prompt/i);

        // Test empty input
        await textarea.fill('');
        await sendButton.click();
        await expect(page.getByText(/errors.promptEmpty/i)).toBeVisible();

        // Test long input
        const longText = 'a'.repeat(600);
        await textarea.fill(longText);
        await sendButton.click();
        await expect(page.getByText(/errors.promptTooLong/i)).toBeVisible();

        // Test dangerous input
        await textarea.fill('<script>alert("xss")</script>');
        await sendButton.click();
        await expect(page.getByText(/errors.dangerousContent/i)).toBeVisible();

        // Test valid input
        await textarea.fill('Find 2 bilingual support specialists');
        await sendButton.click();
        await expect(page.getByText(/assistant/i)).toBeVisible();
    });

    test('navigation links work', async ({ page }) => {
        // Test Features link
        await page.getByRole('link', { name: /features/i }).click();
        await expect(page).toHaveURL(/.*features/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(/features/i);

        // Go back home
        await page.goBack();

        // Test Pricing link
        await page.getByRole('link', { name: /pricing/i }).click();
        await expect(page).toHaveURL(/.*pricing/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(/pricing/i);

        // Go back home
        await page.goBack();

        // Test Contact link
        await page.getByRole('link', { name: /contact/i }).click();
        await expect(page).toHaveURL(/.*contact/);
        await expect(page.getByRole('heading', { level: 1 })).toContainText(/contact/i);
    });

    test('responsive design', async ({ page }) => {
        // Test mobile view
        await page.setViewportSize({ width: 375, height: 667 });
        await expect(page.getByRole('navigation')).toBeVisible();

        // Test tablet view
        await page.setViewportSize({ width: 768, height: 1024 });
        await expect(page.getByRole('navigation')).toBeVisible();

        // Test desktop view
        await page.setViewportSize({ width: 1440, height: 900 });
        await expect(page.getByRole('navigation')).toBeVisible();
    });

    test('accessibility', async ({ page }) => {
        // Check for proper ARIA labels
        await expect(page.getByRole('textbox')).toHaveAttribute('aria-label');
        await expect(page.getByRole('navigation')).toHaveAttribute('aria-label');

        // Check for proper heading structure
        const headings = page.locator('h1, h2, h3, h4, h5, h6');
        await expect(headings).not.toHaveCount(0);

        // Check for skip links
        await page.keyboard.press('Tab');
        await expect(page.getByRole('link', { name: /skip to content/i })).toBeFocused();
    });

    test('performance metrics', async ({ page }) => {
        // Collect performance metrics
        const performance = await page.evaluate(() => {
            const [navigation] = performance.getEntriesByType('navigation');
            const [paint] = performance.getEntriesByType('paint');

            return {
                loadTime: navigation.loadEventEnd - navigation.startTime,
                domContentLoaded: navigation.domContentLoadedEventEnd - navigation.startTime,
                firstPaint: paint ? paint.startTime : 0,
                pageSize: performance.memory ? performance.memory.usedJSHeapSize : 0
            };
        });

        // Assert performance thresholds
        expect(performance.loadTime).toBeLessThan(3000); // Should load in under 3 seconds
        expect(performance.domContentLoaded).toBeLessThan(2000); // DOM ready in under 2 seconds
    });
});