import { element } from '@apestaartje/element/element';

import { render } from '../experiments/ball-gravity-spring';
import styles from './page.module.css';

export default function ballGravitySpring(): HTMLElement {
  function ref(root: HTMLElement) {
    root.appendChild(render());
  }

  return element([
    'div',
    { class: styles.container },
    [['h1', undefined, 'Ball Gravity Spring'], element(['div', { ref }])],
  ]);
}
