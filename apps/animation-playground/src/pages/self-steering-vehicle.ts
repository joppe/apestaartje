import { element } from '@apestaartje/element/element';

import { render } from '../experiments/self-steering-vehicle';
import styles from './page.module.css';

export default function selfSteeringVehicle(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [
      ['h1', undefined, 'Self Steering Vehicle'],
      element(['div', { ref, class: styles.contrast }]),
    ],
  ]);
}
