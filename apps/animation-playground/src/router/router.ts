import { element } from '@apestaartje/element/element';

import type { Page, Route, RouterConfig } from './types';

export function notFoundPage(): HTMLElement {
  return element([
    'div',
    { class: 'not-found' },
    [['h1', undefined, '404 — Page not found']],
  ]);
}

export function errorPage(): HTMLElement {
  return element([
    'div',
    { class: 'not-found' },
    [['h1', undefined, '500 — error']],
  ]);
}

export function router(config: RouterConfig, root: HTMLElement) {
  function findRoute(path: string): Route | undefined {
    return config.pages.find((page) => {
      return page.slug === path;
    });
  }

  async function load(file: string): Promise<Page> {
    const { default: page } = await import(/* @vite-ignore */ file);

    return page;
  }

  function clearChildren(element: HTMLElement) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }

  async function route(path: string): Promise<void> {
    const route = findRoute(path);
    let page = notFoundPage();

    if (route !== undefined) {
      try {
        page = (await load(`../${route.file}`))();
      } catch (_) {
        page = errorPage();
      }
    }

    clearChildren(root);
    root.appendChild(page);
  }

  function handleHashChange() {
    route(location.hash.replace('#', ''));
  }

  handleHashChange();

  window.addEventListener('hashchange', handleHashChange);
}
