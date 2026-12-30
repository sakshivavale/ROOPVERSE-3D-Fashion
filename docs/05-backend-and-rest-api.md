# ROOPVERSE: Backend and REST API

[← Previous](04-3d-showroom-and-assets.md) | [Index](01-project-overview.md#documentation-index) | [Next →](06-database-and-data-models.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Architecture

Node.js runs the server-side JavaScript; Express.js provides routing and middleware.

```text
Request -> Route -> Middleware (auth, validation) -> Controller/Service -> Mongoose model -> MongoDB
```

- Keep routes small and delegate business work to controllers or services.
- Organize routes, controllers, models and validation separately.
- Planned route areas: authentication, products, cart, wishlist, orders, admin management.

## Server-side authority rules

The server is the trusted source for price, stock and permissions.

- Check that the user is signed in.
- Check that the user owns the cart or order.
- Check variant existence and stock.
- Calculate totals from current product prices; ignore browser-submitted prices and totals.
- Verify user roles for every admin operation.
- Return consistent status codes, response shapes and error messages.
- Do not return unnecessary private information.

## HTTP methods

| Method | Meaning |
|--------|---------|
| `GET` | Read |
| `POST` | Create or submit |
| `PATCH` | Partial update |
| `DELETE` | Remove |

## Example route contract

| Method | Route | Purpose |
|--------|-------|---------|
| `POST` | `/api/auth/register` | Create an account |
| `POST` | `/api/auth/login` | Start a session |
| `GET` | `/api/products` | List products |
| `GET` | `/api/products/:id` | Get one product |
| `GET` | `/api/cart` | Get the cart |
| `POST` | `/api/cart/items` | Add a cart item |
| `POST` | `/api/orders` | Create an order |

These are examples. Wishlist and admin routes are not yet specified. The final contract should document, for each route: request fields, response shape, authentication needs and possible errors.

## Postman testing

| Area | Test |
|------|------|
| Registration | Valid and invalid data; check status |
| Login | Correct and incorrect passwords |
| Protected routes | With and without credentials |
| Products | Missing identifiers, unavailable products |

- Group related requests in collections.
- Check status code, response body and access rules.
- Use test accounts and environment variables.
- Never store production passwords or tokens in a shared collection; strip sensitive values before sharing evidence.
- Keep development and production environments separate.
