# Security Policy

## Supported Versions

Currently, only the latest version of the application is supported with security updates.

| Version | Supported          |
|---------|--------------------|
| Latest  | :white_check_mark: |

## Reporting a Vulnerability

### Security Disclosures

If you discover a security vulnerability, please report it responsibly.

**DO NOT**:
- Create a public GitHub issue
- Discuss the vulnerability in public channels
- Exploit the vulnerability for any purpose

**DO**:
- Send an email to: security@humanworkforce.com
- Include detailed information about the vulnerability
- Provide steps to reproduce the issue
- Allow us time to investigate and fix the issue

### What to Include

When reporting a vulnerability, please include:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Proof of concept (if applicable)
- Your contact information for follow-up

### Response Timeline

We aim to respond to security reports within **48 hours** and provide regular updates on our progress.

### Disclosure Policy

- We will acknowledge receipt of your report within 48 hours
- We will provide a detailed response within 7 days
- We will work with you to understand and fix the issue
- We will notify you when the fix is deployed
- We will credit you in our security acknowledgments (if desired)

## Security Features

### Implemented Security Measures

#### Headers
- **Content-Security-Policy**: Restricts sources for scripts, styles, images
- **Strict-Transport-Security**: Enforces HTTPS with max-age 31536000
- **X-Content-Type-Options**: Prevents MIME sniffing
- **X-Frame-Options**: Prevents clickjacking
- **Referrer-Policy**: Controls referrer information
- **Permissions-Policy**: Restricts browser features

#### Monitoring
- **Sentry**: Error tracking with sensitive data filtering
- **Health Checks**: Automated monitoring of critical endpoints
- **Security Scanning**: Regular automated vulnerability scans

#### Dependency Management
- **npm audit**: Regular dependency vulnerability checks
- **Trivy**: Container and file system vulnerability scanning
- **OWASP Dependency Check**: Known vulnerability detection

### Security Best Practices

#### For Developers
- Never commit secrets or API keys
- Use environment variables for sensitive configuration
- Review dependencies regularly
- Follow the principle of least privilege
- Implement proper input validation and output encoding

#### For Operations
- Keep dependencies updated
- Monitor security advisories
- Use HTTPS in production
- Implement proper authentication and authorization
- Regular security audits

## Security Audits

### Automated Scans
- **Frequency**: Weekly via GitHub Actions
- **Tools**: Trivy, npm audit, OWASP Dependency Check
- **Coverage**: All dependencies and codebase

### Manual Reviews
- **Frequency**: Quarterly
- **Scope**: Critical components and authentication flows
- **Process**: Security team review and penetration testing

## Vulnerability Severity Levels

| Severity | Description                                | Response Time |
|----------|--------------------------------------------|---------------|
| Critical | Immediate risk to data/system               | 24 hours      |
| High     | Significant risk requiring urgent action    | 48 hours      |
| Medium   | Moderate risk with mitigation available     | 7 days        |
| Low      | Minor risk with minimal impact              | 30 days       |

## Security Contacts

- **Security Email**: security@humanworkforce.com
- **Security Page**: https://humanworkforce.com/security
- **PGP Key**: https://humanworkforce.com/.well-known/security.txt.pgp

## Security Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [Security Headers](https://securityheaders.com/)
- [Mozilla Web Security Guidelines](https://infosec.mozilla.org/guidelines/web_security)

## Acknowledgments

We thank all security researchers who have helped make HumanWorkForce more secure.

See our [Security Acknowledgments](https://humanworkforce.com/security/acknowledgments) for details.

## License

This security policy is part of the HumanWorkForce project. See [LICENSE](LICENSE) for more information.
