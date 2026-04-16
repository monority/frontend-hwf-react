/* eslint-disable */
const Sentry = require('@sentry/node');

Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.NODE_ENV,
    integrations: [
        Sentry.httpIntegration(),
        Sentry.expressIntegration(),
    ],
    tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
    beforeSend(event) {
        // Filter out sensitive data
        if (event.request) {
            // Remove sensitive headers
            delete event.request.headers['authorization'];
            delete event.request.headers['cookie'];
            delete event.request.headers['x-api-key'];

            // Remove sensitive body data
            if (event.request.data) {
                if (typeof event.request.data === 'string') {
                    try {
                        const data = JSON.parse(event.request.data);
                        if (data.apiKey || data.token || data.password) {
                            event.request.data = JSON.stringify({
                                ...data,
                                apiKey: '***',
                                token: '***',
                                password: '***'
                            });
                        }
                    } catch (e) {
                        // Not JSON, leave as is
                    }
                }
            }
        }

        // Filter out sensitive environment variables
        if (event.extra) {
            delete event.extra.env;
        }

        return event;
    },
});

module.exports = Sentry;