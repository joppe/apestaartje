export type Route = {
  slug: string;
  file: string;
};

export type RouterConfig = {
  pages: Route[];
};

export type Page = () => HTMLElement;
