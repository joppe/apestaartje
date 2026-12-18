import { add } from '@apestaartje/geometry/vector/add';
import { angle } from '@apestaartje/geometry/vector/angle';
import { distance } from '@apestaartje/geometry/vector/distance';
import { scale } from '@apestaartje/geometry/vector/scale';
import { type Vector } from '@apestaartje/geometry/vector/Vector';
import { catppuccin } from '@apestaartje/theme/catppuccin/theme';

import { type DNA } from './DNA';
import { type Obstacle } from './Obstacle';
import { type Target } from './Target';

export class Rocket {
  private _position: Vector;
  private _velocity: Vector = { x: 0, y: 0 };
  private _acceleration: Vector = { x: 0, y: 0 };
  private _fitness = 0;
  private readonly _dna: DNA;
  private _geneCounter = 0;
  private _hitObstacle = false;
  private _recordDistance = Infinity;
  private _hitTarget = false;
  private _finishCounter = 0;

  public get hitTarget(): boolean {
    return this._hitTarget;
  }

  public get position(): Vector {
    return this._position;
  }

  public get velocity(): Vector {
    return this._velocity;
  }

  public get fitness(): number {
    return this._fitness;
  }

  public get dna(): DNA {
    return this._dna;
  }

  public constructor(position: Vector, dna: DNA) {
    this._position = position;
    this._dna = dna;
  }

  public checkObstacles(obstacles: Obstacle[]): void {
    this._hitObstacle = obstacles.some((obstacle) =>
      obstacle.containes(this._position),
    );
  }

  public calculateFitness(): number {
    this._fitness = 1 / (this._finishCounter * this._recordDistance);
    this._fitness = Math.pow(this._fitness, 4);

    if (this._hitObstacle) {
      this._fitness *= 0.1;
    }

    if (this._hitTarget) {
      this._fitness *= 1;
    }

    return this._fitness;
  }

  public normalizeFitness(total: number): void {
    this._fitness /= total;
  }

  public applyForce(force: Vector): void {
    this._acceleration = add(this._acceleration, force);
  }

  public checkTarget(target: Target): void {
    const d = distance(this._position, target.position);

    if (d < this._recordDistance) {
      this._recordDistance = d;
    }

    if (target.containes(this._position)) {
      console.log('HIT');
      this._hitTarget = true;
    }

    if (!this._hitTarget) {
      this._finishCounter += 1;
    }
  }

  public run(obstacles: Obstacle[]): void {
    if (!this._hitObstacle) {
      this.applyForce(this._dna.genes[this._geneCounter]);

      this._geneCounter += 1;
      this._geneCounter %= this._dna.genes.length;

      this.update();

      this.checkObstacles(obstacles);
    }
  }

  public render(ctx: CanvasRenderingContext2D, size: number): void {
    ctx.save();
    ctx.translate(this.position.x, this.position.y);
    ctx.rotate(angle(this.velocity) + Math.PI / 2);
    ctx.beginPath();
    ctx.lineTo(0, -2 * size);
    ctx.lineTo(-size, 2 * size);
    ctx.lineTo(size, 2 * size);
    ctx.lineTo(0, -2 * size);
    ctx.closePath();
    ctx.fillStyle = catppuccin.green;
    ctx.strokeStyle = catppuccin.crust;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fill();
    ctx.restore();
  }

  private update(): void {
    this._velocity = add(this._velocity, this._acceleration);
    this._position = add(this._position, this._velocity);
    this._acceleration = scale(this._acceleration, 0);
  }
}
