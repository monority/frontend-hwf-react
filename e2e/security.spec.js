/* eslint-disable */
import { test, expect } from '@playwright/test';

test.describe('Security Tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('CSP headers are present', async ({ page }) => {
        const response = await page.goto('/');
        const headers = response.headers();

        expect(headers['content-security-policy']).toBeDefined();
        expect(headers['x-content-type-options']).toBe('nosniff');
        expect(headers['x-frame-options']).toBe('DENY');
        expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    });

    test('XSS protection', async ({ page }) => {
        const textarea = page.getByRole('textbox');
        const sendButton = page.getByLabel(/send prompt/i);

        // Test various XSS payloads
        const xssPayloads = [
            '<script>alert("xss")</script>',
            '<img src="x" onerror="alert(1)">',
            '<svg onload="alert(1)">',
            'javascript:alert(1)',
            'data:text/html,<script>alert(1)</script>',
            '<iframe src="javascript:alert(1)">',
            '<object data="data:text/html,<script>alert(1)</script>">',
            '<embed src="data:text/html,<script>alert(1)</script>">',
            '<form action="javascript:alert(1)"><input type="submit"></form>',
            '<details open ontoggle="alert(1)">'
        ];

        for (const payload of xssPayloads) {
            await textarea.fill(payload);
            await sendButton.click();

            // Should show error message, not execute script
            await expect(page.getByText(/errors\./i)).toBeVisible();

            // Clear for next test
            await textarea.fill('');
        }
    });

    test('SQL injection protection', async ({ page }) => {
        const textarea = page.getByRole('textbox');
        const sendButton = page.getByLabel(/send prompt/i);

        const sqlPayloads = [
            "' OR '1'='1",
            "'; DROP TABLE users; --",
            "' UNION SELECT * FROM users --",
            "' OR 1=1 --",
            "admin' --",
            "' OR 'a'='a"
        ];

        for (const payload of sqlPayloads) {
            await textarea.fill(payload);
            await sendButton.click();

            // Should show validation error
            await expect(page.getByText(/errors\./i)).toBeVisible();

            // Clear for next test
            await textarea.fill('');
        }
    });

    test('CSRF protection', async ({ page }) => {
        // Test that forms have CSRF tokens (if implemented)
        await page.goto('/contact');

        const form = page.locator('form');
        await expect(form).toBeVisible();

        // Check for hidden CSRF token field
        const csrfToken = page.locator('input[name*="csrf"], input[name*="token"]');
        if (await csrfToken.count() > 0) {
            await expect(csrfToken).toBeHidden();
            await expect(csrfToken).toHaveAttribute('value');
        }
    });

    test('Clickjacking protection', async ({ page }) => {
        const response = await page.goto('/');
        const headers = response.headers();

        // Check for X-Frame-Options
        expect(headers['x-frame-options']).toBe('DENY');

        // Check for frame-ancestors in CSP
        if (headers['content-security-policy']) {
            expect(headers['content-security-policy']).toContain('frame-ancestors');
        }
    });

    test('Rate limiting simulation', async ({ page }) => {
        const textarea = page.getByRole('textbox');
        const sendButton = page.getByLabel(/send prompt/i);

        // Send multiple rapid requests
        for (let i = 0; i < 15; i++) {
            await textarea.fill(`Test request ${i}`);
            await sendButton.click();
            await page.waitForTimeout(100); // 100ms between requests
        }

        // Should eventually show rate limit error
        await expect(page.getByText(/errors.rateLimit/i)).toBeVisible({
            timeout: 10000
        });
    });

    test('Secure cookies', async ({ page }) => {
        await page.goto('/');

        // Get cookies
        const cookies = await page.context().cookies();

        cookies.forEach(cookie => {
            // Session cookies should be secure in production
            if (cookie.name.includes('session') || cookie.name.includes('auth')) {
                expect(cookie.secure).toBe(true);
                expect(cookie.httpOnly).toBe(true);

                // Check SameSite attribute
                expect(['Strict', 'Lax', 'None']).toContain(cookie.sameSite);
            }
        });
    });

    test('Information disclosure', async ({ page }) => {
        // Test error pages don't leak information
        await page.goto('/nonexistent-page');

        // Should show 404 page without stack traces
        await expect(page.getByRole('heading', { name: /not found/i })).toBeVisible();

        const pageContent = await page.content();
        expect(pageContent).not.toContain('at ');
        expect(pageContent).not.toContain('Error:');
        expect(pageContent).not.toContain('Stack trace');

        // Check that sensitive paths are blocked
        const sensitivePaths = [
            '/.env',
            '/config',
            '/admin',
            '/phpinfo',
            '/server-status',
            '/.git',
            '/.htaccess'
        ];

        for (const path of sensitivePaths) {
            const response = await page.goto(path, { waitUntil: 'networkidle' });
            expect(response.status()).toBe(404);
        }
    });

    test('HTTP security headers', async ({ page }) => {
        const response = await page.goto('/');
        const headers = response.headers();

        const requiredHeaders = {
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            'Referrer-Policy': 'strict-origin-when-cross-origin',
            'X-XSS-Protection': '1; mode=block'
        };

        for (const [header, expectedValue] of Object.entries(requiredHeaders)) {
            expect(headers[header.toLowerCase()] || headers[header]).toBe(expectedValue);
        }

        // Check for HSTS in production
        if (process.env.NODE_ENV === 'production') {
            expect(headers['strict-transport-security']).toBeDefined();
        }
    });

    test('CORS configuration', async ({ page }) => {
        // Test that API endpoints have proper CORS headers
        const apiResponse = await page.request.post('http://localhost:3001/api/chat/completions', {
            data: { messages: [{ role: 'user', content: 'test' }] }
        });

        const headers = apiResponse.headers();
        expect(headers['access-control-allow-origin']).toBeDefined();
        expect(headers['access-control-allow-methods']).toContain('POST');
        expect(headers['access-control-allow-headers']).toContain('Content-Type');
    });

    test('Content Security Policy violations', async ({ page }) => {
        // Listen for CSP violations
        const cspViolations = [];

        page.on('console', message => {
            if (message.type() === 'error' && message.text().includes('Content Security Policy')) {
                cspViolations.push(message.text());
            }
        });

        await page.goto('/');

        // Try to inject external scripts
        await page.evaluate(() => {
            const script = document.createElement('script');
            script.src = 'https://malicious.com/evil.js';
            document.head.appendChild(script);
        });

        await page.waitForTimeout(1000);

        // Should have CSP violations for malicious scripts
        expect(cspViolations.length).toBeGreaterThan(0);
    });
});