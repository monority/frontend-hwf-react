import { describe, it, expect } from 'vitest';
import {
    validateInput,
    sanitizeInput,
    validateEmail,
    validatePassword,
    generateSecureToken
} from '../utils/security.js';

describe('Security Utilities', () => {
    describe('validateInput', () => {
        it('should reject empty input', () => {
            const result = validateInput('');
            expect(result.isValid).toBe(false);
            expect(result.error).toBe('Input must be a non-empty string');
        });

        it('should reject non-string input', () => {
            const result = validateInput(null);
            expect(result.isValid).toBe(false);
        });

        it('should reject input longer than 500 characters', () => {
            const longInput = 'a'.repeat(501);
            const result = validateInput(longInput);
            expect(result.isValid).toBe(false);
            expect(result.error).toContain('too long');
        });

        it('should reject dangerous patterns', () => {
            const dangerousInputs = [
                '<script>alert("xss")</script>',
                'javascript:alert(1)',
                'onload="malicious()"',
                'eval("code")',
                'document.cookie',
                'localStorage.getItem'
            ];

            dangerousInputs.forEach(input => {
                const result = validateInput(input);
                expect(result.isValid).toBe(false);
                expect(result.error).toBe('Potentially dangerous content detected');
            });
        });

        it('should accept valid input', () => {
            const validInputs = [
                'Hello world',
                'This is a test message with numbers 123',
                'Special characters: !@#$%^&*()',
                'Accented characters: café résumé naïve'
            ];

            validInputs.forEach(input => {
                const result = validateInput(input);
                expect(result.isValid).toBe(true);
                expect(result.error).toBeNull();
            });
        });
    });

    describe('sanitizeInput', () => {
        it('should remove script tags', () => {
            const input = 'Hello <script>alert("xss")</script> world';
            const sanitized = sanitizeInput(input);
            expect(sanitized).toBe('Hello  world');
        });

        it('should remove event handlers', () => {
            const input = '<img src="x" onerror="alert(1)">';
            const sanitized = sanitizeInput(input);
            expect(sanitized).toBe('<img src="x" >');
        });

        it('should remove javascript protocol', () => {
            const input = '<a href="javascript:alert(1)">click</a>';
            const sanitized = sanitizeInput(input);
            expect(sanitized).toBe('<a href="">click</a>');
        });

        it('should truncate long input', () => {
            const longInput = 'a'.repeat(600);
            const sanitized = sanitizeInput(longInput);
            expect(sanitized.length).toBe(500);
        });
    });

    describe('validateEmail', () => {
        it('should accept valid emails', () => {
            const validEmails = [
                'test@example.com',
                'user.name@domain.co.uk',
                'user+tag@example.org'
            ];

            validEmails.forEach(email => {
                const result = validateEmail(email);
                expect(result.isValid).toBe(true);
            });
        });

        it('should reject invalid emails', () => {
            const invalidEmails = [
                'not-an-email',
                '@example.com',
                'test@',
                'test@.com',
                'test@com.',
                'a'.repeat(300) + '@example.com'
            ];

            invalidEmails.forEach(email => {
                const result = validateEmail(email);
                expect(result.isValid).toBe(false);
            });
        });
    });

    describe('validatePassword', () => {
        it('should reject short passwords', () => {
            const result = validatePassword('short');
            expect(result.isValid).toBe(false);
            expect(result.error).toContain('at least 8 characters');
        });

        it('should reject common weak passwords', () => {
            const weakPasswords = [
                'password',
                '12345678',
                'qwerty123',
                'admin123'
            ];

            weakPasswords.forEach(password => {
                const result = validatePassword(password);
                expect(result.isValid).toBe(false);
                expect(result.error).toBe('Password is too common');
            });
        });

        it('should accept strong passwords', () => {
            const strongPasswords = [
                'SecurePass123!',
                'My$tr0ngP@ssw0rd',
                'Complex-Password-2024'
            ];

            strongPasswords.forEach(password => {
                const result = validatePassword(password);
                expect(result.isValid).toBe(true);
            });
        });
    });

    describe('generateSecureToken', () => {
        it('should generate token of specified length', () => {
            const token = generateSecureToken(32);
            expect(token.length).toBe(32);
        });

        it('should generate different tokens each time', () => {
            const token1 = generateSecureToken();
            const token2 = generateSecureToken();
            expect(token1).not.toBe(token2);
        });

        it('should generate tokens with valid characters', () => {
            const token = generateSecureToken(100);
            const validChars = /^[A-Za-z0-9]+$/;
            expect(validChars.test(token)).toBe(true);
        });
    });
});