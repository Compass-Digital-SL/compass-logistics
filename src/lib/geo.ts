import type { Point } from '../config/routes.ts';

/** Map size. Must match the projection used to draw src/data/world-lines.ts. */
export const MAP = { width: 1200, height: 528 };
const X_PER_DEGREE = MAP.width / 360;
const Y_PER_DEGREE = 4;
const TOP_LATITUDE = 76;

export function project([lon, lat]: Point): Point {
  return [(lon + 180) * X_PER_DEGREE, (TOP_LATITUDE - lat) * Y_PER_DEGREE];
}

/** Points along the shortest path between two places. */
export function greatCircle(a: Point, b: Point, steps = 32): Point[] {
  const rad = Math.PI / 180;
  const toVector = ([lon, lat]: Point) => [
    Math.cos(lat * rad) * Math.cos(lon * rad),
    Math.cos(lat * rad) * Math.sin(lon * rad),
    Math.sin(lat * rad),
  ];
  const [va, vb] = [toVector(a), toVector(b)];
  const angle = Math.acos(Math.min(1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  if (angle === 0) return [a, b];
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const [ka, kb] = [Math.sin((1 - t) * angle) / Math.sin(angle), Math.sin(t * angle) / Math.sin(angle)];
    const [x, y, z] = va.map((v, axis) => v * ka + vb[axis] * kb);
    return [Math.atan2(y, x) / rad, Math.atan2(z, Math.hypot(x, y)) / rad];
  });
}

export function toPath(points: Point[]): string {
  return points
    .map(project)
    .map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join('');
}
