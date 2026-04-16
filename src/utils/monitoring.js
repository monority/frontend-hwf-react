/* eslint-disable */
/**
 * Monitoring and observability utilities
 */

// Sentry configuration (optional)
let sentryInitialized = false;

/**
 * Initialize monitoring tools
 * @param {Object} config - Configuration object
 */
export function initMonitoring(config = {}) {
    const { sentryDsn, environment = process.env.NODE_ENV } = config;

    // Initialize Sentry if DSN is provided
    if (sentryDsn && typeof window !== 'undefined') {
        try {
            import('@sentry/react').then((Sentry) => {
                Sentry.init({
                    dsn: sentryDsn,
                    environment,
                    integrations: [
                        Sentry.browserTracingIntegration(),
                        Sentry.replayIntegration(),
                    ],
                    tracesSampleRate: environment === 'production' ? 0.1 : 1.0,
                    replaysSessionSampleRate: 0.1,
                    replaysOnErrorSampleRate: 1.0,
                });
                sentryInitialized = true;
                console.log('[MONITORING] Sentry initialized');
            });
        } catch (error) {
            console.error('[MONITORING] Failed to initialize Sentry:', error);
        }
    }

    // Log monitoring initialization
    console.log('[MONITORING] Monitoring initialized for environment:', environment);
}

/**
 * Track performance metrics
 * @param {string} metricName - Name of the metric
 * @param {number} value - Metric value
 * @param {Object} tags - Additional tags
 */
export function trackMetric(metricName, value, tags = {}) {
    const timestamp = new Date().toISOString();
    const metric = {
        name: metricName,
        value,
        timestamp,
        tags: {
            environment: process.env.NODE_ENV,
            ...tags
        }
    };

    // Log metric (in production, this would send to a metrics service)
    console.log('[METRIC]', JSON.stringify(metric));

    // Send to analytics if available
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', 'metric', {
            metric_name: metricName,
            value: value,
            ...tags
        });
    }

    // Send to Sentry if initialized
    if (sentryInitialized && typeof window !== 'undefined') {
        import('@sentry/react').then((Sentry) => {
            Sentry.metrics.increment(metricName, value, tags);
        });
    }
}

/**
 * Track user interaction
 * @param {string} action - Action name
 * @param {string} category - Category
 * @param {string} label - Label
 * @param {number} value - Value
 */
export function trackEvent(action, category, label, value = 0) {
    const event = {
        action,
        category,
        label,
        value,
        timestamp: new Date().toISOString(),
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'server-side',
        url: typeof window !== 'undefined' ? window.location.href : 'server-side'
    };

    // Log event
    console.log('[EVENT]', JSON.stringify(event));

    // Send to Google Analytics if available
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value
        });
    }

    // Send to Sentry if initialized
    if (sentryInitialized && typeof window !== 'undefined') {
        import('@sentry/react').then((Sentry) => {
            Sentry.captureMessage(`User Event: ${action}`, {
                level: 'info',
                extra: {
                    category,
                    label,
                    value
                }
            });
        });
    }
}

/**
 * Track page performance
 * @param {string} pageName - Page name
 * @param {number} loadTime - Page load time in ms
 */
export function trackPagePerformance(pageName, loadTime) {
    trackMetric('page_load_time', loadTime, { page: pageName });

    // Performance thresholds
    if (loadTime > 3000) {
        console.warn(`[PERFORMANCE] Slow page load for ${pageName}: ${loadTime}ms`);
    }

    // Core Web Vitals
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
        try {
            const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries()) {
                    if (entry.entryType === 'largest-contentful-paint') {
                        trackMetric('lcp', entry.startTime, { page: pageName });
                    }

                    if (entry.entryType === 'first-input-delay') {
                        trackMetric('fid', entry.startTime, { page: pageName });
                    }
                }
            });

            observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input-delay'] });
        } catch (error) {
            console.error('[PERFORMANCE] Failed to observe performance:', error);
        }
    }
}

/**
 * Track API request performance
 * @param {string} endpoint - API endpoint
 * @param {number} duration - Request duration in ms
 * @param {number} status - HTTP status code
 * @param {boolean} success - Whether request was successful
 */
export function trackApiPerformance(endpoint, duration, status, success) {
    trackMetric('api_request_duration', duration, {
        endpoint,
        status,
        success: success.toString()
    });

    // Alert on slow requests
    if (duration > 1000) {
        console.warn(`[API] Slow request to ${endpoint}: ${duration}ms`);
    }

    // Alert on errors
    if (!success) {
        console.error(`[API] Failed request to ${endpoint}: ${status}`);
    }
}

/**
 * Track error with context
 * @param {Error} error - Error object
 * @param {Object} context - Additional context
 */
export function trackError(error, context = {}) {
    const errorData = {
        message: error.message,
        stack: error.stack,
        name: error.name,
        timestamp: new Date().toISOString(),
        url: typeof window !== 'undefined' ? window.location.href : 'server-side',
        ...context
    };

    console.error('[ERROR]', JSON.stringify(errorData));

    // Send to Sentry if initialized
    if (sentryInitialized && typeof window !== 'undefined') {
        import('@sentry/react').then((Sentry) => {
            Sentry.captureException(error, {
                extra: context
            });
        });
    }
}

/**
 * Track user session
 */
export function trackSession() {
    if (typeof window === 'undefined') return;

    const sessionId = localStorage.getItem('session_id') ||
        Date.now().toString(36) + Math.random().toString(36).substr(2);

    if (!localStorage.getItem('session_id')) {
        localStorage.setItem('session_id', sessionId);
        localStorage.setItem('session_start', new Date().toISOString());
    }

    const sessionStart = localStorage.getItem('session_start');
    const sessionDuration = Date.now() - new Date(sessionStart).getTime();

    trackMetric('session_duration', sessionDuration, { sessionId });

    // Log session activity
    console.log('[SESSION]', JSON.stringify({
        sessionId,
        duration: sessionDuration,
        pageViews: parseInt(localStorage.getItem('page_views') || '0') + 1
    }));

    localStorage.setItem('page_views',
        (parseInt(localStorage.getItem('page_views') || '0') + 1).toString()
    );
}

/**
 * Health check monitoring
 */
export async function performHealthCheck() {
    const startTime = Date.now();
    const checks = [];

    try {
        // Check localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem('health_check', 'test');
            localStorage.removeItem('health_check');
            checks.push({ name: 'localStorage', status: 'healthy' });
        }
    } catch (error) {
        checks.push({ name: 'localStorage', status: 'unhealthy', error: error.message });
    }

    try {
        // Check sessionStorage
        if (typeof window !== 'undefined') {
            sessionStorage.setItem('health_check', 'test');
            sessionStorage.removeItem('health_check');
            checks.push({ name: 'sessionStorage', status: 'healthy' });
        }
    } catch (error) {
        checks.push({ name: 'sessionStorage', status: 'unhealthy', error: error.message });
    }

    try {
        // Check network connectivity
        if (typeof window !== 'undefined' && navigator.onLine !== undefined) {
            checks.push({
                name: 'network',
                status: navigator.onLine ? 'healthy' : 'unhealthy',
                online: navigator.onLine
            });
        }
    } catch (error) {
        checks.push({ name: 'network', status: 'unhealthy', error: error.message });
    }

    const duration = Date.now() - startTime;
    const allHealthy = checks.every(check => check.status === 'healthy');

    trackMetric('health_check_duration', duration, {
        healthy: allHealthy.toString(),
        checks_count: checks.length
    });

    return {
        timestamp: new Date().toISOString(),
        duration,
        healthy: allHealthy,
        checks
    };
}

/**
 * Get monitoring status
 */
export function getMonitoringStatus() {
    return {
        sentryInitialized,
        environment: process.env.NODE_ENV,
        timestamp: new Date().toISOString(),
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'server-side'
    };
}