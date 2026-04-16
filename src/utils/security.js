/**
 * Security utilities for input validation and sanitization
 */

/**
 * Validates user input for potential security threats
 * @param {string} input - User input to validate
 * @returns {Object} Validation result with isValid flag and error message
 */
export function validateInput(input) {
    if (!input || typeof input !== 'string') {
        return { isValid: false, error: 'Input must be a non-empty string' };
    }

    // Length validation
    if (input.length > 500) {
        return { isValid: false, error: 'Input too long (max 500 characters)' };
    }

    // Dangerous patterns detection
    const dangerousPatterns = [
        /<script>/i,
        /javascript:/i,
        /onload=/i,
        /onerror=/i,
        /eval\(/i,
        /document\./i,
        /window\./i,
        /localStorage\./i,
        /sessionStorage\./i,
        /XMLHttpRequest/i,
        /fetch\(/i,
        /alert\(/i,
        /confirm\(/i,
        /prompt\(/i
    ];

    for (const pattern of dangerousPatterns) {
        if (pattern.test(input)) {
            console.warn('[SECURITY] Potentially dangerous content detected:', pattern);
            return { isValid: false, error: 'Potentially dangerous content detected' };
        }
    }

    // Character whitelist validation
    const allowedChars = /^[a-zA-Z0-9\s\-.,!?'"()@#$%^&*+=:;<>/\\|{}[\]\n\r\t\u00C0-\u00FF\u0100-\u017F\u0180-\u024F]+$/;
    if (!allowedChars.test(input)) {
        return { isValid: false, error: 'Invalid characters detected' };
    }

    return { isValid: true, error: null };
}

/**
 * Sanitizes input by removing potentially dangerous content
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized input
 */
export function sanitizeInput(input) {
    if (!input || typeof input !== 'string') {
        return '';
    }

    // Remove script tags and event handlers
    let sanitized = input
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/on\w+\s*=\s*"[^"]*"/gi, '')
        .replace(/on\w+\s*=\s*'[^']*'/gi, '')
        .replace(/on\w+\s*=\s*[^"'\s>]*/gi, '')
        .replace(/javascript:[^"'\s>]*/gi, '')
        .replace(/data:[^"'\s>]*/gi, '')
        .replace(/vbscript:[^"'\s>]*/gi, '');

    // Limit length
    if (sanitized.length > 500) {
        sanitized = sanitized.substring(0, 500);
    }

    return sanitized;
}

/**
 * Validates email address format
 * @param {string} email - Email to validate
 * @returns {Object} Validation result
 */
export function validateEmail(email) {
    if (!email || typeof email !== 'string') {
        return { isValid: false, error: 'Email must be a non-empty string' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { isValid: false, error: 'Invalid email format' };
    }

    // Additional security check for email length
    if (email.length > 254) {
        return { isValid: false, error: 'Email too long' };
    }

    return { isValid: true, error: null };
}

/**
 * Validates password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
export function validatePassword(password) {
    if (!password || typeof password !== 'string') {
        return { isValid: false, error: 'Password must be a non-empty string' };
    }

    if (password.length < 8) {
        return { isValid: false, error: 'Password must be at least 8 characters long' };
    }

    if (password.length > 128) {
        return { isValid: false, error: 'Password too long (max 128 characters)' };
    }

    // Check for common weak passwords
    const weakPasswords = [
        'password',
        '12345678',
        'qwerty123',
        'admin123',
        'letmein',
        'welcome',
        'password123'
    ];

    if (weakPasswords.includes(password.toLowerCase())) {
        return { isValid: false, error: 'Password is too common' };
    }

    return { isValid: true, error: null };
}

/**
 * Logs security events for monitoring
 * @param {string} event - Event type
 * @param {Object} data - Event data
 */
export function logSecurityEvent(event, data = {}) {
    const timestamp = new Date().toISOString();
    const logEntry = {
        timestamp,
        event,
        ...data,
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'server-side'
    };

    console.log('[SECURITY EVENT]', JSON.stringify(logEntry));
}

/**
 * Generates a secure random token
 * @param {number} length - Token length
 * @returns {string} Secure random token
 */
export function generateSecureToken(length = 32) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const randomValues = new Uint8Array(length);

    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(randomValues);
    } else {
        // Fallback for environments without crypto support
        for (let i = 0; i < length; i++) {
            randomValues[i] = Math.floor(Math.random() * 256);
        }
    }

    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars[randomValues[i] % chars.length];
    }

    return result;
}