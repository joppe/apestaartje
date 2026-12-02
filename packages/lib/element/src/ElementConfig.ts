export type TagName = keyof HTMLElementTagNameMap;

export type Ref<T> = (element: T) => void;

export type EventName = keyof HTMLElementEventMap;

export type EventHandler<E extends EventName = EventName> = (
  event: HTMLElementEventMap[E],
) => void;

/**
 * Every key must be a string, except:
 * - `ref`, which receives the created element
 * - `on<Event>` (e.g. `onClick`), which is added as an event listener for that event
 * `A` is inferred from the passed object, so a function under any other key is a type error.
 */
export type Attributes<T, A = Record<string, string>> = {
  [P in keyof A]: P extends 'ref'
    ? Ref<T>
    : P extends `on${infer E}`
      ? Lowercase<E> extends EventName
        ? EventHandler<Lowercase<E>>
        : never
      : string;
};

export type Children = string | (ElementConfig | Element)[];

export type ElementConfig<
  K extends TagName = TagName,
  A = Record<string, string>,
> = [
  tagName: K,
  attributes?: Attributes<HTMLElementTagNameMap[K], A>,
  children?: Children,
];
