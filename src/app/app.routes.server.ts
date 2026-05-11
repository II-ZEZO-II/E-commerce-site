import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'product-details/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'category-products/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'brand-products/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: 'payment/:id',
    renderMode: RenderMode.Client,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
