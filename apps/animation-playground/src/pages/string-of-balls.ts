import { element } from '@apestaartje/element/element';

import { render } from '../experiments/string-of-balls';
import styles from './page.module.css';

export default function stringOfBalls(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'String Of Balls'],
      element(['div', { ref, class: styles.boundaries }]),
    ],
  ]);
}
