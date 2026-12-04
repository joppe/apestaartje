import { Animator } from '@apestaartje/animation/animator/Animator';
import { Chronometer } from '@apestaartje/animation/animator/Chronometer';
import { Asset } from '@apestaartje/animation/stage/Asset';
import { Stage } from '@apestaartje/animation/stage/Stage';
import { last } from '@apestaartje/array/last';
import { add } from '@apestaartje/geometry/vector/add';
import { angle } from '@apestaartje/geometry/vector/angle';
import { distance } from '@apestaartje/geometry/vector/distance';
import { factory } from '@apestaartje/geometry/vector/factory';
import { scale } from '@apestaartje/geometry/vector/scale';
import { subtract } from '@apestaartje/geometry/vector/subtract';
import type { Vector } from '@apestaartje/geometry/vector/Vector';
import { rand } from '@apestaartje/number/rand';
import { random } from '@apestaartje/number/random';
import { catppuccin } from '@apestaartje/theme/catppuccin/theme';

import { circle } from './draw/circle';
import { text } from './draw/text';
import { Mouse } from './helpers/Mouse';

const POPULATION_SIZE = 50;
const MUTATION_RATE = 0.01;

function randomVector(length: number, k: number): Vector {
  const angle = random(0, Math.PI * 2);
  const vector = factory(angle, length);

  return scale(vector, k);
}

class DNA {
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

class Rocket {
  private _position: Vector;
  private _velocity: Vector = { x: 0, y: 0 };
  private _acceleration: Vector = { x: 0, y: 0 };
  private _fitness = 0;
  private readonly _dna: DNA;
  private _geneCounter = 0;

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

  public calculateFitness(target: Vector): number {
    const delta = distance(this._position, target);

    this._fitness = 1 / (delta * delta);

    return this._fitness;
  }

  public normalizeFitness(total: number): void {
    this._fitness /= total;
  }

  public applyForce(force: Vector): void {
    this._acceleration = add(this._acceleration, force);
  }

  public run(): void {
    this.applyForce(this._dna.genes[this._geneCounter]);

    this._geneCounter += 1;
    this._geneCounter %= this._dna.genes.length;

    this.update();
  }

  private update(): void {
    this._velocity = add(this._velocity, this._acceleration);
    this._position = add(this._position, this._velocity);
    this._acceleration = scale(this._acceleration, 0);
  }
}

class Population {
  private readonly _mutationRate: number;
  private _population: Rocket[];
  private _generations = 0;
  private readonly _target: Vector;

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
    target: Vector,
  ) {
    this._mutationRate = mutationRate;
    this._target = target;

    this._population = Array.from({ length: populationSize }).map(
      () => new Rocket({ x: 320, y: 200 }, new DNA(lifeSpan)),
    );
  }

  public fitness(): void {
    this._population.forEach((element) => {
      element.calculateFitness(this._target);
    });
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

  public live(): void {
    this._population.forEach((element) => element.run());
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

class Simulation implements Asset {
  private readonly _population: Population;
  private _lifeCounter = 0;
  private _lifeSpan: number;

  public constructor(population: Population, lifeSpan: number) {
    this._population = population;
    this._lifeSpan = lifeSpan;
  }

  public tick(): void {
    if (this._lifeCounter < this._lifeSpan) {
      this._population.live();
      this._lifeCounter += 1;
    } else {
      this._lifeCounter = 0;
      this._population.fitness();
      this._population.selection();
      this._population.reproduction();
    }
  }

  public cleanup(): boolean {
    //  return this._population.isFinished;
    return false;
  }

  public render(ctx: CanvasRenderingContext2D): void {
    const size = 4;

    this._population.population.forEach((element) => {
      ctx.save();
      ctx.translate(element.position.x, element.position.y);
      ctx.rotate(angle(element.velocity) + Math.PI / 2);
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

class Target implements Asset {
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

  public isPointInside(point: Vector): boolean {
    const delta = distance(point, this._position);

    return delta <= this._radius;
  }
}

type State = {
  active: Target | null;
  offset: Vector;
};

const state: State = {
  active: null,
  offset: { x: 0, y: 0 },
};
const lifeSpan = 250;
const size = { width: 640, height: 240 };
const stage = new Stage(size);
const foreground = stage.createLayer();
const target = new Target({ x: size.width / 2, y: 24 }, 24);
const population = new Population(
  MUTATION_RATE,
  POPULATION_SIZE,
  lifeSpan,
  target.position,
);
const dashboard = new Simulation(population, lifeSpan);
const mouse = new Mouse(stage.element);

foreground.addAsset(target);
foreground.addAsset(dashboard);

const animator = new Animator((chronometer: Chronometer) => {
  stage.tick(chronometer);

  if (state.active === null && mouse.isPressed) {
    if (target.isPointInside(mouse.position)) {
      state.active = target;
      state.offset = subtract(target.position, mouse.position);
    }
  } else if (!mouse.isPressed && state.active) {
    state.active = null;
  }

  if (state.active) {
    const tryPosition = add(mouse.position, state.offset);

    state.active.position = tryPosition;
  }

  stage.render();

  return true;
});

export function render() {
  animator.start();

  return stage.element;
}
