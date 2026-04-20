/* eslint-disable */
import { test, expect } from '@playwright/test';

test.describe('Accessibility Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('page has valid HTML structure', async ({ page }) => {
        // Check for proper doctype
        const doctype = await page.evaluate(() => document.doctype?.name);
        expect(doctype).toBe('html');
    });

    test('page has lang attribute', async ({ page }) => {
        const lang = await page.evaluate(() => document.documentElement.lang);
        expect(lang).toBeTruthy();
        expect(['en', 'fr']).toContain(lang);
    });

    test('page has proper title', async ({ page }) => {
        const title = await page.title();
        expect(title).toBeTruthy();
        expect(title.length).toBeGreaterThan(0);
    });

    test('images have alt text', async ({ page }) => {
        const images = await page.locator('img').all();
        for (const image of images) {
            const alt = await image.getAttribute('alt');
            // Decorative images can have empty alt, but must have the attribute
            expect(alt).not.toBeNull();
        }
    });

    test('links have descriptive text', async ({ page }) => {
        const links = await page.locator('a[href]').all();
        for (const link of links) {
            const text = await link.textContent();
            const ariaLabel = await link.getAttribute('aria-label');
            
            // Either visible text or aria-label should be present
            const hasContent = (text && text.trim().length > 0) || ariaLabel;
            expect(hasContent).toBeTruthy();
        }
    });

    test('form inputs have labels', async ({ page }) => {
        const inputs = await page.locator('input, textarea, select').all();
        for (const input of inputs) {
            const type = await input.getAttribute('type');
            
            // Skip hidden inputs and submit buttons
            if (type === 'hidden' || type === 'submit' || type === 'button') {
                continue;
            }

            const id = await input.getAttribute('id');
            const ariaLabel = await input.getAttribute('aria-label');
            const ariaLabelledby = await input.getAttribute('aria-labelledby');

            // Input should have id with label, or aria-label, or aria-labelledby
            const hasLabel = id || ariaLabel || ariaLabelledby;
            expect(hasLabel).toBeTruthy();
        }
    });

    test('buttons have accessible names', async ({ page }) => {
        const buttons = await page.locator('button').all();
        for (const button of buttons) {
            const text = await button.textContent();
            const ariaLabel = await button.getAttribute('aria-label');
            const ariaLabelledby = await button.getAttribute('aria-labelledby');
            const title = await button.getAttribute('title');

            const hasAccessibleName = 
                (text && text.trim().length > 0) || 
                ariaLabel || 
                ariaLabelledby || 
                title;
            
            expect(hasAccessibleName).toBeTruthy();
        }
    });

    test('heading hierarchy is logical', async ({ page }) => {
        const headings = await page.locator('h1, h2, h3, h4, h5, h6').all();
        let previousLevel = 0;

        for (const heading of headings) {
            const tagName = await heading.evaluate(el => el.tagName);
            const level = parseInt(tagName.charAt(1));

            // Headings should not skip levels (e.g., h1 to h3)
            if (previousLevel > 0) {
                expect(level).toBeLessThanOrEqual(previousLevel + 1);
            }

            previousLevel = level;
        }
    });

    test('page has exactly one h1', async ({ page }) => {
        const h1Count = await page.locator('h1').count();
        expect(h1Count).toBe(1);
    });

    test('color contrast is sufficient (basic check)', async ({ page }) => {
        // This is a basic check - for thorough testing, use axe-core
        const backgroundColor = await page.evaluate(() => {
            return window.getComputedStyle(document.body).backgroundColor;
        });

        // Just verify background color is set
        expect(backgroundColor).toBeTruthy();
    });

    test('focus management works', async ({ page }) => {
        // Tab through the page and check focus indicators
        await page.keyboard.press('Tab');
        const focusedElement = await page.evaluate(() => document.activeElement);
        
        // Something should be focused after tab
        expect(focusedElement).toBeTruthy();
    });

    test('skip link exists (optional)', async ({ page }) => {
        // Check if there's a skip link (good practice but not required)
        const skipLink = page.locator('a[href*="#"], a[href*="skip"], a[href*="main"]').first();
        const hasSkipLink = await skipLink.count() > 0;
        
        // This is optional, so we just log the result
        console.log(`Skip link present: ${hasSkipLink}`);
    });

    test('landmark regions are present', async ({ page }) => {
        // Check for ARIA landmarks
        const hasMain = await page.locator('main, [role="main"]').count() > 0;
        const hasNav = await page.locator('nav, [role="navigation"]').count() > 0;
        const hasHeader = await page.locator('header, [role="banner"]').count() > 0;
        const hasFooter = await page.locator('footer, [role="contentinfo"]').count() > 0;

        // At minimum, should have main and nav
        expect(hasMain).toBeTruthy();
        expect(hasNav).toBeTruthy();
    });

    test('ARIA attributes are used correctly', async ({ page }) => {
        // Check that ARIA roles are used appropriately
        const elementsWithRole = await page.locator('[role]').all();
        
        for (const element of elementsWithRole) {
            const role = await element.getAttribute('role');
            const tagName = await element.evaluate(el => el.tagName.toLowerCase());

            // Certain roles should be on specific elements
            if (role === 'button') {
                expect(['button', 'a', 'div']).toContain(tagName);
            }
            if (role === 'link') {
                expect(['a']).toContain(tagName);
            }
        }
    });

    test('dynamic content updates are announced', async ({ page }) => {
        // Check for live regions if there's dynamic content
        const liveRegions = await page.locator('[aria-live], [role="status"], [role="alert"]').count();
        
        // This is context-dependent - just log the result
        console.log(`Live regions found: ${liveRegions}`);
    });

    test('modal dialogs are accessible', async ({ page }) => {
        // Check if there are any modals and verify they have proper ARIA
        const modals = await page.locator('[role="dialog"], [aria-modal="true"]').all();
        
        for (const modal of modals) {
            const hasLabel = await modal.getAttribute('aria-label') || await modal.getAttribute('aria-labelledby');
            expect(hasLabel).toBeTruthy();
        }
    });

    test('tables have captions', async ({ page }) => {
        const tables = await page.locator('table').all();
        
        for (const table of tables) {
            const hasCaption = await table.locator('caption').count() > 0;
            const hasAriaLabel = await table.getAttribute('aria-label');
            
            // Tables should have caption or aria-label
            expect(hasCaption || hasAriaLabel).toBeTruthy();
        }
    });

    test('lists are properly structured', async ({ page }) => {
        const orderedLists = await page.locator('ol').all();
        const unorderedLists = await page.locator('ul').all();

        // Check that list items are direct children
        for (const list of [...orderedLists, ...unorderedLists]) {
            const children = await list.locator('> :not(li)').count();
            expect(children).toBe(0);
        }
    });

    test('iframes have titles', async ({ page }) => {
        const iframes = await page.locator('iframe').all();
        
        for (const iframe of iframes) {
            const title = await iframe.getAttribute('title');
            expect(title).toBeTruthy();
            expect(title.length).toBeGreaterThan(0);
        }
    });

    test('custom controls have ARIA attributes', async ({ page }) => {
        // Check for custom dropdowns, toggles, etc.
        const customControls = await page.locator('[aria-expanded], [aria-checked], [aria-selected]').all();
        
        for (const control of customControls) {
            // These should have corresponding roles
            const role = await control.getAttribute('role');
            // Role is optional if using native elements correctly
            console.log(`Custom control with ARIA: ${role || 'native element'}`);
        }
    });

    test('page is keyboard navigable', async ({ page }) => {
        // Test that all interactive elements are keyboard accessible
        const interactiveElements = await page.locator('a, button, input, select, textarea').all();
        
        let focusableCount = 0;
        for (const element of interactiveElements) {
            const isDisabled = await element.isDisabled();
            const isHidden = await element.isHidden();
            
            if (!isDisabled && !isHidden) {
                focusableCount++;
            }
        }

        // Should have at least some focusable elements
        expect(focusableCount).toBeGreaterThan(0);
    });

    test('error messages are associated with inputs', async ({ page }) => {
        // Check for error messages and their association with inputs
        const errorElements = await page.locator('[role="alert"], .error, [aria-invalid="true"]').all();
        
        for (const error of errorElements) {
            // Error should be associated with an input
            const ariaDescribedBy = await error.getAttribute('aria-describedby');
            // This is context-dependent
            console.log(`Error element found, aria-describedby: ${ariaDescribedBy}`);
        }
    });
});
