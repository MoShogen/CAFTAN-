# Architecture (Week 1)

- `packages/game-engine`: pure TypeScript rules and geometry. Must never import React, PixiJS, Socket.IO or a DB client.
- `packages/shared`: types, Zod schemas, socket event names (from Week 9).
- `apps/web`: React 19 UI + PixiJS 8 board (`src/rendering/`). Pixi lives in one component, `BoardCanvas`.
- `apps/server`: Fastify + Socket.IO (Week 9). Placeholder only.
- Hex model: axial (q, r), pointy-top. Stable hex ID format `h:q,r`. Edge and vertex IDs arrive in Week 2.
- Workspace packages are consumed as TypeScript source (no build step yet).
- Rules note: the base game has 4 forests, 3 hills, 4 fields, 4 pastures, 3 mountains, 1 desert (19 tiles). The spec's "9 forests" is a typo.
