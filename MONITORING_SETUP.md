# Monitoring Setup Guide

## 📊 Monitoring Architecture

### 1. **Application Monitoring**
- **Error Tracking**: Sentry for client-side and server-side errors
- **Performance Monitoring**: Real User Monitoring (RUM) with Sentry
- **User Analytics**: Google Analytics events
- **Custom Metrics**: Application-specific performance metrics

### 2. **Infrastructure Monitoring**
- **Health Checks**: Automated endpoint monitoring
- **Performance Metrics**: Response times, error rates, throughput
- **Resource Usage**: Memory, CPU, network usage
- **Security Monitoring**: Failed login attempts, suspicious activity

### 3. **Business Metrics**
- **User Engagement**: Page views, session duration, conversions
- **Feature Usage**: Component interactions, API calls
- **Quality Metrics**: Error rates, performance scores
- **Security Metrics**: Vulnerability scans, compliance status

---

## 🚀 Quick Start

### 1. **Install Dependencies**
```bash
npm install @sentry/react @sentry/node
npm install --save-dev @playwright/test prettier vite-bundle-visualizer
```

### 2. **Configure Environment Variables**
Create `.env.local`:
```env
# Sentry
SENTRY_DSN=your_sentry_dsn_here
SENTRY_ENVIRONMENT=production

# Monitoring
MONITORING_ENABLED=true
ANALYTICS_ID=your_google_analytics_id

# URLs
FRONTEND_URL=https://humanworkforce.com
BACKEND_URL=https://api.humanworkforce.com
```

### 3. **Initialize Monitoring**
```javascript
// In your main App.jsx
import { initMonitoring } from '@/utils/monitoring';

initMonitoring({
  sentryDsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV
});
```

### 4. **Wrap Your App with ErrorBoundary**
```javascript
import ErrorBoundary from '@/components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <YourApp />
    </ErrorBoundary>
  );
}
```

---

## 🔧 Configuration

### Sentry Configuration
```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.1,
  beforeSend(event) {
    // Filter sensitive data
    return event;
  }
});
```

### Google Analytics
Add to `index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 📈 Available Metrics

### Performance Metrics
- **Page Load Time**: Time to first byte, DOM ready, full load
- **Core Web Vitals**: LCP, FID, CLS
- **API Response Times**: Endpoint performance
- **Component Render Times**: React component performance

### Error Metrics
- **JavaScript Errors**: Uncaught exceptions, promise rejections
- **Network Errors**: Failed API calls, timeouts
- **React Errors**: Component errors, boundary catches
- **Security Errors**: Validation failures, attack attempts

### Business Metrics
- **User Sessions**: New vs returning, session duration
- **Feature Usage**: Button clicks, form submissions
- **Conversion Rates**: Signups, purchases, downloads
- **User Retention**: Daily active users, churn rate

### Security Metrics
- **Failed Logins**: Authentication attempts
- **Rate Limit Hits**: API abuse detection
- **XSS Attempts**: Malicious input detection
- **CSP Violations**: Content Security Policy breaches

---

## 🛠️ Usage Examples

### Track User Events
```javascript
import { trackEvent } from '@/utils/monitoring';

// Track button click
trackEvent('click', 'navigation', 'signup_button');

// Track form submission
trackEvent('submit', 'form', 'contact_form', 1);

// Track page view
trackEvent('page_view', 'navigation', window.location.pathname);
```

### Track Performance
```javascript
import { trackMetric, trackPagePerformance } from '@/utils/monitoring';

// Track page load
trackPagePerformance('home', loadTime);

// Track API call
trackApiPerformance('/api/users', duration, 200, true);

// Track custom metric
trackMetric('cart_value', 149.99, { currency: 'USD' });
```

### Handle Errors
```javascript
import { trackError } from '@/utils/monitoring';
import useErrorHandler from '@/hooks/useErrorHandler';

// Using hook
const { handleError } = useErrorHandler();

try {
  await apiCall();
} catch (error) {
  handleError(error, { endpoint: '/api/data' });
}

// Direct tracking
trackError(new Error('Something went wrong'), {
  component: 'UserProfile',
  userId: '123'
});
```

---

## 🧪 Testing Monitoring

### Unit Tests
```bash
# Run monitoring tests
npm run test:security

# Run component tests
npm run test:components
```

### Integration Tests
```bash
# Run E2E tests
npm run test:e2e

# Run security tests
npm run test:e2e -- --grep "security"
```

### Health Checks
```bash
# Run health check
npm run monitor:health

# Check monitoring status
curl https://humanworkforce.com/health
```

---

## 📊 Dashboard Setup

### 1. **Sentry Dashboard**
- Errors and performance metrics
- User session replays
- Release tracking
- Alert rules

### 2. **Google Analytics**
- User behavior analytics
- Conversion tracking
- Audience segmentation
- Custom reports

### 3. **Custom Dashboard**
```javascript
// Example: Build custom dashboard
const monitoringStatus = getMonitoringStatus();
const healthCheck = await performHealthCheck();
const metrics = trackResourceUsage();
```

### 4. **Alerting Rules**
```yaml
# Example alert rules
alerts:
  - name: "High Error Rate"
    condition: "error_rate > 5%"
    channels: ["slack", "email"]
    
  - name: "Slow Response Time"
    condition: "p95_response_time > 2000ms"
    channels: ["slack"]
    
  - name: "Security Alert"
    condition: "failed_logins > 10 in 5min"
    channels: ["slack", "pagerduty"]
```

---

## 🔒 Security Considerations

### Data Privacy
- **Anonymization**: Remove PII from error reports
- **Consent**: Respect user privacy preferences
- **Compliance**: Follow GDPR, CCPA regulations
- **Retention**: Set appropriate data retention periods

### Secure Configuration
```javascript
// Filter sensitive data
beforeSend(event) {
  delete event.request.headers['Authorization'];
  delete event.request.headers['Cookie'];
  return event;
}
```

### Access Control
- **Role-based access** to monitoring data
- **Audit logs** for monitoring access
- **Encryption** of monitoring data at rest
- **Secure transmission** (HTTPS/TLS)

---

## 🚨 Alerting Setup

### Slack Integration
```yaml
# GitHub Actions workflow
- name: Notify Slack
  uses: 8398a7/action-slack@v3
  with:
    status: ${{ job.status }}
    text: 'Deployment ${{ job.status }}'
  env:
    SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

### Email Alerts
```javascript
// Custom alert function
async function sendAlert(alert) {
  // Send to email service
  // Log to monitoring system
  // Create incident in ticketing system
}
```

### Incident Response
1. **Detection**: Monitoring system detects issue
2. **Alert**: Notification sent to on-call engineer
3. **Triage**: Initial assessment and prioritization
4. **Resolution**: Fix applied and verified
5. **Post-mortem**: Analysis and prevention planning

---

## 📈 Performance Optimization

### Monitoring Overhead
- **Sample Rates**: Adjust based on traffic
- **Batch Processing**: Aggregate metrics before sending
- **Lazy Loading**: Load monitoring scripts after page load
- **Caching**: Cache monitoring configuration

### Resource Usage
```javascript
// Monitor monitoring system itself
trackMetric('monitoring_overhead', overheadMs, {
  component: 'monitoring_system'
});
```

### Cost Optimization
- **Sampling**: Reduce data volume
- **Retention**: Automatically delete old data
- **Tiered Storage**: Hot vs cold storage
- **Usage Alerts**: Monitor monitoring costs

---

## 🔄 Maintenance

### Regular Tasks
1. **Review Alerts**: Tune alert thresholds
2. **Update Dashboards**: Add new metrics
3. **Test Monitoring**: Verify monitoring works
4. **Clean Data**: Remove obsolete metrics

### Version Updates
```bash
# Update monitoring dependencies
npm update @sentry/react @sentry/node

# Test after updates
npm run test:security
npm run test:e2e
```

### Documentation
- Keep this guide updated
- Document custom metrics
- Record incident responses
- Share insights with team

---

## 🎯 Best Practices

### 1. **Start Small**
- Begin with error tracking
- Add performance monitoring
- Implement business metrics
- Expand to security monitoring

### 2. **Focus on Value**
- Track what matters to your business
- Set clear objectives for monitoring
- Regularly review and adjust
- Share insights with stakeholders

### 3. **Automate Everything**
- Automated health checks
- Automated alerting
- Automated reporting
- Automated cleanup

### 4. **Continuous Improvement**
- Regular reviews of monitoring setup
- Incorporate feedback from incidents
- Stay updated with new tools
- Share knowledge across team

---

## 🆘 Troubleshooting

### Common Issues

#### Monitoring Not Initializing
```javascript
// Check initialization
console.log('Monitoring status:', getMonitoringStatus());

// Check environment variables
console.log('SENTRY_DSN:', process.env.SENTRY_DSN);
```

#### High Overhead
```javascript
// Reduce sampling rate
tracesSampleRate: 0.01, // 1% of traffic

// Disable in development
if (process.env.NODE_ENV === 'development') {
  // Minimal monitoring
}
```

#### Missing Data
```javascript
// Check network requests
// Verify API endpoints
// Check authentication
// Review data filtering
```

### Support Resources
- [Sentry Documentation](https://docs.sentry.io/)
- [Playwright Documentation](https://playwright.dev/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Project Monitoring Channel](#)

---

## 📚 Additional Resources

### Documentation
- `src/utils/monitoring.js` - Monitoring utilities
- `src/hooks/useMonitoring.jsx` - Monitoring hook
- `src/components/ErrorBoundary.jsx` - Error boundary component
- `.github/workflows/ci.yml` - CI/CD pipeline

### Tools
- **Sentry**: Error tracking and performance monitoring
- **Playwright**: E2E testing and monitoring
- **GitHub Actions**: CI/CD and automation
- **Google Analytics**: User behavior analytics

### Training
- Monitoring system overview
- Alert response procedures
- Dashboard creation
- Incident management