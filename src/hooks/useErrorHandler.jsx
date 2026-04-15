import { useState, useCallback } from 'react';
import { logSecurityEvent } from '@/utils';

/**
 * Custom hook for handling errors with security logging
 */
const useErrorHandler = () => {
    const [error, setError] = useState(null);
    const [isError, setIsError] = useState(false);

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

    const getSafeErrorMessage = (error) => {
        if (!error) return 'An unknown error occurred';

        // Production-safe error messages
        const safeMessages = {
            'Network Error': 'Network connection error. Please check your internet connection.',
            'Timeout': 'Request timeout. Please try again.',
            'AbortError': 'Request was cancelled.',
            'TypeError': 'Invalid operation.',
            'RangeError': 'Invalid value.',
            'SyntaxError': 'Invalid syntax.',
            'ReferenceError': 'Reference error.',
            'URIError': 'Invalid URI.',
            'EvalError': 'Evaluation error.'
        };

        // Return safe message if available, otherwise generic message
        return safeMessages[error.name] ||
            safeMessages[error.message] ||
            'An error occurred. Please try again.';
    };

    const wrapAsync = useCallback(async (asyncFn, context = {}) => {
        try {
            return await asyncFn();
        } catch (err) {
            handleError(err, context);
            throw err;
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