# ROOPVERSE: 3D Showroom and Assets

[← Previous](03-frontend-react-and-styling.md) | [Index](01-project-overview.md#documentation-index) | [Next →](05-backend-and-rest-api.md)

> **Status:** Proposed technical design, v1.0 (30 December 2026). Implementation is not claimed.

## Three.js fundamentals

| Concept | Meaning |
|---------|---------|
| Scene | Container for objects |
| Camera | Viewpoint |
| Renderer | Draws the scene to a canvas (for example via WebGL) |
| Geometry | Shape |
| Material | Surface appearance |
| Mesh | Geometry plus material: a visible object |
| Light | Makes the scene readable and realistic |

The showroom would include floor, walls, racks, mannequins, mirrors and product displays. Design around user tasks; important products must stay easy to find and select.

## R3F and Drei

R3F describes a Three.js scene as React components. Drei supplies model loaders, environment lighting, HTML overlays, text and controls.

| Proposed component | Role |
|--------------------|------|
| `StoreFloor`, `StoreWalls` | Room shell |
| `ClothingRack`, `Mannequin` | Store objects |
| `ProductDisplay` | Receives a product ID and calls a selection handler on click |
| `CameraController` | First-person movement |

Selection in the scene updates the normal React product panel.

> `OrbitControls` rotates a view but does not provide first-person walking. Use custom first-person controls for walking.

## Blender asset pipeline

```text
Requirement -> Model -> Materials/textures -> Check scale and pivot
-> Remove unnecessary geometry -> Test in browser scene -> Export (GLB/glTF)
```

- Use sensible polygon counts, texture sizes and material counts.
- Use consistent units, scale, coordinate system and file names.
- Record each asset's source and licence. Publish third-party models only if the licence allows it.

## GLB and glTF

- **glTF:** format for efficient transmission and loading of 3D scenes and models.
- **GLB:** its binary form, which can package model data and resources in one file.

Example asset names (the final list depends on the model library):

```text
store.glb            clothing-rack.glb    female-avatar.glb
male-avatar.glb      kids-avatar.glb      dress.glb
```

- Store a model URL or asset ID in the product record, not the binary file.
- Test orientation, scale, materials, textures and animation.
- Compress large files when suitable and load only what the current scene needs.
- A missing or broken model must not block product details.

## WebGL vs WebGPU

| | WebGL | WebGPU |
|---|-------|--------|
| Status in plan | Primary path for first release | Later evaluation item |
| Note | Commonly used by Three.js; broad support | Newer API; support varies by browser and device |

Performance also depends on model complexity, texture memory, lighting, draw calls, drivers and resolution. Test on lower-powered devices and keep a non-3D catalogue route.

## First-person navigation

| Input | Action |
|-------|--------|
| `W` | Forward |
| `S` | Backward |
| `A` | Left |
| `D` | Right |
| Mouse | Look around (after click to enter pointer lock) |
| `Esc` | Release pointer; leave or pause |

- Show instructions before enabling pointer lock.
- Use a comfortable movement speed.
- Provide a visible exit, a reset-position option and signs for Women, Men and Kids sections.
- Keep standard category/product browsing on mobile; touch controls may be added.

## Collision detection

| Approach | When |
|----------|------|
| Movement boundaries, bounding boxes or raycasting | First version |
| Rapier via `@react-three/rapier` (rigid bodies and collisions) | If testing shows frequent pass-through or hard-to-maintain movement |

Rapier adds a dependency and setup work. Test wall edges, rack corners, doorways and store boundaries.
