import { type Asset } from '@apestaartje/animation/stage/Asset';
import { type Size } from '@apestaartje/geometry/size/Size';
import { type Vector } from '@apestaartje/geometry/vector/Vector';
import { catppuccin } from '@apestaartje/theme/catppuccin/theme';

export class Obstacle implements Asset {
  private readonly _position: Vector;
  private readonly _size: Size;

  public constructor(position: Vector, size: Size) {
    this._position = position;
    this._size = size;
  }

  public cleanup(): boolean {
    return false;
  }

  public tick(): void {
    // nothing
  }

  public render(context: CanvasRenderingContext2D): void {
    context.beginPath();
    context.fillStyle = catppuccin.crust;
    context.strokeStyle = catppuccin.crust;
    context.rect(
      this._position.x,
      this._position.y,
      this._size.width,
      this._size.height,
    );
    context.fill();
    context.stroke();
  }

  public containes(position: Vector): boolean {
    return (
      position.x >= this._position.x &&
      position.x <= this._position.x + this._size.width &&
      position.y >= this._position.y &&
      position.y <= this._position.y + this._size.height
    );
  }
}
