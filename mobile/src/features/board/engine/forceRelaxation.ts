const PADDING = 12;
const SPRING_STRENGTH = 0.35;

export interface BubbleState {
  x: number;
  y: number;
  radius: number;
}

export function repelNeighbors(
  bubbles: BubbleState[],
  draggedIndex: number,
  positions: { x: number; y: number }[]
): { x: number; y: number }[] {
  'worklet';
  const dragged = bubbles[draggedIndex];
  const proximity = dragged.radius * 3;
  const result = positions.map((p) => ({ x: p.x, y: p.y }));

  for (let i = 0; i < bubbles.length; i++) {
    if (i === draggedIndex) continue;

    const neighbor = bubbles[i];
    const dx = neighbor.x - dragged.x;
    const dy = neighbor.y - dragged.y;
    const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;

    // Only consider bubbles within 3-radius proximity
    if (dist > proximity) continue;

    const minDist = dragged.radius + neighbor.radius + PADDING;
    if (dist < minDist) {
      const overlap = minDist - dist;
      const nx = dx / dist;
      const ny = dy / dist;
      result[i].x += nx * overlap * SPRING_STRENGTH;
      result[i].y += ny * overlap * SPRING_STRENGTH;
    }
  }

  return result;
}
