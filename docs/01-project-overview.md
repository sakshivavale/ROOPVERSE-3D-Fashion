# ROOPVERSE: Project Overview

[Next →](02-architecture-and-tech-stack.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Documentation index

| # | File | Covers |
|---|------|--------|
| 01 | [Project Overview](01-project-overview.md) | Summary, scope, users, requirements |
| 02 | [Architecture and Tech Stack](02-architecture-and-tech-stack.md) | Data flow, tools, hosting |
| 03 | [Frontend, React and Styling](03-frontend-react-and-styling.md) | Components, Vite, Tailwind |
| 04 | [3D Showroom and Assets](04-3d-showroom-and-assets.md) | Three.js, assets, controls, collision |
| 05 | [Backend and REST API](05-backend-and-rest-api.md) | Express, routes, Postman |
| 06 | [Database and Data Models](06-database-and-data-models.md) | MongoDB collections |
| 07 | [Security and Authentication](07-security-and-auth.md) | Auth, authorization, secrets |
| 08 | [E-commerce and Outfit Preview](08-ecommerce-and-outfit-preview.md) | Preview, cart, orders, payment, admin |
| 09 | [Testing and Performance](09-testing-and-performance.md) | Tests, optimization, accessibility |
| 10 | [Deployment and Roadmap](10-deployment-and-roadmap.md) | Hosting, release checklist, phases |
| 11 | [Risks and References](11-risks-and-references.md) | Risks, limitations, links |

## Executive summary

**Tagline:** Step Into Fashion. Explore Your Style.
**Category:** 3D e-commerce web application
**Primary platform:** Web browser

ROOPVERSE is a proposed 3D virtual fashion shopping website. Customers would be able to enter a virtual showroom, move through fashion sections, inspect products and view selected outfits on prepared 3D models, alongside familiar shopping functions: accounts, product details, cart, wishlist and checkout.

- **Primary value:** make fashion discovery more engaging.
- **Primary risk:** 3D performance and asset quality.
- **Delivery approach:** build a working minimum version, test it, then add advanced features.

The 3D showroom is an additional way to browse. It should not replace the normal product-list view.

**Main areas:** homepage, authentication, showroom, product details, model preview, cart, wishlist, checkout and admin dashboard.

## Problem statement

- Product grids and lists can make online browsing feel repetitive.
- Flat photographs give limited control over viewing angle and do not feel like entering a store.
- Customers may find it hard to imagine how an outfit looks when worn.

| Problem | Proposed response | Boundary |
|---------|-------------------|----------|
| Flat browsing and limited product interaction | Walkable showroom, 3D product display, familiar e-commerce tools | A prepared preview is not accurate body scanning or virtual fitting |

A sample avatar cannot guarantee fit on a real person, and a 3D model may not reproduce fabric behaviour perfectly. Measurements, size charts, photographs and clear descriptions remain important.

## Motivation

Explore how interactive 3D graphics can support e-commerce while keeping normal shopping functions easy to use. The project also integrates frontend development, 3D modelling, APIs, databases and web security.

## Objectives

**Main objective:** build a responsive fashion-shopping website with an immersive 3D showroom, where users can browse Women, Men and Kids collections, view product information, select size and colour, add to cart and order through the supported checkout flow.

**Technical objectives:**
- Reusable React components
- Maintainable API
- Structured database collections
- Protected user and admin actions
- Optimized 3D assets
- Repeatable testing
- Clear control instructions and a non-3D browsing route

**Success measure:** users can complete the core browsing-to-order journey reliably.

## Scope

| Initial scope | Out of initial scope |
|---------------|----------------------|
| Prepared 3D showroom | Automatic body measurement |
| Prepared outfit previews | AI size prediction |
| Basic shopping functions | Real-time cloth simulation |

Advanced body-aware try-on, complex physics and large-scale personalization are future work unless time, assets and testing capacity allow.

## Expected deliverables

Source code, database models, API routes, 3D assets, design screens, test records, deployment configuration and the technical document. Delivery dates and team responsibilities are **to be added** once the schedule is approved.

## Users and roles

| Role | What they can do |
|------|------------------|
| Visitor | Browse public pages without signing in, subject to the final access policy. Sees a useful message when trying a protected feature. |
| Customer | Register, sign in, browse, enter the showroom, preview, choose size and colour, manage cart and wishlist, order. |
| Admin | Add, edit or remove products, update prices and stock, review orders and manage their status. |

Saving a wishlist or viewing order history normally requires an account. Admin operations require **server-side** role checks; hiding a button is not enough. The system validates requests, checks permissions and records changes.

## Functional requirements

| Area | Requirements |
|------|--------------|
| Authentication | Registration, login, logout, protected account pages |
| Products | Category browsing, detail display, images, optional 3D model references; search or filtering if included |
| Showroom | Load the store scene, display sections, allow movement through supported controls |
| Product interaction | Select a display and open the matching product information |
| Model preview | Load a prepared avatar/outfit combination with product details |
| Commerce | Cart creation, quantity updates, item removal, totals, checkout, order history |
| Admin | Product and stock management, order-status updates |

- Give every requirement an owner, priority and test case with a clear pass/fail result.
- Verify prices, totals, stock and roles on the backend.

## Non-functional requirements

| Quality | Expectation |
|---------|-------------|
| Performance | Progressive loading, no unnecessary objects, fallback catalogue if 3D is unavailable or slow |
| Usability | Understandable controls, readable text, clear buttons, loading states, helpful errors |
| Accessibility | Keyboard-accessible controls, alternatives to mouse-only actions, reduced motion where practical |
| Security | Password hashing, input validation, access control, safe token/cookie handling, secret management, server-side payment verification |
| Reliability | Failed API requests do not silently corrupt cart or order data |
| Maintainability | Understandable, documented modules |
| Compatibility | Test desktop first, then tablet and mobile |
