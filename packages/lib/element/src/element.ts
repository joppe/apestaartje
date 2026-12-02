import type {
  ElementConfig,
  EventHandler,
  EventName,
  Ref,
  TagName,
} from './ElementConfig';

export function element<K extends TagName, A>(
  config: ElementConfig<K, A>,
): HTMLElementTagNameMap[K] {
  const [tagName, attributes = {}, children] = config;
  const el = document.createElement(tagName);

  Object.entries<string | Ref<HTMLElementTagNameMap[K]> | EventHandler>(
    attributes,
  ).forEach(([key, value]) => {
    if (typeof value === 'string') {
      el.setAttribute(key, value);
    } else if (key === 'ref') {
      (value as Ref<HTMLElementTagNameMap[K]>)(el);
    } else if (key.startsWith('on')) {
      el.addEventListener(
        key.slice(2).toLowerCase() as EventName,
        value as EventHandler,
      );
    }
  });

  if (Array.isArray(children)) {
    children.forEach((child) => {
      if (Array.isArray(child)) {
        el.appendChild(element(child));
      } else {
        el.appendChild(child);
      }
    });
  } else if (children !== undefined) {
    el.innerText = children;
  }

  return el;
}
