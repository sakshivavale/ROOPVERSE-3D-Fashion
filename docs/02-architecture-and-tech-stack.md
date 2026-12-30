# ROOPVERSE: Architecture and Tech Stack

[← Previous](01-project-overview.md) | [Index](01-project-overview.md#documentation-index) | [Next →](03-frontend-react-and-styling.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## High-level data flow

```text
Customer (browser)
      |
      v
React application  --- includes ---  3D showroom scene (R3F / Three.js)
      |
      |  HTTPS API request
      v
Express API  --- validation, authentication, authorization, business logic
      |                              \
      |  Mongoose                     <--> Payment provider (only if enabled)
      v
MongoDB
```

1. The browser loads the React application. Normal pages show forms, navigation, product information and shopping controls.
2. The showroom renders in a dedicated scene area. React manages application state; the 3D layer draws the environment and responds to input.
3. The frontend sends HTTP requests to the Express API.
4. The API validates the request, checks authentication and permissions, applies business rules and reads or writes MongoDB through Mongoose.
5. The API returns a structured response that React uses to update the screen.

**Payment rule:** the backend creates the payment order and verifies the provider's confirmation before marking an order paid. A browser success message is never proof of payment.

## Planned core stack

| Layer | Technology | Role |
|-------|------------|------|
| Structure, style, behaviour | HTML5, CSS3, JavaScript | Web foundations |
| UI | React | Component-based interface |
| Build | Vite | Development server and production build |
| Styling | Tailwind CSS | Consistent, responsive styling |
| 3D | Three.js | 3D graphics library |
| 3D in React | React Three Fiber (R3F) | React renderer for Three.js |
| 3D helpers | Drei | Loaders, lighting, overlays, controls |
| 3D authoring | Blender | Create and prepare assets |
| Asset format | GLB / glTF | Browser-ready 3D models |
| Server | Node.js, Express.js | REST-style API |
| Data | MongoDB, Mongoose | Document storage, schemas and models |

## Development tools

| Tool | Use |
|------|-----|
| VS Code | Code editor. Optional extensions: Prettier, ESLint, Tailwind CSS IntelliSense, GitLens |
| Git / GitHub | Version control, hosted repository, issues, pull requests |
| Figma | Wireframes, screens, clickable prototypes |
| Canva | Presentation graphics and promotional material (not a substitute for UI design or 3D modelling) |
| Postman | API testing |

### Repository practices
- Use feature branches, small commits and meaningful messages.
- Keep a README with setup instructions and a `.gitignore`.
- Never commit `.env` files or credentials, or generated files that should not be versioned.
- Back up important assets and document where large binary files are stored.

## Proposed hosting

| Component | Proposed option |
|-----------|-----------------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

These are proposals, not confirmed accounts or commitments.

## Optional and conditional tools

Adopt each only when the related feature is ready.

| Tool | Condition |
|------|-----------|
| Razorpay | Checkout is ready for payments |
| Cloudinary | Evaluated for product images and promotional media |
| Mixamo | Character rigging or animation is needed |
| Rapier | Simple collision handling proves insufficient |

A technology being listed does not mean it has been installed or integrated. Package versions, hosting plans and payment settings are to be confirmed during implementation.
