import { element } from '@apestaartje/element/element';

import { render } from '../experiments/genetic-algorithms';
import styles from './page.module.css';

export default function selfSteeringVehicle(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'Genetic Algorithms'],
      element(['div', { ref, class: styles.contrast }]),
    ],
  ]);
}
