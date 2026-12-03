# Catan Online (working name)

Browser multiplayer base-game board game. Monorepo: `apps/web`, `apps/server`, `packages/game-engine`, `packages/shared`.
Use original branding and art only. Do not ship CATAN trademarks or artwork.

## Run (Node 20+; .nvmrc says 22)
```bash
npm install
npm test            # Vitest: game-engine hex math
npm run typecheck
npm run dev         # http://localhost:5173
```

## Status
Week 1 foundation. See docs/architecture.md.
