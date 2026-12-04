import { element } from '@apestaartje/element/element';

export function errorPage(): HTMLElement {
  return element([
    'div',
    { class: 'not-found' },
    [['h1', undefined, '500 — error']],
  ]);
}
