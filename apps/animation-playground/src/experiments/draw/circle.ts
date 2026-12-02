import type { Vector } from '@apestaartje/geometry/vector/Vector';

import type { Border } from './Border';

type CircleOptions = {
  radius: number;
  color: string;
  position: Vector;
  border?: Border;
};

export function circle(
  context: CanvasRenderingContext2D,
  options: CircleOptions,
) {
  context.beginPath();
  context.arc(
    options.position.x,
    options.position.y,
    options.radius,
    0,
    Math.PI * 2,
  );
  context.fillStyle = options.color;
  context.fill();

  if (options.border) {
    context.lineWidth = options.border.width;
    context.strokeStyle = options.border.color;
    context.stroke();
  }

  context.closePath();
}
