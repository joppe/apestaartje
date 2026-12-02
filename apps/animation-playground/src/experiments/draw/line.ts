import type { Vector } from '@apestaartje/geometry/vector/Vector';

type LineOptions = {
  start: Vector;
  end: Vector;
  color: string;
  width: number;
};

export function line(context: CanvasRenderingContext2D, options: LineOptions) {
  context.strokeStyle = options.color;
  context.beginPath();
  context.moveTo(options.start.x, options.start.y);
  context.lineTo(options.end.x, options.end.y);
  context.closePath();
  context.stroke();
}
