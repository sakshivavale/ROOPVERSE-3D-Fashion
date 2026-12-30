# ROOPVERSE: Security and Authentication

[← Previous](06-database-and-data-models.md) | [Index](01-project-overview.md#documentation-index) | [Next →](08-ecommerce-and-outfit-preview.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Authentication vs authorization

| Term | Question |
|------|----------|
| Authentication | Who are you? |
| Authorization | What are you allowed to do? |

## Password security

- Never store plain-text passwords.
- Hash with **bcrypt** (one-way, salted, configurable work factor).
- At login, compare the submitted password with the stored hash.
- Validate email format and enforce reasonable password rules.
- Avoid revealing whether an email exists where that creates a privacy risk.
- Rate-limit login attempts and use HTTPS.
- If account recovery is included, make it safe and time-limited.

## JWT and session storage

A JSON Web Token carries signed claims. It is a token format, **not a complete security system**. The signing secret stays on the server.

| Storage option | Benefit | Risk or requirement |
|----------------|---------|---------------------|
| Secure, HttpOnly cookie | Less exposure to browser JavaScript | Needs CSRF protection |
| Browser storage | Not specified in the design | Cross-site scripting can expose tokens |

**Open decision:** choose the final design after a threat review.

## Role and ownership checks (RBAC)

- Customers cannot call admin product-management routes.
- Customers cannot view another customer's cart or order.
- Check role and ownership in middleware or service logic on every protected operation.
- Hiding admin UI is not security.

## Defence-in-depth

| Layer | Purpose |
|-------|---------|
| Helmet | HTTP security headers |
| CORS | Controls which browser origins may read API responses |
| express-rate-limit | Limits repeated requests |
| Input validation | Rejects malformed data before business logic or the database |

> CORS is not authentication. Non-browser clients can still call the API, so server authorization is required.

## Secrets management

```bash
# .gitignore
.env
```

- Keep database connection strings, token secrets and payment keys in environment variables.
- Never commit a local `.env` file.
- In production, use the host's protected environment settings.

## Operational safeguards

- Safe error handling (no stack traces or configuration in public errors)
- Dependency updates
- Least-privilege database credentials
- Backups
- Logs that exclude passwords and payment secrets
- No stored raw card details
