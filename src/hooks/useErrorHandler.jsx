/* eslint-disable */
import { useState, useCallback } from 'react';
import { logSecurityEvent } from '@/utils';

/**
 * Custom hook for handling errors with security logging
 */
const useErrorHandler = () => {
    const [error, setError] = useState(null);
    const [isError, setIsError] = useState(false);

    const getSafeErrorMessage = (error) => {
        if (!error) return 'An unknown error occurred';

        // Production-safe error messages
        const safeMessages = {
            NetworkError: 'Network connection failed. Please check your internet connection.',
            TimeoutError: 'Request timed out. Please try again.',
            ValidationError: 'Invalid input provided. Please check your data.',
            AuthenticationError: 'Authentication failed. Please check your credentials.',
            AuthorizationError: 'You do not have permission to perform this action.',
            NotFoundError: 'The requested resource was not found.',
            ServerError: 'Server error occurred. Please try again later.',
            DatabaseError: 'Database error occurred. Please try again.',
            RateLimitError: 'Too many requests. Please try again later.',
            PaymentError: 'Payment processing failed. Please check your payment details.',
            ConfigurationError: 'Configuration error. Please contact support.'
        };

        // Check if we have a safe message for this error type
        if (error?.name && safeMessages[error.name]) {
            return safeMessages[error.name];
        }

        // Check error message for known patterns
        const errorMessage = error?.message || String(error);
        if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
            return safeMessages.NetworkError;
        }
        if (errorMessage.includes('timeout') || errorMessage.includes('timed out')) {
            return safeMessages.TimeoutError;
        }
        if (errorMessage.includes('validation') || errorMessage.includes('invalid')) {
            return safeMessages.ValidationError;
        }
        if (errorMessage.includes('auth') || errorMessage.includes('login') || errorMessage.includes('credential')) {
            return safeMessages.AuthenticationError;
        }
        if (errorMessage.includes('permission') || errorMessage.includes('unauthorized') || errorMessage.includes('forbidden')) {
            return safeMessages.AuthorizationError;
        }
        if (errorMessage.includes('not found') || errorMessage.includes('404')) {
            return safeMessages.NotFoundError;
        }
        if (errorMessage.includes('server') || errorMessage.includes('500')) {
            return safeMessages.ServerError;
        }
        if (errorMessage.includes('database') || errorMessage.includes('SQL')) {
            return safeMessages.DatabaseError;
        }
        if (errorMessage.includes('rate limit') || errorMessage.includes('too many')) {
            return safeMessages.RateLimitError;
        }

        // Default safe message for production
        return process.env.NODE_ENV === 'development'
            ? errorMessage
            : 'An error occurred. Please try again.';
    };

    const handleError = useCallback((error, context = {}) => {
        console.error('Error occurred:', error, context);

        // Log security event
        logSecurityEvent('ERROR_OCCURRED', {
            errorMessage: error?.message || String(error),
            errorType: error?.name || 'Unknown',
            context,
            timestamp: new Date().toISOString()
        });

        // Set error state
        setError({
            message: getSafeErrorMessage(error),
            type: error?.name || 'Unknown',
            timestamp: new Date().toISOString(),
            ...context
        });

        setIsError(true);

        // Return safe error message for display
        return getSafeErrorMessage(error);
    }, []);

    const clearError = useCallback(() => {
        setError(null);
        setIsError(false);
    }, []);

    const wrapAsync = useCallback(async (asyncFn, context = {}) => {
        try {
            const result = await asyncFn();
            return result;
        } catch (err) {
            return handleError(err, context);
        }
    }, [handleError]);

    return {
        error,
        isError,
        handleError,
        clearError,
        wrapAsync,
        getSafeErrorMessage
    };
};

export default useErrorHandler;