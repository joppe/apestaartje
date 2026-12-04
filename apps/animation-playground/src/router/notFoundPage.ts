import { element } from '@apestaartje/element/element';

export function notFoundPage(): HTMLElement {
  return element([
    'div',
    { class: 'not-found' },
    [['h1', undefined, '404 — Page not found']],
  ]);
}
