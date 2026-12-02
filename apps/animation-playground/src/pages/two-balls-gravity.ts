import { element } from '@apestaartje/element/element';

import { render } from '../experiments/two-balls-gravity';
import styles from './page.module.css';

export default function twoBallsGravity(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'Two Balls Gravity'],
      element(['div', { ref, class: styles.floor }]),
    ],
  ]);
}
