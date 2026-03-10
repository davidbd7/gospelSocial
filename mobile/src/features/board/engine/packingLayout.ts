const PADDING = 12;
const ITERATIONS = 80;
const CENTER_FORCE = 0.015;

interface Position {
  x: number;
  y: number;
}

function hexSpiralPositions(count: number, canvasWidth: number): Position[] {
  const positions: Position[] = [];
  const cx = canvasWidth / 2;
  const cy = canvasWidth / 2;

  if (count === 0) return positions;

  positions.push({ x: cx, y: cy });
  if (count === 1) return positions;

  // Hex spiral: ring r has 6*r positions
  let ring = 1;
  const directions = [
    [1, 0],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [0, -1],
    [1, -1],
  ];

  let q = 0;
  let r = 0;

  while (positions.length < count) {
    // Move to the start of ring
    r -= ring;
    for (let side = 0; side < 6; side++) {
      for (let step = 0; step < ring; step++) {
        if (positions.length >= count) break;
        q += directions[side][0];
        r += directions[side][1];
        const px = cx + 90 * (q + r * 0.5);
        const py = cy + 90 * (r * (Math.sqrt(3) / 2));
        positions.push({ x: px, y: py });
      }
      if (positions.length >= count) break;
    }
    ring++;
  }

  return positions;
}

export function packBubbles(
  radii: number[],
  canvasWidth: number
): Array<{ x: number; y: number }> {
  const count = radii.length;
  if (count === 0) return [];

  const cx = canvasWidth / 2;

  // Seed initial positions using hex spiral
  const positions: Position[] = hexSpiralPositions(count, canvasWidth);

  // Compute vertical center from initial layout
  let totalR = 0;
  for (let i = 0; i < count; i++) totalR += radii[i];
  const avgRadius = totalR / count;
  const cy = cx + avgRadius; // Approximate vertical center below horizontal center

  // Iterative force relaxation
  for (let iter = 0; iter < ITERATIONS; iter++) {
    // Overlap resolution pass
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = positions[j].x - positions[i].x;
        const dy = positions[j].y - positions[i].y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        const minDist = radii[i] + radii[j] + PADDING;

        if (dist < minDist) {
          const overlap = (minDist - dist) / 2;
          const nx = dx / dist;
          const ny = dy / dist;
          positions[i].x -= nx * overlap;
          positions[i].y -= ny * overlap;
          positions[j].x += nx * overlap;
          positions[j].y += ny * overlap;
        }
      }
    }

    // Centering force
    for (let i = 0; i < count; i++) {
      positions[i].x += (cx - positions[i].x) * CENTER_FORCE;
      positions[i].y += (cy - positions[i].y) * CENTER_FORCE;
    }
  }

  // Clamp to canvas bounds with padding
  for (let i = 0; i < count; i++) {
    const r = radii[i];
    positions[i].x = Math.max(r + PADDING, Math.min(canvasWidth - r - PADDING, positions[i].x));
    positions[i].y = Math.max(r + PADDING, positions[i].y);
  }

  return positions;
}
