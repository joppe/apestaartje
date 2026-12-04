import type { Page, Route, RouterConfig } from './types';

import { errorPage } from './errorPage';
import { notFoundPage } from './notFoundPage';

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
