import type { Route } from '../router/types';

type Experiment = Route & {
  title: string;
};

export const experiments = [
  {
    slug: '/particle-emitter',
    file: './pages/particle-emitter.ts',
    title: 'Particle Emitter',
  },
  {
    slug: '/string-of-balls',
    file: './pages/string-of-balls.ts',
    title: 'String Of Balls',
  },
  {
    slug: '/genetic-algorithms',
    file: './pages/genetic-algorithms.ts',
    title: 'Genetic Algorithms',
  },
  {
    slug: '/self-steering-vehicle',
    file: './pages/self-steering-vehicle.ts',
    title: 'Self Steering Vehicle',
  },
  {
    slug: '/two-balls-gravity',
    file: './pages/two-balls-gravity.ts',
    title: 'Two Balls Gravity',
  },
  {
    slug: '/ball-gravity-spring',
    file: './pages/ball-gravity-spring.ts',
    title: 'Ball Gravity Spring',
  },
] satisfies Experiment[];
