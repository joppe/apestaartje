import '../style/global.css';
import { experiments } from './config/experiments';
import { router } from './router/router';

const root = document.querySelector<HTMLDivElement>('#app');

if (root === null) {
  throw new Error('Could not find #app element, cannot mount application');
}

const pages = [
  {
    slug: '',
    file: './pages/home.ts',
  },
  ...experiments,
];

router({ pages }, root);
