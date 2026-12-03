import { ImageLoaderConfig } from '@angular/common';

/** Ancho que se usa en `src` cuando la imagen no indica `loaderParams.fallbackWidth`. */
export const DEFAULT_RESPONSIVE_WIDTH = 800;

/**
 * Loader de `NgOptimizedImage` para las imágenes generadas con `pnpm images`.
 *
 * - Rutas con extensión (`/product-bagre.webp`, `/logo.svg`) se devuelven tal cual.
 * - Rutas base sin extensión (`/productos/bagre`) se convierten en
 *   `/productos/bagre-800.webp`, usando el ancho que pide el `srcset`.
 *
 * Así una plantilla declara `ngSrc="/productos/bagre" ngSrcset="480w, 800w, 1200w"`
 * y el navegador descarga solo el tamaño que necesita.
 */
export function responsiveImageLoader(config: ImageLoaderConfig): string {
  const { src, width, loaderParams } = config;
  if (/\.[a-z0-9]+$/i.test(src)) {
    return src;
  }
  const fallback = Number(loaderParams?.['fallbackWidth']) || DEFAULT_RESPONSIVE_WIDTH;
  return `${src}-${width ?? fallback}.webp`;
}
