import type { Vector } from '@apestaartje/geometry/vector/Vector';

type TextOptions = {
  position: Vector;
  color: string;
  size: number;
  font: string;
  text: string;
};

export function text(context: CanvasRenderingContext2D, options: TextOptions) {
  context.strokeStyle = options.color;
  context.font = `${options.size}px ${options.font}`;

  context.fillText(options.text, options.position.x, options.position.y);
}
