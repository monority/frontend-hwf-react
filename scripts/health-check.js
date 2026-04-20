#!/usr/bin/env node

/**
 * Health check script for monitoring
 */

const https = require('https');
const http = require('http');

const HEALTH_CHECKS = [
    {
        name: 'Frontend',
        url: process.env.FRONTEND_URL || 'http://localhost:5173',
        method: 'GET',
        expectedStatus: 200,
        timeout: 5000
    },
    {
        name: 'Production URL',
        url: 'https://humanworkforce.com',
        method: 'GET',
        expectedStatus: 200,
        timeout: 10000
    },
    {
        name: 'Robots.txt',
        url: 'https://humanworkforce.com/robots.txt',
        method: 'GET',
        expectedStatus: 200,
        timeout: 5000
    },
    {
        name: 'Sitemap.xml',
        url: 'https://humanworkforce.com/sitemap.xml',
        method: 'GET',
        expectedStatus: 200,
        timeout: 5000
    },
    {
        name: 'Security.txt',
        url: 'https://humanworkforce.com/.well-known/security.txt',
        method: 'GET',
        expectedStatus: 200,
        timeout: 5000
    }
];

async function checkHealth(endpoint) {
    return new Promise((resolve) => {
        const startTime = Date.now();
        const url = new URL(endpoint.url);
        const protocol = url.protocol === 'https:' ? https : http;

        const options = {
            hostname: url.hostname,
            port: url.port || (url.protocol === 'https:' ? 443 : 80),
            path: url.pathname + url.search,
            method: endpoint.method,
            timeout: endpoint.timeout
        };

        const req = protocol.request(options, (res) => {
            const duration = Date.now() - startTime;
            const data = [];

            res.on('data', (chunk) => {
                data.push(chunk);
            });

            res.on('end', () => {
                const body = Buffer.concat(data).toString();
                const success = res.statusCode === endpoint.expectedStatus;

                resolve({
                    name: endpoint.name,
                    status: success ? 'healthy' : 'unhealthy',
                    statusCode: res.statusCode,
                    duration,
                    response: body.substring(0, 500), // Limit response size
                    timestamp: new Date().toISOString()
                });
            });
        });

        req.on('error', (error) => {
            const duration = Date.now() - startTime;

            resolve({
                name: endpoint.name,
                status: 'unhealthy',
                error: error.message,
                duration,
                timestamp: new Date().toISOString()
            });
        });

        req.on('timeout', () => {
            req.destroy();

            resolve({
                name: endpoint.name,
                status: 'unhealthy',
                error: 'Request timeout',
                duration: endpoint.timeout,
                timestamp: new Date().toISOString()
            });
        });

        req.end();
    });
}

async function runAllHealthChecks() {
    console.log('🚀 Starting health checks...\n');

    const results = [];
    const startTime = Date.now();

    for (const endpoint of HEALTH_CHECKS) {
        if (!endpoint.url) {
            results.push({
                name: endpoint.name,
                status: 'skipped',
                error: 'URL not configured',
                timestamp: new Date().toISOString()
            });
            continue;
        }

        console.log(`🔍 Checking ${endpoint.name} (${endpoint.url})...`);
        const result = await checkHealth(endpoint);
        results.push(result);

        const icon = result.status === 'healthy' ? '✅' : '❌';
        console.log(`${icon} ${result.name}: ${result.status} (${result.duration}ms)`);

        if (result.error) {
            console.log(`   Error: ${result.error}`);
        }
    }

    const totalDuration = Date.now() - startTime;
    const allHealthy = results.every(r => r.status === 'healthy' || r.status === 'skipped');

    console.log('\n📊 Summary:');
    console.log(`Total duration: ${totalDuration}ms`);
    console.log(`All services healthy: ${allHealthy ? '✅ Yes' : '❌ No'}`);

    // Print detailed results
    console.log('\n📋 Detailed Results:');
    results.forEach(result => {
        const icon = result.status === 'healthy' ? '✅' :
            result.status === 'skipped' ? '⚠️' : '❌';
        console.log(`${icon} ${result.name}: ${result.status}`);

        if (result.statusCode) {
            console.log(`   Status Code: ${result.statusCode}`);
        }

        if (result.duration) {
            console.log(`   Response Time: ${result.duration}ms`);
        }

        if (result.error) {
            console.log(`   Error: ${result.error}`);
        }
    });

    // Exit with appropriate code
    process.exit(allHealthy ? 0 : 1);
}

// Run if called directly
if (require.main === module) {
    runAllHealthChecks().catch(error => {
        console.error('❌ Health check failed:', error);
        process.exit(1);
    });
}

module.exports = { runAllHealthChecks, checkHealth };