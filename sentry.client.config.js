/* eslint-disable */
import * as Sentry from '@sentry/react';

Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    integrations: [
        Sentry.browserTracingIntegration(),
        Sentry.replayIntegration(),
    ],
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    beforeSend(event) {
        // Filter out sensitive data
        if (event.request) {
            // Remove sensitive headers
            delete event.request.headers['Authorization'];
            delete event.request.headers['Cookie'];

            // Remove sensitive query parameters
            if (event.request.url) {
                event.request.url = event.request.url.replace(
                    /(api_key|token|password|secret)=[^&]*/g,
                    '$1=***'
                );
            }
        }

        // Filter out sensitive user data
        if (event.user) {
            event.user = {
                id: event.user.id,
                ip_address: '***',
            };
        }

        return event;
    },
});