import { IMAGE_LOADER } from '@angular/common';
import { Provider } from '@angular/core';

import { responsiveImageLoader } from './app/core/config/image-loader';

/**
 * Providers globales de los tests (`providersFile` en angular.json).
 * Replica el loader de imágenes de `app.config.ts` para que `NgOptimizedImage`
 * no avise de `ngSrcset`/`loaderParams` sin loader (NG02963).
 */
const testProviders: Provider[] = [{ provide: IMAGE_LOADER, useValue: responsiveImageLoader }];

export default testProviders;
