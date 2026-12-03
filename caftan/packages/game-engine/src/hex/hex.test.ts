import { describe, expect, it } from "vitest";
import {
  hexCorners,
  hexDistance,
  hexId,
  hexNeighbors,
  hexRound,
  hexToPixel,
  hexesInRadius,
  pixelToHex,
} from "./hex";

describe("hex math", () => {
  it("builds the standard 19-hex board with radius 2", () => {
    const hexes = hexesInRadius(2);
    expect(hexes).toHaveLength(19);
    expect(new Set(hexes.map(hexId)).size).toBe(19);
    expect(hexes.every((h) => hexDistance({ q: 0, r: 0 }, h) <= 2)).toBe(true);
  });

  it("returns 6 distinct neighbors, each at distance 1", () => {
    const origin = { q: 0, r: 0 };
    const n = hexNeighbors(origin);
    expect(n).toHaveLength(6);
    expect(new Set(n.map(hexId)).size).toBe(6);
    expect(n.every((h) => hexDistance(origin, h) === 1)).toBe(true);
  });

  it("computes distance", () => {
    expect(hexDistance({ q: 0, r: 0 }, { q: 2, r: -1 })).toBe(2);
    expect(hexDistance({ q: -2, r: 2 }, { q: 2, r: -2 })).toBe(4);
    expect(hexDistance({ q: 1, r: 1 }, { q: 1, r: 1 })).toBe(0);
  });

  it("round-trips hex -> pixel -> hex for every board hex", () => {
    for (const h of hexesInRadius(2)) {
      expect(pixelToHex(hexToPixel(h, 40), 40)).toEqual(h);
    }
  });

  it("rounds fractional coordinates to the nearest hex", () => {
    expect(hexRound(0.1, 0.1)).toEqual({ q: 0, r: 0 });
    expect(hexRound(0.9, -0.1)).toEqual({ q: 1, r: 0 });
  });

  it("produces 6 corners all at `size` from the center", () => {
    const h = { q: 1, r: -1 };
    const size = 30;
    const c = hexToPixel(h, size);
    const corners = hexCorners(h, size);
    expect(corners).toHaveLength(6);
    for (const p of corners) {
      expect(Math.hypot(p.x - c.x, p.y - c.y)).toBeCloseTo(size, 6);
    }
  });

  it("makes adjacent hex centers exactly sqrt(3)*size apart", () => {
    const size = 50;
    const a = hexToPixel({ q: 0, r: 0 }, size);
    for (const n of hexNeighbors({ q: 0, r: 0 })) {
      const b = hexToPixel(n, size);
      expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeCloseTo(Math.sqrt(3) * size, 6);
    }
  });
});
