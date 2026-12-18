import { type Asset } from '@apestaartje/animation/stage/Asset';
import { distance } from '@apestaartje/geometry/vector/distance';
import { type Vector } from '@apestaartje/geometry/vector/Vector';
import { catppuccin } from '@apestaartje/theme/catppuccin/theme';

import { circle } from '../draw/circle';

export class Target implements Asset {
  private _position: Vector;
  private readonly _radius: number;

  public set position(newPosition) {
    this._position = newPosition;
  }

  public get position(): Vector {
    return this._position;
  }

  public constructor(position: Vector, radius: number) {
    this._position = position;
    this._radius = radius;
  }

  public tick(): void {
    // nothing to do
  }

  public cleanup(): boolean {
    //  return this._population.isFinished;
    return false;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    circle(ctx, {
      radius: this._radius,
      color: catppuccin.teal,
      position: this._position,
    });
  }

  public containes(position: Vector): boolean {
    return (
      position.x >= this._position.x &&
      position.x <= this._position.x + this._radius &&
      position.y >= this._position.y &&
      position.y <= this._position.y + this._radius
    );
  }

  public isPointInside(point: Vector): boolean {
    const delta = distance(point, this._position);

    return delta <= this._radius;
  }
}
