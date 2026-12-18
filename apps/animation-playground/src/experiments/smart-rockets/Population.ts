import { last } from '@apestaartje/array/last';
import { rand } from '@apestaartje/number/rand';

import { DNA } from './DNA';
import { type Obstacle } from './Obstacle';
import { Rocket } from './Rocket';
import { type Target } from './Target';

export class Population {
  private readonly _mutationRate: number;
  private _population: Rocket[];
  private _generations = 0;

  public get population(): Rocket[] {
    return this._population;
  }

  public get generations(): number {
    return this._generations;
  }

  public constructor(
    mutationRate: number,
    populationSize: number,
    lifeSpan: number,
  ) {
    this._mutationRate = mutationRate;

    this._population = Array.from({ length: populationSize }).map(
      () => new Rocket({ x: 320, y: 200 }, new DNA(lifeSpan)),
    );
  }

  public fitness(): void {
    this._population.forEach((element) => {
      element.calculateFitness();
    });
  }

  public targetReached(): boolean {
    return this._population.some((element) => element.hitTarget);
  }

  public selection(): void {
    const total = this._population.reduce((total, element) => {
      return total + element.fitness;
    }, 0);

    this._population.forEach((element) => element.normalizeFitness(total));
  }

  public reproduction() {
    this._population = this._population.map(() => {
      const parentA = this.weightedSelection();
      const parentB = this.weightedSelection();

      const child = parentA.crossover(parentB);
      child.mutate(this._mutationRate);

      return new Rocket({ x: 320, y: 200 }, child);
    });

    this._generations += 1;
  }

  public live(target: Target, obstacles: Obstacle[]): void {
    this._population.forEach((element) => {
      element.checkTarget(target);
      element.run(obstacles);
    });
  }

  private weightedSelection(): DNA {
    let distance = rand();

    for (const element of this._population) {
      distance -= element.fitness;

      if (distance <= 0) {
        return element.dna;
      }
    }

    return last(this._population).dna;
  }
}
