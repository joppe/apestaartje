import { element } from '@apestaartje/element/element';

import { render } from '../experiments/genetic-algorithm-smart-rockets';
import styles from './page.module.css';

export default function smartRockets(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'Smart Rockets'],
      element(['div', { ref, class: styles.contrast }]),
    ],
  ]);
}
