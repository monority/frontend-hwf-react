/* eslint-disable */
import { useEffect, useCallback } from 'react';
import {
    initMonitoring,
    trackMetric,
    trackEvent,
    trackPagePerformance,
    trackSession,
    performHealthCheck,
    getMonitoringStatus
} from '@/utils/monitoring';

/**
 * Custom hook for monitoring and observability
 */
const useMonitoring = (config = {}) => {
    // Initialize monitoring on mount
    useEffect(() => {
        initMonitoring(config);

        // Track initial page load
        if (typeof window !== 'undefined') {
            const loadTime = window.performance?.timing?.loadEventEnd -
                window.performance?.timing?.navigationStart;

            if (loadTime && loadTime > 0) {
                trackPagePerformance(window.location.pathname, loadTime);
            }

            // Track session
            trackSession();

            // Perform initial health check
            performHealthCheck().then(health => {
                if (!health.healthy) {
                    console.warn('[MONITORING] Initial health check failed:', health);
                }
            });
        }

        // Set up periodic health checks
        const healthCheckInterval = setInterval(() => {
            performHealthCheck();
        }, 5 * 60 * 1000); // Every 5 minutes

        return () => clearInterval(healthCheckInterval);
    }, [config]);

    // Track page changes
    useEffect(() => {
        if (typeof window === 'undefined') return;

        const handleRouteChange = () => {
            const pathname = window.location.pathname;
            trackEvent('page_view', 'navigation', pathname);

            // Track page performance for SPA navigation
            const navigationStart = performance.now();
            const handleLoad = () => {
                const loadTime = performance.now() - navigationStart;
                trackPagePerformance(pathname, loadTime);
            };

            window.addEventListener('load', handleLoad, { once: true });
        };

        // Initial page view
        handleRouteChange();

        // Listen for SPA navigation (if using React Router)
        const originalPushState = history.pushState;
        if (originalPushState) {
            history.pushState = function (...args) {
                originalPushState.apply(this, args);
                handleRouteChange();
            };
        }

        return () => {
            if (originalPushState) {
                history.pushState = originalPushState;
            }
        };
    }, []);

    // Track user interactions
    const trackInteraction = useCallback((action, category, label, value = 0) => {
        trackEvent(action, category, label, value);
    }, []);

    // Track component performance
    const trackComponentRender = useCallback((componentName, renderTime) => {
        trackMetric('component_render_time', renderTime, { component: componentName });

        if (renderTime > 16) { // More than one frame at 60fps
            console.warn(`[PERFORMANCE] Slow render for ${componentName}: ${renderTime}ms`);
        }
    }, []);

    // Track API calls
    const trackApiCall = useCallback(async (apiCall, endpoint, ...args) => {
        const startTime = Date.now();

        try {
            const result = await apiCall(...args);
            const duration = Date.now() - startTime;

            trackMetric('api_call_duration', duration, {
                endpoint,
                success: 'true'
            });

            return result;
        } catch (error) {
            const duration = Date.now() - startTime;

            trackMetric('api_call_duration', duration, {
                endpoint,
                success: 'false',
                error: error.message
            });

            throw error;
        }
    }, []);

    // Track errors
    const trackComponentError = useCallback((error, componentName, context = {}) => {
        console.error(`[COMPONENT ERROR] ${componentName}:`, error);

        trackEvent('component_error', 'error', componentName, 1);

        // Enhanced error tracking
        const errorData = {
            component: componentName,
            message: error.message,
            stack: error.stack,
            ...context,
            timestamp: new Date().toISOString(),
            url: typeof window !== 'undefined' ? window.location.href : 'server-side'
        };

        // Log to console in development
        if (process.env.NODE_ENV === 'development') {
            console.error('Error details:', errorData);
        }
    }, []);

    // Track resource usage
    const trackResourceUsage = useCallback(() => {
        if (typeof window === 'undefined' || !window.performance) return null;

        const memory = window.performance.memory;
        const navigation = window.performance.getEntriesByType('navigation')[0];

        const metrics = {
            timestamp: new Date().toISOString(),
            memory: memory ? {
                usedJSHeapSize: memory.usedJSHeapSize,
                totalJSHeapSize: memory.totalJSHeapSize,
                jsHeapSizeLimit: memory.jsHeapSizeLimit
            } : null,
            navigation: navigation ? {
                domComplete: navigation.domComplete,
                loadEventEnd: navigation.loadEventEnd,
                domInteractive: navigation.domInteractive,
                redirectCount: navigation.redirectCount
            } : null
        };

        // Track memory usage
        if (memory) {
            const memoryUsage = (memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100;
            trackMetric('memory_usage_percent', memoryUsage);

            if (memoryUsage > 80) {
                console.warn(`[RESOURCE] High memory usage: ${memoryUsage.toFixed(2)}%`);
            }
        }

        return metrics;
    }, []);

    // Get monitoring status
    const getStatus = useCallback(() => {
        return getMonitoringStatus();
    }, []);

    // Perform manual health check
    const runHealthCheck = useCallback(async () => {
        return await performHealthCheck();
    }, []);

    return {
        trackInteraction,
        trackComponentRender,
        trackApiCall,
        trackComponentError,
        trackResourceUsage,
        getStatus,
        runHealthCheck
    };
};

export default useMonitoring;