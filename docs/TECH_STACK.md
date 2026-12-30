# Virtual Vogue — Technology Plan

## Recommended stack

### Frontend
- React + Vite
- Tailwind CSS
- Three.js
- React Three Fiber
- Drei helpers for common 3D scene features

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- JWT-based login sessions
- bcrypt for password hashing

## Main data models

### User
- name
- email
- passwordHash
- createdAt

### Product
- name
- description
- price
- image
- 3D model file (optional)
- sizes
- colours
- category

### Cart
- userId
- productId
- size
- colour
- quantity

## Suggested API routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get one product |
| GET | `/api/cart` | Get the signed-in user's cart |
| POST | `/api/cart` | Add an item |
| DELETE | `/api/cart/:itemId` | Remove an item |

## 3D scene plan

1. Create a showroom floor, walls, ceiling, and lights.
2. Add clothing racks and display stands.
3. Place product models or image panels in the showroom.
4. Add camera controls for looking around.
5. Connect left/right navigation to the selected product.
6. Open a product preview when a dress is selected.

## Virtual try-on: realistic expectations

A 3D model wearing a selected garment is a good first milestone. Making clothing fit a moving avatar realistically is a more advanced feature and may need rigged 3D models, compatible clothing models, and cloth simulation. Build the simple preview first, then improve it.
