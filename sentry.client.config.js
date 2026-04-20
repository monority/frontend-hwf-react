import * as Sentry from '@sentry/react';

Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    integrations: [
        Sentry.browserTracingIntegration(),
        Sentry.replayIntegration({
            maskAllText: true,
            blockAllMedia: true,
        }),
        Sentry.extraErrorDataIntegration(),
        Sentry.httpClientIntegration(),
    ],
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    beforeSend(event, hint) {
        // Filter out sensitive data
        if (event.request) {
            // Remove sensitive headers
            delete event.request.headers['Authorization'];
            delete event.request.headers['Cookie'];
            delete event.request.headers['x-api-key'];

            // Remove sensitive query parameters
            if (event.request.url) {
                event.request.url = event.request.url.replace(
                    /(api_key|token|password|secret|credential)=[^&]*/gi,
                    '$1=***'
                );
            }
        }

        // Filter out sensitive user data
        if (event.user) {
            event.user = {
                id: event.user.id,
                ip_address: '***',
                email: event.user.email ? event.user.email.replace(/(.{2}).*@/, '$1***@') : undefined,
            };
        }

        // Filter out specific error types
        if (event.exception) {
            const errorMessages = event.exception.values?.map(value => value.value).join(' ') || '';
            // Ignore common non-critical errors
            if (errorMessages.includes('ResizeObserver') ||
                errorMessages.includes('Non-Error promise rejection') ||
                errorMessages.includes('Script error')) {
                return null;
            }
        }

        // Add custom context
        event.contexts = {
            ...event.contexts,
            app: {
                name: 'HumanWorkForce',
                version: process.env.npm_package_version || '0.0.0',
            },
        };

        return event;
    },
    beforeBreadcrumb(breadcrumb) {
        // Filter out breadcrumbs with sensitive URLs
        if (breadcrumb.category === 'http' && breadcrumb.data?.url) {
            breadcrumb.data.url = breadcrumb.data.url.replace(
                /(api_key|token|password|secret|credential)=[^&]*/gi,
                '$1=***'
            );
        }
        return breadcrumb;
    },
    ignoreErrors: [
        'ResizeObserver loop limit exceeded',
        'Non-Error promise rejection captured',
        'Script error',
    ],
    denyUrls: [
        /extensions\//i,
        /^chrome:\/\//i,
        /^chrome-extension:\/\//i,
        /^moz-extension:\/\//i,
    ],
});