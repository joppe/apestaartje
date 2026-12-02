import { element } from '@apestaartje/element/element';

import { render } from '../experiments/particle-emitter';
import styles from './page.module.css';

export default function particleEmitter(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [['h1', undefined, 'Particle Emitter'], element(['div', { ref }])],
  ]);
}
