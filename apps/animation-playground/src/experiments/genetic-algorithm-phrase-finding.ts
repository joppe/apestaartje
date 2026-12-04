import { Animator } from '@apestaartje/animation/animator/Animator';
import { type Chronometer } from '@apestaartje/animation/animator/Chronometer';
import { type Asset } from '@apestaartje/animation/stage/Asset';
import { Stage } from '@apestaartje/animation/stage/Stage';
import { random as randomArrayItem } from '@apestaartje/array/random';
import { rand } from '@apestaartje/number/rand';
import { random } from '@apestaartje/number/random';
import { scale } from '@apestaartje/number/scale';

import { text } from './draw/text';

const POPULATION_SIZE = 200;
const TARGET_PHRASE = 'to be or not to be';
const MUTATION_RATE = 0.01;

function randomCharacter() {
  const index = random(63, 123);

  if (index === 63) {
    return ' ';
  }

  if (index === 46) {
    return '.';
  }

  return String.fromCharCode(index);
}

class DNA {
  private _genes: string[];
  private _fitness = 0;

  get genes(): string[] {
    return this._genes;
  }

  get fitness(): number {
    return this._fitness;
  }

  public constructor(lengthOrGenes: number | string[]) {
    if (Array.isArray(lengthOrGenes)) {
      this._genes = lengthOrGenes;
    } else {
      this._genes = Array.from({ length: lengthOrGenes }).map(randomCharacter);
    }
  }

  public calculateFitness(target: string): number {
    const score = this._genes.reduce((score, gene, index) => {
      if (gene === target.charAt(index)) {
        return score + 1;
      }

      return score;
    }, 0);

    this._fitness = (score * score) / (target.length * target.length);

    return this._fitness;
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
        return randomCharacter();
      }

      return gene;
    });
  }

  public getPhrase(): string {
    return this._genes.join('');
  }
}

class Population {
  private readonly _mutationRate: number;
  private readonly _target: string;
  private _population: DNA[];
  private _matingPool: DNA[] = [];
  private _generations = 0;
  private _isFinished = false;

  public get isFinished(): boolean {
    return this._isFinished;
  }

  public get generations(): number {
    return this._generations;
  }

  public constructor(
    target: string,
    mutationRate: number,
    populationSize: number,
  ) {
    this._target = target;
    this._mutationRate = mutationRate;

    this._population = Array.from({ length: populationSize }).map(
      () => new DNA(this._target.length),
    );

    this.calculateFitness();
  }

  public naturalSelection(): void {
    const maxFitness = this.getBest().fitness;

    this._matingPool = [];
    this._population.forEach((element) => {
      const fitness = scale({
        value: element.fitness,
        from: { min: 0, max: maxFitness },
        to: { min: 0, max: 1 },
      });
      const n = Math.floor(fitness * 100);

      Array.from({ length: n }).forEach(() => {
        this._matingPool.push(element);
      });
    });
  }

  public nextGeneration(): void {
    this._population = this._population.map(() => {
      const parentA = randomArrayItem(this._matingPool);
      const parentB = randomArrayItem(this._matingPool);

      const child = parentA.crossover(parentB);
      child.mutate(this._mutationRate);

      return child;
    });

    this._generations += 1;
  }

  public calculateFitness(): void {
    this._population.forEach((element) => {
      element.calculateFitness(this._target);
    });
  }

  public getBest(): DNA {
    return this._population.reduce((best, element) => {
      if (element.fitness > best.fitness) {
        return element;
      }

      return best;
    }, this._population[0]);
  }

  public evaluate(): void {
    const best = this.getBest();

    if (best.fitness === 1) {
      this._isFinished = true;
    }
  }

  public getAverageFitness(): number {
    const total = this._population.reduce((total, element) => {
      return total + element.fitness;
    }, 0);

    return total / this._population.length;
  }

  public allPrases(): string {
    const elements = this._population.slice(0, 51);

    return elements.reduce((str, element, index) => {
      str += element.getPhrase();

      if (index % 3 === 2) {
        return str + '\n';
      }

      return str + ' ';
    }, '');
  }
}

class Dashboard implements Asset {
  private readonly _population: Population;

  public constructor(population: Population) {
    this._population = population;
  }

  public tick(): void {
    this._population.naturalSelection();
    this._population.nextGeneration();
    this._population.calculateFitness();
    this._population.evaluate();
  }

  public cleanup(): boolean {
    return this._population.isFinished;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    text(ctx, {
      position: { x: 10, y: 32 },
      color: '#000',
      size: 12,
      font: 'Courier',
      text: 'Best phrase',
    });

    text(ctx, {
      position: { x: 10, y: 64 },
      color: '#000',
      size: 24,
      font: 'Courier',
      text: this._population.getBest().getPhrase(),
    });

    text(ctx, {
      position: { x: 10, y: 96 },
      color: '#000',
      size: 12,
      font: 'Courier',
      text: `total generations: ${this._population.generations}`,
    });

    text(ctx, {
      position: { x: 10, y: 110 },
      color: '#000',
      size: 12,
      font: 'Courier',
      text: `average fitness:    ${this._population.getAverageFitness()}`,
    });
  }
}

const stage = new Stage({ width: 640, height: 240 });
const foreground = stage.createLayer();
const population = new Population(
  TARGET_PHRASE,
  MUTATION_RATE,
  POPULATION_SIZE,
);
const dashboard = new Dashboard(population);
foreground.addAsset(dashboard);

const animator = new Animator((chronometer: Chronometer) => {
  stage.tick(chronometer);
  stage.render();

  return !dashboard.cleanup();
});

export function render() {
  animator.start();

  return stage.element;
}
