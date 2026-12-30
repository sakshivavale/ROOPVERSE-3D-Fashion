# ROOPVERSE: Database and Data Models

[← Previous](05-backend-and-rest-api.md) | [Index](01-project-overview.md#documentation-index) | [Next →](07-security-and-auth.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Overview

- **MongoDB:** NoSQL document database; flexible documents suit catalogue data with varying sizes, colours and media.
- **Mongoose:** defines schemas, models, validation rules and relationships.

Flexible does not mean unplanned: define required fields, data types, indexes and validation.

## Proposed collections

| Collection | Contents |
|------------|----------|
| `users` | Account information and role |
| `products` | Catalogue information, image and 3D asset references |
| `categories` | Groups such as Women, Men, Kids and Accessories |
| `carts` | Items (product, size, colour, quantity) for a user or temporary session |
| `wishlists` | Product references for a user |
| `orders` | Customer, delivery, item, price, payment and status information |

**Open decision:** whether guest carts (temporary sessions) are supported.

## Relationships

```text
users      -> carts, wishlists, orders
products   -> category, image and model references
carts      -> products
wishlists  -> products
orders     -> purchase-time copy of item details
```

## Illustrative product shape

```json
{
  "name": "Classic Rose Dress",
  "category": "Women",
  "price": 2499,
  "sizes": ["S", "M", "L"],
  "colors": ["Rose", "Black"],
  "modelUrl": "/models/rose-dress.glb"
}
```

This is illustrative, not a final schema. The planned Product model also covers description, stock and media references. Optional additions: brand, tags, discount information, active/inactive status.

- Store price as a suitable numeric value with a clear currency convention.

## Indexing

Add indexes for common searches: category, product status and user-owned orders. Avoid duplicate data without a clear reason.

## Ownership checks

- Enforce on the backend.
- A user must not read another user's order by changing an ID in the URL.

## Order snapshots

Orders preserve item descriptions, variants, quantities and prices **as they were at purchase time**, so later catalogue edits do not rewrite history.
