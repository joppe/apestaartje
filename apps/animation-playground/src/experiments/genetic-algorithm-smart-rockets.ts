import { Animator } from '@apestaartje/animation/animator/Animator';
import type { Chronometer } from '@apestaartje/animation/animator/Chronometer';
import { Stage } from '@apestaartje/animation/stage/Stage';
import { add } from '@apestaartje/geometry/vector/add';
import { subtract } from '@apestaartje/geometry/vector/subtract';
import type { Vector } from '@apestaartje/geometry/vector/Vector';

import { Mouse } from './helpers/Mouse';
import { Obstacle } from './smart-rockets/Obstacle';
import { Population } from './smart-rockets/Population';
import { Simulation } from './smart-rockets/Simulation';
import { Target } from './smart-rockets/Target';

const POPULATION_SIZE = 50;
const MUTATION_RATE = 0.01;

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
const population = new Population(MUTATION_RATE, POPULATION_SIZE, lifeSpan);
const obstacles = [
  new Obstacle(
    { x: size.width / 2, y: size.height / 2 },
    { width: 30, height: 30 },
  ),
];
const dashboard = new Simulation(population, target, obstacles, lifeSpan);
const mouse = new Mouse(stage.element);

foreground.addAsset(target);
foreground.addAsset(dashboard);
obstacles.forEach((obstacle) => foreground.addAsset(obstacle));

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
