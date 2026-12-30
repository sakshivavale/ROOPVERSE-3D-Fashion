# ROOPVERSE: Frontend, React and Styling

[← Previous](02-architecture-and-tech-stack.md) | [Index](01-project-overview.md#documentation-index) | [Next →](04-3d-showroom-and-assets.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Web foundations

| Layer | Responsibility | ROOPVERSE use |
|-------|----------------|---------------|
| HTML5 | Structure | Headings, forms, buttons, navigation, content sections (written as JSX in React) |
| CSS3 | Appearance | Colour, spacing, typography, layout, transitions, responsiveness |
| JavaScript | Behaviour | Product selection, cart actions, showroom movement, navigation |

- Use semantic elements to help browsers, assistive technologies and developers.
- Validate input in the browser for convenience and **again on the server** for security.
- Example: a product button triggers a selection handler, then the interface shows that product's details.

## React component architecture

### Shared components

| Component | Purpose |
|-----------|---------|
| `Navbar`, `Footer` | Site navigation and layout |
| `ProductCard` | Product summary |
| `CategoryTabs` | Category switching |
| `LoadingSpinner` | Loading state |
| `ErrorMessage` | Error state |
| `ProtectedRoute` | Guards pages that need sign-in |

### Page components

`Home`, `Login`, `Register`, `Store`, `ProductDetails`, `Cart`, `Wishlist`, `Checkout`, `AdminDashboard`

`ProtectedRoute` is a frontend convenience. The backend must still enforce access (see [Security](07-security-and-auth.md)).

### State ownership
- **Props** pass information into a component; **state** is information that can change (for example, selected product or cart count).
- Give each piece of state a clear owner.
- Avoid duplicating data across components.
- Give API data loading, success and error states.
- Keep the 3D scene components separate from page layout, account and commerce components.

## Vite setup

```bash
npm create vite@latest client -- --template react
cd client
npm install
npm run dev
```

- Vite runs the local development server and prepares optimized production files.
- Configure API base URLs per environment.
- Never put private backend secrets in frontend environment variables.

## Tailwind CSS guidelines

- Apply spacing, layout, typography, colour and responsive utilities directly in JSX.
- Define a shared design system for colours, spacing and component patterns.
- The design plan uses a purple and pink fashion direction; check colour contrast and readability.
- Installation steps differ between major versions. Follow the official guide for the version the team selects.

## Design planning (Figma)

- Plan: homepage, login, registration, showroom entry, product detail, cart, checkout, admin dashboard.
- Design a showroom instruction panel and a path to browse without entering 3D.
- Prototype key journeys before building all screens.
- Review desktop and mobile widths, contrast and text size.
- Keep branding consistent across website, report and presentation.
