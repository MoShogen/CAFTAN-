import { Container, Graphics } from "pixi.js";
import { hexCorners, hexId, hexesInRadius, type Axial } from "@catan/game-engine";

const HEX_SIZE = 48;
const BOARD_RADIUS = 2; // 19 hexes
const COLORS = { base: 0xc9b37e, hover: 0xe3d199, selected: 0xf2a65a, line: 0x3b2a1a } as const;

export interface HexBoardView {
  container: Container;
  destroy(): void;
}

/** Draws a plain (untextured) interactive hex grid. Terrain/tokens arrive in Week 3. */
export function createHexBoard(onSelect: (hex: Axial | null) => void): HexBoardView {
  const container = new Container();
  const tiles = new Map<string, { hex: Axial; g: Graphics }>();
  let selectedId: string | null = null;
  let hoverId: string | null = null;

  const paint = (id: string) => {
    const t = tiles.get(id);
    if (!t) return;
    const fill = id === selectedId ? COLORS.selected : id === hoverId ? COLORS.hover : COLORS.base;
    const pts = hexCorners(t.hex, HEX_SIZE - 2).flatMap((p) => [p.x, p.y]);
    t.g.clear();
    t.g.poly(pts).fill(fill).stroke({ width: 2, color: COLORS.line });
  };

  for (const hex of hexesInRadius(BOARD_RADIUS)) {
    const id = hexId(hex);
    const g = new Graphics();
    g.eventMode = "static";
    g.cursor = "pointer";
    tiles.set(id, { hex, g });
    paint(id);

    g.on("pointerover", () => {
      hoverId = id;
      paint(id);
    });
    g.on("pointerout", () => {
      if (hoverId === id) hoverId = null;
      paint(id);
    });
    g.on("pointertap", () => {
      const previous = selectedId;
      selectedId = previous === id ? null : id;
      if (previous) paint(previous);
      paint(id);
      onSelect(selectedId ? hex : null);
    });
    container.addChild(g);
  }

  // The origin hex sits at (0,0), so the container's origin is the board center.
  return {
    container,
    destroy() {
      container.destroy({ children: true });
      tiles.clear();
    },
  };
}
