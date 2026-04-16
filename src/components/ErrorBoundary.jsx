/* eslint-disable */
import React, { Component } from 'react';
import { trackError } from '@/utils/monitoring';
import Alert from '@components/utils/ui/Alert';
import Button from '@components/utils/ui/Button';

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        // Track error with monitoring
        trackError(error, {
            componentStack: errorInfo.componentStack,
            timestamp: new Date().toISOString(),
            url: typeof window !== 'undefined' ? window.location.href : 'server-side'
        });

        this.setState({ errorInfo });

        // Log to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error('ErrorBoundary caught an error:', error, errorInfo);
        }
    }

    handleReset = () => {
        this.setState({
            hasError: false,
            error: null,
            errorInfo: null
        });

        // Track reset event
        if (typeof window !== 'undefined' && window.gtag) {
            window.gtag('event', 'error_reset', {
                event_category: 'error',
                event_label: 'ErrorBoundary reset'
            });
        }
    };

    handleReload = () => {
        window.location.reload();
    };

    handleReport = () => {
        const { error, errorInfo } = this.state;

        // In a real app, this would send to your error reporting service
        const errorReport = {
            error: error?.toString(),
            stack: error?.stack,
            componentStack: errorInfo?.componentStack,
            url: window.location.href,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
        };

        console.log('[ERROR REPORT]', errorReport);

        // Show confirmation
        alert('Error report has been logged. Thank you for your feedback!');
    };

    render() {
        const { hasError, error } = this.state;
        const { children, fallback } = this.props;

        if (hasError) {
            // Custom fallback component
            if (fallback) {
                return React.cloneElement(fallback, {
                    error,
                    onReset: this.handleReset
                });
            }

            // Default error UI
            return (
                <div className="error-boundary" role="alert">
                    <div className="error-boundary__container">
                        <Alert
                            variant="error"
                            title="Something went wrong"
                            className="error-boundary__alert"
                        >
                            <div className="error-boundary__content">
                                <p className="error-boundary__message">
                                    We're sorry, but something went wrong. Our team has been notified.
                                </p>

                                {process.env.NODE_ENV === 'development' && error && (
                                    <details className="error-boundary__details">
                                        <summary className="error-boundary__summary">
                                            Error details (development only)
                                        </summary>
                                        <pre className="error-boundary__pre">
                                            {error.toString()}
                                            {this.state.errorInfo?.componentStack}
                                        </pre>
                                    </details>
                                )}

                                <div className="error-boundary__actions">
                                    <Button
                                        variant="primary"
                                        onClick={this.handleReset}
                                        className="error-boundary__button"
                                    >
                                        Try again
                                    </Button>

                                    <Button
                                        variant="secondary"
                                        onClick={this.handleReload}
                                        className="error-boundary__button"
                                    >
                                        Reload page
                                    </Button>

                                    <Button
                                        variant="outline"
                                        onClick={this.handleReport}
                                        className="error-boundary__button"
                                    >
                                        Report issue
                                    </Button>
                                </div>

                                <div className="error-boundary__help">
                                    <p className="error-boundary__help-text">
                                        If the problem persists, please contact support.
                                    </p>
                                    <Button
                                        as="a"
                                        href="/contact"
                                        variant="link"
                                        className="error-boundary__link"
                                    >
                                        Contact support
                                    </Button>
                                </div>
                            </div>
                        </Alert>
                    </div>
                </div>
            );
        }

        return children;
    }
}

export default ErrorBoundary;