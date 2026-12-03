/**
 * Hex math using AXIAL coordinates (q, r) with POINTY-TOP orientation.
 * Reference: https://www.redblobgames.com/grids/hexagons/
 * Cube coords: x = q, z = r, y = -x - z.
 */

export interface Axial {
  readonly q: number;
  readonly r: number;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

const SQRT3 = Math.sqrt(3);

/** Six neighbor directions, ordered clockwise starting east. */
export const HEX_DIRECTIONS: readonly Axial[] = [
  { q: 1, r: 0 }, // E
  { q: 0, r: 1 }, // SE
  { q: -1, r: 1 }, // SW
  { q: -1, r: 0 }, // W
  { q: 0, r: -1 }, // NW
  { q: 1, r: -1 }, // NE
];

/** Stable string ID for a hex, e.g. "h:0,-1". */
export function hexId(h: Axial): string {
  return `h:${h.q},${h.r}`;
}

export function hexEquals(a: Axial, b: Axial): boolean {
  return a.q === b.q && a.r === b.r;
}

export function hexAdd(a: Axial, b: Axial): Axial {
  return { q: a.q + b.q, r: a.r + b.r };
}

export function hexNeighbors(h: Axial): Axial[] {
  return HEX_DIRECTIONS.map((d) => hexAdd(h, d));
}

export function hexDistance(a: Axial, b: Axial): number {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
}

/** All hexes within `radius` of the origin. radius 2 => 19 hexes (the standard board). */
export function hexesInRadius(radius: number): Axial[] {
  const out: Axial[] = [];
  for (let q = -radius; q <= radius; q++) {
    const rMin = Math.max(-radius, -q - radius);
    const rMax = Math.min(radius, -q + radius);
    for (let r = rMin; r <= rMax; r++) {
      out.push({ q, r });
    }
  }
  return out;
}

/** Center of a hex in pixel space. `size` is the distance from center to a corner. */
export function hexToPixel(h: Axial, size: number): Point {
  return {
    x: size * SQRT3 * (h.q + h.r / 2),
    y: size * 1.5 * h.r,
  };
}

/** Round fractional axial coordinates to the nearest hex (via cube rounding). */
export function hexRound(q: number, r: number): Axial {
  const x = q;
  const z = r;
  const y = -x - z;
  let rx = Math.round(x);
  let ry = Math.round(y);
  let rz = Math.round(z);
  const dx = Math.abs(rx - x);
  const dy = Math.abs(ry - y);
  const dz = Math.abs(rz - z);
  if (dx > dy && dx > dz) {
    rx = -ry - rz;
  } else if (dy > dz) {
    ry = -rx - rz;
  } else {
    rz = -rx - ry;
  }
  // `+ 0` normalizes -0 to 0
  return { q: rx + 0, r: rz + 0 };
}

/** Convert a pixel position to the hex containing it. */
export function pixelToHex(p: Point, size: number): Axial {
  const q = ((SQRT3 / 3) * p.x - (1 / 3) * p.y) / size;
  const r = ((2 / 3) * p.y) / size;
  return hexRound(q, r);
}

/** Six corner points of a hex, clockwise starting at the top corner. */
export function hexCorners(h: Axial, size: number): Point[] {
  const c = hexToPixel(h, size);
  const corners: Point[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 90);
    corners.push({ x: c.x + size * Math.cos(angle), y: c.y + size * Math.sin(angle) });
  }
  return corners;
}
