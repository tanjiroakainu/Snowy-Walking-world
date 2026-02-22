# Snowy World — Walk around

**Raminder Jangao** — Fullstack Developer · 2026 Comms · [Portfolio](https://dev-ram-portfolio.vercel.app/) · [Raminder Services](https://raminder-services.vercel.app/about)

TypeScript + React + Three.js (React Three Fiber): a **snowy** world with flowers, improved houses (with snow on roofs), bees, and animals. **Falling snow**, winter sky, and snow-covered ground. Walk with **WASD** (or arrow keys) and use **on-screen buttons** on phone. Drag to look around. **Responsive** layout with safe-area insets, flexible typography and touch targets, and scrollable Comms panel on small screens.

## Run

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**.

## Controls

- **WASD or Arrow keys** — Walk forward / back / left / right (desktop).
- **On-screen buttons** — Same walk directions on touch devices (phone).
- **Drag** — Look around (orbit camera).

## What you see

- **Snowy theme**: snow-covered ground with subtle rolling relief, falling snow (5000 particles), winter sky and fog.
- **Enhanced houses**: foundation, porch/steps, window frames and shutters, door, chimney and snow caps, flower boxes, lantern by door, small fence segments; five houses with varied features.
- **Snowy pine trees**: 15 scattered trees with snow on top.
- **Scenery**: snowmen (3), frozen pond, rocks, old well, lampposts (3), snowy bushes (7).
- **People walking together**: several groups of 2–3 villagers walking along paths. Each person has a detailed low-poly look: head with eyes and nose, optional winter cap and scarf, coat with collar and belt, mittens, pants, and boots.
- **Larger flowers** (round, tulip, daisy, bell), **bees** (clear stripes and wings), **animals** (butterflies with wing flap, birds with tail, rabbits with cone ears).
- First-person-style movement: you move in the direction you’re looking.

- **Developer / Comms 2026** — Top-right button opens a centered modal (blurred dimmed backdrop, click outside to close; gradient header, section headings, link hover states, tech/services card, custom scrollbar): “Kindly PM for comms”, full tech stack (Windows/macOS, Docker, Python, PHP, Vue, React, Angular, React Native, Flutter, C#, Java/Kotlin/Swift, etc.), PM links (Facebook), portfolios, and project demos (Raminder Jangao).

- **Responsive** — Viewport-fit and `100dvh` on mobile, safe-area insets for notches; Comms panel has custom scrollbar, smooth scroll, and stable gutter; walk buttons and text scale with `vmin`/`clamp()`.

## Stack

- **Vite** — build & dev server  
- **React 18** + **TypeScript**  
- **Three.js** via **@react-three/fiber** and **@react-three/drei**

## Structure

- `src/App.tsx` — Canvas, walk key ref, keyboard + on-screen walk buttons, Developer/Comms 2026 panel (Raminder Jangao), responsive layout
- `src/index.css` — Global styles, safe-area insets, app-root height (100dvh)
- `src/scene/GrassWorldScene.tsx` — Scene, snow ground, snow fall, flowers, houses, bees, animals, OrbitControls, WASD movement
- `src/world/SnowGround.tsx` — Snow-covered ground plane
- `src/world/SnowFall.tsx` — Falling snow particles
- `src/world/SnowyTrees.tsx` — Snowy pine trees
- `src/world/Scenery.tsx` — Snowmen, frozen pond, rocks, well, lampposts, bushes
- `src/world/People.tsx` — Groups of people walking together along paths
- `src/world/Flowers.tsx` — Flower instances (round, tulip, daisy, bell)
- `src/world/Houses.tsx` — House instances
- `src/world/Bees.tsx` — Animated bees
- `src/world/Animals.tsx` — Butterflies, birds, rabbits
