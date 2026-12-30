# ROOPVERSE: Testing and Performance

[← Previous](08-ecommerce-and-outfit-preview.md) | [Index](01-project-overview.md#documentation-index) | [Next →](10-deployment-and-roadmap.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

No tests are reported as run. This is the proposed test plan.

## Test levels and tools

| Level | Checks | Tool |
|-------|--------|------|
| Unit | Small functions or components | Vitest |
| Component | Components from a user's point of view | React Testing Library |
| API / integration | Routes and database models together | Postman for API requests |
| End-to-end | Complete browser journeys | Playwright |

## Coverage areas

Registration, login, protected pages, product loading, 3D scene loading, movement, product selection, outfit preview, cart, checkout and admin access. Include invalid input, missing data, unavailable stock and network failures.

## Sample test cases

| Test | Expected result |
|------|-----------------|
| Valid login | User reaches account area |
| Wrong password | Clear error; no login |
| No stock | Cart/order is rejected safely |
| Customer opens admin API | Server returns access denied |

Record steps, expected result, actual result and status.

```markdown
| ID | Steps | Expected | Actual | Status |
|----|-------|----------|--------|--------|
```

- Test authorization, not only visible buttons.
- Record reproducible evidence for important bugs.
- Never claim a test passed unless it was run.

## Browser DevTools

| Panel | Use |
|-------|-----|
| Elements | Page structure and styles |
| Console | JavaScript errors and logs |
| Network | API requests, response times, failed asset downloads |
| Performance | Long tasks, rendering bottlenecks |
| Application | Cookies and browser storage |

## 3D optimization

**Monitor:** model download size, texture memory, frame rate, time to interactive.

**Improve by:**
- Reducing polygon counts
- Compressing textures and large GLB files
- Lazy-loading models
- Limiting lights and shadows
- Reusing materials
- Removing out-of-view objects when appropriate

Measure before and after each change. Test on more than one browser and on a lower-powered device.

## Responsive design

- The walkable showroom is planned desktop-first.
- Test tablet and mobile separately; touch controls may be added.
- All devices need a clear catalogue and product-detail experience.

## Accessibility

- [ ] Keyboard access and clear focus states
- [ ] Readable text and sufficient contrast
- [ ] Descriptive labels
- [ ] Reduced-motion choice
- [ ] Non-3D route with equivalent access to products
- [ ] No essential shopping action available only by walking in 3D
- [ ] Loading indicator and useful message when an asset fails
