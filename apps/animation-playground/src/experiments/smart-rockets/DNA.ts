import { factory } from '@apestaartje/geometry/vector/factory';
import { scale } from '@apestaartje/geometry/vector/scale';
import type { Vector } from '@apestaartje/geometry/vector/Vector';
import { rand } from '@apestaartje/number/rand';
import { random } from '@apestaartje/number/random';

function randomVector(length: number, k: number): Vector {
  const angle = random(0, Math.PI * 2);
  const vector = factory(angle, length);

  return scale(vector, k);
}

export class DNA {
  private _genes: Vector[];
  private readonly _maxForce = 0.1;

  get genes(): Vector[] {
    return this._genes;
  }

  public constructor(lengthOrGenes: number | Vector[]) {
    if (Array.isArray(lengthOrGenes)) {
      this._genes = lengthOrGenes;
    } else {
      this._genes = Array.from({ length: lengthOrGenes }).map(() => {
        const k = random(0, this._maxForce, true);

        return randomVector(1, k);
      });
    }
  }

  public crossover(partner: DNA): DNA {
    const midpoint = Math.floor(random(0, this._genes.length - 1));
    const genes = Array.from({ length: this._genes.length }).map((_, index) => {
      if (index < midpoint) {
        return this._genes[index];
      }

      return partner.genes[index];
    });

    return new DNA(genes);
  }

  public mutate(mutationRate: number): void {
    this._genes = this._genes.map((gene) => {
      const value = rand();

      if (value <= mutationRate) {
        const k = random(0, this._maxForce, true);

        return randomVector(1, k);
      }

      return gene;
    });
  }
}
