# ROOPVERSE: E-commerce and Outfit Preview

[← Previous](07-security-and-auth.md) | [Index](01-project-overview.md#documentation-index) | [Next →](09-testing-and-performance.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Prepared avatars and outfits

The first release uses **pre-made model-and-outfit combinations**. Clothing does not automatically adapt to a customer's body.

- Assets may include female, male and kids avatars, clothing meshes and simple poses.
- Confirm skeleton, scale and clothing placement are compatible; separate clothing must align without visible intersection.
- **Mixamo** (optional) can help with rigging and animation. Static poses may be enough early on.
- Check the licence for every asset and animation.

## Preview workflow

```text
Select product -> Load preview reference -> Display model -> Show details
-> Select variant -> Add to cart
```

- Show clear loading and failure states.
- If the model fails, still show photos and details.
- Allow rotation or inspection if supported, return to catalogue, and selection of another outfit.
- The cart request sends product ID, variant and quantity; the server confirms the variant and stock.
- Do not imply that a sample avatar guarantees real-world fit.

## Catalogue and inventory

**Product fields:** stable ID, name, description, category, price, images, sizes, colours, stock quantity, optional 3D model reference.

- Clear category navigation; search, filters and sorting as time permits.
- Show important purchase information, size charts and care details.
- Show only valid sizes and colours.
- Verify, reserve or reduce stock on the server when an order is placed.
- Handle concurrent orders to prevent overselling.
- **To define:** how cancelled or failed orders restore stock.

## Cart, wishlist and orders

| Feature | Meaning | Notes |
|---------|---------|-------|
| Cart | Items not yet ordered | Product, size, colour, quantity; unit price, line total, subtotal calculated by server |
| Wishlist | Saved favourites | Show unavailable items with a message; do not silently delete |
| Order | Recorded purchase request | Preserves purchase-time details |

### Order status values

```text
pending -> confirmed -> processing -> shipped -> delivered
cancelled
```

The values and allowed transitions depend on the final business workflow.

## Checkout and payment (optional Razorpay)

Checkout collects contact and delivery address, shows an order summary, and the backend validates address, variants, quantities, prices and stock.

If Razorpay is adopted:

1. Backend creates the payment order.
2. Frontend opens the provider's payment experience.
3. Backend verifies the payment information or **webhook signature**.
4. Only then is the order marked paid.

- Use HTTPS and follow provider documentation.
- Store provider references and payment status safely.
- Never store raw card details.
- Handle cancelled and failed payments.
- Prevent duplicate orders on retry.

## Admin dashboard

- Product create, edit and removal
- Category and variant management
- Stock updates
- Order viewing and status changes
- Optional simple counts (total products, pending orders)

**Rules:** validate fields and show clear errors; check image and 3D references before publishing; confirm destructive actions or archive products referenced by past orders; enforce roles on the backend; keep an audit trail if scope allows.
