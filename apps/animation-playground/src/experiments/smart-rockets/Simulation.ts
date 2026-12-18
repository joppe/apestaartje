import { type Asset } from '@apestaartje/animation/stage/Asset';

import { text } from '../draw/text';
import { type Obstacle } from './Obstacle';
import { type Population } from './Population';
import { type Target } from './Target';

export class Simulation implements Asset {
  private readonly _population: Population;
  private readonly _target: Target;
  private readonly _obstacles: Obstacle[];
  private _lifeCounter = 0;
  private _lifeSpan: number;
  private _recordTime = Infinity;

  public constructor(
    population: Population,
    target: Target,
    obstacles: Obstacle[],
    lifeSpan: number,
  ) {
    this._population = population;
    this._target = target;
    this._obstacles = obstacles;
    this._lifeSpan = lifeSpan;
  }

  public tick(): void {
    if (this._lifeCounter < this._lifeSpan) {
      this._population.live(this._target, this._obstacles);

      if (
        this._population.targetReached() &&
        this._lifeCounter < this._recordTime
      ) {
        this._recordTime = this._lifeCounter;
      } else {
        this._lifeCounter += 1;
      }
    } else {
      this._lifeCounter = 0;
      this._population.fitness();
      this._population.selection();
      this._population.reproduction();
    }
  }

  public cleanup(): boolean {
    return false;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    const size = 4;

    this._population.population.forEach((element) => {
      element.render(ctx, size);
    });

    text(ctx, {
      position: { x: 10, y: 20 },
      color: '#000',
      size: 12,
      font: 'Courier',
      text: `Generation: ${this._population.generations}`,
    });

    text(ctx, {
      position: { x: 10, y: 35 },
      color: '#000',
      size: 12,
      font: 'Courier',
      text: `Cycles left: ${this._lifeSpan - this._lifeCounter}`,
    });
  }
}
