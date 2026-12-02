import { element } from '@apestaartje/element/element';

import { experiments } from '../config/experiments';
import styles from './page.module.css';

export default function home() {
  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'Table of Contents'],
      [
        'ul',
        { class: styles.toc },
        experiments.map((experiment) => {
          return element([
            'li',
            undefined,
            [['a', { href: `#${experiment.slug}` }, experiment.title]],
          ]);
        }),
      ],
    ],
  ]);
}
