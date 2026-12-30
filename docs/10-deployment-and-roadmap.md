# ROOPVERSE: Deployment and Roadmap

[← Previous](09-testing-and-performance.md) | [Index](01-project-overview.md#documentation-index) | [Next →](11-risks-and-references.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Proposed hosting

| Part | Option | Status |
|------|--------|--------|
| Frontend | Vercel | Proposed |
| Backend | Render | Proposed |
| Database | MongoDB Atlas | Proposed |
| Images and media | Cloudinary | Optional |

Large 3D models may need object storage and CDN delivery suited to binary assets. Confirm file-size limits, bandwidth, caching, access permissions and cost.

## Pre-release checklist

- [ ] Production environment variables configured
- [ ] Development and production settings separated
- [ ] Database access rules set
- [ ] Allowed frontend origins set
- [ ] HTTPS enabled
- [ ] Build commands configured
- [ ] Only required backend routes exposed
- [ ] Public errors hide stack traces and secrets
- [ ] Core tests run and results recorded
- [ ] Tested beyond the developer's computer, including a lower-powered device
- [ ] Fallback product list works
- [ ] Payment verification and security testing done before any production payments
- [ ] Known issues recorded
- [ ] Current provider costs, limits and documentation checked

## Development roadmap

| Phase | Name | Work |
|-------|------|------|
| 1 | Foundation | Repository, Node.js and tools, React/Vite app, Tailwind, homepage, navigation |
| 2 | Authentication | Registration, login, Express and MongoDB, password hashing, private routes |
| 3 | 3D showroom | Room, walls, flooring, racks, lighting, mannequins, GLB loading |
| 4 | Movement | First-person camera, WASD, mouse look, boundaries, exit control |
| 5 | Fashion collections | Women, Men, Kids sections; link displays to product data |
| 6 | Model preview | Sample avatars and outfits; product details |
| 7 | E-commerce | Cart, wishlist, checkout, order history |
| 8 | Admin | Product, inventory and order management |
| 9 | Quality and release | Tests, 3D optimization, hosting configuration, deployment |

- Build a working small version before advanced features.
- A phase is complete only when its main feature works in a demo, with a test review.
- Track risks, blockers and decisions in the repository.
- Dates and responsibilities are not yet assigned.
